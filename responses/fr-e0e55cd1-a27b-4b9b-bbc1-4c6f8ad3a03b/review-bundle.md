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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 }
]
```

## lk-074fa834-efef-4f51-ada5-749c9b279c7e

- inputSha256: `056420c0bf9e3674aa8a2fc8ef44d1a50dbc7c443c000973297f2d30f9ee14e7`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-efc534bfca2b33939fbe954b (context), flemish-permit-free-acts-decree-2010-07-16/p-0887e8391b47c67ebce7d3c6 (cited), flemish-permit-free-acts-decree-2010-07-16/p-b71a12493a95ced571d2f1a6 (context), flemish-permit-free-acts-decree-2010-07-16/p-a1b569eaf483168d9cd65c91 (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (cited), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-a6815242aed29e097b6ef95e (context), flemish-permit-free-acts-decree-2010-07-16-codex/p-19f86fb107ea7c7278daba5d (cited), flemish-permit-free-acts-decree-2010-07-16-codex/p-dcc034b5d162d9f38fb70cb8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-074fa834-efef-4f51-ada5-749c9b279c7e","kind":"exception","title":"Permit-free acts decree art. 13.2, first paragraph (Justel text updated to 26 November 2026): no environmental permit for urban-development acts is needed for the complete demolition of free-standing structures or constructions if all four requirements are met: they are not small elements of value for the living environment or local identity (fountains, wayside chapels, enclosure walls, bake houses, ice cellars and the like); not buildings or constructions in the established inventory of architectural heritage or in areas designated on the regional plans or in comparable urban-development prescriptions as of cultural, historical or aesthetic value; not the demolition of non-residential buildings with a total building volume greater than 1,000 m³ or of mainly residential buildings greater than 5,000 m³, single-family houses being excepted from this volume limit only; and not demolition in the context of infrastructure works with a volume greater than 250 m³","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :"},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;"},{"id":"e3","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;"},{"id":"e4","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4\n[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4"},{"id":"e5","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>\n(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e6","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-413f6dff82de3eb96e2d2524","quote":"van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-0887e8391b47c67ebce7d3c6","quote":"(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16-codex","passageId":"p-19f86fb107ea7c7278daba5d","versionId":"1512654","versionStart":"2024-08-24","quote":"2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed"}],"actor":{"text":"Demolition contractor and the owner ordering the demolition.","evidenceIds":["e1"]},"action":{"text":"May completely demolish free-standing structures or constructions without an environmental permit for urban-development acts, if all four requirements are met.","evidenceIds":["e1"]},"conditions":[{"text":"Complete demolition (volledige afbraak) of a free-standing (vrijstaand) structure or construction; partial demolition is not covered by this paragraph. All four requirements (the exceptions below) must be met.","evidenceIds":["e1"]},{"text":"Art. 1.6, second paragraph: the decree applies to urban-development acts concerning demolition in chapter 13 also where the acts lie in the watercourse strips that art. 1.6, first paragraph, otherwise excludes.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not for small elements of value for the living environment or local identity (fountains, kiosks, pumps, crosses, wayside chapels, enclosure walls, bake houses and similar).","evidenceIds":["e2"]},{"text":"Not for buildings or constructions in the established inventory of architectural heritage, or in areas designated on the regional plans or in comparable urban-development prescriptions as of cultural, historical or aesthetic value.","evidenceIds":["e3"]},{"text":"Not for demolition of non-residential buildings with a total building volume greater than 1,000 m³ or of mainly residential buildings greater than 5,000 m³ (the 5,000 m³ limit does not apply to single-family houses; the other requirements still do), nor for demolition in the context of infrastructure works with a volume greater than 250 m³.","evidenceIds":["e4"]}],"timing":[{"text":"Requirements 3° and 4° in their current wording since 1 January 2023; the exclusion of areas designated on the regional plans or in comparable prescriptions in 2° since 24 August 2024.","evidenceIds":["e5"]},{"text":"The reference in 2° to art. 4.1.1 of the Immovable Heritage Decree of 12 July 2013 has an undetermined entry into force in the Justel footnote (BVR 2014-01-17/15, art. 11); the Codex version of art. 13.2 from 24 August 2024, without an end date, contains it.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Greater than 1,000 m³ for non-residential buildings; greater than 5,000 m³ for mainly residential buildings other than single-family houses; greater than 250 m³ for demolition in infrastructure works (the text excludes only volumes greater than these values).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. The archived Codex consolidation (flemish-permit-free-acts-decree-2010-07-16-codex) shows art. 13.2 only in its version from 24 August 2024, without an end date, with the same wording of the first paragraph (p-19f86fb107ea7c7278daba5d, e8); the Justel footnotes of art. 13.2 end with BVR 2024-06-07/26 (in force 24 August 2024), and the Justel list of amending acts names the decrees of 6 February 2026, 10 July 2026 and 16 October 2026 as amending other articles, not art. 13.2 (p-d9939fc293e447dd3ba1e66c). The archived amending decrees of 6 February 2026 (flemish-permit-free-acts-amendment-decree-2026-02-06) and 10 July 2026 (flemish-permit-free-acts-architect-amendment-decree-2026-07-10) do not amend art. 13.2 or art. 1.6, and chapter 7 (art. 34) of the archived decree of 16 October 2026 (flemish-environment-technical-amending-decree-2026-10-16) only inserts art. 12/1.6 in this decree. The Official Gazette texts were not read.","Whether a building is 'free-standing' (vrijstaand) was not researched. Art. 13.2, first paragraph, was also amended from 1 January 2016 ('vastgesteld') and 23 February 2017 (environmental permit for urban-development acts); those footnotes are in the same passage.","Justel footnote (1) of art. 13.2 (e7) gives the entry into force of the bracketed reference to art. 4.1.1 of the Immovable Heritage Decree of 12 July 2013 in requirement 2°, inserted by BVR 2014-01-17/15, art. 11, as 'onbepaald' (undetermined). The archived Codex consolidation shows art. 13.2 in its version from 24 August 2024, without an end date, with that reference in the text (e8). The commencement provisions of BVR 2014-01-17/15 were not read; the exact legal basis of the inventory cited in 2° is therefore not verified, while the exclusion of buildings in the established inventory of architectural heritage is not affected in substance.","A demolition can still require other steps not researched here: asbestos inventory and removal rules, a demolition-waste management plan or tracking (Materials Decree, VLAREMA), a notification of works to the social-security services, archaeology and road-occupation permits. This exemption from the urban-development permit is not a permission under heritage, waste or asbestos rules.","Art. 1.6, first paragraph, makes the decree inapplicable to acts wholly or partly in the five-metre strip along classified watercourses or their bed, the easement zone along ditches of general interest or a delimited bank zone; its second paragraph (inserted from 1 January 2023, amended from 1 January 2025) makes the decree applicable in derogation to urban-development acts concerning demolition in chapter 13, so this chapter 13 exemption is not excluded in those strips (p-413f6dff82de3eb96e2d2524).","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","Demolishing or removing installations or constructions that fall under the decree (art. 13.1) is in lk-157f3d82-019d-4e3e-af49-f944c8683f3c; the demolition of pavements (art. 13.2, second paragraph), with its own condition only, is in lk-0bff45f5-37b0-44f5-9420-81454ef21e62.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7c49be52-b2ac-41c1-a4ea-802e398bcdc5","evidenceIds":["e1"],"note":"Atomic successor of the compound chapter 13 demolition record: art. 13.2, first paragraph."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000111

- inputSha256: `94552f1aaa826bf66cfe74ebba02feb7794d374625c7aa87259ae72b6745499f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a693cadb98dce66e578bebec (context), flemish-vlarebo-2007/p-b980c61055345a82d1d2f1a3 (cited), flemish-vlarebo-2007/p-53228315dbd0623d232b9063 (context), flemish-vlarebo-2007/p-2bce739d5710eaf5a8053cb7 (context), flemish-vlarebo-2007/p-a039d9ba1058e8421fee64fa (cited), flemish-vlarebo-2007/p-f7173ed1d6489edd21ff4997 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-b87cdec89e56e0a08bd82462 (context), flemish-soil-decree-2006/p-1a4a912de91de26c4547b4e0 (cited), flemish-soil-decree-2006/p-2f68074c5652d1ca3cea9755 (context), flemish-soil-decree-2006/p-4fdadd023277946bea214c77 (context), flemish-soil-decree-2006/p-d02055c93e3680c213b808b5 (cited), flemish-soil-decree-2006/p-e033ae280449003aa490cc21 (cited), flemish-soil-decree-2006/p-00f837685556155237967b0f (context), flemish-soil-decree-2006/p-588b4b5b6e80eff19d825e68 (context), flemish-soil-decree-2006/p-409966f54ae2115b642d6c8b (cited), flemish-soil-decree-2006/p-1bf364c815944e0491f4cc2e (context), ovam-vlarem-i-annex1-2015-05-31/p-4966a958eee4a00e58a0adf7 (context), ovam-vlarem-i-annex1-2015-05-31/p-4c0298685057ec030ad75702 (cited), ovam-vlarem-i-annex1-2015-05-31/p-71d240da14eceee4bc5c2df5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000111","kind":"threshold","title":"VLAREBO Annex I, rubric 20.3.2 a): installations that produce or convert asbestos products, with industrial activities using asbestos, begun before 1 June 2015, are soil investigation category A up to and including 200 kW and category B above 200 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b980c61055345a82d1d2f1a3","versionId":"1540441","versionStart":"2016-02-01","quote":"20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1° tot en met 200 kW A\n2° meer dan 200 kW B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a039d9ba1058e8421fee64fa","versionId":"1356683","versionStart":"2019-04-01","quote":"20.3.2.\nInrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)\na)\nindustriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:\n1°\ntot en met 200 kW\nA\n2°\nmeer dan 200 kW\nB"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-1a4a912de91de26c4547b4e0","versionId":"1083008","versionStart":"2008-06-01","quote":"Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-d02055c93e3680c213b808b5","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-e033ae280449003aa490cc21","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-409966f54ae2115b642d6c8b","versionId":"1248661","versionStart":"2015-01-01","quote":"§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-4c0298685057ec030ad75702","quote":"20.3.2. Inrichtingen voor productie en\nomzetting van asbestproducten\n(zie ook rubriek 30.6)\na) industriële activiteiten waarbij\nasbest wordt gebruikt, met\neen geïnstalleerde totale\ndrijfkracht van:"}],"actor":{"text":"The operator of a risk installation for the production and conversion of asbestos products, for industrial activities in which asbestos is used (Annex I, heading of rubric 20.3.2 and point a).","evidenceIds":["e1","e2","e11","e12"]},"action":{"text":"Must have an exploratory soil investigation carried out at its own cost, first at the time set by its category and then periodically: every twenty years in category A and every ten years in category B. The operator must also have one carried out when the installation closes.","evidenceIds":["e1","e2","e7","e8","e11","e12","e15"]},"conditions":[{"text":"Operation of the installation began before 1 June 2015. Only then does the list in Annex I apply (art. 21, first paragraph, 1°).","evidenceIds":["e3","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of art. 5.2.1, § 1, of the decree of 5 April 1995 applies instead (art. 21, first paragraph, 2°). This record says nothing about those installations.","evidenceIds":["e4"]},{"text":"The rubric number is only indicative; a later change of the VLAREM I list does not affect the duties (Annex I, footnote 1).","evidenceIds":["e9"]}],"exceptions":[{"text":"These are not risk installations (art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations and activities; the use of waste for a functional hardened surface on top of existing soil, if the waste is clearly distinguishable from the soil; and installations for soil remediation works whose certificate of conformity counts as a notification or environmental permit.","evidenceIds":["e5"]},{"text":"The explanations, remarks and exceptions of the matching rubric in the VLAREM I list of 31 May 2015 also apply (Annex I, footnote 4). In the unofficial consolidation of that date, rubric 20.3.2 has no exception for point a); its heading only refers to rubric 30.6.","evidenceIds":["e10","e17"]}],"timing":[{"text":"Category A: every twenty years. First periodic investigation (art. 62): before 31 December 2013 if operation began before 29 October 1995; before 31 December 2017 if it began between that date and the entry into force of VLAREBO; if it began later, within twelve years of the start, or within twenty years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e7","e12"]},{"text":"Category B: every ten years. First periodic investigation (art. 61): before 31 December 2011 if operation began before 29 October 1995; before 31 December 2015 if it began between that date and the entry into force of VLAREBO; if it began later, within six years of the start, or within ten years if the land had an exploratory soil investigation in the ten years before the start.","evidenceIds":["e8","e11"]},{"text":"At closure: within ninety days of the closure, on the initiative and at the cost of the operator (Soil Decree, art. 122, §§ 1 and 2).","evidenceIds":["e7","e8","e14","e15"]},{"text":"At transfer of the risk land: on the initiative and at the cost of the transferor or the person mandated for the transfer, not of the operator as such (Soil Decree, art. 29).","evidenceIds":["e7","e8","e13"]},{"text":"At bankruptcy of a trader or company that owns the risk land: on the initiative of the trustee in bankruptcy, who acts within sixty days of establishing that the bankrupt party owns risk land (Soil Decree, art. 123, § 1).","evidenceIds":["e7","e8","e16"]}],"quantities":[{"text":"Total installed motive power up to and including 200 kW: category A. More than 200 kW: category B.","evidenceIds":["e1","e2"]}],"limitations":["The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM). The official text of that list is not archived.","Point a) stands under the heading of rubric 20.3.2. The use of asbestos in an installation that does not produce or convert asbestos products does not fall under this row.","The rubric number follows the VLAREM I list of 31 May 2015 and is only indicative (Annex I, footnote 1). The category still counts for installations whose operation began before 1 June 2015.","The letters are soil investigation categories. They are not permit classes and do not mean that an activity with asbestos is allowed.","Other rows are not stated here. Points b), c) and d) of rubric 20.3.2 (manufacture of asbestos cement, production of asbestos paper or cardboard, extraction of asbestos and manufacture of asbestos products) are category B whatever the installed power: see lk-7016b71a-2f4a-42a2-af92-000000000112. A manufacturer up to 200 kW must therefore not assume category A. Point e) of rubric 20.3.2 (treatment and processing of asbestos) and rubric 30.6 (mechanical working of objects that contain asbestos) are separate rows as well.","The general rules at the front of the VLAREM I list of 31 May 2015 add together the capacities of several activities of the same rubric in one establishment or place, and treat research, development and the testing of new products and processes as not classified under a rubric marked X or Y. Footnote 4 of Annex I takes over only the remarks in the description of the rubrics, so whether these general rules also count for the soil investigation category is UNKNOWN.","Art. 31 of the Soil Decree gives a separate duty to the owner of risk land on which such an installation was operated from before 29 October 1995 and for which no exploratory soil investigation is recorded. Its final dates were 31 December 2021 for category B and 31 December 2023 for category A. That duty and its exemptions are not stated here.","The exemptions and further steps in the Soil Decree for transfer, closure and bankruptcy, the cases in which VLAREBO asks for no new investigation at a transfer (art. 64, § 1), and the definitions of temporary and mobile installations in the decree of 5 April 1995, are not restated here.","The official publications of the acts behind the Codex versions are not archived.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The record now states the start condition and exclusions of art. 21, the meaning of categories A and B, the investigation schedule and the operator as the person bound.","Change on 25 December 2026: The title and the person bound now include the heading of rubric 20.3.2, and the record states who acts at closure, transfer and bankruptcy.","Change on 25 December 2026: The record now states what rubric 20.3.2 of the VLAREM I list of 31 May 2015 contains, and names art. 64, § 1, of VLAREBO."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of art. 21, the latest version start among the quoted passages whose wording concerns this rule. An earlier version may have applied before this date. The quoted version of art. 62 starts on 6 December 2026, but compared with the archived earlier version (from 23 February 2017) only its words on the other classification list changed; the words on Annex I and the periods are the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked. A later version of art. 122 of the Soil Decree is archived without a start date; its §§ 1 and 2 have the same words."},"verifiedOn":"2026-12-25"}}
```

## lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b

- inputSha256: `4a983daca4176c33eced75806568621e7f9e6ae56a14f43fee8bc33f64ce52bb`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-6824bbe639d1df3c541d2474 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-550b20685396844a876f436d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-059115d72cf63d9696d7f169 (context), brussels-lez-decree-2018-consolidated-2026-11/p-0201175b6ba69f80658a85c4 (context), brussels-air-climate-energy-code-2013/p-1477b75a5bf145cb2606f0dc (context), brussels-air-climate-energy-code-2013/p-81a1b3e07d000963097c155b (cited), brussels-air-climate-energy-code-2013/p-d13143edbf86ea94470ccf25 (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 arts. 19 and 20 (wording in force from 11 July 2022): for a vehicle that is no longer admitted because of the stricter criteria of 2025 or a later year, the first established infringement leads to a warning, not a fine; a tolerance period of three months then runs before a fine is possible","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-6824bbe639d1df3c541d2474","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete."},{"id":"e12","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026."},{"id":"e13","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e15","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e16","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"},{"id":"e17","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e18","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:\nCategorieën van voertuigen/\nCatégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036"}],"actor":{"text":"Driver or owner of a vehicle that is no longer admitted because the access criteria became stricter.","evidenceIds":["e5","e11"]},"action":{"text":"Gets a warning instead of a fine for the first established infringement with that vehicle: the transition period ends for each vehicle on the first day on which an infringement is established for it, and no fine is imposed during that period. From that infringement a tolerance period of three uninterrupted months runs (art. 19).","evidenceIds":["e5","e7","e9","e11"]},"timing":[{"text":"For vehicles excluded since 2025 or by a later step: one transition period per vehicle, up to the day of the first established infringement; then three uninterrupted months of tolerance, counted from the infringement for which the warning or a fine was imposed.","evidenceIds":["e5","e9"]},{"text":"Past: for vehicles excluded from 2019, 2020 and 2022 the transition period was three months.","evidenceIds":["e3"]},{"text":"Controls continue during the transition period.","evidenceIds":["e11"]},{"text":"In force in this wording from 11 July 2022; the archived copy is updated to 9 July 2026.","evidenceIds":["e17","e1"]},{"text":"Access itself: the ordinance of 17 October 2024 (in force 1 January 2025) admits, up to and including 31 December 2026, vehicles that meet the 2025 column of the table in art. 5 or a higher standard. According to the Constitutional Court (ruling 174/2025 of 11 December 2025) this changed nothing for the vehicles admitted and banned from 2025; the timetable has applied since 1 January 2025, and the ordinance of 21 March 2025, which admitted more vehicles, is annulled. In the archived decree the next stricter step of the table is 2028, not 1 January 2027.","evidenceIds":["e12","e13","e14","e15","e16","e18"]}],"limitations":["The quoted Justel copy of the consolidated decree is updated to 9 July 2026. From 1 January 2027, unless the minister set another date, the tax department of Atlas.brussels replaces Brussel Fiscaliteit (lk-79580889-f2a1-4f41-9581-ad14854a4f64); that does not change these periods.","The access criteria are in lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 (cars and vans) and lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (lorries). A warning does not admit the vehicle: entering stays an infringement.","The first paragraph of art. 20 (nine months from 1 January 2018 for vehicles excluded in 2018) is past and not part of this record.","How the administration combines the transition period and the tolerance period in practice was not checked. The fine after that is 350 euro under art. 3.4.1/1, § 1 of the Code, in the archived copy updated to 28 March 2025.","The rulings are in lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40 (suspension) and lk-33a546b7-bec6-41cf-934f-40b783a71a78 (annulment). Whether an ordinance or decree adopted after 11 December 2025 changed the timetable, or what is meant to follow the date of 31 December 2026 in the 2024 ordinance, cannot be told from the archive. Check this before relying on the criteria.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e17"],"note":"Start of the present second and third paragraphs of art. 20, replaced by the decree of 30 June 2022, and of the words on a warning in art. 19. The rule for vehicles excluded from 2025 had its first effect on 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 9 July 2026. The date of 31 December 2026 in the ordinance of 17 October 2024 concerns access, not the transition period."},"verifiedOn":"2026-12-25"}}
```

## lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed

- inputSha256: `c38ed92f5158c4f302ef000df239c9b407516d21086acc1dad9cf054bc737547`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004-recopy-2026-12/p-545b165642eab51baeb3a07b (context), brussels-planning-code-cobat-2004-recopy-2026-12/p-c2308799c8fb3d7447bebc8f (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-ef352763ba10cd584ea9fde1 (cited), brussels-planning-code-cobat-2004-recopy-2026-12/p-ffc0a160175adbfab0e06d1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed","kind":"financial","title":"Brussels CoBAT art. 240, § 1: where conservation works within art. 206, 2° must be carried out on a protected property belonging to the immovable heritage, or works on a protected property are required by a heritage management plan, the Region and the municipality concerned may contribute to the cost of those works, on conditions set by the Government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c2308799c8fb3d7447bebc8f","quote":"Indien werken tot behoud in de zin van artikel 206, 2°, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c2308799c8fb3d7447bebc8f","quote":"Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-ef352763ba10cd584ea9fde1","quote":"(2)<ORD 2013-03-15/02, art. 10, 011; Inwerkingtreding : 01-05-2013>"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004-recopy-2026-12","passageId":"p-c2308799c8fb3d7447bebc8f","quote":"(1)<ORD 2009-05-14/09, art. 110, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The Brussels-Capital Region and the municipality concerned (granting). Art. 240, § 1 does not name the beneficiary; the conditions of the contribution are set by the Government.","evidenceIds":["e1"]},"action":{"text":"May contribute to the cost of conservation works on a protected property, on conditions set by the Government.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works are conservation works within art. 206, 2° that must be carried out on a protected property belonging to the immovable heritage, or works on a protected property that a heritage management plan within chapter VIbis requires.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (fresh official copy brussels-planning-code-cobat-2004-recopy-2026-12, SHA-256 bb50f23a…). Whether the article is unchanged after that update was not verified.","Art. 241 leaves to the Government the conditions for granting the subsidy of art. 240, the application file, the procedure and the financial contributions of the Region and the municipality; those Government decrees were not read, so the rates, eligible costs and procedure are unknown here. No entitlement follows from the article alone.","Separate power, not a condition of the contribution: under art. 240, § 2, if the owner refuses to have the necessary works of § 1 carried out, the Region or the municipality may act in its place; failing agreement with the owner, the Region, the province or the municipality may recover the costs incurred, repayment is requested by registered letter and, if the owner does not pay, recovery may be continued by the official designated by the Government, who may issue a warrant (dwangbevel).","The separate power of the Region alone, within budget appropriations, to contribute to the cost of conserving small heritage (art. 240, § 4) is held in lk-4585fe5e-378c-4f4b-80b4-01b43155bd29.","Art. 240 also holds separate rules that are not stated here: §§ 2 to 6. The compound record lk-efea4d7b-4465-4963-80d7-16e3825658c2, from which this record was split, keeps its text as history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-efea4d7b-4465-4963-80d7-16e3825658c2","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 240, § 1, contribution of the Region and the municipality to conservation works on a protected property."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-05-01","evidenceIds":["e3","e4"],"note":"Start of the present wording of art. 240 § 1 of the Brussels Planning Code (CoBAT): the reference to chapter VIbis in the second sentence comes from the ordinance of 15 March 2013, in force 1 May 2013. That sentence was added from 1 January 2010; the first sentence carries no marker and is older. The definition of immovable heritage in art. 206, 1° was widened from 1 September 2019; this record does not quote it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-free-acts-decree-2010-07-16 p-efc534bfca2b33939fbe954b (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 13.1.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor het slopen of verwijderen van installaties of constructies die vallen onder de bepalingen van dit besluit.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-0887e8391b47c67ebce7d3c6 (cited by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 13.2.Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, [2 vastgesteld]2 met toepassing van artikel [1 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed]1 [5 of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde]5 ;
3° [4 het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;]4
[4 4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.]4
[4 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.]4
----------
(1)<BVR 2014-01-17/15, art. 11, 004; Inwerkingtreding : onbepaald >
(2)<BVR 2015-12-04/12, art. 64, 007; Inwerkingtreding : 01-01-2016>
(3)<BVR 2015-11-27/29, art. 684, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 22, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 21, 021; Inwerkingtreding : 24-08-2024>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b71a12493a95ced571d2f1a6 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 13.3. [1 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak of volledige bovengrondse afbraak van een bestaande pyloon of mast en aanhorigheden zoals leidingen en omvormingsstations.]1
----------
(1)<Ingevoegd bij BVR 2018-09-28/07, art. 28, 012; Inwerkingtreding : 22-11-2018>
HOOFDSTUK 13/1.
<Opgeheven bij BVR 2021-04-02/34, art. 2, 017; Inwerkingtreding : 01-05-2022>
```

### flemish-permit-free-acts-decree-2010-07-16 p-a1b569eaf483168d9cd65c91 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 1.5. [1 Overeenkomstig artikel 4.2.3. van de Vlaamse Codex Ruimtelijke Ordening zijn de bepalingen van dit besluit niet van toepassing op handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 4, 008; Inwerkingtreding : 29-09-2016>
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (cited by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-a6815242aed29e097b6ef95e (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
De vrijstellingen, vermeld in de artikelen 4.1, 4.2, en 4.3, gelden alleen als de handelingen voldoen aan al de volgende voorwaarden:
1° ze zijn gelegen in een industriegebied in de ruime zin;
2° ze liggen niet voor de rooilijn;
3° ze liggen niet in een zone uit het netwerk voor ecologische infrastructuur zoals aangeduid in een managementplan of soortenbeschermingsprogramma opgesteld ter uitvoering van de artikelen 50septies of 51 van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
4° ze gaan niet gepaard met een ontbossing;
5° ze zijn niet strijdig met stedenbouwkundige voorschriften.
6° het hemelwater dat op de constructies valt, wordt niet afgevoerd van het eigen terrein.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-19f86fb107ea7c7278daba5d (cited by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige afbraak van vrijstaande bouwwerken of constructies, op voorwaarde dat aan al de volgende vereisten voldaan is :
1° het betreft geen kleine elementen en constructies, geïsoleerd of deel uitmakend van een geheel, die van belang zijn voor de kwaliteit van de leefomgeving, een volkskundige, historische of esthetische waarde hebben, als referentie dienen voor de bevolking van een buurt of wijk, of bijdragen tot het gevoel van een plaatselijke bevolking tot een bepaalde plek te behoren, zoals fonteinen, kiosken, pompen, putten, kruisen, calvaries, veldkapellen, standbeelden, wegwijzers, schandpalen, grenspalen, mijlpalen, lantaarnpalen, uurwerken, klokkenspelen, zonnewijzers, hekkens, omheiningsmuren, luifels, graven, herkenningstekens van merkwaardige gebeurtenissen uit het verleden, balies, straatmeubilair, waterkunstwerkjes, bakhuizen, houtskeletbouw, koetshuizen, oranjerieën, priëlen, ijskelders;
2° het betreft geen gebouwen of constructies die opgenomen zijn in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed of die liggen in gebieden die op de gewestplannen of in vergelijkbare stedenbouwkundige voorschriften aangewezen zijn als gebieden met culturele, historische of esthetische waarde;
3° het betreft geen afbraak van gebouwen waarvan het totale bouwvolume groter is dan 1000 kubieke meter voor alle niet-residentiële gebouwen, of groter dan 5000 kubieke meter voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen;
4° het betreft geen afbraak in het kader van infrastructuurwerken waarvan het volume groter is dan 250 kubieke meter.
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de volledige of gedeeltelijke afbraak van verhardingen op voorwaarde dat de verhardingen niet zijn opgenomen in de inventaris van het bouwkundig erfgoed, vastgesteld met toepassing van artikel 4.1.1 van het decreet van 12 juli 2013 betreffende het onroerend erfgoed.
```

### flemish-permit-free-acts-decree-2010-07-16-codex p-dcc034b5d162d9f38fb70cb8 (context by lk-074fa834-efef-4f51-ada5-749c9b279c7e)

```text
Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van elektrische laadpalen op of aan bestaande, hoofdzakelijk vergunde of vergund geachte verhardingen.
```

### flemish-vlarebo-2007 p-a693cadb98dce66e578bebec (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
20.2.2. De productie van ruw ijzer of staal (primaire of secundaire smelting) met inbegrip van continugieten met een capaciteit van:
1° 500 kg tot 2,5 ton per uur O
2° meer dan 2,5 ton per uur A
20.2.3. Het smelten van ferrometalen met een productiecapaciteit per dag van:
1° 1 ton tot en met 5 ton O
2° meer dan 5 ton tot en met 20 ton O
3° meer dan 20 ton A
20.2.4. Het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
a) voor lood en cadmium:
1° 20 kg tot en met 1 ton A, I
2° meer dan 1 ton tot en met 4 ton B, I
3° meer dan 4 ton B, I
b) voor andere metalen:
2° meer dan 0,5 ton tot en met 20 ton A
3° meer dan 20 ton A
20.2.5. De productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés B, I
20.2.6. Installaties voor de productie van ruwijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten, met een productiecapaciteit van 100.000 ton per jaar of meer. B, I
20.2.7. Installaties voor het smelten (met inbegrip van het legeren), het (vorm)gieten, walsen (koud- en warmwalsen), het trekken van non-ferrometalen, met uitzondering van edele metalen - inclusief terugwinningsproducten (affineren, vormgieten, enz.) - met een productiecapaciteit van 50.000 ton per jaar of meer. B, I
20.2.8. Productie van aluminium
1° productie van primair aluminium B, I
```

### flemish-vlarebo-2007 p-b980c61055345a82d1d2f1a3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
2° productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B, I
20.2.9. Productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. B, I
20.2.10. Productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt B, I
20.3. Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. Installaties voor de productie van cement:
1° Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b) 1) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
c) 1) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
2) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer O
20.3.2. Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a) industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1° tot en met 200 kW A
2° meer dan 200 kW B
b) Fabricage van asbestcement niet begrepen in sub d) hierna B
c) Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna B
d) De winning van asbest of de fabricage van asbestproducten B
e) Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1° voor producten van asbestcement, met een jaarproductie van:
```

### flemish-vlarebo-2007 p-53228315dbd0623d232b9063 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-2bce739d5710eaf5a8053cb7 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
B,I
20.3.
Industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1.
Installaties voor de productie van cement:
1°
Inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
b)
1)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
c)
1)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
2)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-a039d9ba1058e8421fee64fa (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
O
2°
Installaties voor de vervaardiging van cement met een productiecapaciteit van 150.000 ton per jaar of meer
O
20.3.2.
Inrichtingen voor productie en omzetting van asbestproducten (zie ook rubriek 30.6)
a)
industriële activiteiten waarbij asbest wordt gebruikt, met een geïnstalleerde totale drijfkracht van:
1°
tot en met 200 kW
A
2°
meer dan 200 kW
B
b)
Fabricage van asbestcement niet begrepen in sub d) hierna
B
c)
Productie van asbestpapier of asbestkarton niet begrepen in sub d) hierna
B
```

### flemish-vlarebo-2007 p-f7173ed1d6489edd21ff4997 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
d)
De winning van asbest of de fabricage van asbestproducten
B
e)
Installaties voor de behandeling en de verwerking van asbest en asbesthoudende producten :
1°
voor producten van asbestcement, met een jaarproductie van:
a)
minder dan 10.000 ton eindproducten
O
b)
10.000 ton eindproducten en meer
A
2°
voor remvoeringen, met een jaarproductie van:
a)
minder dan 25 ton eindproducten
O
b)
25 ton eindproducten en meer
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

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

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-soil-decree-2006 p-b87cdec89e56e0a08bd82462 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De bepalingen van artikel 13 tot en met 15 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-1a4a912de91de26c4547b4e0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risico-grond.
```

