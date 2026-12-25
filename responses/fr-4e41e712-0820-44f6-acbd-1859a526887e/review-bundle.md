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
  "detail": "run by the remote factory executor at e521f059922a6b845ccb90e8ddfcf14d31ac8333"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at e521f059922a6b845ccb90e8ddfcf14d31ac8333"
 }
]
```

## lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970

- inputSha256: `54afc872bc9b8c6a2ed5ac487dd2d5df4b9b280dc35b3eea84d550d39a35b892`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (context), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (context), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970","kind":"exception","title":"Flemish Energiebesluit art. 9.1.22, first paragraph, for files notified or applied for from 1 January 2027: the EPB requirements do not apply to a detached building with a total usable floor area under 50 m², also if it contains a care dwelling (zorgwoning)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."}],"actor":{"text":"Builder of a detached building with a total usable floor area under 50 m².","evidenceIds":["e1"]},"action":{"text":"Does not have to meet the EPB requirements for that building, also if it contains a care dwelling (zorgwoning).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The building is detached and its total usable floor area is under 50 m².","evidenceIds":["e1"]},{"text":"The notification is made, or the environmental permit for urban-development acts is applied for, from 1 January 2027.","evidenceIds":["e3"]}],"timing":[{"text":"The date of the notification or permit application decides. The words that excluded a building with a care dwelling are deleted, but that change counts only for files from 1 January 2027.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Total usable floor area strictly under 50 m².","evidenceIds":["e1"]}],"limitations":["For a file notified or applied for up to and including 31 December 2026 the older rule stays: lk-b7347284-c73d-41ed-95bc-f87935637dc9. The Codex shows the new wording from 20 July 2026, but art. 68 of the decree of 29 May 2026 limits it to files from 1 January 2027.","The enabling power is Energy Decree art. 11.1.4, 7° (lk-fc118191-f2d9-475f-9930-09d04bffe484). The second paragraph of art. 9.1.22, on small non-residential units in industrial or agricultural buildings, is not part of this record. How the floor area of several units or a later extension is counted was not examined.","Archived wording only (Codex Vlaanderen); the Belgian Official Gazette texts were not read, except the decree of 29 May 2026 as archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","evidenceIds":["e1","e3"],"note":"Successor for the exemption of art. 9.1.22, first paragraph, for this file period, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Art. 68 of the decree of 29 May 2026: the change applies only to files notified or applied for from 1 January 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version shows no end date."},"verifiedOn":"2026-12-25"}}
```

## lk-248bae32-d392-497a-93cd-dc58f5b93b01

