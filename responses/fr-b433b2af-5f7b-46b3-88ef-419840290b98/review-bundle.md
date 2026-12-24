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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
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

## lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074

- inputSha256: `ef8572e1aa2ca5944bcef00d5340210e879d64cffea001728c046999acc3cfef`
- dependencyDigests: `{"lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a": "303310581aaeb4f7b14aaa1631755abdbfbc69cdc713f6dfe8a7e138ee9a4744", "lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79": "2350d7ebbde71f14aa85f8ab1a5694ea89224a0e30a2a45ebb837d1fe473a740", "lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25": "3382d350e9fbc04b2feb4148e93240b22b820a44be65d43d6d35bed5c7aae024"}`
- passages: flemish-soil-decree-2006/p-4354cc07d9f506ab2132af49 (context), flemish-soil-decree-2006/p-afbbbca6a379b2bcccfa9445 (cited), flemish-soil-decree-2006/p-7e9c803f27d5726fe378b9f5 (context), flemish-soil-decree-2006/p-60b98cefc002b168be51130b (cited), flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (cited), flemish-soil-decree-2006/p-9ac023e6425904203235d8f3 (context), flemish-soil-decree-2006/p-406a0ecbb067e42a2119058e (cited), flemish-soil-decree-2006/p-ef0a1ff512405e9cbd4fc1c5 (cited), flemish-soil-decree-2006/p-50367b1c1969f5df9732e841 (context), flemish-soil-decree-2006/p-f02d650f177625ccc07565eb (context), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (cited), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-soil-decree-2006/p-d96ad39b76af3009d5e3c281 (cited), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (cited), flemish-soil-decree-2006/p-935153af3461d9e9d7bda7d5 (cited), flemish-soil-decree-2006/p-d76d07c7466737d8f38e671d (context), flemish-soil-decree-2006/p-8881315440d742f4bfe95c7a (context), flemish-soil-decree-2006/p-d6a9228aef82a386affbb111 (cited), flemish-soil-decree-2006/p-6b8e210b7f4525e4e4c4908b (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074","kind":"deadline","title":"Flemish Soil Decree art. 115, § 6 (version from 22 June 2024) with art. 105, § 3, and art. 110, § 3: in the accelerated transfer procedure for risk land, a reasoned request for exemption from the remediation duty on ground 2° or 3° is inadmissible unless it is filed with OVAM before the transfer has taken place","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-afbbbca6a379b2bcccfa9445","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-57b7c3e74700a3ce3dc6c76c","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-ef0a1ff512405e9cbd4fc1c5","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-653956a194dfd0d17bd96fe9","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:\n1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;\n2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;\n3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:\n1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;\n2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;\n3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-0ebf46cecadaf3691d40b3e8","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-935153af3461d9e9d7bda7d5","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.\nAls de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :\n1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-406a0ecbb067e42a2119058e","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :\n1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had."},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-d6a9228aef82a386affbb111","versionId":"1368950","versionStart":"2019-04-07","quote":"In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard."},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."}],"actor":{"text":"The person who asks for the exemption: under arts. 105, § 1, and 110, § 1, the transferor (overdrager) or, where applicable, the mandatary (gemandateerde). § 6 itself names nobody.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Files the reasoned request for exemption from the remediation duty with OVAM before the transfer of the land takes place.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The transfer follows the accelerated procedure of art. 115, which allows the transfer in derogation from art. 104, § 2, and art. 109, § 2, if §§ 2 to 5 are complied with.","evidenceIds":["e6"]},{"text":"The time limit concerns grounds 2° and 3° only. For new contamination (art. 105, § 1): the transferor as user meets art. 12, § 1, first paragraph (2°), or as owner art. 12, § 2, first paragraph (3°).","evidenceIds":["e2","e4"]},{"text":"For historical contamination (art. 110, § 1): the transferor as user meets art. 23, § 1, first paragraph (2°), or as owner art. 23, § 2, first or second paragraph (3°).","evidenceIds":["e3","e5"]},{"text":"The intention to use the accelerated procedure is a separate notification to OVAM, which the transferor, the mandatary, the acquirer or the holder of a valid title can make (§ 2).","evidenceIds":["e7"]}],"exceptions":[{"text":"Ground 1° (the contamination did not arise on the land being transferred) is not named in § 3 of art. 105 or art. 110, so this inadmissibility rule does not cover it.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Even if ground 1°, 2° or 3° is met, the duty remains if OVAM shows one of the elements concerning a legal predecessor (art. 105, § 2; art. 110, § 2).","evidenceIds":["e9","e10"]},{"text":"Art. 82undecies: arts. 104 to 115 do not apply to contamination for which the Fund has declared an application for intervention admissible and complete.","evidenceIds":["e11"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e12"]},{"text":"Art. 102bis, § 1: in a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e13"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e14"]}],"timing":[{"text":"Latest moment: before the transfer takes place. No number of days is stated.","evidenceIds":["e2","e3"]},{"text":"OVAM decides on the request to use the accelerated procedure within sixty days of receiving all documents; without a decision in that time the transfer can take place (§ 3). A later request for exemption on ground 2° or 3° is then too late.","evidenceIds":["e8","e2","e3"]}],"limitations":["Source: consolidated Flemish Codex text. The end date 31 December 2999 of this version of art. 115 is a placeholder, not a legal end date; the archive holds a future version (commencement unknown) that keeps § 6 unchanged.","Arts. 105, § 3, and 110, § 3, speak of a transfer \"met toepassing van\" art. 104 or 109; § 6 applies them correspondingly to the accelerated procedure. That the relevant moment is then the transfer under art. 115 is a reading of \"van overeenkomstige toepassing\".","UNKNOWN: whether the acquirer, who takes on duties under art. 115, § 4, can itself ask for this exemption. Arts. 105 and 110 speak only of the transferor or the mandatary.","VLAREBO art. 143 gives OVAM sixty days to decide on a reasoned position under art. 105 or 110. It does not mention art. 115; whether that term applies in the accelerated procedure was not verified.","Not a duty of a contractor as such; relevant to a construction company that sells or buys risk land.","Negative scenario: a request on ground 2° filed after the deed of transfer is inadmissible, even if the conditions of art. 12 or art. 23 were met.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a","evidenceIds":["e2","e3"],"note":"The exemption procedure and time limit under arts. 105 and 110, which § 6 applies correspondingly."},{"type":"DEPENDS_ON","target":"lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25","evidenceIds":["e6"],"note":"The accelerated transfer procedure in which § 6 applies."},{"type":"DEPENDS_ON","target":"lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79","evidenceIds":["e11"],"note":"Exception for contamination admitted by the Fund."}]}
```

## lk-6c27854f-1936-45ac-9565-3daf96a8d58e

- inputSha256: `b5a3bd80b2442ea81c9224b9b8bd7fa450e444f379f2f07c0e16464e265630cb`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "664d526fa2270b980497f90751b3265486961c8ac03aa9b14901b0a4aa3f3e9d", "lk-68560b7a-ee04-474c-8c26-c877d10d2a05": "1a940b9b74f52fda0aa0eaa42ad71070b664eb13251f18f3ac6d691a04d0a642", "lk-7016b71a-2f4a-42a2-af92-000000000003": "0297ef66f4d1c06fdc514314c08b8b371335905c56107b994b4752b9ce2bfae7"}`
- passages: flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (context), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (cited), flemish-vlarebo-2007/p-cf0b7b9f6252e91e27aeb1ba (context), flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c27854f-1936-45ac-9565-3daf96a8d58e","kind":"threshold","title":"VLAREBO annex I, rubric 52.1.1, 2° (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions): inside water abstraction areas and protection zones, indirect discharge into groundwater of industrial waste water, for the dangerous substances of VLAREM I annex 2B, is category O (exploratory soil investigation on transfer, closure and bankruptcy)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.1 Binnen de waterwingebieden en beschermingszones\n52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.1\nBinnen de waterwingebieden en beschermingszones\n52.1.1.\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2°\nindirecte lozing van bedrijfsafvalwater in grondwater\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."}],"actor":{"text":"The operator (exploitant) of an indirect discharge of industrial waste water (bedrijfsafvalwater) into groundwater under rubric 52.1.1, 2°, and the transferor of risk land on which it takes or took place.","evidenceIds":["e1","e2","e11","e18"]},"action":{"text":"The activity is category O: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The discharge takes place inside the water abstraction areas (waterwingebieden) and protection zones and is an indirect discharge into groundwater of the dangerous substances of annex 2B to title I of VLAREM.","evidenceIds":["e1","e2"]},{"text":"Outside these areas rubric 52.2 applies instead. Its exception for spreading fertilisers and other substances in agriculture and horticulture is not in the text of rubric 52.1.1.","evidenceIds":["e3"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e5","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°).","evidenceIds":["e7"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e11","e12"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e18"]}],"exceptions":[{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e8"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e10","e9"]},{"text":"Explanations, remarks and exceptions in the matching rubric of VLAREM I annex 1, as in force on 31 May 2015, apply correspondingly (annex I footnote (4)).","evidenceIds":["e13"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e17"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e19"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e16"]}],"timing":[{"text":"Transfer, closure and bankruptcy are the moments for category O; the legend sets no periodic investigation for O.","evidenceIds":["e4"]},{"text":"One-off term, only for risk land without an exploratory investigation according to the land information register: if a category O installation is operated there and its operation began before 29 October 1995, the operator has the investigation carried out and reported before 31 January 2027 (art. 31, § 1, 1°, and § 2, 1°).","evidenceIds":["e14","e15"]},{"text":"Same register condition, for the owner of risk land on which risk installations, all of category O, were operated from before 29 October 1995: also before 31 January 2027 (art. 31, § 1, 2°, and § 2, 2°, c)).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The row states no volume or concentration threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","UNKNOWN: the VLAREM I classification list as in force on 31 May 2015 is not archived. Its explanations, remarks and exceptions for this rubric, which footnote (4) makes applicable, were not read.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","UNKNOWN: annex 2B to title I of VLAREM, which lists the dangerous substances, is not archived in the version of 31 May 2015. Whether a given waste water contains them cannot be decided from this record. The meaning of \"indirect discharge\" and \"industrial waste water\" at that date was not verified either.","Item 1° of the rubric does not appear in annex I. Item 3° (activities not classified elsewhere that could cause an indirect discharge) is a separate row with category A and is not recorded here.","This record gives the soil category only. It does not say that such a discharge is allowed.","Negative scenario: a discharge whose operation began after 31 May 2015 is not classified by this row but by column 8 of the current list.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000003","evidenceIds":["e4"],"note":"Meaning of category O."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e6","e7"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-68560b7a-ee04-474c-8c26-c877d10d2a05","evidenceIds":["e14","e15"],"note":"Term for category O installations operated since before 29 October 1995."}]}
```

## lk-7bed7147-3702-41f0-a591-856b1eae7865

- inputSha256: `35305574cc1708d260fd31f2972ffb68f48502b27596a076e87ab4e093b6cc9f`
- dependencyDigests: `{"lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d": "dff7723a1a86fda607313cc8033a34608e45604ff5d1027f593adb53ab53a0a7"}`
- passages: flemish-soil-decree-2006/p-f247e1779c97bf6574f7acfd (context), flemish-soil-decree-2006/p-e275cfbb905878e7f39d649c (cited), flemish-soil-decree-2006/p-b6901bd5a748ba38dd8bdf1d (context), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-cfc966c107c479403edefab8 (cited), flemish-soil-decree-2006/p-d52ebd4676ffa99bbb35f11c (cited), flemish-soil-decree-2006/p-d3cfa16dedc9829cc8fc3012 (cited), flemish-soil-decree-2006/p-4f8093801139fcdb6c77ed66 (cited), flemish-soil-decree-2006/p-c8d4b2b5bf76c70a4f17ed82 (context), flemish-soil-decree-2006/p-0fffab56f6c8758982a5c02b (cited), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-6e2f784662346b38d79d865a (context), flemish-soil-decree-2006/p-a700792ba55658b28121cc80 (cited), flemish-soil-decree-2006/p-01f355ff9393b8252cab1019 (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (cited), flemish-soil-decree-2006/p-16cb955802ca20b7ae2d7d5b (context), flemish-soil-decree-2006/p-e534a73a551ea978e1634366 (context), flemish-soil-decree-2006/p-292473e84b99ea6b00d6bbdc (cited), flemish-soil-decree-2006/p-d6126be75542f236d9435a1b (context), flemish-vlarebo-2007/p-4904b2337effea02cafe27ec (context), flemish-vlarebo-2007/p-db81d485ae02e4900589b970 (cited), flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (context), flemish-soil-decree-2006/p-d53e42076a1d438d43add331 (context), flemish-soil-decree-2006/p-d5d5f6767db0f72258535099 (cited), flemish-soil-decree-2006/p-54076ee7e52792b8470f7af2 (context), flemish-soil-decree-2006/p-b898e97265c8694de3e620e7 (context), flemish-soil-decree-2006/p-b87cdec89e56e0a08bd82462 (cited), flemish-soil-decree-2006/p-1a4a912de91de26c4547b4e0 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7bed7147-3702-41f0-a591-856b1eae7865","kind":"obligation","title":"Flemish Soil Decree art. 10, § 6 (version from 15 April 2024): the best available techniques not entailing excessive costs for soil remediation are selected independently of the financial capacity of the person liable to remediate; art. 21, § 3, applies the same rule to historical contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e275cfbb905878e7f39d649c","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 6. De selectie van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, gebeurt onafhankelijk van de financiële draagkracht van de saneringsplichtige."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e275cfbb905878e7f39d649c","versionId":"1478420","versionStart":"2024-04-15","quote":"De Vlaamse Regering kan bepalen met welke elementen in concreto rekening moet worden gehouden bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-cfc966c107c479403edefab8","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-d52ebd4676ffa99bbb35f11c","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 2. Als het wegens de kenmerken van de bodemverontreiniging of van de verontreinigde gronden niet mogelijk is de richtwaarden voor de bodemkwaliteit te realiseren door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, wordt de bodemsanering er minstens op gericht een betere bodemkwaliteit te verwezenlijken dan bepaald door de toepasselijke bodemsaneringsnormen."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-d3cfa16dedc9829cc8fc3012","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 3. Als het wegens de kenmerken van de bodemverontreiniging of van de verontreinigde gronden niet mogelijk is de bodemkwaliteit, vermeld in § 1 en § 2, te verwezenlijken door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, dan geldt het saneringsdoel, vermeld in artikel 21, § 1."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-4f8093801139fcdb6c77ed66","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 4. Als het niet mogelijk is de bodemkwaliteit, vermeld in § 1 tot en met § 3, te verwezenlijken door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, worden zo nodig gebruiksbeperkingen opgelegd."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-0fffab56f6c8758982a5c02b","versionId":"1478421","versionStart":"2024-04-15","quote":"§ 3. De bepalingen van artikel 10, § 6, zijn van overeenkomstige toepassing."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-a700792ba55658b28121cc80","versionId":"1083110","versionStart":"2008-06-01","quote":"De bepalingen van artikel 21 zijn van overeenkomstige toepassing."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.\nAls op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-bacf8683910d5749eca62bf4","versionId":"1248594","versionStart":"2015-01-01","quote":"De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.\nOnder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging."},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-292473e84b99ea6b00d6bbdc","versionId":"1248670","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van artikel 9 tot en met 27quinquies, artikel 47 tot en met 68 en artikel 92 zijn van overeenkomstige toepassing op bodemsanering op siteniveau."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-db81d485ae02e4900589b970","versionId":"1356476","versionStart":"2018-04-01","quote":"Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :\n1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :\na) de mate waarin de decretale doelstellingen behaald worden;\nb) de totale vuilvrachtvermindering;\nc) de rechtstreekse emissie naar andere milieucompartimenten;\nd) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;\n2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :\na) het verbruik van grondstoffen en gerecycleerde materialen;\nb) de productie van niet-herbruikbaar afval tijdens de sanering;\n3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :\na) de mogelijke hinder voor de omgeving tijdens de sanering;\nb) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;\nc) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;\nd) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;\n4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-d5d5f6767db0f72258535099","versionId":"1082993","versionStart":"2008-06-01","quote":"§ 1. De saneringsplichtige, vermeld in artikel 11, die onvoldoende vermogen heeft om de bodemsanering te (pre)financieren, kan bij de Vlaamse Regering een gemotiveerde aanvraag tot toekenning van een draagkrachtregeling indienen. De draagkrachtregeling heeft tot doel de financieringslasten in de tijd te spreiden.\nDe Vlaamse Regering beslist over de toekenning van een draagkrachtregeling binnen een termijn van negentig dagen na de ontvangst van de ontvankelijke aanvraag."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-b87cdec89e56e0a08bd82462","versionId":"1083003","versionStart":"2008-06-01","quote":"De bepalingen van artikel 13 tot en met 15 zijn van overeenkomstige toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."}],"actor":{"text":"Whoever selects the best available techniques not entailing excessive costs; § 6 does not name an addressee. The financial capacity that is left out of account is that of the person liable to remediate (saneringsplichtige).","evidenceIds":["e1"]},"action":{"text":"Selects those techniques independently of the financial capacity of the person liable to remediate.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 10 sets the remediation goal for new soil contamination (§ 1).","evidenceIds":["e3"]},{"text":"The selection matters because §§ 2 to 4 fall back to a lower goal, and finally to use restrictions, only if the higher quality cannot be reached with these techniques.","evidenceIds":["e4","e5","e6"]},{"text":"Historical soil contamination: art. 21, § 3, makes art. 10, § 6, apply correspondingly. Art. 131 in turn applies art. 21 correspondingly to the waterbed contamination that it covers.","evidenceIds":["e7","e8"]},{"text":"Mixed contamination follows only the rules for new or only the rules for historical contamination, depending on the larger part (art. 27, § 2); arts. 9 to 11 and 13 to 22 apply to commingled contamination, subject to other provisions of that division (art. 27bis); arts. 9 to 27quinquies apply correspondingly to remediation at site level (art. 144).","evidenceIds":["e9","e10","e11"]},{"text":"The Flemish Government can set the elements to take into account (§ 6, second sentence). VLAREBO art. 48 does so: local and regional or global environmental criteria, technical and social criteria, and the costs of the remediation and any additional costs linked to the residual contamination.","evidenceIds":["e2","e12"]}],"exceptions":[{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e15"]}],"timing":[{"text":"A person liable to remediate with insufficient means to (pre)finance the remediation can apply to the Flemish Government for a financial-capacity arrangement (draagkrachtregeling), which spreads the financing over time (art. 14, § 1; for historical contamination through art. 24). As worded, it concerns the financing and not the choice of technique.","evidenceIds":["e13","e14"]}],"limitations":["Source: consolidated Flemish Codex text, version of art. 10 from 15 April 2024, without an end date in the archive.","Costs do count: \"excessive costs\" is part of the test and VLAREBO art. 48, 4°, lists the remediation costs. What § 6 leaves out is whether this particular person can pay.","UNKNOWN: whether § 6 also governs the best available techniques that VLAREBO names for treating soil materials; that text does not refer to § 6. The implementing rules for the financial-capacity arrangement of art. 14 were not found in the archive.","Negative scenario: a request to choose a cheaper technique only because the client lacks money is not supported by § 6; the same request based on the cost of the technique itself is a matter for the VLAREBO art. 48 evaluation.","For a contractor this is background: the rule addresses the choice in the remediation project, not the execution of the works.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-f863fcd5-7222-434f-a9fb-a0f54a66c72d","evidenceIds":["e12"],"note":"VLAREBO art. 48 lists the elements for evaluating the techniques."}]}
```

## lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674

- inputSha256: `7d17b547255e59402d5f01b6a703ecfa3ecb09c0d64c51f6e42a59471df78b17`
- dependencyDigests: `{"lk-f68e7c65-897a-44e8-bf24-25ed338deaf6": "b83317f56b297adf0ec850a8d3256b8812b0c541c7516233cc7849e99a63665d"}`
- passages: flemish-soil-decree-2006/p-c906e22c66b096a7057ac557 (cited), flemish-soil-decree-2006/p-f0216ae822f6264ce3f2c042 (cited), flemish-soil-decree-2006/p-79cbabc71f7ce2357734b776 (context), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-b5a7c1f8237100c416522709 (cited), flemish-soil-decree-2006/p-757c06bebab98b46a7829818 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (cited), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fd4ca2af4ac1970ea2f18046 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-db6d0e8851735a3e420a925f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-aa84c399daee66f600d4e69c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-46b5c172e1d82971fde71f49 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-17ee056513ada598990056a9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674","kind":"deadline","title":"Historical Flemish Soil Decree art. 33bis, § 2: one-off exploratory soil investigation for designated permit-bound risk installations that were not under the § 1 duty when their operation started; report to OVAM before 7 January 2014 or, for listed rubrics, before 7 July 2015 (both dates have passed)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f0216ae822f6264ce3f2c042","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 2. Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in § 1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-f0216ae822f6264ce3f2c042","versionId":"1256768","versionStart":"2017-02-23","quote":"De Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-c906e22c66b096a7057ac557","versionId":"1256768","versionStart":"2017-02-23","quote":"§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.\nHet oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-b5a7c1f8237100c416522709","versionId":"1329944","versionStart":"2018-04-01","quote":"§ 2. Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.\nEen bodemonderzoek dat niet is uitgevoerd conform de standaardprocedure, vermeld in het eerste lid, wordt niet beschouwd als een oriënterend bodemonderzoek"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-626b95a9c550efcb30e39df0","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-db6d0e8851735a3e420a925f","versionStart":"2026-11-03","quote":"S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-db6d0e8851735a3e420a925f","versionStart":"2026-11-03","quote":"2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:\na) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;\nb) 2.4.3.a), iii) tot en met v);\nc) 2.4.3.b);\nd) 2.4.5;\ne) 2.4.6;\nf) 3.6.7;\ng)19.4.4°;\nh) 20.1.3.b);\ni) 5.5 voor activiteiten betreffende productie door biologische omzetting;\nj) 7.11 voor activiteiten betreffende productie door biologische omzetting;\nk) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-db6d0e8851735a3e420a925f","versionStart":"2026-11-03","quote":"3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt."},{"id":"e11","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"33bis, §2 | Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in §1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd. De Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."}],"actor":{"text":"The operator (exploitant) of the risk installation, on its own initiative and at its own cost.","evidenceIds":["e1"]},"action":{"text":"Had an exploratory soil investigation (oriënterend bodemonderzoek) carried out once and the report of it delivered to OVAM.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is one of the risk installations of § 1: designated by the Flemish Government and subject to a permit under title V of the decree of 5 April 1995 (DABM).","evidenceIds":["e1","e3"]},{"text":"The investigation duty of § 1 did not apply when operation of the installation started.","evidenceIds":["e1"]},{"text":"Column 8 of the classification list shows to which risk installations art. 33bis applies and which of the two dates of § 2 applies (VLAREBO art. 21, last paragraph); the letter S marks them (VLAREM II annex 1, legend).","evidenceIds":["e5","e8"]},{"text":"The investigation is carried out under the direction of a soil remediation expert following the standard procedure; an investigation that does not follow it does not count as an exploratory soil investigation (art. 28, § 2).","evidenceIds":["e4"]}],"exceptions":[{"text":"No new exploratory investigation is carried out for the duty of § 2 if one was already carried out on the land in the past in connection with the operation of the risk installation (VLAREBO art. 64, § 3, version from 23 January 2025).","evidenceIds":["e7"]},{"text":"VLAREBO art. 21, second paragraph, lists installations that are not regarded as risk installations: closed before 11 February 1946; temporary; mobile or movable; use of waste for a functional hard surface on existing soil; installations within soil remediation works covered by the certificate of conformity.","evidenceIds":["e6"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e13"]}],"timing":[{"text":"Before 7 January 2014 (legend S, 2°): the permit application was filed and the installation was in use before 20 September 2013, or the application was filed after 6 January 2013 and before 20 September 2013 and the installation came into use on or after 20 September 2013.","evidenceIds":["e2","e9"]},{"text":"Before 7 July 2015 instead, for an installation of legend S, 2°, classified under one of the rubrics listed there: a) 2.4.1 and 2.4.2 (for activities not under 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) and c) and 2.3.10, as valid before 20 September 2013); b) 2.4.3.a), iii) to v); c) 2.4.3.b); d) 2.4.5; e) 2.4.6; f) 3.6.7; g) 19.4.4°; h) 20.1.3.b); i) 5.5 and j) 7.11, both for production by biological conversion; k) 43.3.2° for a rated thermal input of 50 MW or more.","evidenceIds":["e2","e9"]},{"text":"Legend S, 3°, gives no calendar date for an installation whose permit application was filed before 7 January 2013 and that was not yet in use on 20 September 2013: before it is taken into use.","evidenceIds":["e10"]},{"text":"What the text still says today: not meeting art. 33bis, § 2, is listed as an infringement (inbreuk) in art. 20 of the annex to the Flemish enforcement decree of 23 May 2025, in the version from 1 April 2026.","evidenceIds":["e11","e12"]}],"limitations":["Historical deadline: it concerned installations whose operation had started without the § 1 investigation, and both dates by which the investigation had to be done and reported lie in the past (7 January 2014 and 7 July 2015). Installations that start today fall under § 1 (investigation and report before the environmental permit application), which is a separate, current duty not recorded here.","Art. 33bis itself is not repealed: the archived version from 23 February 2017 is open-ended. The earlier versions, under which the two dates ran, were not archived separately, so the wording that applied in 2014 and 2015 was not verified.","The text does not say that the duty lapsed for an operator who missed the date; the listing as an infringement suggests that it can still be held against that operator. Whether a missed duty can still be enforced, limitation periods and the transitional law of the enforcement decree were not checked (UNKNOWN).","UNKNOWN: whether legend S, 3°, implements § 2 or § 1. The legend also refers to art. 17 of the decree of 25 May 2012, which is not archived.","The legend is quoted from the VLAREM II annex 1 version from 3 November 2026; the legend as it stood in 2014 and 2015 was not read. The dates in it match § 2.","The S mark of a given rubric was not checked row by row. Retain for historical retrieval and for checking an old permit file; do not create a new task from it.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-f68e7c65-897a-44e8-bf24-25ed338deaf6","evidenceIds":["e8"],"note":"The column 8 legend of VLAREM II annex 1, which explains the letter S."}],"lifecycle":{"state":"HISTORICAL","reason":"Both dates that art. 33bis, § 2, sets for this one-off investigation (7 January 2014 and 7 July 2015) have passed. The article is not repealed and is still listed as a possible infringement; new operations fall under art. 33bis, § 1."}}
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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-soil-decree-2006 p-c384dca2577112959bf4efd0 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7bed7147-3702-41f0-a591-856b1eae7865, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 4. Voorzorgsmaatregelen worden uitgevoerd onder leiding van een bodemsaneringsdeskundige.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7bed7147-3702-41f0-a591-856b1eae7865, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7bed7147-3702-41f0-a591-856b1eae7865, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-7bed7147-3702-41f0-a591-856b1eae7865, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 2. ...
```

### flemish-soil-decree-2006 p-4354cc07d9f506ab2132af49 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 5. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 3 beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-afbbbca6a379b2bcccfa9445 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht.
```