### flemish-soil-decree-2006 p-2f68074c5652d1ca3cea9755 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de exploitant naar aanleiding van de sluiting van een risico-inrichting.
```

### flemish-soil-decree-2006 p-4fdadd023277946bea214c77 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
De bepalingen van artikel 54 zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-d02055c93e3680c213b808b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 1. Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
```

### flemish-soil-decree-2006 p-e033ae280449003aa490cc21 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 2. Het oriënterend bodemonderzoek wordt op initiatief en op kosten van de exploitant uitgevoerd.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
§ 2. ...
```

### ovam-vlarem-i-annex1-2015-05-31 p-4966a958eee4a00e58a0adf7 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
volledig is gelegen in
een industriegebied
2) meer dan 100 kW tot 2 A O
en met 500 kW,
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
c) 1) meer dan 1.000 kW, 1 M A P J O
wanneer de inrichting
volledig is gelegen in
een industriegebied
2) meer dan 500 kW, 1 M A P J O
wanneer de inrichting
volledig of gedeeltelijk
is gelegen in een gebied
ander dan
industriegebied
2° Installaties voor de 1 M A P J O
```

### ovam-vlarem-i-annex1-2015-05-31 p-4c0298685057ec030ad75702 (cited by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
vervaardiging van cement met
een productiecapaciteit van
150.000 ton per jaar of meer
20.3.2. Inrichtingen voor productie en
omzetting van asbestproducten
(zie ook rubriek 30.6)
a) industriële activiteiten waarbij
asbest wordt gebruikt, met
een geïnstalleerde totale
drijfkracht van:
1° tot en met 200 kW 2 A
2° meer dan 200 kW 1 G,M A P J B
b) Fabricage van asbestcement 2 G B
niet begrepen in sub d) hierna
c) Productie van asbestpapier of 2 G B
asbestkarton niet begrepen in
sub d) hierna
d) De winning van asbest of de 1 G,M,X A P J, R B
fabricage van asbestproducten
e) Installaties voor de
```

### ovam-vlarem-i-annex1-2015-05-31 p-71d240da14eceee4bc5c2df5 (context by lk-7016b71a-2f4a-42a2-af92-000000000111)

```text
behandeling en de verwerking
van asbest en
asbesthoudende producten :
1° voor producten van
asbestcement, met een
jaarproductie van:
a) minder dan 10.000 ton 2 A,G O
eindproducten
b) 10.000 ton 1 G,M A P J A
eindproducten en meer
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 93/199
2° voor remvoeringen, met
een jaarproductie van:
a) minder dan 25 ton 2 A,G O
eindproducten
b) 25 ton eindproducten 1 G,M A P J A
en meer
3° alsmede- voor andere
toepassingsmogelijkheden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6824bbe639d1df3c541d2474 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 19.Er worden gedoogperiodes ingevoerd, zoals bedoeld in artikel 3.4.1/1 § 2, van het Wetboek.
Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.
Deze periode bedraagt drie maanden.
----------
(1)<BESL 2022-06-30/02, art. 10, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Overgangsperiode
```

### brussels-lez-decree-2018-consolidated-2026-11 p-550b20685396844a876f436d (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 20.Voor de voertuigen die zijn uitgesloten, in uitvoering van artikel 5 van dit besluit, vanaf het jaar 2018 in de lage-emissiezone, wordt de overgangsperiode, zoals voorzien in artikel 3.4.1/1 § 3 van het Wetboek, bepaald op 9 maanden te tellen vanaf 1 januari 2018.
[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2.
[1 ...]1
Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen.
----------
(1)<BESL 2021-09-22/07, art. 2, 007; Inwerkingtreding : 14-10-2021>
(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>
Afdeling 3. - Dagpas
```