- inputSha256: `fca8afdcf28f1efb8cde11e7ff319a7314deccf0131c773a668a072429c51706`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (cited), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), flemish-housing-code-government-decree-2021/p-935d6ecb506116c88a83fd09 (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (context), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (context), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-d7afa8c9e794645a045f69bf (cited), flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-248bae32-d392-497a-93cd-dc58f5b93b01","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), floors, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 5° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 4°: new floor insulation on solid ground or on the ceiling of a basement or ventilated space under a heated space counts with Rd ≥ 2 m²K/W; related floor works count only together with that insulation (for the loan, foundation works also where the insulation level is already met); works on intermediate floors do not count; an extra layer below Rd 2 does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional insulation placed by a contractor to reach the minimum Rd of 2 m²K/W; for MVP applications from 1 March 2026 only owner-occupiers in income category 3 or 4, landlords letting to a housing company and works on common parts of residential buildings remain; from 1 January 2027 associations of co-owners can also get the loan for related works that the minister designates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een\nverwarmde ruimte, met Rd ≥ 2 m²K/W"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR\n- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e14","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e15","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit."},{"id":"e17","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);\nc) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);\nd) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;"},{"id":"e18","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9bce90d1d83e76fdcab6ad29","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a)."},{"id":"e21","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e22","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e23","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e24","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"},{"id":"e92","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e93","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e94","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"1° 50% voor de verhuurder;\n2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;\n3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°."},{"id":"e95","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."},{"id":"e96","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e97","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Artikel 7.9.2/0/12. ( 01/01/2027 - ... )"},{"id":"e98","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen."},{"id":"e99","sourceId":"flemish-energy-decree-2010","passageId":"p-d7afa8c9e794645a045f69bf","versionId":"1535845","versionStart":"2026-01-01","quote":"De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd."}],"actor":{"text":"The contractor placing floor insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1"]},"action":{"text":"For the work to count, places new floor insulation on solid ground or new insulation on the ceiling of a basement or ventilated space under a heated space, with a new layer of Rd at least 2 m²K/W.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"Related floor works (for example foundations, load-bearing ground floor, screed) count only if sufficient new insulation is placed (sheet). Binding: art. 5.189, § 2, first paragraph, 4°, b) and c) list the removal and rebuilding of load-bearing ground floors and the screed only 'samen met de werkzaamheden, vermeld in punt a)'; foundation and stability works (4°, d)) count for MVP only together with 4°, a) (§ 3, fourth paragraph) and for MVL together with 4°, a) or where the applicant shows that the 4°, a) works were already carried out at the insulation level of art. 6.4.1/1, first paragraph, 5° (art. 7.9.2/0/12, last paragraph, 4°).","evidenceIds":["e2","e17","e18","e16"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists brand and type, lambda value, Rd value and insulated area of the insulation material. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e21","e22","e23","e24","e6"]},{"text":"For MVL, art. 7.9.2/0/12, first paragraph, 1° grants the loan for the categories of works of art. 5.189, § 2, first paragraph, 1° to 6°, which include the floor insulation of 4°, a) with the art. 6.4.1/1, § 1, first paragraph, 5° criteria; for those investments the dwelling or building must have been connected to the distribution network or first used before 1 January 2006.","evidenceIds":["e11","e9","e13","e15"]},{"text":"MVP, who can still apply: the premiums of art. 6.4.1/1 are fixed only for applications up to and including 28 February 2026. For applications from 1 March 2026 there remain the allowance of the Besluit Vlaamse Codex Wonen, for owner-occupiers in income category 3 or 4 (art. 5.187) and for landlords who let the dwelling to a housing company (woonmaatschappij) for at least nine years (arts. 5.186, 8° and 5.191, § 3), and the premium for works on the common parts of residential buildings (Energiebesluit art. 6.4.1/2, § 2). Other conditions for the applicant are not listed here.","evidenceIds":["e92","e93","e95","e94","e96"]}],"exceptions":[{"text":"Not eligible according to the sheet, among others: works on intermediate floors (interior renovation) and finishing with floor covering.","evidenceIds":["e4","e5"]},{"text":"An (additional) insulation layer with Rd below 2 m²K/W: the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 5° (2 m²K/W), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e3","e91","e12","e13","e8","e14"]}],"timing":[{"text":"The version of art. 7.9.2/0/12 with these loan rules runs from 1 January 2026; the version from 1 January 2027 repeats the parts used here.","evidenceIds":["e16","e97","e14"]},{"text":"From 1 January 2027 a new second paragraph also grants the loan to an association of co-owners for works that are related to the works of the first paragraph; the minister designates them. Until 31 December 2026 the article has no such rule, and for floor works of art. 5.189 the conditions of its last paragraph stay in both versions.","evidenceIds":["e97","e98"]},{"text":"Under the general scheme the loan can be applied for up to and including 31 July 2032 (art. 7.9.2/0/14; a smaller loan for listed borrowers follows).","evidenceIds":["e99"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W for the new floor or basement-ceiling layer.","evidenceIds":["e1","e8"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the version from 1 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners (see timing). No ministerial decree that designates the related works is archived, so which works count is not known; the other changes of 1 January 2027 for associations (number of loans and total amount) are not stated here. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. For MVP from 1 March 2026 see lk-2f7d19ec-98d9-4cc0-9455-af9b5e86eea3.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e1"],"note":"Atomic successor: floor and basement-ceiling insulation"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8","e9","e11","e12","e16"],"note":"Start of the archived Codex versions of arts. 6.4.1/1 and 7.9.2/0/12 of the Energiebesluit and art. 5.189 of the Besluit Vlaamse Codex Wonen that hold these rules. Earlier versions may have applied before. The information sheet is guidance of 1 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the minimum values. Art. 7.9.2/0/12 gets a new version on 1 January 2027 that repeats the parts used here and adds a rule for associations of co-owners. For most applicants the premium part closed after 28 February 2026 (see conditions)."},"verifiedOn":"2026-12-25"}}
```

## lk-274e00f0-1385-4895-a30e-8c483fb61c21

- inputSha256: `bcc1b111dd8b076bb1831f7a86f342a1fdfc08b2cc1e9e837b4599548bb3e59f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010-codex-2027-01-07/p-2ede9f1f7c2dd305722d99ff (context), flemish-energy-decree-2010-codex-2027-01-07/p-30158154461be38e14223f34 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-ac55ea6b76eaaa0d60342e72 (context), flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context), flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-274e00f0-1385-4895-a30e-8c483fb61c21","kind":"deadline","title":"Historical (until 30 June 2026): Flemish Energiebesluit art. 6.4.1/1/4, §§ 1 and 5 (version from 1 January 2026): payment of the premium for thorough energy renovation (label premium) had to be requested from the electricity distribution system operator within twelve months after the five-year term, and under the procedure in force on 1 January 2025 not later than 30 June 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025"},{"id":"e4","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-30158154461be38e14223f34","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1dec4f426eea355038b59452","quote":"1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:\n\"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid.\""},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid."}],"actor":{"text":"Applicants for the premium for thorough energy renovation of a dwelling, collective residential building or housing unit, paid by the electricity distribution system operator.","evidenceIds":["e11","e1"]},"action":{"text":"Past rule: requested payment of the premium from the electricity distribution system operator within twelve months after the five-year term of § 1 had expired, and not later than 30 June 2026.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The starting EPC dates from 2019 or later and from 31 December 2025 at the latest (§ 1, second paragraph, 1°).","evidenceIds":["e3"]},{"text":"The five-year term is the term within which the applicant also has a new valid EPC, drawn up from 2 January 2024. It runs from the date of the starting EPC; for an EPC of 2019 or 2020 it runs from 1 January 2021.","evidenceIds":["e9"]}],"exceptions":[{"text":"Label premiums activated before 1 January 2025 to which the older procedure still applies have their own window: six months after the five-year term, not later than 30 June 2030 (art. 12.3.39, see lk-7b939e0d-1574-4b2f-9426-507c8913376f).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Premiums under the application procedure as in force on 1 January 2025 could be applied for up to and including 30 June 2026 (§ 5). The only application that § 1 names is the payment request of its fifth paragraph, so this last day is read here as covering that request.","evidenceIds":["e2","e10","e1"]},{"text":"The earliest five-year term runs from 1 January 2021, so the twelve months after it would always have ended later than 30 June 2026. In practice 30 June 2026 was the last day.","evidenceIds":["e9","e1","e2"]},{"text":"Art. 14, 1° of the Flemish Government decree of 4 February 2022 inserted the twelve-month rule in § 1; that article entered into force on 1 July 2022 (art. 50, 2°).","evidenceIds":["e5","e6"]},{"text":"The Codex text valid on 7 January 2027 still holds the twelve-month sentence of § 1. That does not reopen the premium.","evidenceIds":["e4","e2"]}],"limitations":["No archived decision or guidance of the distribution system operator on § 5 was read. That § 5 also covers the payment request follows from the wording of § 1; the article does not say it in so many words.","Versions of art. 6.4.1/1/4 between 1 July 2022 and 31 December 2025 are not archived, so the start date is that of the quoted version. The paragraph inserted in 2022 referred to the five-year term 'vermeld in het vierde lid'; the version from 1 January 2026 refers to the third paragraph.","Sources: Energiebesluit of 19 November 2010 (flemish-energy-decree-2010, Codex Vlaanderen, and the Codex text valid on 7 January 2027) and the single-desk decree of 4 February 2022 (flemish-single-desk-premiums-decree-2022-02-04, Justel consolidated text, no version dates). Art. 14, 2° of that decree (a condition in § 3 for investments on a final invoice, application before 1 July 2022) is not covered.","Housing companies (woonmaatschappijen) do not get this premium for dwellings within their tasks: see lk-886f278a-b436-49d1-9fff-245841989d20 and, from 1 January 2027, lk-d33d491d-5d84-4b7d-b8f6-a04470e36413. Ventilation for the higher amounts: lk-411cbcdb-2ab4-4ace-9993-939465682534 and lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13.","Research proposition only, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c984fa50-667c-4e0b-946f-f8813a9f7a06","evidenceIds":["e1"],"note":"Successor for the twelve-month payment request of art. 6.4.1/1/4, § 1, closed after 30 June 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex version of art. 6.4.1/1/4 with this wording. The twelve-month rule was first inserted on 1 July 2022; the versions in between are not archived."},"applicationUntil":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2"],"note":"Exclusive: § 5 gives 30 June 2026 as the last day for an application."},"transitional":[{"text":"Label premiums activated before 1 January 2025 follow art. 12.3.39: payment request until 30 June 2030 at the latest.","evidenceIds":["e7","e8"]}],"verifiedOn":"2026-12-25"}}
```

## lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c

- inputSha256: `fdfacd7e238468c16a39367ed2109a1a38f5a7bc8b259dfe85c078c88294dbda`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (cited), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (context), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (context), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (context), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-d7afa8c9e794645a045f69bf (cited), flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), roof or attic floor, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 1° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 1°: new roof or attic-floor insulation of (in)directly heated spaces counts with Rd ≥ 4.5 m²K/W; roof domes need glass with Ug ≤ 1.0 W/m²K for MVP and MVL alike under the binding list (the sheet's footnote says MVP only); related roof works count only together with that insulation (for the loan also where the insulation level is already met); an extra layer below Rd 4.5 does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional insulation placed by a contractor to reach the minimum Rd of 4.5 m²K/W; for MVP applications from 1 March 2026 only owner-occupiers in income category 3 or 4, landlords letting to a housing company and works on common parts of residential buildings remain; from 1 January 2027 associations of co-owners can also get the loan for related works that the minister designates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"dakrenovatie zonder plaatsing voldoende nieuwe isolatie"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"overzetdak over asbesthoudende dakbedekking"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"afwerking binnenkant van dak (bv. gipsplaten)"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR\n- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde\n- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde"},{"id":"e90","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"3\nEnkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2"},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°"},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e34","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e35","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;"},{"id":"e21","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e22","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e23","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e24","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"},{"id":"e92","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e93","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e94","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"1° 50% voor de verhuurder;\n2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;\n3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°."},{"id":"e95","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."},{"id":"e96","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e97","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Artikel 7.9.2/0/12. ( 01/01/2027 - ... )"},{"id":"e98","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen."},{"id":"e99","sourceId":"flemish-energy-decree-2010","passageId":"p-d7afa8c9e794645a045f69bf","versionId":"1535845","versionStart":"2026-01-01","quote":"De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd."}],"actor":{"text":"The contractor placing roof or attic-floor insulation and related roof works for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e2"]},"action":{"text":"For the work to count, places new roof or attic-floor insulation over (in)directly heated spaces with a thermal resistance Rd of at least 4.5 m²K/W, the binding minimum for the newly placed layer.","evidenceIds":["e1","e11","e13"]},"conditions":[{"text":"Roof penetrations: Besluit Vlaamse Codex Wonen art. 5.189, § 2, first paragraph, 1°, f) lists 'het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers'; the works of 1° to 6° qualify for the allowance and for a verbouwlening (art. 5.189, § 2; Energiebesluit art. 7.9.2/0/12, first paragraph, 1°), so on the binding text the Ug condition for domes applies to MVP and MVL alike. The sheet requires Ug ≤ 1.0 W/m²K for roof windows and domes and marks this with footnote 3, 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL'; that footnote conflicts with the binding text, which leads. The binding text attaches the Ug value expressly to the domes; whether it also covers roof windows (dak(vlak)ramen) is not explicit.","evidenceIds":["e3","e90","e14","e31","e35"]},{"text":"Related roof renovation works count only if sufficient new insulation is placed (sheet); for MVP the binding related-works rule is art. 5.189, § 3 (lk-b7e51807-37d5-4cee-aa1a-cb377db4cd8a); for MVL the works of art. 5.189, § 2, first paragraph, 1°, b) to g) count only if carried out together with 1°, a) or if the applicant shows that the dwelling already meets the insulation level of art. 6.4.1/1, first paragraph, 1° (art. 7.9.2/0/12, last paragraph, 1°).","evidenceIds":["e2","e20"]},{"text":"MVP, who can still apply: the premiums of art. 6.4.1/1 are fixed only for applications up to and including 28 February 2026. For applications from 1 March 2026 there remain the allowance of the Besluit Vlaamse Codex Wonen, for owner-occupiers in income category 3 or 4 (art. 5.187) and for landlords who let the dwelling to a housing company (woonmaatschappij) for at least nine years (arts. 5.186, 8° and 5.191, § 3), and the premium for works on the common parts of residential buildings (Energiebesluit art. 6.4.1/2, § 2). Other conditions for the applicant are not listed here.","evidenceIds":["e12","e92","e93","e95","e94","e96"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists area, brand and type, lambda value and Rd value of the new insulation and area and Ug value of the glass of roof windows and domes. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e21","e22","e23","e24","e8"]}],"exceptions":[{"text":"Not eligible according to the sheet: roof renovation without sufficient new insulation; interior finishing of the roof; an overlay roof over asbestos-containing roofing.","evidenceIds":["e4","e6","e7"]},{"text":"An (additional) insulation layer with Rd below 4.5 m²K/W: the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 1° (4.5 m²K/W), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e5","e91","e32","e33","e11","e34"]}],"timing":[{"text":"The version of art. 7.9.2/0/12 with these loan rules runs from 1 January 2026; the version from 1 January 2027 repeats the parts used here.","evidenceIds":["e20","e97","e34"]},{"text":"From 1 January 2027 a new second paragraph also grants the loan to an association of co-owners for works that are related to the works of the first paragraph; the minister designates them. Until 31 December 2026 the article has no such rule, and for roof works of art. 5.189 the conditions of its last paragraph stay in both versions.","evidenceIds":["e97","e98"]},{"text":"Under the general scheme the loan can be applied for up to and including 31 July 2032 (art. 7.9.2/0/14; a smaller loan for listed borrowers follows).","evidenceIds":["e99"]}],"quantities":[{"text":"Rd ≥ 4.5 m²K/W for the new roof or attic-floor layer; Ug ≤ 1.0 W/m²K for the glass of roof domes (binding list, MVP and MVL; the sheet also names roof windows and says MVP only).","evidenceIds":["e1","e11","e14","e3","e90"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the version from 1 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners (see timing). No ministerial decree that designates the related works is archived, so which works count is not known; the other changes of 1 January 2027 for associations (number of loans and total amount) are not stated here. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. Details of the Rd calculation for MVP from 1 March 2026: lk-6f77973c-2efe-4c90-be0d-a0bf3676c999.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e1"],"note":"Atomic successor: roof and attic-floor insulation"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11","e13","e31","e32","e20"],"note":"Start of the archived Codex versions of arts. 6.4.1/1 and 7.9.2/0/12 of the Energiebesluit and art. 5.189 of the Besluit Vlaamse Codex Wonen that hold these rules. Earlier versions may have applied before. The information sheet is guidance of 1 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the minimum values. Art. 7.9.2/0/12 gets a new version on 1 January 2027 that repeats the parts used here and adds a rule for associations of co-owners. For most applicants the premium part closed after 28 February 2026 (see conditions)."},"verifiedOn":"2026-12-25"}}
```