### flemish-soil-decree-2006 p-7e9c803f27d5726fe378b9f5 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek.
De vrijstelling van de bodemonderzoeksverplichting, vermeld in artikel 31, §1 en §2, die de eigenaar of de verwerver krachtens artikel 31, §3 of §4, heeft verkregen, vervalt van rechtswege voor de betrokken eigenaar of verwerver bij vast- stelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken eigenaar of verwerver van rechtswege de verplichting om het oriënterend bodemonderzoek uit te voeren binnen de door OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-60b98cefc002b168be51130b (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-9ac023e6425904203235d8f3 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld, gelden, in afwijking van artikel 4.4.3, 4.4.5, §2, artikel 4.4.7, 4.4.9 en 4.5.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, de bepalingen, vastgesteld bij en krachtens dit decreet, en zijn artikel 4.3.3, §5 en §6, artikel 4.3.6, §1, en artikel 4.4.3, §6, van het voormelde decreet van overeenkomstige toepassing, met dien verstande dat "initiatiefnemer" gelezen moet worden als "de persoon die tot bodemsanering overgaat".
```

### flemish-soil-decree-2006 p-406a0ecbb067e42a2119058e (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-ef0a1ff512405e9cbd4fc1c5 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-50367b1c1969f5df9732e841 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 1. Op grond van de beslissing van de OVAM tot ambtshalve uitvoering krachtens de bepalingen van dit decreet, heeft de OVAM tot zekerheid van de voldoening van de kosten van de ambtshalve uitvoering ervan een algemeen voorrecht op alle roerende goederen van de personen, vermeld in artikel 160, en kan ze een wettelijke hypotheek nemen op al de daarvoor vatbare en in het Vlaamse Gewest gelegen of geregistreerde goederen van deze personen. Hetzelfde geldt als de OVAM van rechtswege een siteonderzoek uitvoert met toepassing van artikel 141.
```

### flemish-soil-decree-2006 p-f02d650f177625ccc07565eb (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 5. Artikel XX.113, tweede lid, van het Wetboek van economisch recht is niet van toepassing op de wettelijke hypotheek inzake de verschuldigde kosten van de ambtshalve uitvoering krachtens de bepalingen van dit decreet, waarvoor een beslissing door de OVAM genomen werd en waarvan de betekening aan de personen, vermeld in artikel 160, is gedaan voor het vonnis van faillietverklaring.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
```

### flemish-soil-decree-2006 p-d96ad39b76af3009d5e3c281 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1.
```

### flemish-soil-decree-2006 p-c5803b5221c7ce3804a8e1e8 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-aaa729f70ffdbec0071a2e19 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd.
```

### flemish-soil-decree-2006 p-0ebf46cecadaf3691d40b3e8 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen.
Zij voegen bij deze melding de volgende documenten :
1° het verslag van oriënterend en beschrijvend bodemonderzoek of het verslag van beschrijvend bodemonderzoek, voor zover de OVAM daarvan nog niet in het bezit is;
2° een kostenraming van de bodemsanering en de eventuele nazorg, opgemaakt door een bodemsa-neringsdeskundige;
3° ...
```

### flemish-soil-decree-2006 p-935153af3461d9e9d7bda7d5 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.
Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen.
```

### flemish-soil-decree-2006 p-d76d07c7466737d8f38e671d (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 4. Als uit het verslag van beschrijvend bodemonderzoek, uit het verslag van oriënterend en beschrijvend bodemonderzoek of uit het grondeninformatieregis-ter blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :
1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;
2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de bodemsanering en de eventuele nazorg uit te voeren, moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 1°.
```

### flemish-soil-decree-2006 p-8881315440d742f4bfe95c7a (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
Als de doelstellingen van de maatregelen, vermeld in artikel 82sexies, worden bereikt, levert de OVAM een eindverklaring af waarin de resultaten van de uitgevoerde maatregelen worden vastgesteld. De OVAM bezorgt de eindverklaring aan de aanvrager en het Fonds.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-d6a9228aef82a386affbb111 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-6b8e210b7f4525e4e4c4908b (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
De OVAM en het Fonds maken praktische afspraken over de uitwisseling van informatie verkregen in het kader van de uitvoering van de bepalingen van deze afdeling.
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074, lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (context by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-3baf4efa-0f86-4df1-a141-dfb7ce05c074)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-soil-decree-2006 p-f247e1779c97bf6574f7acfd (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 5. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan richtwaarden voor de bodemkwaliteit kan worden getoetst, wordt het saneringsdoel, vermeld in artikel 21, § 1, gehanteerd. De bepalingen van § 4 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-e275cfbb905878e7f39d649c (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 6. De selectie van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, gebeurt onafhankelijk van de financiële draagkracht van de saneringsplichtige. De Vlaamse Regering kan bepalen met welke elementen in concreto rekening moet worden gehouden bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen.
```

### flemish-soil-decree-2006 p-b6901bd5a748ba38dd8bdf1d (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 1. Bodemsanering is er bij historische bodemverontreiniging op gericht om te vermijden dat de bodemkwaliteit een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
Ingeval de grond in het kader van een voorlopig vastgesteld ontwerp van plan van aanleg, ruimtelijk uitvoeringsplan of projectbesluit een andere bestemming krijgt, wordt de bodemsanering er op gericht te vermijden dat de bodemkwaliteit een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu binnen deze toekomstige bestemming.
```

### flemish-soil-decree-2006 p-cfc966c107c479403edefab8 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren.
```

### flemish-soil-decree-2006 p-d52ebd4676ffa99bbb35f11c (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 2. Als het wegens de kenmerken van de bodemverontreiniging of van de verontreinigde gronden niet mogelijk is de richtwaarden voor de bodemkwaliteit te realiseren door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, wordt de bodemsanering er minstens op gericht een betere bodemkwaliteit te verwezenlijken dan bepaald door de toepasselijke bodemsaneringsnormen.
Ingeval de grond in het kader van een voorlopig vastgesteld ontwerp van plan van aanleg, ruimtelijk uitvoeringsplan of projectbesluit een bestemming krijgt waarvoor strengere bodemsaneringsnormen gelden, worden de strengere bodemsaneringsnormen als saneringsdoel gehanteerd.
```

### flemish-soil-decree-2006 p-d3cfa16dedc9829cc8fc3012 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 3. Als het wegens de kenmerken van de bodemverontreiniging of van de verontreinigde gronden niet mogelijk is de bodemkwaliteit, vermeld in § 1 en § 2, te verwezenlijken door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, dan geldt het saneringsdoel, vermeld in artikel 21, § 1.
```

### flemish-soil-decree-2006 p-4f8093801139fcdb6c77ed66 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 4. Als het niet mogelijk is de bodemkwaliteit, vermeld in § 1 tot en met § 3, te verwezenlijken door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, worden zo nodig gebruiksbeperkingen opgelegd.
```

### flemish-soil-decree-2006 p-c8d4b2b5bf76c70a4f17ed82 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 2. Als het niet mogelijk is de bodemkwaliteit, vermeld in § 1, te verwezenlijken door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, worden zo nodig gebruiksbeperkingen opgelegd.
```

### flemish-soil-decree-2006 p-0fffab56f6c8758982a5c02b (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 3. De bepalingen van artikel 10, § 6, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-6e2f784662346b38d79d865a (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
Onverminderd de bevoegdheden van de toezichthoudende ambtenaren krachtens andere wetten of decreten, kan de Vlaamse Regering de OVAM belasten om ambtshalve een waterbodemonderzoek uit te voeren.
```

### flemish-soil-decree-2006 p-a700792ba55658b28121cc80 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De bepalingen van artikel 21 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-01f355ff9393b8252cab1019 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De bepalingen van artikel 23 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-bacf8683910d5749eca62bf4 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.
Onder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging.
```

### flemish-soil-decree-2006 p-16cb955802ca20b7ae2d7d5b (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De kwalificatie als vermengde bodemverontreiniging heeft van rechtswege tot gevolg dat de personen die met toepassing van artikel 9 en 11 saneringsplichtig zijn of met toepassing van artikel 19 en 22 saneringsplichtig werden gesteld, de verplichting hebben om gezamenlijk een beschrijvend bodemonderzoek of bodemsanering voor de vermengde bodemverontreiniging uit te voeren.
Op voorwaarde dat de saneringsplichtige personen akkoord gaan, kan de OVAM overgaan tot uitvoering van het beschrijvend bodemonderzoek of de bodemsanering voor de vermengde bodemverontreiniging. Dat gebeurt op kosten van de saneringsplichtige personen overeenkomstig de verdeelsleutel, vastgesteld met toepassing van artikel 27quater.
```

### flemish-soil-decree-2006 p-e534a73a551ea978e1634366 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De vaststelling als site heeft van rechtswege tot gevolg dat de OVAM een siteonderzoek uitvoert.
Met behoud van de toepassing van het eerste lid kan een andere persoon dan de OVAM beslissen om het siteonderzoek vrijwillig uit te voeren.
Het siteonderzoek wordt uitgevoerd binnen de termijn die in het sitebesluit is vastgelegd.
```

### flemish-soil-decree-2006 p-292473e84b99ea6b00d6bbdc (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De bepalingen van artikel 9 tot en met 27quinquies, artikel 47 tot en met 68 en artikel 92 zijn van overeenkomstige toepassing op bodemsanering op siteniveau.
```

### flemish-soil-decree-2006 p-d6126be75542f236d9435a1b (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De toepassing van dit hoofdstuk heeft geen schorsend effect op de toepassing van de bepalingen van dit decreet op een grond die deel uitmaakt van een site, behalve in geval van een uitdrukkelijk andersluidende beslissing van de OVAM. De OVAM garandeert zo nodig een optimale coördinatie.
Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1.
```

### flemish-vlarebo-2007 p-4904b2337effea02cafe27ec (context by lk-7bed7147-3702-41f0-a591-856b1eae7865, lk-a0ae05a4-3e08-43e0-bfdf-96884e75f12f)

```text
De minister bepaalt welke kennisgevingen, meldingen, verzendingen en procedures in het kader van het Bodemdecreet en dit besluit digitaal kunnen worden gedaan of verlopen conform de regels die hij vaststelt.
```

### flemish-vlarebo-2007 p-db81d485ae02e4900589b970 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :
1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) de mate waarin de decretale doelstellingen behaald worden;
b) de totale vuilvrachtvermindering;
c) de rechtstreekse emissie naar andere milieucompartimenten;
d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;
2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) het verbruik van grondstoffen en gerecycleerde materialen;
b) de productie van niet-herbruikbaar afval tijdens de sanering;
3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :
a) de mogelijke hinder voor de omgeving tijdens de sanering;
b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;
c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;
d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging.
```

### flemish-vlarebo-2007 p-a8969f1c5ffec58f557c8391 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :
1° het tijdstip van de verwerving;
2° vermeldingen of aanwijzingen in de aankoopakte;
3° de hoedanigheid van de eigenaar;
4° de ervaring of beroepskennis van de eigenaar;
5° de aard, de zintuiglijke waarneembaarheid of de algemene bekendheid van de bodemverontreiniging;
6° de aard van de inrichting die aanleiding heeft gegeven tot de bodemverontreiniging;
7° de toestand van en de voorkennis over de verontreinigde grond;
8° beschikbare documenten met betrekking tot de verontreinigde grond;
9° de verwerving van de verontreinigde risicogrond zonder oriënterend bodemonderzoek op grond van artikel 102, § 1, derde lid, van het Bodemdecreet.
```

### flemish-soil-decree-2006 p-d53e42076a1d438d43add331 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De saneringsplichtige, vermeld in artikel 11, voert het beschrijvend bodemonderzoek of de bodemsanering uit op eigen kosten.
De saneringsplichtige kan de kosten van het beschrijvend bodemonderzoek of de bodemsanering verhalen op de persoon die overeenkomstig artikel 16 aansprakelijk is en kan van deze saneringsaanspra-kelijke een voorschot vorderen of eisen dat hij een financiële zekerheid stelt.
```

### flemish-soil-decree-2006 p-d5d5f6767db0f72258535099 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 1. De saneringsplichtige, vermeld in artikel 11, die onvoldoende vermogen heeft om de bodemsanering te (pre)financieren, kan bij de Vlaamse Regering een gemotiveerde aanvraag tot toekenning van een draagkrachtregeling indienen. De draagkrachtregeling heeft tot doel de financieringslasten in de tijd te spreiden.
De Vlaamse Regering beslist over de toekenning van een draagkrachtregeling binnen een termijn van negentig dagen na de ontvangst van de ontvankelijke aanvraag.
```

### flemish-soil-decree-2006 p-54076ee7e52792b8470f7af2 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
§ 2. De Vlaamse Regering stelt nadere regelen vast betreffende de procedure tot aanvraag en de voorwaarden tot toekenning van een draagkrachtregeling.
```

### flemish-soil-decree-2006 p-b898e97265c8694de3e620e7 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De bepalingen van dit decreet doen geen afbreuk aan de andere rechten, die de personen die kosten maakten of schade leden als vermeld in artikel 16, § 1, hebben tegen de veroorzaker of tegen andere personen.
```

### flemish-soil-decree-2006 p-b87cdec89e56e0a08bd82462 (cited by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
De bepalingen van artikel 13 tot en met 15 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-1a4a912de91de26c4547b4e0 (context by lk-7bed7147-3702-41f0-a591-856b1eae7865)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond.
```

### flemish-soil-decree-2006 p-c906e22c66b096a7057ac557 (cited by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
§ 1. Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd.
Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend.
```

### flemish-soil-decree-2006 p-f0216ae822f6264ce3f2c042 (cited by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
§ 2. Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in § 1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd.
De Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015.
```

### flemish-soil-decree-2006 p-79cbabc71f7ce2357734b776 (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
Als de bodemsaneringswerken handelingen, inrichtingen of activiteiten omvatten die meldings- of vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of krachtens titel IV, hoofdstuk II, van de Vlaamse Codex Ruimtelijke Ordening, geldt het conformiteitsattest als meldingsakte of omgevingsvergunning.
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-78dea8af94d7194f806eee93 (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
§ 1. Een oriënterend bodemonderzoek heeft tot doel uit te maken of er duidelijke aanwijzingen zijn voor de aanwezigheid van bodemverontreiniging.
```

### flemish-soil-decree-2006 p-b5a7c1f8237100c416522709 (cited by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
§ 2. Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
Een bodemonderzoek dat niet is uitgevoerd conform de standaardprocedure, vermeld in het eerste lid, wordt niet beschouwd als een oriënterend bodemonderzoek
```

### flemish-soil-decree-2006 p-757c06bebab98b46a7829818 (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
...
```

### flemish-vlarebo-2007 p-626b95a9c550efcb30e39df0 (cited by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd.
```

### flemish-vlarebo-2007 p-2ca687835df7a3441098758f (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend.
In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :
1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;
2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving.
Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fd4ca2af4ac1970ea2f18046 (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-db6d0e8851735a3e420a925f (cited by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-aa84c399daee66f600d4e69c (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-46b5c172e1d82971fde71f49 (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
ART 19. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 26 maart 2004 houdende regels tot uitvoering van het oppervlaktedelfstoffendecreet, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14, § 2, tweede zin | De nieuwe vergunninghouder stelt het departement hiervan per beveiligde zending in kennis.
15, § 3, eerste lid | Indien de vergunninghouder een tijdelijke opslag van de uit zijn onderzoeksareaal gewonnen oppervlaktedelfstoffen voorziet op een perceel dat geen deel uitmaakt van de aanvraag, dient hij het departement daarvan schriftelijk en voorafgaandelijk op de hoogte te brengen, met opgave van de referenties van dit perceel. Dit geldt zowel voor percelen gelegen binnen als buiten het ontginningsgebied.
24 | Uiterlijk op 31 maart na elk volledig kalenderjaar vanaf de start van de vergunningstermijn bezorgt de vergunninghouder aan het departement een voortgangsrapport over de exploitatie en de eindafwerking in het voorbije kalenderjaar, in de vorm van een digitale zending in een geschikt uitwisselingsformaat, vastgesteld door het departement. Bij wijze van uitzondering heeft het eerste basisvoortgangsrapport betrekking op de periode vanaf de aanvang van de ontginning tot en met het einde van het eerste volledige kalenderjaar dat binnen de vergunningstermijn valt. De verplichting om jaarlijks een voortgangsrapport te bezorgen aan het departement, eindigt met een laatste basisvoortgangsrapport wanneer de eindafwerking volledig gerealiseerd is. Na een eerste basisvoortgangsrapport kunnen de daaropvolgende jaarlijkse voortgangsrapporten zich beperken tot het aanleveren van de gegevens die wijzigingen inhouden ten opzichte van de vorige voortgangsrapporten. Ook ingeval er in het voorbije kalenderjaar geen enkele wijziging is opgetreden, wordt dit aan het departement gemeld. In elk geval wordt om de vijf jaar een geactualiseerd basisvoortgangsrapport aan het departement bezorgd. Het basisvoortgangsrapport bevat minstens de volgende gegevens: 1° de stand van zaken betreffende de ontginning die bestaat uit een situeringsplan en een opgave van de ontgonnen hoeveelheden, eventueel opgesplitst in de verschillende soorten delfstoffen, en de gerealiseerde dieptes; 2° een digitaal grafisch opmetingsbestand, gerefereerd in het Lambert BD72-stelsel en de Tweede Algemene Waterpassing (TAW). Daarin zijn de volgende gegevens opgenomen: a) kadastrale gegevens; b) grens van de vergunning; c) situering van alle gebouwen; d) situering van de toegangswegen en uitbatingswegen; e) aanduiding van grachten, beken en andere waterlopen; f) aanduiding van de ontginningsfronten; g) voldoende hoogtepeilen van het maaiveld; h) voldoende hoogtepeilen van het oorspronkelijke reliëf binnen de vergunning, voor het gedeelte van de vergunning waar de ontginning aangevat wordt na 1 januari 2018; i) in geval van droge ontginning: voldoende hoogtepeilen langs taluds en ontginningsfronten; j) in geval van natte ontginning: voldoende peilpunten van de baggerzones; k) voldoende hoogtepeilen of voldoende peilpunten van de gerealiseerde opvullingen en de definitieve eindafwerking; l) aanduiding van waterplassen, slibbekkens en andere bekkens; m) aanduiding, met behulp van inkleuring of arcering, van de delen die niet in ontginning zijn of die onaangeroerd zijn, de delen die in ontginning, inclusief afgedekt, zijn, en de delen die hun eindafwerking gekregen hebben; n) aanduiding van de referentiepunten voor de opeenvolgende metingen; 3° een tabel met een bondige beschrijving van de referentiepunten, onder meer piket, grenspaal, merkteken en hoek van het gebouw, samen met de respectieve coördinaten in Lambert BD72/TAW; 4° de grondbalans met de geraamde hoeveelheden teelaarde en overige dekgronden, de werkelijk gerealiseerde depots, de hergebruikte teelaarde, dekgronden en tussenlagen in het kader van de eindafwerking of de nabestemming en de nog te reserveren teelaarde, dekgronden en tussenlagen; 5° een plan met de zonering en fasering van de ontginning en met vermelding van de oppervlakten van de verschillende zones; 6° de stand van zaken betreffende de realisatie van de eindafwerking, met opgave van de percelen of delen van percelen waarvan de eindafwerking is gerealiseerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-17ee056513ada598990056a9 (cited by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674; excerpt; retrieve the complete passage with source.passages)