### brussels-lez-decree-2018-consolidated-2026-11 p-059115d72cf63d9696d7f169 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 21. De minister die belast is met financiën bepaalt de datum van inwerkingtreding van artikel 6 van dit besluit.
Afdeling 4. - Inwerkingtreding
```

### brussels-lez-decree-2018-consolidated-2026-11 p-0201175b6ba69f80658a85c4 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1°, 2°, 4°, 5°, 7° en 8° van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3° en 6° worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, § 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt éénmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt geïllustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de reële werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comité van klimaatexperts dat is opgericht bij artikel 1.5.1, § 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comité van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-air-climate-energy-code-2013 p-1477b75a5bf145cb2606f0dc (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1.Voor elke ton kooldioxide-equivalent die een installatie uitstoot en waarvoor de exploitant geen emissierechten heeft ingeleverd, bedraagt de boete, ten laste van de exploitant, 100 euro.
[2 Voor elke ton uitgestoten kooldioxide waarvoor de gereglementeerde entiteit geen emissierechten heeft ingeleverd, uiterlijk op 30 september van elk jaar, overeenkomstig artikel 3.3.16/10, bedraagt de boete, ten laste van de gereglementeerde entiteit, 100 euro.]2
[2 Deze bedragen worden]2 op 1 januari van elk jaar aangepast aan het [1 Europese]1 indexcijfer der consumptieprijzen [1 ...]1 van de maand december die eraan voorafgaat.
De betaling van de boete op de overtollige emissies ontheft de exploitant [2 of de gereglementeerde entiteit]2 niet van de verplichting, bij de inlevering van de emissierechten die overeenstemmen met het volgende kalenderjaar, een hoeveelheid emissierechten in te leveren die gelijk is aan deze overtollige emissies.
----------
(1)<ORD 2015-12-18/51, art. 15, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2025-02-13/04, art. 36, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-81a1b3e07d000963097c155b (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1/1. [1 § 1. Een administratieve boete wordt opgelegd voor elke inbreuk op de artikelen 3.2.16 tot en met 3.2.27 en de uitvoeringsbesluiten ervan.
Na afloop van de overgangsperiode, bedraagt de boete 350 euro.
§ 2. Gedoogperiode
In afwijking van § 1, mag de Regering gedoogperiodes inlassen. Tijdens deze ononderbroken periodes, wordt er geen administratieve boete opgelegd voor elke inbreuk begaan met hetzelfde voertuig.
Het instellen van een beroep schorst deze gedoogperiode niet.
§ 3. Overgangsperiode
De Regering kan, in afwijking van § 1, voorzien in overgangsperiodes voor de toepassing. Tijdens deze ononderbroken periodes aan het begin van elke nieuwe fase van de lage-emissiezone, wordt voor geen enkele begane overtreding een administratieve boete opgelegd.
Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete.
§ 4. De personen die betaling verschuldigd zijn, zijn gehouden om, mondeling of schriftelijk, op verzoek van de op basis van de wetgeving betreffende de lage-emissiezones in het Brussels Hoofdstedelijk Gewest betrokken ambtenaren, alle inlichtingen te verstrekken die aan hen gevraagd worden, om de precieze inning te controleren van de bedragen vermeld in § 1, te hunner laste of ten laste van derden. Elke weigering tot het verstrekken van inlichtingen en elke onjuiste of onvolledige mededeling van inlichtingen leidt tot een administratieve boete van 25 euro.
Deze inlichtingen dienen verstrekt te worden binnen de maand na het verzoek om inlichtingen of onmiddellijk in het geval van een controle op de openbare weg. Het niet-naleven van deze verplichting leidt tot een administratieve boete van 25 euro.
Elke onjuiste of onvolledig informatie verstrekt tijdens een registratie met betrekking tot de lage-emissiezone(s) geeft desgevallend aanleiding tot een administratieve boete van 25 euro.
§ 5. In afwijking van artikel 3.4.2, zijn de modaliteiten voor de boete- en de beroepsprocedures deze die bepaald worden in de artikelen 3.2.16 tot en met 3.2.27 en in dit artikel.
§ 6. Het niet-naleven van de verplichting tot registratie voor de toegang tot de lage-emissiezone(s) leidt tot een administratieve boete van 150 euro buiten de overgangsperiodes.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 15, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-d13143edbf86ea94470ccf25 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.2.Onder voorbehoud van het tweede lid, zijn de procedureregels voor het opleggen van boetes en het instellen van beroep die welke zijn vastgelegd door [1 [3 de artikelen 45, leden 1, 2, 4 en 6, 47, 49, 50, 51, 52, 53 et 54]3 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1.
In afwijking van artikel [1 45, vijfde lid, van het Wetboek voor de inspectie, de preventie, de bestraffing van misdrijven en voor de milieuaansprakelijkheid]1, worden de ontvangsten gestort in het Klimaatfonds bedoeld in artikel 4.1.4 van onderhavig Wetboek en de beslissing om een administratieve boete op te leggen wordt niet aan de Procureur des Konings meegedeeld.
----------
(1)<ORD 2014-05-08/54, art. 152, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2018-07-23/10, art. 33, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2022-12-15/26, art. 7, 016; Inwerkingtreding : 01-06-2023>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c92ddc9bf5e3fe842256af00 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 4.§ 1 In uitvoering van artikel 3.2.16 van het Wetboek wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement "Brussel-Hoofdstad" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als "de Ring" in het Brussels Hoofdstedelijk Gewest.
§ 2 De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone.
§ 3 Zonder afbreuk te doen aan artikel 5, is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt.
----------
(1)<BESL 2018-09-27/04, art. 2, 002; Inwerkingtreding : 20-10-2018>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-3929148ea663350266c4f04d (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 5.[1 § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de emissies van luchtverontreinigende stoffen van de gemotoriseerde voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor:
1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2018 tot en met 31 december 2018,:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II of 2;
2) de voertuigen met een benzine- of aardgasmotor;
b) vanaf 1 januari 2019 tot en met 31 december 2019:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
c) vanaf 1 januari 2020 tot en met 31 december 2021:
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
d) vanaf 1 januari 2022 tot en met 31 december 2024:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V of 5, 5a of 5b;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:
Categorieën van voertuigen/
Catégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036
M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-545b165642eab51baeb3a07b (context by lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
Art. 239/2. [1 Eenieder kan kennis nemen van het register van het onroerend erfgoed via de website die daartoe door de administratie wordt gecreëerd en bijgehouden.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 194, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V. - Beheer, werken en toelagen.
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-c2308799c8fb3d7447bebc8f (cited by lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
Art. 240.§ 1. Indien werken tot behoud in de zin van artikel 206, 2°, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld.
[1 Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn.]1
§ 2. Ingeval de eigenaar weigert de nodige werken bedoeld in § 1 te doen uitvoeren, kan het Gewest of de gemeente in zijn plaats treden. De gemeente krijgt de toelagen die door het Gewest worden toegekend.
Bij gebrek aan overeenstemming met de eigenaar, kunnen het Gewest, de provincie of de gemeente de gedane kosten terugvorderen.
De terugbetaling van deze kosten wordt door het Bestuur gevraagd bij een ter post aangetekende brief.
[4 Wanneer de eigenaar in gebreke van betaling blijft, kan de invordering van de kosten door de door de regering aangewezen ambtenaar worden verder gezet. Deze ambtenaar kan dan een dwangbevel uitvaardigen. Het uitgevaardigde dwangbevel wordt door voornoemde ambtenaar geviseerd en uitvoerbaar verklaard.]4
§ 3. [5 Wanneer het op de bewaarlijst ingeschreven of beschermde goed eigendom is van een natuurlijke persoon of privaatrechtelijke rechtspersoon, kan die, in plaats van de werkzaamheden uit te voeren die nodig zijn voor het behoud van de integriteit van het goed, eisen dat het Gewest zijn goed onteigent. Het onderhavige lid is slechts van toepassing indien de natuurlijke persoon of privaatrechtelijke rechtspersoon vaststelt dat de werken niet het gevolg zijn van het niet-naleven van de verplichtingen die door artikel 214 worden opgelegd.
Tenzij anders is overeengekomen tussen de betrokken partijen, geldt de onteigening voor het gehele goed, ook al is het slechts voor een deel op de bewaarlijst ingeschreven of beschermd, voor zover het op de bewaarlijst ingeschreven of beschermde deel een wezenlijk bestanddeel van het onroerende erfgoed uitmaakt, en voor het terrein dat er noodzakelijk bij behoort.]5
[1 § 4. Binnen de perken van de begrotingskredieten, kan het Gewest tussenkomen in de kosten voor het behoud van klein erfgoed, volgens voorwaarden vastgesteld door de Regering.]1
[3 § 5. Binnen de perken van de begrotingskredieten, kan het Gewest zelf iedere sensibiliseringsmaatregel organiseren in de zin van artikel 206, 12° of optreden ter ondersteuning van initiatieven die uitgaan van derden. De Regering kan bovendien subsidies toekennen voor enige andere sensibiliseringsmaatregel in de voormelde zin, georganiseerd door een natuurlijke of rechtspersoon. De Regering is gemachtigd zowel de inhoudelijke als de procedurele regels vast te leggen voor de toekenning van deze subsidies.]3
[5 § 6. Een schadevergoeding ten laste van het Gewest is aangewezen indien louter vanwege het goedkeuren van een definitief beschermingsbesluit van het goed als landschap in de zin van artikel 206, 1°, c), het gebruik wordt verhinderd van een niet-vervallen bouw- of verkavelingsvergunning die voorafgaandelijk werd afgeleverd aan de eigenaar van een voor de bouw bestemd goed. Onder definitief beschermingsbesluit moet worden verstaan, een beschermingsbesluit dat niet meer vatbaar is voor enig beroep of waarvan de beroepsmogelijkheid of -mogelijkheden door een definitieve beslissing zijn verworpen.
De waardevermindering die voor schadeloosstelling in aanmerking komt, dient te worden geraamd als het verschil tussen enerzijds de waarde van dat goed op het ogenblik van de verwerving, geactualiseerd tot op de dag van het ontstaan van het recht op schadevergoeding en verhoogd met de vóór het definitief van kracht worden van het beschermingsbesluit gedragen lasten en kosten, en anderzijds de waarde van dat goed op het ogenblik van het ontstaan van het recht op schadevergoeding.
Het recht op schadevergoeding ontstaat op de dag waarop het beschermingsbesluit van het goed als landschap definitief wordt. De Regering bepaalt de nadere regels voor de uitvoering van dit artikel, onder meer wat de vaststelling van de waarden van het goed en de actualisering ervan betreft. De waardevermindering van het goed volgend uit het bouw- of verkavelingsverbod, moet evenwel zonder vergoeding gedoogd worden ten belope van twintig ten honderd van die waarde.
Aan de verplichting tot schadevergoeding kan worden voldaan door een met redenen omkleed besluit van de Regering waarin de opheffing van de bescherming van het goed overeenkomstig artikel 239 beslist wordt.
De aanvragen tot betaling van vergoedingen, ongeacht het bedrag ervan, behoren tot de bevoegdheid van de rechtbanken van eerste aanleg. Alle op dat stuk gewezen vonnissen, behalve de voorbereidende, zijn vatbaar voor beroep.
De aanvragen vervallen één jaar na de dag waarop het recht op schadevergoeding ontstaat overeenkomstig het derde lid.
Elke schadeloosstelling die werd betaald in uitvoering van onderhavige bepaling zal moeten worden terugbetaald, verhoogd met de tegen het wettelijke tarief berekende interest, indien de bescherming van het goed zou worden opgeheven.]5
[5 § 7. Onverminderd de regels betreffende de bescherming van de persoonlijke levenssfeer, kunnen de goederen waarvoor werd beslist tot een financiële tussenkomst overeenkomstig § 1 of § 4 het voorwerp uitmaken van publicaties in het kader van de sensibilisering die is bedoeld in artikel 206, 12°.]5
----------
(1)<ORD 2009-05-14/09, art. 110, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ef352763ba10cd584ea9fde1 (cited by lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
(2)<ORD 2013-03-15/02, art. 10, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 11, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2012-12-21/59, art. 60, 012; Inwerkingtreding : 01-01-2013>
(5)<ORD 2017-11-30/19, art. 195, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004-recopy-2026-12 p-ffc0a160175adbfab0e06d1b (context by lk-ffc6108c-e5db-4fe7-8c93-cb5faa8502ed)

```text
Art. 241. De Regering stelt de voorwaarden voor de toekenning van de in artikel 240 bedoelde toelage vast, de samenstelling van het dossier voor de toelageaanvraag, de procedure, alsmede de financiële bijdragen van het Gewest en de gemeente.
Bij het bepalen van de maatstaven die zij hanteert bij het verlenen van een toelage, kan de Regering erkenning houden met, ondermeer, [1 de omstandigheid dat voor het goed een plan voor erfgoedbeheer geldt, de aard van de werken,]1 de uitvoering van de werken volgens de vrijwaringsvoorschriften en de voorschriften van het door de Regering goedgekeurde bestek, de onderhoudswerken die in het verleden door de eigenaar werden uitgevoerd, de rechtspersoonlijkheid van de aanvrager, de inkomsten van de privé-eigenaar en met de mate waarin het beschermd goed toegankelijk is voor het publiek.
De Regering kan aan de toekenning van toelagen een terugbetalingsclausule verbinden, indien het goed dat tot het onroerende erfgoed behoort, wordt verkocht of verhuurd binnen een door haar te bepalen termijn. (530)
----------
(1)<ORD 2009-05-14/09, art. 111, 005; Inwerkingtreding : 01-01-2010>
HOOFDSTUK VI. - Onteigening.
```