## lk-7b939e0d-1574-4b2f-9426-507c8913376f

- inputSha256: `dd44bc377ba94e16ba0e279337660ed8722ca5fd273a2931ed4b33bb15c72861`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context), flemish-energy-decree-2010-codex-2027-01-07/p-29d8f0eac7c9b368da6b28cf (context), flemish-energy-decree-2010-codex-2027-01-07/p-276c9d92dfb5324d130d20cc (cited), flemish-energy-decree-2010-codex-2027-01-07/p-5b0d27c44800991c99f9c18b (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b939e0d-1574-4b2f-9426-507c8913376f","kind":"deadline","title":"Label premiums activated before 1 January 2025 (Flemish Energiebesluit art. 12.3.39): payment can still be requested within six months after the five-year term that runs from the date of the EPC with which the premium was activated, and not later than 30 June 2030","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030."},{"id":"e3","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-276c9d92dfb5324d130d20cc","quote":"de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."}],"actor":{"text":"Holders of a label premium (premium for thorough energy renovation, art. 6.4.1/1/4) that was activated before 1 January 2025.","evidenceIds":["e1","e2"]},"action":{"text":"Request payment of the activated label premium within six months after the end of the five-year term, and not later than 30 June 2030.","evidenceIds":["e2"]},"conditions":[{"text":"The label premium was activated before 1 January 2025, and the application procedure of art. 6.4.1/1/4 as in force before that day still applies to it under art. 112 of the Flemish Government decree of 16 June 2023.","evidenceIds":["e1","e2"]},{"text":"The five-year term runs from the date of the EPC on the basis of which the premium was activated, as art. 6.4.1/1/4, § 1, fourth paragraph, stood on 31 December 2024.","evidenceIds":["e2"]}],"timing":[{"text":"Six months after the five-year term has expired; the last possible day is 30 June 2030. A request after the six months is too late, also when that is before 30 June 2030.","evidenceIds":["e2"]},{"text":"The Codex text valid on 7 January 2027 has the same rule.","evidenceIds":["e3"]},{"text":"The closing date of 30 June 2026 in art. 6.4.1/1/4, § 5, is for premiums under the procedure as in force on 1 January 2025 (see lk-274e00f0-1385-4895-a30e-8c483fb61c21).","evidenceIds":["e4"]}],"quantities":[{"text":"Six months; not later than 30 June 2030.","evidenceIds":["e2"]}],"limitations":["Art. 112 of the decree of 16 June 2023 and the text of art. 6.4.1/1/4 as in force on 31 December 2024 were not read. So how a premium was activated, and whether the five-year term had a different start for older EPCs, is not established here.","Source: Energiebesluit of 19 November 2010 (flemish-energy-decree-2010, Codex Vlaanderen, art. 12.3.39, version from 1 January 2026) and the Codex text valid on 7 January 2027. Art. 12.3.39 does not itself say with whom the request is filed.","Housing companies (woonmaatschappijen) are excluded from the premium of art. 6.4.1/1/4 for dwellings within their tasks: see lk-886f278a-b436-49d1-9fff-245841989d20 and, from 1 January 2027, lk-d33d491d-5d84-4b7d-b8f6-a04470e36413. For protected customers: lk-13cce71a-6438-4fd3-9af7-12e141ab1517.","Research proposition only, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c984fa50-667c-4e0b-946f-f8813a9f7a06","evidenceIds":["e2"],"note":"Successor for the transitional payment window of art. 12.3.39, open until 30 June 2030."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex version of art. 12.3.39. An earlier version may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2030-07-01","evidenceIds":["e2"],"note":"Exclusive: the text gives 30 June 2030 as the last day for a payment request."},"verifiedOn":"2026-12-25"}}
```

## lk-992bb2c9-4ef6-432d-9849-4465359667d6

- inputSha256: `c171bcb540d39e511ffbe8f6559ac8a481f474a335b1ea4e546e18838ba07fe6`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-bacfb937ffb253147e8ab90c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-caf03d8689a4368b86adcbd1 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-992bb2c9-4ef6-432d-9849-4465359667d6","kind":"obligation","title":"Historical, only for premium applications made from 1 July 2025 to 28 February 2026: Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 2° (cavity-wall insulation; repealed from 1 March 2026): the cavity is at least 50 mm wide and fully filled, the insulation lambda is at most 0.065 W/m.K and lambda values are determined under NBN B 62-002, an ETA or the product's CE marking and declaration of performance, only previously uninsulated cavity walls of (in)directly heated spaces qualify, shared walls of semi-detached or terraced buildings do not, materials, techniques and installers comply fully with the STS (STS 71-1 point 5.5 not applicable), and the application form, the contractor's signed attestation, invoices and evidence together state at least the date, material, cost, m² filled, thickness and lambda value, declarations on the lambda determination, STS conformity, a previously uninsulated cavity and (in)directly heated spaces, and, for a building other than a (new) premium dwelling, residential building or collective residential building, a floor plan marking the insulated surfaces","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;\nb) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;\nc) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;\nf) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;\ng) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"4) het aantal opgevulde vierkante meter;\n5) de dikte van het gebruikte isolatiemateriaal;\n6) de lambdawaarde van het gebruikte isolatiemateriaal;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties."},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal opgevulde vierkante meter;"},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;\n11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-caf03d8689a4368b86adcbd1","quote":"2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;\n3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid."},{"id":"e14","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e15","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e18","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Premium applicant and the cavity-wall insulation contractor who signs the attestation.","evidenceIds":["e4"]},"action":{"text":"Past rule, for premium applications made from 1 July 2025 up to and including 28 February 2026: cavity-wall insulation meets the technical rules, and the application form, the contractor's completed and signed attestation, the invoices and other evidence together contain at least: the date of the works; kind, brand and type of insulation; cost of material and placing; m² filled; thickness; lambda value; a declaration that the lambda values are determined under NBN B 62-002, an ETA or the CE marking and declaration of performance; a declaration of conformity with the STS; declarations that the invoices concern only a previously uninsulated cavity wall and only directly or indirectly heated spaces; and, for a building other than a premium dwelling, residential building, collective residential building or their new counterparts, a floor plan of the building marking the surfaces concerned.","evidenceIds":["e4","e9","e5","e11","e6","e7","e12"]},"conditions":[{"text":"Cavity at least 50 mm and fully filled; lambda at most 0.065 W/m.K.","evidenceIds":["e1"]},{"text":"The lambda values used to calculate the Rd value are determined under the guidelines of NBN B 62-002 or an ETA (European Technical Approval), or appear on the product's CE marking and accompanying declaration of performance (DoP).","evidenceIds":["e10"]},{"text":"Only cavities without earlier insulation, of spaces that are directly or indirectly heated after insulation (art. 1, 2° and 3°: a directly heated space has a building-bound heat emitter; an indirectly heated space is not itself directly heated but shares at least one non-permanent opening with a directly heated space of the same building unit).","evidenceIds":["e2","e7","e12","e13"]},{"text":"Materials, placing techniques and installers comply fully with the STS referred to in art. 1, 1°, of the royal decree of 1 February 2018 on the statutes and procedure for establishing the Technical Specifications.","evidenceIds":["e8"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]},{"text":"Point 5.5 of STS 71-1 does not apply.","evidenceIds":["e3"]}],"timing":[{"text":"Applies only to premium applications made from 1 July 2025 to 28 February 2026: the decree of 26 June 2025 entered into force on 1 July 2025 (its art. 8) and its art. 7 keeps the ministerial decree of 20 May 2022 for applications made before 1 July 2025; the ministerial decree of 25 February 2026 repeals it (art. 7, in force on 1 March 2026 under its art. 9) and keeps it applicable only to premium applications made before 1 March 2026 (art. 8). Applications from 1 March 2026 follow the 2026 decree (cavity-wall rules in lk-243bac97-6d47-4970-8f25-32ddf403b652).","evidenceIds":["e14","e15","e16","e17","e18"]}],"quantities":[{"text":"50 mm; 0.065 W/m.K.","evidenceIds":["e1"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit (Flemish Government Energy Order) of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Applications made from 1 March 2026 follow the ministerial decree of 25 February 2026 (cavity walls: lk-243bac97-6d47-4970-8f25-32ddf403b652). One difference for this category: the 2026 text accepts lambda values under ETA guidelines or on the CE marking and declaration of performance and no longer names NBN B 62-002. A file from the earlier period is still judged by the 2025 rules.","The STS reference of art. 2, 2°, h) is quoted in full (e8); the royal decree of 1 February 2018 and the STS documents (including STS 71-1) are not archived and were not checked. The 'premiewoning', 'woongebouw' and 'collectief woongebouw' categories of item 11) are not defined in art. 1 of this decree and were not looked up. The attestation and evidence are those of art. 3, second paragraph, 7°, of the Flemish Government decree of 4 February 2022 (single desk), which was not read here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e14","e15"],"note":"Art. 8 of the ministerial decree of 26 June 2025. Premium applications made before 1 July 2025 stay under the decree of 20 May 2022 (art. 7)."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e16","e17","e18"],"note":"Exclusive, by date of the premium application: repealed by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e16","e18"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules keep applying to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e17"]}],"verifiedOn":"2026-12-25"}}
```

## lk-b616b826-2441-4851-b39f-0743e4257166