```text
ART 20. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
27, §1, eerste lid | Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
28, §2, eerste lid | Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
29 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risicogrond.
30 | In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd: 1° in dat privatieve deel is of was een risico-inrichting gevestigd; 2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel. Het oriënterend bodemonderzoek wordt uitgevoerd o
[... 1737 characters]
et oriënterend bodemonderzoek moet worden uitgevoerd en het verslag er­van bij de OVAM worden ingediend voor het volgende tijdstip: 1° voor de risicogronden, vermeld in paragraaf 1, 1°: vóór 31 januari 2027; 2° voor de risicogronden, vermeld in paragraaf 1, 2°: a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter ‘B’: vóór 31 december 2021; b) als het gaat om een risico-inrichting met kenletter ‘A’, meerdere risico-inrichtingen met allemaal kenletter ‘A’ of meerdere risico-inrichtingen waarvan minstens één met kenletter ‘A’ en geen enkele met kenletter ‘B’: vóór 31 december 2023; c) als het gaat om een risico-inrichting met kenletter ‘O’ of meerdere risico-inrichtingen met allemaal kenletter ‘O’: vóór 31 januari 2027.
32 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de exploitant naar aanleiding van de sluiting van een risico-inrichting.
33bis, §1 | Naar aanleiding van de aanvang van de exploitatie van de door de Vlaamse Regering aangewezen risico-inrichtingen die vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt op initiatief en op kosten van de exploitant een oriënterend bodemonderzoek uitgevoerd. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan wordt aan de OVAM bezorgd vóór de omgevingsvergunningsaanvraag voor de exploitatie van de risico-inrichting bij de vergunningverlenende overheid wordt ingediend.
33bis, §2 | Voor de risico-inrichtingen, vermeld in paragraaf 1, waarvoor op het moment van de aanvang van de exploitatie de onderzoeksplicht, vermeld in §1, niet van toepassing was, wordt op initiatief en op kosten van de exploitant eenmalig een oriënterend bodemonderzoek uitgevoerd. De Vlaamse Regering bepaalt voor welke van die risico-inrichtingen het oriënterend bodemonderzoek wordt uitgevoerd en het verslag daarvan aan de OVAM wordt bezorgd vóór 7 januari 2014, en voor welke van die risico-inrichtingen die verplichtingen worden uitgevoerd vóór 7 juli 2015.
34 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
35, eerste lid | Als de OVAM van oordeel is dat er aanwijzingen zijn voor een ernstige bodemverontreiniging op een grond, kan ze de personen, vermeld in artikel 11 of 22, de verplichting opleggen om binnen een bepaalde termijn een oriënterend bodemonderzoek op de grond uit te voeren en het verslag ervan aan haar te bezorgen.
38, §2, eerste lid | Een beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het beschrijvend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
44, tweede lid | Een oriënterend en beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van oriënterend en beschrijvend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
47, §2 | Een bodemsaneringsproject wordt opgesteld onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek 
[... 589 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1afd1036620cb13d9ec93f34 (context by lk-8a13f9bc-64e2-446d-992d-26cb0d5a7674)

```text
69, §2 | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat bodemverontreiniging een onmiddellijk gevaar vormt en veiligheidsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
70, §2, eerste volzin | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat voorzorgsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
78, tweede volzin | Het evaluatierapport wordt aan de bevoegde overheid en de OVAM overgemaakt.
96 | “Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht: 1° het opmaken van een algemeen bodempreventieplan; 2° het stimuleren en optimaliseren van onderzoeks- en saneringsconcepten; 3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, §1.
97, §2, eerste twee volzinnen | De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform §1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig §1.
101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
101, §2 | De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
101, §3, eerste volzin | In alle akten betreffende de overdracht van gronden neemt de instrumenterende ambtenaar de verklaring van de overdrager of desgevallend de gemandateerde op dat de verwerver voor het sluiten van de overeenkomst op de hoogte is gebracht van de inhoud van het bodemattest.
101, §3, tweede volzin | De instrumenterende ambtenaar neemt tevens de inhoud van het bodemattest in de akte op.
102, §1, eerste lid, tweede lid, eerste zin | Risicogronden kunnen slechts overgedragen worden als er vooraf een oriënterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd. In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek.
102, §2 | Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
117 | In de akte houdende overdracht van de gronden vermeldt de instrumenterende ambtenaar dat de bepalingen van afdeling II werden toegepast.
122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1.
123, §1 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
124, §1 | De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
125, §3 | Een waterbodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure vastgesteld door de Vlaamse Regering. Bij ontstentenis van dergelijke standaardprocedure wordt het waterbodemonderzoek uitgevoerd volgens een code van goede praktijk.
142, tweede lid | Een siteonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 44, tweede lid, voor de bodem verontreinigende activiteit waarvoor de site is vastgesteld. Bij gebrek aan een dergelijke standaardprocedure wordt het siteonderzoek uitgevoerd volgens een code van goede praktijk. Een verslag van siteonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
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