- inputSha256: `c3cc42a655154689ad98b3600733b6ec9bbf0de6e7263136e863e3c1620d3467`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-16488804c1df152158ee3dab (context), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (cited), flemish-energy-decree-2010/p-e771738d0b44dd7e21f5c1ff (context), flemish-energy-decree-2010-codex-2027-01-07/p-f9b24f30d92ecdaa254f108b (context), flemish-energy-decree-2010-codex-2027-01-07/p-365da706bb21bf99ad62338b (cited), flemish-energy-decree-2010-codex-2027-01-07/p-1085d87ca519276362ad19d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b616b826-2441-4851-b39f-0743e4257166","kind":"exception","title":"Flemish Energiebesluit art. 9.1.21 (version from 23 February 2017): the EPB requirements do not apply to a building with an environmental permit for urban-development acts of limited duration, if the total duration of that permit is at most two years","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-c3c4d3cf7f8877ba29ba2831","versionId":"1285886","versionStart":"2017-02-23","quote":"De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt."},{"id":"e2","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-365da706bb21bf99ad62338b","quote":"Artikel 9.1.21. ( 23/02/2017 - ... )"}],"actor":{"text":"Permit holder or builder of a building with a temporary permit.","evidenceIds":["e1"]},"action":{"text":"Does not have to meet the EPB requirements for that building.","evidenceIds":["e1"]},"conditions":[{"text":"The environmental permit for urban-development acts is granted for a limited duration under art. 68, second paragraph, of the decree of 25 April 2014 on the environmental permit.","evidenceIds":["e1"]},{"text":"The total duration of that permit does not exceed two years.","evidenceIds":["e1"]}],"timing":[{"text":"Version from 23 February 2017; the consolidation of 7 January 2027 still shows it without an end date.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At most two years, counted as the total duration of the temporary permit.","evidenceIds":["e1"]}],"limitations":["The text does not say that it carries out the power for \"temporary constructions\" of Energy Decree art. 11.1.4, 6° (lk-fc118191-f2d9-475f-9930-09d04bffe484). Whether a temporary construction outside this article is exempt stays UNKNOWN.","How an extension of the permit beyond two years is treated is not stated beyond the words \"total duration\".","Archived wording only (Codex Vlaanderen); the Belgian Official Gazette texts were not read, except the decree of 29 May 2026 as archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","evidenceIds":["e1"],"note":"Successor for the exemption of art. 9.1.21, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex version of art. 9.1.21. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The consolidation of 7 January 2027 shows no end date."},"verifiedOn":"2026-12-25"}}
```

## lk-b7347284-c73d-41ed-95bc-f87935637dc9

- inputSha256: `32597bd14cfdf397fb914146703f6f6493f0f51efeafa2cb798438171c6ebe15`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2a1fd55609c7df725d968b04 (context), flemish-energy-decree-2010/p-0a1ee4ad800e1e551cfa4c48 (cited), flemish-energy-decree-2010/p-d6b6c7e2cea067d78e571d59 (context), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (context), flemish-energy-climate-amending-decree-2026-05-29/p-2c69bcfac4e2ce5aec1af5dc (cited), flemish-energy-climate-amending-decree-2026-05-29/p-a724682977772969e0e18a10 (context), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-219aadcb147b3ad7a79603f3 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7347284-c73d-41ed-95bc-f87935637dc9","kind":"exception","title":"Flemish Energiebesluit art. 9.1.22, first paragraph, for files notified or applied for up to and including 31 December 2026: the EPB requirements do not apply to a detached building with a total usable floor area under 50 m², unless it contains a care dwelling (zorgwoning)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0a1ee4ad800e1e551cfa4c48","versionId":"1545997","versionStart":"2026-07-20","quote":"De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-2c69bcfac4e2ce5aec1af5dc","quote":"Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede \", tenzij het gebouw een zorgwoning bevat\" opgeheven."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-219aadcb147b3ad7a79603f3","quote":"Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027."}],"actor":{"text":"Builder of a detached building with a total usable floor area under 50 m².","evidenceIds":["e1"]},"action":{"text":"Does not have to meet the EPB requirements for that building, unless the building contains a care dwelling (zorgwoning).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The building is detached and its total usable floor area is under 50 m².","evidenceIds":["e1"]},{"text":"The notification is made, or the environmental permit for urban-development acts is applied for, up to and including 31 December 2026.","evidenceIds":["e3"]}],"exceptions":[{"text":"A building that contains a care dwelling is not exempt under this rule.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The date of the notification or permit application decides, not the date of the works. A file from before 1 January 2027 keeps this rule afterwards.","evidenceIds":["e3"]}],"quantities":[{"text":"Total usable floor area strictly under 50 m².","evidenceIds":["e1"]}],"limitations":["For files from 1 January 2027 the exception for care dwellings no longer applies: lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970. The Codex already shows that new wording from 20 July 2026; art. 68 of the decree of 29 May 2026 limits it to later files.","The complete earlier wording of art. 9.1.22 is not archived. The words on the care dwelling are known from art. 37 of the decree of 29 May 2026, which deletes them; the rest is read in the present text. When this rule started, and whether other conditions applied to older files, was not established.","The enabling power is Energy Decree art. 11.1.4, 7° (lk-fc118191-f2d9-475f-9930-09d04bffe484). The second paragraph of art. 9.1.22, on small non-residential units in industrial or agricultural buildings, is not part of this record. How the floor area of several units or a later extension is counted was not examined.","Archived wording only (Codex Vlaanderen); the Belgian Official Gazette texts were not read, except the decree of 29 May 2026 as archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","evidenceIds":["e1","e3"],"note":"Successor for the exemption of art. 9.1.22, first paragraph, for this file period, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The earlier version of art. 9.1.22 is not archived. According to art. 37 of the decree of 29 May 2026 it was changed by decrees of 4 April 2014 and 10 December 2021, but which wording came from which decree is not shown."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Exclusive, by date of the file: a file notified or applied for from 1 January 2027 follows the new wording (art. 68 of the decree of 29 May 2026)."},"transitional":[{"text":"Files notified or applied for before 1 January 2027 keep the older wording (art. 68).","evidenceIds":["e3"]}],"verifiedOn":"2026-12-25"}}
```

## lk-d88df858-7265-44d8-bf92-d9a2af248217

- inputSha256: `c1708b2467eec7355b3ea053d11b9b4327a2aef926a779ab7041649194376782`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (cited), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (cited), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-0701346fbc2d0336d4f08d08 (context), flemish-energy-decree-2010-codex-2027-01-07/p-77222a28c81c9cf7420abd61 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-99c7033e1d61918d21fdaeac (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (cited), flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), flemish-housing-code-government-decree-2021/p-935d6ecb506116c88a83fd09 (context), mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (context), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (context), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (context), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-3010681a894f7d09f07470be (context), flemish-housing-code-government-decree-2021/p-0022a405b68319ea46e11655 (cited), flemish-housing-code-government-decree-2021/p-6adef4ee871791f69adbffe5 (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-d7afa8c9e794645a045f69bf (cited), flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d88df858-7265-44d8-bf92-d9a2af248217","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (guidance, published 1 June 2026), outer walls, read with Energiebesluit art. 6.4.1/1, § 1, first paragraph, 2° to 4° and art. 7.9.2/0/12 and Besluit Vlaamse Codex Wonen art. 5.189, § 2, 2°: only walls of (in)directly heated spaces count; cavity filling under STS 71-1; inside insulation with Rd ≥ 2 m²K/W placed under architect supervision or by a contractor with the competence certificate (or validated by a certificate holder); outside insulation with Rd ≥ 3 m²K/W; an extra layer below those values does not count for MVP; the sheet says it counts for MVL, but art. 7.9.2/0/12 grants the loan for additional inside or outside insulation placed by a contractor to reach the minimum Rd (2 or 3 m²K/W) and does not name cavity filling; for MVP applications from 1 March 2026 only owner-occupiers in income category 3 or 4, landlords letting to a housing company and works on common parts of residential buildings remain; from 1 January 2027 associations of co-owners can also get the loan for related works that the minister designates","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of\naannemer begeleid door architect"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-4ac06c04c5e6d20a8f4c55e3","quote":"- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde\nmuuroppervlakte"},{"id":"e91","sourceId":"mvp-contractor-information-sheet","passageId":"p-fd6bf2aa795b4c80d94a7264","quote":"5\nKomt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat."},{"id":"e16","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"2° buitenmuurrenovatie:\na) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:\n1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."},{"id":"e24","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;"},{"id":"e25","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-f207a6a863ab948fe1dcd86f","versionId":"1535839","versionStart":"2026-01-01","quote":"2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;"},{"id":"e27","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);\ne) de verwijdering van asbesthoudende gevelbekleding;\nf) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;\ng) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);"},{"id":"e28","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9bce90d1d83e76fdcab6ad29","versionId":"1535853","versionStart":"2026-01-01","quote":"De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c)."},{"id":"e31","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e32","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Welke informatie moet de factuur verplicht vermelden?"},{"id":"e33","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of\nvan de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1\n• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e34","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’"},{"id":"e92","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e93","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e94","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"1° 50% voor de verhuurder;\n2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;\n3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°."},{"id":"e95","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-0022a405b68319ea46e11655","versionId":"1448046","versionStart":"2022-07-01","quote":"8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan."},{"id":"e96","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e97","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Artikel 7.9.2/0/12. ( 01/01/2027 - ... )"},{"id":"e98","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-77222a28c81c9cf7420abd61","quote":"Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen."},{"id":"e99","sourceId":"flemish-energy-decree-2010","passageId":"p-d7afa8c9e794645a045f69bf","versionId":"1535845","versionStart":"2026-01-01","quote":"De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd."}],"actor":{"text":"The contractor placing outer-wall insulation for a customer who applies for Mijn VerbouwPremie (MVP) or Mijn VerbouwLening (MVL).","evidenceIds":["e1","e3"]},"action":{"text":"For the work to count, insulates outer walls of (in)directly heated spaces: cavity filling with materials, techniques and installers fully meeting the STS; inside insulation with a new layer of Rd at least 2 m²K/W; outside insulation with a new layer of Rd at least 3 m²K/W.","evidenceIds":["e1","e2","e11","e12","e13","e14"]},"conditions":[{"text":"Inside insulation: the sheet says 'by a certified contractor or a contractor supervised by an architect'; the binding text requires that the works are supervised by an architect registered with the Order of Architects who exercises a supervisory task, or that the materials are placed by a contractor whose manager or an employee holds, at the time of the works, the competence certificate for inside-wall insulation (art. 8.5.1, § 1, 8°); a contractor without that certificate has the quality of the work validated by a holder of the certificate.","evidenceIds":["e3","e15"]},{"text":"Related outer-wall works count only if sufficient new insulation is placed (sheet). Binding: art. 5.189, § 2, first paragraph, 2°, d) and g) list wall replacement and facade finishing only together with the outer-wall insulation of a), b) or c), respectively b); e) asbestos cladding removal and f) balcony balustrades count for MVP only together with a), b) or c) (§ 3, second paragraph), and for MVL together with a), b) or c) or where the applicant shows that the outer wall concerned meets the insulation level of art. 6.4.1/1, first paragraph, 2°, 3° or 4° (art. 7.9.2/0/12, last paragraph, 2°).","evidenceIds":["e5","e27","e28","e26"]},{"text":"For MVP the Besluit Vlaamse Codex Wonen lists outer-wall insulation 'volgens de criteria door of krachtens' art. 6.4.1/1, § 1, first paragraph, 2° to 4°.","evidenceIds":["e16"]},{"text":"The sheet lists, under 'Welke informatie moet verplicht op de offerte staan?' and 'Welke informatie moet de factuur verplicht vermelden?', the technical and energy properties of the materials used, 'zoals specifiek vermeld bij elke categorie van werken', and the areas of the renovated constructions (roof, outer wall, floor, windows and doors); its footnote points for the details to the per-category annex, headed 'technische info sterk aangeraden om te vermelden op de offerte/factuur', which for this category lists, for cavity filling, brand, type, lambda value, cavity width and filled wall area. Agency guidance; this record does not establish which particulars a binding text requires.","evidenceIds":["e31","e32","e33","e34","e9"]},{"text":"For MVL, art. 7.9.2/0/12, first paragraph, 1° grants the loan for the categories of works of art. 5.189, § 2, first paragraph, 1° to 6°, which include the outer-wall insulation of 2°, a) to c) with the art. 6.4.1/1, § 1, first paragraph, 2° to 4° criteria; for those investments the dwelling or building must have been connected to the distribution network or first used before 1 January 2006.","evidenceIds":["e21","e16","e23","e25"]},{"text":"MVP, who can still apply: the premiums of art. 6.4.1/1 are fixed only for applications up to and including 28 February 2026. For applications from 1 March 2026 there remain the allowance of the Besluit Vlaamse Codex Wonen, for owner-occupiers in income category 3 or 4 (art. 5.187) and for landlords who let the dwelling to a housing company (woonmaatschappij) for at least nine years (arts. 5.186, 8° and 5.191, § 3), and the premium for works on the common parts of residential buildings (Energiebesluit art. 6.4.1/2, § 2). Other conditions for the applicant are not listed here.","evidenceIds":["e92","e93","e95","e94","e96"]}],"exceptions":[{"text":"An (additional) insulation layer with Rd below 2 m²K/W (inside) or 3 m²K/W (outside): the sheet's footnote 5 says it does not qualify for MVP but does qualify for MVL. The binding text is narrower for MVL: art. 7.9.2/0/12, first paragraph, 5° grants the verbouwlening for 'de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd' of art. 6.4.1/1, § 1, first paragraph, 1°, 3°, 4° and 5°, that is 3 m²K/W outside and 2 m²K/W inside (cavity filling, 2°, is not named), for a dwelling or building connected to the electricity distribution network before 1 January 2006 or first used before that date; the sheet's unconditional statement is guidance and the instrument leads. How existing and additional insulation are assessed together to reach that minimum is not further specified in the text read.","evidenceIds":["e6","e7","e91","e22","e23","e13","e14","e24"]},{"text":"Not eligible according to the sheet, among others: works on shared walls built against on both sides.","evidenceIds":["e8"]}],"timing":[{"text":"The version of art. 7.9.2/0/12 with these loan rules runs from 1 January 2026; the version from 1 January 2027 repeats the parts used here.","evidenceIds":["e26","e97","e24"]},{"text":"From 1 January 2027 a new second paragraph also grants the loan to an association of co-owners for works that are related to the works of the first paragraph; the minister designates them. Until 31 December 2026 the article has no such rule, and for outer-wall works of art. 5.189 the conditions of its last paragraph stay in both versions.","evidenceIds":["e97","e98"]},{"text":"Under the general scheme the loan can be applied for up to and including 31 July 2032 (art. 7.9.2/0/14; a smaller loan for listed borrowers follows).","evidenceIds":["e99"]}],"quantities":[{"text":"Rd ≥ 2 m²K/W (inside) and Rd ≥ 3 m²K/W (outside) for the new layer; cavity filling under the STS (the sheet names STS 71-1).","evidenceIds":["e13","e14","e3","e4","e2","e12"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26' (mvp-contractor-information-sheet, SHA-256 96b5ee5d…ed9b0, authority INSTRUCTION): agency guidance, not law. Whether it is still current was not verified. The sheet numbers its footnotes across the document: footnote 3 (text on page 2/9) reads 'Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL' and footnote 5 (text on pages 6/9 and 9/9) 'Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL'; the markers are attached as quoted.","Binding criteria: Energiebesluit art. 6.4.1/1, § 1, first paragraph (flemish-energy-decree-2010, version 1536065 from 1 January 2026), whose premium rows in that version cover applications filed up to 28 February 2026; for Mijn VerbouwPremie the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, art. 5.189, § 2, version 1535853 from 1 January 2026) lists the works and refers to the criteria set 'door of krachtens' art. 6.4.1/1, § 1, first paragraph; the detailed rules from 1 March 2026 are in the ministerial decree of 25 February 2026 (separate records). For Mijn VerbouwLening, Energiebesluit art. 7.9.2/0/12 (flemish-energy-decree-2010, version 1535839 from 1 January 2026, no later version archived in that source) was read: first paragraph, 1° and 5°, the paragraph on buildings for the investments of 1° and 5° (connected to the distribution network or first used before 1 January 2006) and the last paragraph on related works; the version from 1 January 2027 (flemish-energy-decree-2010-codex-2027-01-07) has the same wording for these parts and adds a paragraph for associations of co-owners (see timing). No ministerial decree that designates the related works is archived, so which works count is not known; the other changes of 1 January 2027 for associations (number of loans and total amount) are not stated here. Art. 5.189, § 2 also states that works 1° to 6° 'komen in aanmerking voor een verbouwlening'. The other loan conditions (art. 7.9.2/0/8 and following, ministerial rules) were not read for this record; the sheet's MVL statements are guidance and the instrument leads where they differ. In the extracted art. 6.4.1/1 table the architect or certificate condition stands next to the row for applications filed before 1 July 2025; which application rows it covers is not clear from the extraction. The STS condition for cavity filling likewise stands in the 'bijkomende voorwaarden' column of the row for applications filed before 1 July 2025, with the same uncertainty. For MVP from 1 March 2026 see lk-0ebf1175-6fcd-4687-bda2-c974b674fd12 (inside) and lk-5672d69b-afc4-46a3-9214-48a49ab329ef (outside). STS 71-1 and art. 8.5.1 are not archived or were not read.","The extraction prints the outside value as 'Rd 3 ≥ m²K/W'; it is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3°.","The technical data the sheet lists for quotes and invoices are headed 'TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR': a strong recommendation of the agency for these details, while the sheet's general lists of what quotes and invoices 'verplicht' state include the technical and energy properties per category and the areas; both are agency guidance.","Research proposition only, not legal advice and not an executable rule; it does not establish that a work, building or person qualifies, that anyone complies or that a premium or loan will be granted."],"relationships":[{"type":"SPLIT_FROM","target":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: outer-wall insulation (cavity, inside, outside)"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e11","e13","e14","e16","e21","e22","e26"],"note":"Start of the archived Codex versions of arts. 6.4.1/1 and 7.9.2/0/12 of the Energiebesluit and art. 5.189 of the Besluit Vlaamse Codex Wonen that hold these rules. Earlier versions may have applied before. The information sheet is guidance of 1 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the minimum values. Art. 7.9.2/0/12 gets a new version on 1 January 2027 that repeats the parts used here and adds a rule for associations of co-owners. For most applicants the premium part closed after 28 February 2026 (see conditions)."},"verifiedOn":"2026-12-25"}}
```

## lk-fc118191-f2d9-475f-9930-09d04bffe484

- inputSha256: `b6176fd38218e434c280009726e4b3d9e0a96aa7e5c9121325c54e073bbd2220`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc118191-f2d9-475f-9930-09d04bffe484","kind":"exception","title":"Flemish Energy Decree art. 11.1.4, 6° and 7° (version from 9 April 2022): the Flemish Government may grant exemptions or derogations from the EPB requirements for temporary constructions and for detached buildings with a total usable floor area under 50 m²; this power alone exempts no building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"6° voor tijdelijke constructies;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;"}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May grant exemptions or derogations from the EPB requirements that it sets, among others for the two categories below.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Point 6°: temporary constructions.","evidenceIds":["e2"]},{"text":"Point 7°: detached buildings with a total usable floor area under 50 m².","evidenceIds":["e3"]}],"timing":[{"text":"Version from 9 April 2022.","evidenceIds":["e1"]}],"quantities":[{"text":"Under 50 m² total usable floor area.","evidenceIds":["e3"]}],"limitations":["A builder can rely only on an exemption that the Government laid down in the Energiebesluit: art. 9.1.21 for buildings with a temporary permit (lk-b616b826-2441-4851-b39f-0743e4257166) and art. 9.1.22 for detached buildings under 50 m² (lk-b7347284-c73d-41ed-95bc-f87935637dc9 for files before 1 January 2027, lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970 for later files).","Whether a temporary construction outside art. 9.1.21 is exempt is not settled by these texts and stays UNKNOWN. The other points of art. 11.1.4 are not part of this record.","Archived wording only (Codex Vlaanderen); the Belgian Official Gazette texts were not read, except the decree of 29 May 2026 as archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-25d5af94-5f8a-4076-ab9d-49d5bd344598","evidenceIds":["e1","e2","e3"],"note":"Successor for the enabling power, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e1"],"note":"Start of the archived Codex version of art. 11.1.4. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version shows no end date."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-2a1fd55609c7df725d968b04 (context by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010 p-0a1ee4ad800e1e551cfa4c48 (cited by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-decree-2010 p-d6b6c7e2cea067d78e571d59 (context by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
In afwijking van artikel 9.1.15, gelden voor de bestaande, niet herbouwde delen van renovaties van beschermde monumenten en bestaande gebouwen die deel uitmaken van een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, de volgende vrijstellingen :
1° andere vernieuwde en na-geïsoleerde constructieonderdelen dan daken en vloeren, hoeven niet te voldoen aan de maximale U-waarden en minimale R-waarden, vermeld in bijlage VII.
2° in de bestaande ruimten waar vensters worden vervangen, gelden geen ventilatie-eisen.
In afwijking van artikel 9.1.15, 1°, kan van die eisen voor daken en vloeren worden afgeweken als de toepassing van die eisen het karakter of aanzicht van het gebouw op onaanvaardbare wijze zou veranderen.
In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (context by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-2c69bcfac4e2ce5aec1af5dc (cited by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 37. In artikel 9.1.22, eerste lid, van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 4 april 2014 en 10 december 2021, wordt de zinsnede ", tenzij het gebouw een zorgwoning bevat" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a724682977772969e0e18a10 (context by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 38. Aan artikel 9.1.23 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 20 mei 2011, 29 november 2013 en 16 mei 2014 en 13 januari 2017, wordt een derde lid toegevoegd, dat luidt als volgt:
"In afwijking van artikel 9.1.12/5, geldt er voor de gedeeltelijke herbouw van gebouwen die deel uitmaken van een beschermd monument of een beschermd cultuurhistorisch landschap, stads- of dorpsgezicht een vrijstelling van het S-peil.".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-219aadcb147b3ad7a79603f3 (cited by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Art. 68. Artikels 33, 34, 36, 37, 38, 39 en 54 zijn uitsluitend van toepassing op dossiers waarvoor de melding wordt gedaan, of de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend vanaf 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-135bcd7f-c9d4-4341-a3f6-3d41e36d3970, lk-b7347284-c73d-41ed-95bc-f87935637dc9)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### mvp-contractor-information-sheet p-4ac06c04c5e6d20a8f4c55e3 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5
- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is
- behandeling tegen optrekkend vocht door waterkerende laag of injectie muren (zie categorie
voorbereidingswerken isolatie)
- behandeling tegen kelder- en huiszwam, incl. verwijderen aangetast hout, reinigen aangetaste delen,
vervangen verwijderd hout en chemische behandeling oppervlakken (zie categorie voorbereidingswerken
isolatie)
- (isolatie)werken aan gemeenschappelijke buitenmuren van gesloten/halfopen bebouwing
- kaleien
- spuitkurk indien niet samen aangebracht met nieuwe buitenmuurisolatie
- natte of droge bepleistering op binnenkant van buitenmuur (gips-, kalk-, en leembepleistering), ook niet
wanneer de isolatie langs de binnenkant van de buitenmuur wordt geplaatst
- bevloering van balkon
- muurbekledingen (lambriseringen), coatings, waterdichte cementeringen, elektro-osmose...
- siliconenharsbepleistering of andere niet-kalkgebonden bepleistering
- uitslijpen en hervoegen van een bestaande gevel
- vloer- en wanddrainage, pompinstallaties en pompputten
- na-isolatie van al deels geïsoleerde spouwen
- afwerking van buitenmuren (gevelbekleding) bij bestaande isolatie of nieuwe spouwmuurisolatie
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
```

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde
muuroppervlakte
- nieuw geplaatste isolatie langs binnen- of buitenkant: geïsoleerde oppervlakte, merk, type en Rd-waarde
Vloer
KOMT IN AANMERKING
isolatiewerken
- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een
verwarmde ruimte, met Rd ≥ 2 m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- fundering en behandeling stabiliteitsproblemen
- afbraak en opbouw van draagvloer op gelijkvloers
- aanbrengen van dekvloer (chape) op gelijkvloers
- asbestverwijdering
- wapening
KOMT NIET IN AANMERKING
- renovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5
- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)
- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)
- ondervloer (bv. bij laminaat)
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- vloer- en wanddrainage, incl. plaatsing van pompinstallaties of pompputten.
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte
5
Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL.
instructies voor aannemers SNELSTARTKAART 6/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Ramen en deuren
KOMT IN AANMERKING
enkel ramen en deuren van (in)direct verwarmde ruimtes
vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,
garagepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn
beglazing:
- plaatsing van hoogrendementsglas, transparante kunststofplaten (polycarbonaat) en lichtkoepels met een
U(g) waarde van maximum 1 W/m²K
- beglazing van voorzetramen die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
buitenschrijnwerk
```

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met
ventilatieroosters in de ramen
de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale
ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het
schrijnwerk. Zie voor meer informatie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-
verbouwpremie/mijn-verbouwpremie-voor-ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
- https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
- plaatsing van volle buitendeuren
- plaatsing van borstweringen of balustrades bij lage ramen mits plaatsing hoogrendementsglas
- voorzetramen met beglazing die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
- afbraak en afvoer van oude ramen, vensters en buitendeuren en van oude borstweringen en balustrades bij
lage ramen
- plaatsing van nieuwe venstertabletten en dorpels bij nieuw schrijnwerk (met hoogrendemenstglas of volle
buitendeur)
- bijwerken van pleisterwerk en terugplaatsen van rolluiken
KOMT NIET IN AANMERKING
- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)
- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de
toegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

### flemish-energy-decree-2010 p-f207a6a863ab948fe1dcd86f (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-0701346fbc2d0336d4f08d08 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Artikel 7.9.2/0/11. ( 01/01/2027 - ... )
Voor nieuwe aanvragen van de verbouwlening door de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1° tot en met 7° geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3°, 4° en 5°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
Voor nieuwe aanvragen van de verbouwlening door de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, geldt de wettelijke rentevoet, verminderd met twee procent, vanaf de tweede werkdag na de bekendmaking van de wettelijk rentevoet in het Belgisch staatsblad door de bevoegde federale instantie.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het vierde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het vierde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-77222a28c81c9cf7420abd61 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Artikel 7.9.2/0/12. ( 01/01/2027 - ... )
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, wordt de verbouwlening ook verstrekt voor de werken die samenhangen met de werken, vermeld in het eerste lid. De minister bepaalt de werken die in aanmerking komen.
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het derde lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-99c7033e1d61918d21fdaeac (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4° en 6°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, worden maximaal drie verbouwleningen toegekend, die tegelijkertijd kunnen lopen. Het totaalbedrag van alle toegekende verbouwleningen aan een vereniging van mede-eigenaars kan nooit hoger zijn dan 60.000 euro, vermeerderd met 40.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### flemish-energy-decree-2010 p-a0e872d6c02bd59a51b7e71d (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening bedraagt maximaal:
1° één keer het factuurbedrag voor de investeringen, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, inclusief de toepasselijke btw;
2° één keer het factuurbedrag voor de investeringen, vermeld in artikel 7.9.2/0/12, eerste lid, 2° tot en met 5°, van dit besluit, inclusief de toepasselijke btw;
3° ...;
4° ...
Met behoud van de toepassing van het eerste lid mag het maximale bedrag dat bij een energiehuis kan worden geleend, gecumuleerd niet hoger zijn dan 60.000 euro per woning en niet lager dan 4000 euro per woning.
Het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in een gebouw waarvoor er een vereniging van mede-eigenaars opgericht is, mag in elk geval niet meer bedragen dan het bedrag dat is vermeld in de offertes, verminderd met de inzet uit het reservefonds van de vereniging van mede-eigenaars voor de voormelde werken, vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom. Als er geen vereniging van mede-eigenaars is, bedraagt het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in elk geval niet meer dan het bedrag dat is vermeld in de offertes vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom.
In de gevallen vermeld in artikel 7.9.2/0/8, 1° tot en met 5°, en met behoud van de toepassing van het derde lid kan de toegekende verbouwlening aangewend worden voor de financiering van werken aan de woning en voor de financiering van werken aan de gemene delen. In elk geval mag de verbouwlening gecumuleerd niet meer bedragen dan het bedrag, vermeld in het tweede lid.
In afwijking van het tweede lid is het bedrag van de lening aan een vereniging van mede-eigenaars niet hoger dan 60.000 euro vermeerderd met 25.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, en is het niet lager dan 5.000 euro. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
In afwijking van het eerste lid en met behoud van de toepassing van het tweede tot en met het vijfde lid, kan aan een particulier, een niet-commerciële instelling of een coöperatieve vennootschap waaraan een energielening als vermeld in artikel 7.9.2, is toegekend, een verbouwlening worden toegestaan voor hetzelfde onroerend goed, of een gedeelte ervan, op voorwaarde dat het maximale leningsbedrag wordt verminderd met het bedrag van de eerder toegekende energielening.
```

### flemish-housing-code-government-decree-2021 p-935d6ecb506116c88a83fd09 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd.
```

### mvp-contractor-information-sheet p-e4c3a4f87020307858e646a3 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
WAARVOOR DIENT DIT INFORMATIEBLAD?
Doel
Wanneer een klant van u een aanvraag indient voor Mijn VerbouwLening (MVL)/Mijn VerbouwPremie (MVP), moet hij
stavingsstukken voorleggen om zijn aanvraag te ondersteunen. Dit informatieblad maakt u wegwijs in de
stavingsstukken die u als aannemer moet bezorgen, zoals de offertes, facturen en technische attesten.
Goede praktijken
• In elke categorie van werken gelden een aantal voorwaarden om aanspraak te kunnen maken op MVL/MVP. Denk
maar aan de Rd-waarde van dakisolatie, de Ug-waarde van beglazing, de energie-efficiëntie van een warmtepomp,
enz. Informeer uw klanten goed over deze voorwaarden.
• Voeg zoveel mogelijk details aan uw offertes en facturen toe. Hoe meer details, hoe sneller de aanvraag van uw
klant behandeld kan worden.
• Als u meerdere categorieën van werken (zoals bepaald bij MVL en MVP) in eenzelfde offerte of factuur opneemt, is
het belangrijk dat u de kosten duidelijk opsplitst.
Meer informatie
Op deze webpagina’s vindt u steeds de recentste informatie:
• Mijn VerbouwLening: https://www.vlaanderen.be/lenen-voor-een-woning/mijn-verbouwlening
• Mijn VerbouwPremie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie
• Vind het energiehuis van uw werf: https://mijnenergiehuis.be/#energyhous-map-section
```

### mvp-contractor-information-sheet p-e9aeaad294d0285faeac63b4 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
OFFERTES
Waarvoor dienen de offertes?
Offertes zijn nodig om
• een Mijn VerbouwLening aan te vragen
• een aanvraag Mijn VerbouwPremie te ondersteunen als de facturen niet voldoende gedetailleerd zijn.
Welke informatie moet verplicht op de offerte staan?
• uw adres- en bedrijfsgegevens en btw-nummer
• offertenummer en -datum
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de te gebruiken materialen (bv. isolatie) en/of van het te plaatsen
toestel.1
• de oppervlakte(n) van de te renoveren constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de offerte.
• Betreft de offerte meerdere categorieën van werken, splits de kosten dan op per categorie van werken.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie, inclusief de kostprijs, op volgens
de deelwerken die uitgevoerd zullen worden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en
andere renovatiewerken op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
```

### mvp-contractor-information-sheet p-da2df13f6fb33d3ddcd407e3 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) te huren materiaal om de werken uit te voeren
o parkeerverbod
1
Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’
van elke categorie van werken) op blz. 5 van dit instructieblad.
2
Een niet-exhaustief overzicht van de deelwerken per categorie van werken vindt u in bijlage van dit instructieblad.
instructies voor aannemers SNELSTARTKAART 1/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
FACTUREN
Waarvoor dienen de facturen?
Facturen zijn nodig om:
• een (stuk van) Mijn VerbouwLening uitbetaald te krijgen
• Mijn VerbouwPremie aan te vragen (max. 2 jaar oud, min. €1.000 excl. btw).
Welke informatie moet de factuur verplicht vermelden?
• uw adres- en bedrijfsgegevens en btw-nummer
• factuurnummer en -datum
```

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### flemish-housing-code-government-decree-2021 p-c55b9d9fcc004167f51b3c87 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De kosten en lasten voor de verhuurder zijn de kosten en lasten die verbonden zijn aan de eigendom van de woning, zoals:
1° de kosten die verbonden zijn aan de berekening en opvolging van de maandelijkse voorafbetalingen en de jaarlijkse afrekening van de kosten en lasten, vermeld in artikel 1, §1;
2° de kosten die verbonden zijn aan:
a) de aanleg van groenruimten;
b) grote onderhoudswerken in de gemeenschappelijke delen en groenruimten, zoals het volledig (her)schilderen van de gemeenschappelijke delen en traphallen;
c) de aankoop, de installatie, het herstel en het groot onderhoud van liften, centraleverwarmingsinstallaties, ventilatiesystemen, regenwaterinstallaties, warmwatertoestellen, zonne-energiesystemen, zonneweersystemen en branddetectie-, brandbestrijdings- en beveiligingssystemen;
3° de belastingen, heffingen en retributies die verbonden zijn aan het bezit van de woning.
Art. 2. Als de verhuurder een onderhoudscontract heeft gesloten, kan het gedeelte van de kosten dat ten laste is van de huurder, aan hem worden doorgerekend.
Art. 3. De kosten en lasten die aan de huurder aangerekend worden, moeten overeenstemmen met de reële uitgaven van de verhuurder en worden aangerekend op basis van bewijskrachtige documenten.
Art. 4. Als de verhuurder de kosten of lasten, vermeld in artikel 1, §1, moet verdelen onder verschillende huurders, doet hij dat op de volgende wijze:
1° voor de kosten, vermeld in artikel 1, §1, 1°, wordt het verbruik per woningcomplex of per kostenplaats, als er individuele tellers per woning zijn, bepaald aan de hand van de tellerstand. De kosten van de huur, het onderhoud en het gebruik van de tellers worden gelijk verdeeld over de woningen. Als er alleen een collectieve teller met individuele meettoestellen in de woningen staat, worden de kosten van de huur, het onderhoud en het gebruik van de tellers verdeeld op basis van de opname van de individuele meterstand of op basis van de verdeelsleutel die wordt aanbevolen door de firma die de meters heeft geïnstalleerd. De kostprijs van de huur, het onderhoud en de opname van de meettoestellen wordt gelijk verdeeld over het aantal woningen, alsook eventuele andere vaste kosten. Als er een collectieve teller staat zonder individuele meettoestellen van water, worden de kosten verdeeld volgens het aantal bewoners per woning. Het verbruik van gas, stookolie, elektriciteit en andere energie wordt gelijk of proportioneel verdeeld op basis van de oppervlakte van de woningen, naargelang de beslissing van de verhuurder;
2° de kosten, vermeld in artikel 1, §1, 2°, worden per woningcomplex gelijk verdeeld over het aantal woningen. Als er alleen een collectieve teller staat zonder individuele meettoestellen en het verbruik van de gemene delen niet kan worden vastgesteld, worden de totale verbruikskosten per woningcomplex verdeeld overeenkomstig de werkwijze, vermeld in 1°;
3° de kosten, vermeld in artikel 1, §1, 3° en 4°, worden gelijk verdeeld over het aantal woningen waarvoor ze zijn gemaakt;
4° als de omniumbrandverzekering, vermeld in artikel 1, §1, 5°, betrekking heeft op verschillende woningen, verdeelt de verhuurder de kostprijs van de premie van de afstand van verhaal en de uitbreiding van het verhaal van derden gelijk over het aantal woningen, of volgens de sleutel die de verzekeraar aanbeveelt;
5° de kosten, vermeld in artikel 1, §1, 6°, worden gelijk verdeeld onder de huurders die van de antenne gebruikmaken;
6° als de kosten, vermeld in artikel 1, §1, 7° en 8°, samenhangen met de kosten, vermeld in artikel 1, §1, 1°, worden ze per woningcomplex verdeeld conform de verdeling van de desbetreffende verbruikspost. In de andere gevallen worden ze op basis van het aantal bewoners of de oppervlakte van de woningen gelijk of proportioneel verdeeld over het aantal woningen waarvoor de kosten zijn gemaakt, naargelang de beslissing van de verhuurder.
```

### flemish-housing-code-government-decree-2021 p-1dead1df2975673193cba4d0 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De tegemoetkoming conform dit hoofdstuk is afhankelijk van het inkomen van de bewoner en de gehuwde of wettelijk samenwonende partner die mee de premiewoning bewoont.
De volgende inkomenscategorieën zijn van toepassing:
1° inkomenscategorie 1: het inkomen bedraagt meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
2° inkomenscategorie 2: het inkomen bedraagt niet meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
3° inkomenscategorie 3: het inkomen bedraagt niet meer dan:
a) 42.340 euro voor een alleenstaande;
b) 59.270 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 59.270 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
4° inkomenscategorie 4: het inkomen bedraagt niet meer dan:
a) 24.230 euro voor een alleenstaande;
b) 36.340 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 36.340 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.
Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
De bewoner die niet voldoet aan de voorwaarden, vermeld in artikel 5.188, wordt ingedeeld in inkomenscategorie 1 als vermeld in het tweede lid.
```

### flemish-housing-code-government-decree-2021 p-ea8475f82e7225f793621610 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De bedragen vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer 132,96 van oktober 2024 (basisjaar 2013). Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing en afgerond naar het hogere tiental.
In het vijfde lid wordt verstaan onder gezondheidsindexcijfer: het prijsindexcijfer dat berekend wordt voor de toepassing van artikel 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen.
```

### flemish-housing-code-government-decree-2021 p-e1129a990aaf95c3582fc549 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
```

### flemish-housing-code-government-decree-2021 p-b0fc5d43d00c7b7d45d39a2e (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§3. Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 50% of 35% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
Het percentage, vermeld in het eerste lid, bedraagt:
1° 50% voor de verhuurder;
2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;
3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°.
§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
Als de aanvraag van de tegemoetkoming naast de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), ook andere werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, bevat, wordt de tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, tweede lid, 3°, voor de verhuurder en de bewoner, vermeld in paragraaf 3, tweede lid, 2° en op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
```

### flemish-housing-code-government-decree-2021 p-cdfec301d5909e7120e3380a (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§4. ...
```

### flemish-housing-code-government-decree-2021 p-3010681a894f7d09f07470be (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Bouwtechnische en conceptuele richtlijnen voor de realisatie en instandhouding van sociale woningen en voor de infrastructuuraanleg voor sociale woonprojecten als vermeld in artikel 4.3
```

### flemish-housing-code-government-decree-2021 p-0022a405b68319ea46e11655 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-housing-code-government-decree-2021 p-6adef4ee871791f69adbffe5 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-274e00f0-1385-4895-a30e-8c483fb61c21, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-7b939e0d-1574-4b2f-9426-507c8913376f, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
...
```

### flemish-energy-decree-2010 p-d7afa8c9e794645a045f69bf (cited by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd.
In afwijking van het eerste lid kunnen vanaf 1 augustus 2032 verbouwleningen van maximaal 15.000 euro en minimaal 1250 euro met een looptijd van ten hoogste honderdtwintig maanden aangevraagd worden door:
1° particulieren die behoren tot de prioritaire doelgroep van de verbouwlening;
2° particulieren, niet-commerciële instellingen en coöperatieve vennootschappen die de woning verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
3° niet-commerciële instellingen en coöperatieve vennootschappen voor de gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
4° de verenigingen van mede-eigenaars, voor de gemene delen van de gebouwen waarvoor ze verantwoordelijk zijn.
In afwijking van het tweede lid mag het bedrag van de lening aan een vereniging van mede-eigenaars niet lager dan 1250 euro en niet hoger dan 15.000 euro zijn, vermeerderd met 7.500 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context by lk-248bae32-d392-497a-93cd-dc58f5b93b01, lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21, lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-274e00f0-1385-4895-a30e-8c483fb61c21, lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-2ede9f1f7c2dd305722d99ff (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Artikel 6.4.1/1/4. ( 01/01/2026 - ... )
```

### flemish-energy-decree-2010-codex-2027-01-07 p-30158154461be38e14223f34 (cited by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-ac55ea6b76eaaa0d60342e72 (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3cf81c80075861fa8b37649b (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Art. 13. Aan artikel 6.4.1/1/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2020, worden de volgende wijzigingen aangebracht:
1° in het negende lid wordt tussen de woorden "opheffing ervan" en de zinsnede ", werd toegekend," de zinsnede "bij het besluit van de Vlaamse Regering van 18 september 2020" ingevoegd;
2° er wordt een tiende lid toegevoegd, dat luidt als volgt:
"De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1dec4f426eea355038b59452 (cited by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Art. 14. In artikel 6.4.1/1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 september 2020 en vervangen bij het besluit van de Vlaamse Regering van 18 december 2020, worden de volgende wijzigingen aangebracht:
1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:
"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."
2° in § 3, tweede lid, wordt een punt 4° toegevoegd dat luidt als volgt:
"4° de aanvraag van de premie voor de met betrekking tot de op de eindfactuur, vermeld in punt 2°, gedane investeringen wordt ingediend voor 1 juli 2022.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21, lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-274e00f0-1385-4895-a30e-8c483fb61c21, lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-274e00f0-1385-4895-a30e-8c483fb61c21, lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel
samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4
Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de
bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de
asbestverwijderingswerken correct zijn gemeld toevoegen.
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:
- verwijdering van asbesthoudende materialen in de dakbedekking of in het onderdak4
- een overzetdak, op voorwaarde dat de oorspronkelijke dakbedekking geen asbest bevat
- afbraak en plaatsing van dakstructuren en vervanging door draagkrachtige elementen (bv. kepers), incl. de
draagvloeren voor hellende/platte daken, de houten dakconstructie, de dakplaten en de hellingslagen
- plaatsing van onderdak bij hellende daken met het oog op wind- en waterdichtheid
- plaatsing van waterdichte bedekking, bv. dakpannen, leien, roofing, riet
- preventieve en curatieve behandeling van houten dakstructuren tegen zwammen en insecten (bv. drenken,
injecteren met schimmel- en insectendodende producten)
- plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers
- vervanging en plaatsing van dakgoten en afvoerpijpen. Ook de bekleding van bestaande dakgoten indien
samen met nieuwe waterdichte dakbedekking
- hellingschape of hellingsbeton bij de plaatsing van plat dak
- schouwwerken die gecombineerd zijn met werken aan draagstructuur/dakbedekking
KOMT NIET IN AANMERKING
```

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- dakrenovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5
- afwerking binnenkant van dak (bv. gipsplaten)
- natte of droge kalkbepleistering (gyproc) op muren en plafonds
- afdak boven een niet-gesloten ruimte, bijvoorbeeld boven een terras
- vervangen van een deel van de dakbedekking door zonnepanelen
- reinigen van de dakbedekking en het voorzien van een waterdichte verflaag/coating
- wegnemen en terugplaatsen van zonnepanelen
- overzetdak over asbesthoudende dakbedekking
- isolatie zoldervloer na isolatie hellend dak van dezelfde ruimte (en omgekeerd)
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde
- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde
Buitenmuur
KOMT IN AANMERKING
enkel werken aan buitenmuren van (in)direct verwarmde ruimtes
isolatiewerken:
- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1
- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of
aannemer begeleid door architect
```

### mvp-contractor-information-sheet p-8c948d8513502838dffde146 (cited by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- verwijdering van asbesthoudende gevelbekleding4
- afbraak en plaatsing van borstweringen en balustrades bij balkons
- herstelling van betonrot bij balkons
- voegen van een nieuw aangebrachte gevelsteen
- dorpels, gevelplinten en venstertabletten
- afbraak en opbouw van buitenmuren, incl. dragende en steunende elementen
instructies voor aannemers SNELSTARTKAART 5/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- naakte gemeenschappelijke muren (wachtmuren) waartegen niet gebouwd is/wordt
- bouwuitbreidingen, inclusief het afbreken en verplaatsen van een buitenmuur om de woning te vergroten
- plaatsing gevelsteen, gevelbekleding (bv. leien, pannen, plaatmateriaal, volkern, schroten…) en
gevelbepleistering (bv. siliconenhars, kurk…), indien isolatie langs buitenkant van de buitenmuur
- verwijderen oude spouwmuurisolatie bij het aanbrengen van nieuwe spouwmuurisolatie
- verbreden dakranden
KOMT NIET IN AANMERKING
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-2de4929c-60ee-41dc-b2c1-3f96533ea18c, lk-d88df858-7265-44d8-bf92-d9a2af248217)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-29d8f0eac7c9b368da6b28cf (context by lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-276c9d92dfb5324d130d20cc (cited by lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
Artikel 12.3.39. ( 01/01/2026 - ... )
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-5b0d27c44800991c99f9c18b (context by lk-7b939e0d-1574-4b2f-9426-507c8913376f)

```text
HOOFDSTUK IV. Slotbepalingen (... - ...)
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-30ed0be3a58bfa7ee522a6b0 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, § 1, achtste lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 1°, en in artikel 6.4.1/5, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0d82d27d97c82f95c9bc70f (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 2°, en in artikel 6.4.1/5, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-68bbcc3e8af818211a685ced (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 3°, en in artikel 6.4.1/5, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-f17fbb8c135a9fc34ddc1a14 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 4°, en in artikel 6.4.1/5, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, § 1, eerste lid, 5°, en in artikel 6.4.1/5, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-bacfb937ffb253147e8ab90c (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Vlaamse overheid
26 JUNI 2025. - Ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010
Omgeving
Rechtsgronden
Dit besluit is gebaseerd op:
- het Energiedecreet van 8 mei 2009, artikel 7.5.1, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013, artikel 8.7.1, gewijzigd bij het decreet van 4 juni 2021 en artikel 12.6.1, ingevoegd bij het decreet van 19 november 2021 en gewijzigd bij de decreten van 23 december 2022 en 19 april 2024;
- het Energiebesluit van 19 november 2010, artikel 6.4.1/1, § 1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/1/1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/5, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025 en artikel 6.4.1/5/1, zesde lid, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- de Inspectie van Financiën heeft advies gegeven op 21 mei 2025;
- de Raad van State heeft advies 77.803/1 gegeven op 19 juni 2025 met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN WONEN, ENERGIE EN KLIMAAT, TOERISME EN JEUGD BESLUIT:
HOOFDSTUK 1. - Nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-caf03d8689a4368b86adcbd1 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (context by lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (context by lk-b616b826-2441-4851-b39f-0743e4257166)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (cited by lk-b616b826-2441-4851-b39f-0743e4257166)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010 p-e771738d0b44dd7e21f5c1ff (context by lk-b616b826-2441-4851-b39f-0743e4257166)

```text
In afwijking van artikel 3/1.2.1, § 1, van dit besluit wordt in bestaande gebouwen waar uiterlijk op 31 december 2016 al individuele meters voor het warmte-, koelings- of warmwaterverbruik zijn geplaatst die, bij de plaatsing, voldeden aan de op dat moment geldende vereisten van het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten, alleen overgegaan tot vervanging als de verbruiksmeters niet meer voldoen aan de vereiste nauwkeurigheidsklasse, vermeld in respectievelijk het koninklijk besluit van 13 juni 2006 betreffende meetinstrumenten of het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten. In dat geval is artikel 3/1.2.1, § 1, van overeenkomstige toepassing op de vervanging van de verbruiksmeters.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-f9b24f30d92ecdaa254f108b (context by lk-b616b826-2441-4851-b39f-0743e4257166)

```text
Artikel 9.1.20. ( 20/07/2026 - ... )
Als bij de indiening van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen voor een gebouw met beschermd volume kleiner dan 3 000 m3 de tussenkomst van een architect niet vereist is, zijn de EPB-eisen van dit hoofdstuk niet van toepassing.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-365da706bb21bf99ad62338b (cited by lk-b616b826-2441-4851-b39f-0743e4257166)

```text
Artikel 9.1.21. ( 23/02/2017 - ... )
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-1085d87ca519276362ad19d1 (context by lk-b616b826-2441-4851-b39f-0743e4257166)

```text
Artikel 9.1.22. ( 20/07/2026 - ... )
De EPB-eisen zijn niet van toepassing op alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2.
De EPB-eisen zijn niet van toepassing voor EPN-eenheden met een totale bruikbare vloeroppervlakte van minder dan 50 m² die gelegen zijn in een industrieel gebouw waarin geen energie verbruikt wordt om een specifieke binnentemperatuur te bereiken of in een niet voor bewoning bestemd gebouw in een landbouwbedrijf.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-fc118191-f2d9-475f-9930-09d04bffe484)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-fc118191-f2d9-475f-9930-09d04bffe484)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-fc118191-f2d9-475f-9930-09d04bffe484)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

