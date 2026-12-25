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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 }
]
```

## lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5

- inputSha256: `67ceedae0bfb552b8712d38af559bc97a244ac7a6bfe2f59c00e451cfdd43385`
- dependencyDigests: `{"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07": "d725c01ca42de0a8458dfa4875d320db991b330c954a29aa4c6c9ba939b190a1"}`
- passages: flemish-vlarem-ii-1995/p-572f98e7f93f53e03073c68a (cited), flemish-vlarem-ii-1995/p-b9f61c82ddf76f187b9da439 (cited), flemish-vlarem-ii-1995/p-c2299fb3f49a03d011abafa7 (cited), flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-9cb6be9a58efa360ed48daf1 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-1995/p-74a5f7c63978ac49c1dd2210 (context), flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (cited), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.7 (storage of flammable liquids, rubric 6.4): the operator of a class 1 installation keeps a register or alternative information carrier with at least the nature and quantities of the stored flammable liquids, kept so that the quantities present can be determined at any moment, and holds it on site for the supervisor for at least one month","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9f61c82ddf76f187b9da439","versionStart":"2015-06-01","quote":"Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2299fb3f49a03d011abafa7","versionStart":"2015-06-01","quote":"§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-572f98e7f93f53e03073c68a","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.7. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"ART. 4.1.4.2. (vanaf 2017-02-23)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a class 1 installation storing flammable liquids.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps a register or alternative information carrier of the nature and quantities of stored flammable liquids and keeps it on site available to the supervisor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Only for an installation classified in class 1; whether this is the class of the rubric 6.4 store itself or of the classified installation as a whole is not settled (see limitations).","evidenceIds":["e1"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e13"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterways or air, including loading and unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree's rules (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards intended for regular short-term storage of such liquids are subject to them.","evidenceIds":["e14","e15"]}],"timing":[{"text":"The data must allow the quantities present to be determined at any moment; the register is held available on site to the supervisor for at least one month (art. 5.6.1.1.7 § 2).","evidenceIds":["e2","e3"]},{"text":"Art. 4.1.4.2 (version from 23 February 2017) requires the operator to keep the data of the registration duties imposed by VLAREM II or the environmental permit, registers included, available to the supervisor and to retain them for at least 5 years.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"On-site availability to the supervisor: at least 1 month (art. 5.6.1.1.7 § 2); retention of the register data: at least 5 years (art. 4.1.4.2).","evidenceIds":["e3","e11"]},{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passages p-572f98e7f93f53e03073c68a, p-c2299fb3f49a03d011abafa7; context passage p-b9f61c82ddf76f187b9da439.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.7 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","Whether the one-month period means the register covers at least the last month or must be kept for one month after each entry is not stated; the reading was not checked against guidance. The one month concerns availability on site to the supervisor; the general retention of at least 5 years of art. 4.1.4.2 for data of registration duties imposed by VLAREM II also covers this register, and the text does not otherwise settle how the two periods relate.","The text says 'een inrichting, die ingedeeld is in klasse 1' and does not say whether that is the class of the rubric 6.4 store alone (more than 5,000,000 l, which is unusual for a small construction company) or the class of the classified installation as a whole, which can be class 1 because of another rubric; this was not settled. For Flie: if a company keeps a fuel stock list in Flie it remains the company's own record; Flie must not claim it satisfies this article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same.","LR5 improvement 2026-12-25: added the 5-year retention of art. 4.1.4.2 (with a DEPENDS_ON link to lk-ad3e1b94), the scope of art. 5.6.1.1.1 § 1 as a quoted condition, the transport-storage exclusion of art. 5.6.1.1.1 § 2, and the open class-1 question in the condition. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.6.1.1.7 and art. 5.6.1.1.1 only as '01/06/2015 - ...' and art. 4.1.4.2 only as '23/02/2017 - ...', with the same wording."],"relationships":[{"type":"DEPENDS_ON","target":"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07","evidenceIds":["e11"],"note":"The register is a registration duty imposed by VLAREM II; its retention for at least 5 years and availability to the supervisor follow from art. 4.1.4.2, stated in that record."}]}
```

## lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7

- inputSha256: `eaec049faa08fcc4cfe5f8a4d8f84e8ad06e37e1fdb11fe3eec0123421364328`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036"}`
- passages: flemish-vlarebo-2007/p-bebc3d888a9c61ad817d7a90 (context), flemish-vlarebo-2007/p-fe1280d007e83e5ce2779b9e (cited), flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-a5a6deb19383915e82380568 (cited), flemish-vlarebo-2007/p-8c970f8239eebca5fe51c974 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7","kind":"reference","title":"VLAREBO Annex I: historical rubric 4.4. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"4.4."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-fe1280d007e83e5ce2779b9e","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-a5a6deb19383915e82380568","versionId":"1540435","versionStart":"2016-02-01","quote":"4.4. Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3 A"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"Installation matching archived rubric 4.4.: Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO (version from 12 February 2024): Annex I is the list for risk installations whose operation began before 1 June 2015; for operations begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1, not this historical row. Under Annex I footnote (1) the rubric number is only indicative; under footnote (4) the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I classification list as in force on 31 May 2015 apply. That historical VLAREM I list is not archived, so those rubric-level exceptions stay unknown.","evidenceIds":["e4","e6","e7","e8","e9"]}],"exceptions":[{"text":"Article 21, second paragraph, VLAREBO: for the Soil Decree and VLAREBO the following are not risk installations: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works for which the conformity certificate of the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Operative periodic duty: VLAREBO art. 62 (Codex version 1553778, in force from 6 December 2026). Operators of installations marked A in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 62, 1° schedule (stated in lk-7f3e39cc-e918-4491-a7e2-f38299378b16), then periodically every twenty years. Art. 22 of the Flemish Government decree of 16 October 2026 only replaced the reference to the VLAREM I 'VLAREBO' column by column 8 of the DABM classification list; the category A schedule of the previous version 1310286 (23 February 2017 to 5 December 2026) is unchanged.","evidenceIds":["e5","e16","e17"]}],"quantities":[{"text":"Thermal treatment at a temperature of 100 °C or more AND an internal oven volume strictly above 0.25 m³; both criteria apply together.","evidenceIds":["e2","e15"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 5, row 24 (global row 203); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, SCOPE/EXCEPTIONS, MINOR; rated MAJOR on the twin rows lk-f62dcc4d and lk-f659e0fc) found that the record did not name the Article 21, second paragraph exclusions or Annex I footnote (4). Added, from VLAREBO art. 21 (Codex version 1494946, from 12 February 2024, no later or future version archived) and the Annex I footnotes (version 1356683): the before-1-June-2015 scope, the five art. 21 exclusions, the indicative rubric number and the application of the VLAREM I rubric exceptions as in force on 31 May 2015, which are not archived and stay unknown. A DEPENDS_ON link to the art. 21 record lk-5ad870ce-8a2c-4fe2-ae17-16438461e650 was added. Row, description and category were rechecked by both reviewers and are unchanged.","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 62 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: merged lk-7016b71a-2f4a-42a2-af92-000000000150 into this record after the final blind Opus reviews run-lr5-opus-w19-g2-fa and -fb (MAJOR, duplicate). Both state Annex I row 4.4., category A; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540435, which read the same. Carried over that record's quotation and its quantity (100 °C or more and oven volume above 0.25 m³); added VLAREBO art. 62 (version 1553778, in force from 6 December 2026) as the operative category A schedule (MINOR finding of -fb) and an art. 64, § 1 pointer. Row and category unchanged."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e8","e9","e10"],"note":"VLAREBO art. 21 (record lk-5ad870ce) makes Annex I the risk-installation list only for operations begun before 1 June 2015 and sets the exclusions of its second paragraph."},{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000150","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000150 stated the same Annex I row 4.4. and category A from the per-rubric Codex piece; its quotation and quantity are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e16","e17"],"note":"Latest start among the quoted parts: art. 62 of VLAREBO, which sets the periodic duty for category A, is archived in the version from 6 December 2026. Row 4.4 is archived from 1 February 2016 and in the consolidated annex I from 1 April 2019. Art. 21, which decides which installations are on the list, is archived from 12 February 2024. The classification itself, and the twenty-year period in the earlier version of art. 62, therefore probably applied before this date. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78

- inputSha256: `525355b044a9fe8d82047ac0f052c1b76255f5e65e45201dcddc35123a2fe421`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036"}`
- passages: flemish-vlarebo-2007/p-19ec668b8dd7e3f32ed9153f (context), flemish-vlarebo-2007/p-7f621760f385383ec722e5c9 (cited), flemish-vlarebo-2007/p-930b5bb9a65680fa9807228a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-9f26d8c07550e504acd7167d (context), flemish-vlarebo-2007/p-a3f66502d41785206c6716b9 (cited), flemish-vlarebo-2007/p-0861125f862c4beb31c8be33 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78","kind":"reference","title":"VLAREBO Annex I: historical rubric 43.3. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"43.3."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7f621760f385383ec722e5c9","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-a3f66502d41785206c6716b9","versionId":"1540335","versionStart":"2014-10-04","quote":"43.3. Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer A"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"Installation matching archived rubric 43.3.: Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category A for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO (version from 12 February 2024): Annex I is the list for risk installations whose operation began before 1 June 2015; for operations begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1, not this historical row. Under Annex I footnote (1) the rubric number is only indicative; under footnote (4) the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I classification list as in force on 31 May 2015 apply. That historical VLAREM I list is not archived, so those rubric-level exceptions stay unknown.","evidenceIds":["e4","e6","e7","e8","e9"]}],"exceptions":[{"text":"Article 21, second paragraph, VLAREBO: for the Soil Decree and VLAREBO the following are not risk installations: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works for which the conformity certificate of the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Operative periodic duty: VLAREBO art. 62 (Codex version 1553778, in force from 6 December 2026). Operators of installations marked A in the Annex I 'Categorie' column carry out an exploratory soil investigation at their own cost, a first time on the art. 62, 1° schedule (stated in lk-7f3e39cc-e918-4491-a7e2-f38299378b16), then periodically every twenty years. Art. 22 of the Flemish Government decree of 16 October 2026 only replaced the reference to the VLAREM I 'VLAREBO' column by column 8 of the DABM classification list; the category A schedule of the previous version 1310286 (23 February 2017 to 5 December 2026) is unchanged.","evidenceIds":["e5","e16","e17"]}],"quantities":[{"text":"Total nominal thermal input of 50 MW or more ('50 MW of meer'), stationary engines and gas turbines included.","evidenceIds":["e2","e15"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 36, row 3 (global row 766); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, SCOPE/EXCEPTIONS, MINOR; rated MAJOR on the twin rows lk-f62dcc4d and lk-f659e0fc) found that the record did not name the Article 21, second paragraph exclusions or Annex I footnote (4). Added, from VLAREBO art. 21 (Codex version 1494946, from 12 February 2024, no later or future version archived) and the Annex I footnotes (version 1356683): the before-1-June-2015 scope, the five art. 21 exclusions, the indicative rubric number and the application of the VLAREM I rubric exceptions as in force on 31 May 2015, which are not archived and stay unknown. A DEPENDS_ON link to the art. 21 record lk-5ad870ce-8a2c-4fe2-ae17-16438461e650 was added. Row, description and category were rechecked by both reviewers and are unchanged.","The historical category alone does not determine a site's actual investigation due date or whether a transfer needs a new investigation: apply art. 62 on the site's history and the art. 64, § 1 transfer cases (Codex version 1520649, from 23 January 2025; lk-9d3a4b54-0da0-4748-a17d-8c00f8fb72ad). No generic construction-site obligation is inferred; temporary and mobile site installations are excluded by art. 21, second paragraph.","LR5 improvement 2026-12-16: merged lk-7016b71a-2f4a-42a2-af92-000000000138 into this record after the final blind Opus reviews run-lr5-opus-w19-g2-fa and -fb (MAJOR, duplicate). Both state Annex I row 43.3., category A; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540335, which read the same. Carried over that record's quotation and its quantity (50 MW or more); added VLAREBO art. 62 (version 1553778, in force from 6 December 2026) as the operative category A schedule (MINOR finding of -fb) and an art. 64, § 1 pointer. Row and category unchanged."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e8","e9","e10"],"note":"VLAREBO art. 21 (record lk-5ad870ce) makes Annex I the risk-installation list only for operations begun before 1 June 2015 and sets the exclusions of its second paragraph."},{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000138","evidenceIds":["e1","e2","e3","e15"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000138 stated the same Annex I row 43.3. and category A from the per-rubric Codex piece; its quotation and quantity are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e16","e17"],"note":"Latest start among the quoted parts: art. 62 of VLAREBO, which sets the periodic duty for category A, is archived in the version from 6 December 2026. Row 43.3 is archived from 4 October 2014 and in the consolidated annex I from 1 April 2019. Art. 21, which decides which installations are on the list, is archived from 12 February 2024. The classification itself, and the twenty-year period in the earlier version of art. 62, therefore probably applied before this date. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645

- inputSha256: `ed9182b9ff42164f7537e94955b27e89340fb97279208ccecee9279351a09709`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036"}`
- passages: flemish-vlarebo-2007/p-fe1280d007e83e5ce2779b9e (context), flemish-vlarebo-2007/p-cf622d7d058916cb5ee273a9 (cited), flemish-vlarebo-2007/p-bebb0078352e4f28b8f4d039 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645","kind":"reference","title":"VLAREBO Annex I: historical rubric 5.2. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-cf622d7d058916cb5ee273a9","versionId":"1356683","versionStart":"2019-04-01","quote":"5.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-cf622d7d058916cb5ee273a9","versionId":"1356683","versionStart":"2019-04-01","quote":"Inrichtingen voor het verpakken van pesticiden"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cf622d7d058916cb5ee273a9","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 5.2.: Inrichtingen voor het verpakken van pesticiden","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO (version from 12 February 2024): Annex I is the list for risk installations whose operation began before 1 June 2015; for operations begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1, not this historical row. Under Annex I footnote (1) the rubric number is only indicative; under footnote (4) the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I classification list as in force on 31 May 2015 apply. That historical VLAREM I list is not archived, so those rubric-level exceptions stay unknown.","evidenceIds":["e4","e6","e7","e8","e9"]}],"exceptions":[{"text":"Article 21, second paragraph, VLAREBO: for the Soil Decree and VLAREBO the following are not risk installations: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works for which the conformity certificate of the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 6, row 2 (global row 207); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w19-e5a9-a and -b, SCOPE/EXCEPTIONS, MINOR; rated MAJOR on the twin rows lk-f62dcc4d and lk-f659e0fc) found that the record did not name the Article 21, second paragraph exclusions or Annex I footnote (4). Added, from VLAREBO art. 21 (Codex version 1494946, from 12 February 2024, no later or future version archived) and the Annex I footnotes (version 1356683): the before-1-June-2015 scope, the five art. 21 exclusions, the indicative rubric number and the application of the VLAREM I rubric exceptions as in force on 31 May 2015, which are not archived and stay unknown. A DEPENDS_ON link to the art. 21 record lk-5ad870ce-8a2c-4fe2-ae17-16438461e650 was added. Row, description and category were rechecked by both reviewers and are unchanged."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e8","e9","e10"],"note":"VLAREBO art. 21 (record lk-5ad870ce) makes Annex I the risk-installation list only for operations begun before 1 June 2015 and sets the exclusions of its second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e4","e1","e3"],"note":"Art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the Codex Vlaanderen version from 12 February 2024: the latest start among the quoted parts. The quoted parts of annex I are archived in the version from 1 April 2019, so the classification probably applied earlier. The row covers only installations whose operation began before 1 June 2015. The VLAREM I list as in force on 31 May 2015, which the record calls not archived, has since been archived as an unofficial consolidation (ovam-vlarem-i-annex1-2015-05-31); its rubric 5.2 shows no exception or remark."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd

- inputSha256: `760e782b4d9e9342d30868a0645ca50971210e061dda8d383ce01e8ef8437f97`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036", "lk-68560b7a-ee04-474c-8c26-c877d10d2a05": "810a3eeef0a114ee77cfdde6de722925952505a299ab2938ce31c16962b0038d", "lk-7016b71a-2f4a-42a2-af92-000000000003": "6b771e2ad339a469ced4bd8113a2b31facba4dedf6a6072a12f2d3d3c301bfa2"}`
- passages: flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (context), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (cited), flemish-vlarebo-2007/p-cf0b7b9f6252e91e27aeb1ba (context), flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-soil-decree-2006/p-5a965ced4a7aaf553ada727d (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (cited), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (context), flemish-soil-decree-2006/p-588b4b5b6e80eff19d825e68 (context), flemish-soil-decree-2006/p-409966f54ae2115b642d6c8b (cited), flemish-soil-decree-2006/p-1bf364c815944e0491f4cc2e (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd","kind":"threshold","title":"VLAREBO annex I, rubric 52.2, 2° (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions): outside water abstraction areas and protection zones type I, II or III, indirect discharge into groundwater of industrial waste water, for the dangerous substances of VLAREM I annex 2B, is category O (exploratory soil investigation on transfer, closure and bankruptcy)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.2.\nHandelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:\n2°\nindirecte lozing van bedrijfsafvalwater in grondwater\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.1 Binnen de waterwingebieden en beschermingszones\n52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-495fa598aba771ad91d1021b","versionId":"1124453","versionStart":"2009-02-14","quote":"Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-409966f54ae2115b642d6c8b","versionId":"1248661","versionStart":"2015-01-01","quote":"§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"Kolom 7 “VLAREBO”"}],"actor":{"text":"The operator (exploitant) of an indirect discharge of industrial waste water (bedrijfsafvalwater) into groundwater under rubric 52.2, 2°, and the transferor of risk land on which it takes or took place. On bankruptcy of a trader or company that owns the risk land, the investigation is carried out on the initiative of the curator, who takes that initiative within sixty days after establishing that the bankrupt owns risk land (Soil Decree arts. 34 and 123, § 1).","evidenceIds":["e1","e2","e11","e18","e20","e21"]},"action":{"text":"The activity is category O: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The discharge takes place outside the water abstraction areas (waterwingebieden) and the protection zones type I, II or III and is an indirect discharge into groundwater of the dangerous substances of annex 2B to title I of VLAREM.","evidenceIds":["e1","e2"]},{"text":"Inside those areas rubric 52.1.1, 2°, applies instead; it gives the same category O.","evidenceIds":["e3"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e5","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°). In the VLAREM II classification list as consolidated from 3 November 2026, the legend heads that column 'Kolom 7 “VLAREBO”'; art. 21 still says column 8.","evidenceIds":["e7","e22"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e11","e12"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e18"]}],"exceptions":[{"text":"The rubric excepts the spreading of fertilisers and other substances for use in agriculture and horticulture, provided that the imposed standards or permitted quantities and/or the instructions for use are observed.","evidenceIds":["e1","e2"]},{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e8"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e10","e9"]},{"text":"Explanations, remarks and exceptions in the matching rubric of VLAREM I annex 1, as in force on 31 May 2015, apply correspondingly (annex I footnote (4)).","evidenceIds":["e13"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e17"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e19"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e16"]}],"timing":[{"text":"Transfer, closure and bankruptcy are the moments for category O; the legend sets no periodic investigation for O.","evidenceIds":["e4"]},{"text":"One-off term, only for risk land without an exploratory investigation according to the land information register: if a category O installation is operated there and its operation began before 29 October 1995, the operator has the investigation carried out and reported before 31 January 2027 (art. 31, § 1, 1°, and § 2, 1°).","evidenceIds":["e14","e15"]},{"text":"Same register condition, for the owner of risk land on which risk installations, all of category O, were operated from before 29 October 1995: also before 31 January 2027 (art. 31, § 1, 2°, and § 2, 2°, c)).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The row states no volume or concentration threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","UNKNOWN: the VLAREM I classification list as in force on 31 May 2015 is not archived. Its explanations, remarks and exceptions for this rubric, which footnote (4) makes applicable, were not read.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","UNKNOWN: annex 2B to title I of VLAREM, which lists the dangerous substances, is not archived in the version of 31 May 2015. Whether a given waste water contains them cannot be decided from this record. The meaning of \"indirect discharge\" and \"industrial waste water\" at that date was not verified either.","Item 1° of the rubric does not appear in annex I. Item 3° (activities not classified elsewhere that could cause an indirect discharge) is a separate row with category A and is not recorded here.","This record gives the soil category only. It does not say that such a discharge is allowed.","Negative scenario: a discharge whose operation began after 31 May 2015 is not classified by this row but by column 8 of the current list.","LR5 improvement 2026-12-24: Soil Decree art. 31 also has an archived future version (Codex 1429116, publisher start 3000-01-01, condition 'DateToBeDeterminedByFlemishGovernment'), so its commencement is unknown and it is not current law; in that version §§ 1 and 2 read the same as in the current version 1329949. The one-off terms quoted here may still change when it commences.","LR5 improvement 2026-12-24: the actor now names the curator, who takes the initiative on bankruptcy of a trader or company owning the risk land (arts. 34 and 123, § 1); the column 8 condition notes that the current classification list numbers the VLAREBO column 7.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000003","evidenceIds":["e4"],"note":"Meaning of category O."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e6","e7"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-68560b7a-ee04-474c-8c26-c877d10d2a05","evidenceIds":["e14","e15"],"note":"Term for category O installations operated since before 29 October 1995."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e10","e22"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy (definitions of temporary and mobile installations) and the legend of the VLAREM II classification list are archived in versions from 3 November 2026. Row 52.2, 2°, is archived from 4 October 2014, the consolidated annex I from 1 April 2019 and art. 21 of VLAREBO from 12 February 2024, so the classification probably applied earlier. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the classification. The one-off terms of art. 31 of the Soil Decree stated under timing run out on their own date (before 31 January 2027); that does not end the category."},"verifiedOn":"2026-12-25"}}
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a

- inputSha256: `55bfaf175c8f9fcf6cd0bbd366b664fd6129bffd6d7fb5b40451035261e82e86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (cited), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-839439c352c2f865e907d9ca (cited), flemish-vlarem-ii-1995/p-861cf63ea76c5741742b0917 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-1ff4f34c4d4cb22cfbfc7f45 (context), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (context), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (cited), flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a","kind":"obligation","title":"VLAREM II annex 5.17.5 ('Corrosie en corrosiebescherming'), point 2.3 (general remarks on the soil investigation): when soil corrosivity is determined under the methods of the annex, the instruments and associated equipment are kept in good condition and regularly checked for accuracy, and the competent corrosion expert or corrosion bureau keeps a log of the verifications made","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-839439c352c2f865e907d9ca","quote":"BIJLAGE 5.17.5. (vanaf )\n[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ac07e306df4ffd434a0a0d0e","quote":"2.3. ALGEMENE BEMERKINGEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."}],"actor":{"text":"The competent corrosion expert or corrosion bureau ('bevoegde corrosiedeskundige of het bevoegde corrosiebureau') determining soil corrosivity under annex 5.17.5. The referring articles now assign that determination to an environmental expert in the discipline soil corrosion ('milieudeskundige in de discipline bodemcorrosie').","evidenceIds":["e1","e6","e7","e8"]},"action":{"text":"Keeps the instruments and associated equipment in good condition and has them regularly examined for accuracy, and keeps a log of the verifications made.","evidenceIds":["e1"]},"conditions":[{"text":"Applies within section 2 (soil corrosivity, soil investigation) of annex 5.17.5, which binds through the articles that require soil corrosivity to be determined and categorised by an environmental expert in soil corrosion 'volgens de werkwijzen, vermeld in bijlage 5.17.5': art. 5.17.4.2.4 § 3 (metal tanks for dangerous liquids from 5,000 l, or from 10,000 l for group 2 liquids), art. 5.6.1.2.4 § 3 (metal tanks from 10,000 l) and art. 5.17.3.1.7 (underground gas reservoirs placed after 1 January 2009), each before placing a metal tank and its pipes in a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present.","evidenceIds":["e2","e3","e4","e6","e7","e8"]}],"exceptions":[{"text":"Point 2.4: soil corrosivity is to be determined in accordance with this annex or with any other equivalent code of good practice accepted by an environmental expert recognised in soil corrosion; a determination under such an equivalent code does not follow the annex's own procedure.","evidenceIds":["e5"]},{"text":"Under each referring article the corrosivity determination may be omitted when soil and backfill corrosivity was already determined in the last five years, or when cathodic protection is applied without a prior soil-corrosivity investigation (applied under supervision of an environmental expert in soil corrosion).","evidenceIds":["e9","e10","e11"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995). Annex 5.17.5 was replaced by the Flemish Government decision of 19 January 1999 (art. 299, in force 1 May 1999) according to the annex list; the archived text shows no version date for the annex itself ('(vanaf )'), and the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same point 2.3 wording, also undated. The archive's article label for this passage ('Art. 2.3.7.9.1') is an extraction artefact; the annex position is taken from the headings. Referring articles: art. 5.17.4.2.4 and art. 5.6.1.2.4 in versions from 1 January 2025 and art. 5.17.3.1.7 in its version from 1 June 2015. The authentic Belgian Official Gazette text was not checked. Empty arrays are not findings of absence. No executable rule.","Point 2.2 of the same annex separately requires the competent corrosion bureau or expert to have equipment regularly calibrated or its proper working checked ('in principe minstens maandelijks') and to keep a log of these checks; that is a related but separate rule, not stated here. The annex does not say how often the point 2.3 accuracy examinations take place ('regelmatig') or how long the log is kept.","Relevant to a construction company only where it places underground metal tanks covered by the referring articles; the duty falls on the corrosion expert, not on the tank operator.","LR5 improvement 2026-12-25: annex 5.17.5, point 2.3 named; the scope of section 2 through the referring articles (arts. 5.17.4.2.4 § 3, 5.6.1.2.4 § 3 and 5.17.3.1.7), their five-year and cathodic-protection waivers and the point 2.4 equivalent-code alternative added; the current expert designation and the separate point 2.2 calibration log noted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e7","e3"],"note":"Latest start among the quoted parts: arts. 5.17.4.2.4 and 5.6.1.2.4 of VLAREM II, which make the methods of annex 5.17.5 apply, are archived in versions from 1 January 2025. The annex itself was replaced from 1 May 1999 and art. 5.17.3.1.7 is archived from 1 June 2015, so the rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b

- inputSha256: `012ffc07bd6bb2c420a1a97afd08ea34ca433d370be506a502fee5007fbfe3b5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-839439c352c2f865e907d9ca (cited), flemish-vlarem-ii-1995/p-861cf63ea76c5741742b0917 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b","kind":"obligation","title":"VLAREM II annex 5.17.5 ('Corrosie en corrosiebescherming'), point 3.2.1 (coating of the underground storage tank and pipes in contact with the ground), part of the annex's summary of codes of good practice for cathodic protection: cathodic protection requires a suitable external coating of the metal tank wall that is inert, sufficiently electrically insulating and well adhering, and stones and other materials that can damage the coating are removed when backfilling the tank trench; its binding force as a standalone requirement is not established","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-839439c352c2f865e907d9ca","quote":"BIJLAGE 5.17.5. (vanaf )\n[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een\ncorrecte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.\nDe verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."}],"actor":{"text":"Whoever designs and installs cathodic protection for an underground metal storage tank, and pipes in contact with the ground, under the VLAREM provisions that require cathodic protection or its installation by a code of good practice. The point is worded impersonally and names no person.","evidenceIds":["e1","e4","e6"]},"action":{"text":"Under the annex's summarised guidance: (1) gives the metal tank wall a suitable external coating that is inert, sufficiently electrically insulating and adheres well to the metal so that water cannot penetrate between coating and tank wall; (2) when backfilling the tank trench, removes stones and other materials that can damage the tank coating.","evidenceIds":["e1"]},"conditions":[{"text":"Concerns the underground storage tank and pipes in contact with the ground to which cathodic protection is applied (heading of point 3.2.1).","evidenceIds":["e1","e2","e3","e4"]},{"text":"Point 3.1 presents section 3 as a summary of 'concrete richtlijnen en vereisten' from international standards or codes of good practice that 'kunnen als leiddraad dienen'; those or equivalent guidelines are acceptable under VLAREM as the code of good practice for designing, installing and maintaining a cathodic protection installation, and the mandatory checks and their frequency are in the main VLAREM text.","evidenceIds":["e5","e6"]},{"text":"The referring articles found (art. 5.17.4.2.4 § 3 and art. 5.6.1.2.4 § 3) refer to annex 5.17.5 for the methods ('werkwijzen') of determining and categorising soil corrosivity, not for the design of cathodic protection.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"An equivalent guideline accepted as code of good practice may be followed instead of the summary (point 3.1).","evidenceIds":["e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995). Annex 5.17.5 was replaced by the Flemish Government decision of 19 January 1999 (art. 299, in force 1 May 1999) according to the annex list; the archived text shows no version date for the annex itself ('(vanaf )'), and the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same wording, also undated. The archive's article label for this passage ('Art. 2.3.7.9.1') is an extraction artefact; the annex position is taken from the headings. The authentic Belgian Official Gazette text was not checked. Empty arrays are not findings of absence. No executable rule.","Legal force uncertain: the referring articles found (art. 5.17.4.2.4 § 3 and art. 5.6.1.2.4 § 3, versions from 1 January 2025) refer to annex 5.17.5 only for the methods of determining soil corrosivity (section 2), and point 3.1 presents section 3 as a summary of codes of good practice. No article was found that makes point 3.2.1 itself binding; it may be relied on as part of a code of good practice where the main text requires coating or cathodic protection to follow one (for example art. 5.17.3.1.7, 1°, for underground gas reservoirs), but whether it binds as such is UNKNOWN.","The coating and trench-backfilling steps are kept in one record because both belong to the same point 3.2.1 on the coating of the underground tank. The same point also says that coatings with saponifiable paints may not be used underground with cathodic protection; that sentence is not stated here.","Relevant to a construction company only where it installs underground metal tanks or pipes with cathodic protection.","LR5 improvement 2026-12-25: annex 5.17.5, point 3.2.1 named; the scope limited to underground storage tanks and pipes in contact with the ground; the code-of-good-practice context of point 3.1 and the uncertain legal force stated instead of an unconditional obligation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e8","e3"],"note":"Latest start among the quoted parts: arts. 5.17.4.2.4 and 5.6.1.2.4 of VLAREM II, quoted for what they take from annex 5.17.5, are archived in versions from 1 January 2025. The annex itself was replaced from 1 May 1999, so the text probably applied earlier. The date says nothing about its binding force, which the record leaves open."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19

- inputSha256: `233caa323eb636abbecdbd03e401d5e130f200bbb2f52520bab00884c6e8077c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ee43945e5b612f891767ea6d (context), flemish-vlarem-ii-1995/p-ee22fec544a676d7a90e40a5 (cited), flemish-vlarem-ii-1995/p-fb4fa37b2befc673f9a2ddcc (context), flemish-vlarem-ii-1995/p-c9c642778e009fee8ea7dbda (context), flemish-vlarem-ii-1995/p-7646939b05d6272458b94219 (cited), flemish-vlarem-ii-1995/p-9e8daba4a704169deaeb5b19 (context), flemish-vlarem-ii-1995/p-bbb08928fcf6f73ba107f87d (context), flemish-vlarem-ii-1995/p-6fdffee3acd140b4d9c426fa (cited), flemish-vlarem-ii-1995/p-b63636a7e3521f097207a234 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19","kind":"reference","title":"VLAREM II art. 1.3.4.3 (section 1.3.4 on government laboratories, version from 1 January 2011): for the ambient-air immission measurements of the measuring networks that art. 1.3.4.1 recognises the air entity of the Vlaamse Milieumaatschappij (VMM) to run, the calibration bench of the VMM and of the Interregional Environment Unit (IRCEL) are the reference standard","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ee22fec544a676d7a90e40a5","versionStart":"2011-01-01","quote":"Als referentiestandaard voor immissiemetingen als vermeld in artikel 1.3.4.1, gelden de ijkbank van de Vlaamse Milieumaatschappij en de Intergewestelijke Cel voor Leefmilieu (IRCEL)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ee22fec544a676d7a90e40a5","versionStart":"2011-01-01","quote":"ART. 1.3.4.3. (vanaf 2011-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7646939b05d6272458b94219","versionStart":"2021-06-24","quote":"De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, wordt erkend voor het uitbouwen en exploiteren van meetnetten voor het meten van de verontreiniging van de omgevingslucht en het bewaken van de luchtkwaliteit als vermeld in artikel 2.2.6 en 10.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6fdffee3acd140b4d9c426fa","quote":"[Afdeling 1.3.4. Overheidslaboratoria]"}],"actor":{"text":"The entity of the Vlaamse Milieumaatschappij competent for air, for the ambient-air immission measurements of the measuring networks it is recognised to develop and run under art. 1.3.4.1 (section 1.3.4, government laboratories). The article imposes nothing on companies or on private recognised experts.","evidenceIds":["e1","e3","e4"]},"action":{"text":"The calibration bench of the VMM and of IRCEL is the reference standard for those immission measurements.","evidenceIds":["e1"]},"conditions":[{"text":"Only immission measurements 'als vermeld in artikel 1.3.4.1', that is, measurements of ambient-air pollution in the measuring networks of the VMM air entity listed in that article.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Article version from 1 January 2011; art. 1.3.4.1 in its version from 24 June 2021.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 1.3.4.3 in its version from 1 January 2011 and art. 1.3.4.1 in its version from 24 June 2021, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both with the same wording and versions. The authentic Belgian Official Gazette text and arts. 2.2.6 and 10.2.4 of the decree of 5 April 1995 were not checked. Empty arrays are not findings of absence. No executable rule.","Internal rule for a government laboratory; not relevant to a construction company's own compliance.","LR5 improvement 2026-12-25: article and version named; the scope (section 1.3.4, measuring networks of the VMM air entity under art. 1.3.4.1) and the actor stated instead of an open 'party conducting immission measurements'; applicability note added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-06-24","evidenceIds":["e3","e2","e1"],"note":"Latest start among the quoted parts: art. 1.3.4.1 of VLAREM II, which lists the measuring networks, is archived in the version from 24 June 2021. The reference standard itself, art. 1.3.4.3, starts on 1 January 2011, so it probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28

- inputSha256: `dc2f711ac58b0bc40b20a249874e73472f5fbd6b90af2717cd4cce4a94e80cb0`
- dependencyDigests: `{"lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840": "d7e3b69d3a204e67f9ef0d6318772849157a2c8c1dea71172f5c0f4218846b99"}`
- passages: flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (context), flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (cited), flemish-vlarem-ii-1995/p-e0d4a4c29bd4285d81f5a785 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-c102f23fcde897b56dab7d1f (context), flemish-vlarem-ii-1995/p-4bd7e81b3c7c82088b1a2b02 (cited), flemish-vlarem-ii-1995/p-5d5140be6ee69c7640a2aee3 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e9553c98f06931bae186369a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-22a716965572fb16e2b89b87 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-908791b91642b4fbe396246c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28","kind":"prohibition","title":"VLAREM II art. 4.1.11.1 (Part 4, general environmental conditions for classified installations; version from 5 March 2010): as an environmental condition for classified installations, and in accordance with REACH art. 67, a substance on its own or in a preparation or article for which Annex XVII sets a restriction is not manufactured or used unless the conditions of that restriction are met; not for manufacture and use in scientific research and development, and Annex XVII sets when the restriction does not apply to product- and process-oriented research and development; the Flemish text restates the REACH rule and does not mention placing on the market","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9cae96df4ab86f46dc7c5af2","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9cae96df4ab86f46dc7c5af2","versionStart":"2010-03-05","quote":"ART. 4.1.11.1. (vanaf 2010-03-05)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4bd7e81b3c7c82088b1a2b02","quote":"De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-22a716965572fb16e2b89b87","versionStart":"2010-03-05","quote":"ART. 4.1.11.1. (vanaf 2010-03-05)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-22a716965572fb16e2b89b87","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd."}],"actor":{"text":"The operator of a classified installation that manufactures or uses a substance, on its own or in a preparation or article, for which REACH Annex XVII sets a restriction; Part 4 sets general environmental conditions for classified installations and applies to the whole environmental-technical unit (art. 4.1.0.1). The article is worded impersonally.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Does not manufacture or use the restricted substance, preparation or article unless the conditions of the Annex XVII restriction are met.","evidenceIds":["e1"]},"conditions":[{"text":"Substance on its own or in a preparation or article for which Annex XVII of Regulation (EC) No 1907/2006 sets a restriction.","evidenceIds":["e1"]},{"text":"Within a classified installation: the article is in Part 4 of VLAREM II (general environmental conditions for classified installations), which applies to the whole environmental-technical unit.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Not for the manufacture and use of a substance in scientific research and development.","evidenceIds":["e1"]},{"text":"Annex XVII sets when the restriction does not apply to product- and process-oriented research and development and specifies the exempted maximum quantity.","evidenceIds":["e1"]}],"timing":[{"text":"Article in its version from 5 March 2010, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e5","e6"]}],"limitations":["Source: VLAREM II, Codex Vlaanderen plain-text copy, and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 4.1.11.1 in its version from 5 March 2010 with no end date and the same wording. The Belgian Official Gazette text was not read.","Relation to REACH: art. 4.1.11.1 restates REACH art. 67(1) ('Overeenkomstig artikel 67') as a Flemish environmental condition for classified installations. The directly applicable EU rule, which also covers placing on the market and has the cosmetics carve-out of art. 67(2), is stated in lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840 and binds whether or not a classified installation is involved. This record holds only the Flemish restatement and its Part 4 scope; whether the cosmetics carve-out also applies under the Flemish text is not addressed by it. The Flemish text says 'preparaat' (preparation) where the archived REACH consolidation says 'mengsel' (mixture).","Not a universal ban: the scope, concentration limits, dates and derogations of the individual Annex XVII entry decide what is allowed; Annex XVII was not read for this record. How a breach of a Part 4 condition is enforced was not researched.","LR5 improvement 2026-12-25: narrowed to the Flemish restatement for classified installations, with the article number, Part 4 scope, version and a DEPENDS_ON link to the REACH art. 67 record that states the EU rule itself.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840","evidenceIds":["e1"],"note":"Art. 4.1.11.1 applies in accordance with REACH art. 67 and Annex XVII; the target states art. 67 from the EU text."}],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-03-05","evidenceIds":["e2","e1","e5"],"note":"Start of the archived version of VLAREM II art. 4.1.11.1. The Codex prints art. 4.1.0.1 (Part 4 covers the whole environmental-technical unit) and the heading of Part 4 without a start date. In this copy articles amended after 2005 carry a dated version, so they appear to be older; that is an inference. This date says nothing about REACH art. 67 itself, and each entry of Annex XVII has its own dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-df66a17f-420f-443e-bc04-79dfb8d51c13

- inputSha256: `646ffb63e81b8f408baf2631aea4b395a2fbdd5622ed83e81a38b6642e40753e`
- dependencyDigests: `{"lk-9c6ff593-9532-43fa-ae55-42384157b4a2": "ce69c14a0f1e210fe80ee43c8e7ea4f41578e6a1b65cc0e159beffd873dafe5f"}`
- passages: flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (cited), flemish-vlarem-ii-1995/p-c939918421ef9bebe9b391cb (context), flemish-vlarem-ii-1995/p-2c111cac6e1e3029a928caa6 (context), flemish-vlarem-ii-1995/p-846c3900c21a9f6d733b184f (cited), flemish-vlarem-ii-1995/p-1d8bb8aff95040868def4c6d (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-1bcdcfa8f9540ed1c51d8c0a (context), flemish-vlarem-ii-1995/p-ffb9c4dff1b9b58a38210178 (cited), flemish-vlarem-ii-1995/p-19f2b75eebb667781f6db77d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df66a17f-420f-443e-bc04-79dfb8d51c13","kind":"exception","title":"VLAREM II art. 4.2.8.1.2 (chapter 4.2, section 4.2.8, subsection 4.2.8.1, version from 1 August 2008): in a municipality whose municipal zoning plan is definitively adopted, a discharge of household wastewater of rubric 3.2 in the outlying area to be optimised individually or collectively may, in application of art. 4.2.1.3, go into an artificial rainwater drain where the public road has no public sewer and lawful discharge into a nearby watercourse is not possible, under the same conditions as art. 4.2.8.1.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df66a17f420f743e8c0479df","versionStart":"2008-08-01","quote":"Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Subafdeling 4.2.8.1. [Lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied (verv. BVR 20 november 2009, art. 9)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffb9c4dff1b9b58a38210178","versionStart":"2019-10-01","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :"}],"actor":{"text":"Whoever discharges household wastewater of rubric 3.2 within chapter 4.2 (art. 4.2.1.1); the article is worded impersonally and names no addressee. Household wastewater from dwellings and other household wastewater of at most 600 m3 per year are governed by part 6, not by this article.","evidenceIds":["e1","e4","e5","e6"]},"action":{"text":"May discharge the household wastewater into an artificial rainwater drain, in application of art. 4.2.1.3, under the same conditions as those of art. 4.2.8.1.1.","evidenceIds":["e1"]},"conditions":[{"text":"The public road has no public sewer and discharging the wastewater into a nearby watercourse in accordance with the laws and regulations proves not possible.","evidenceIds":["e1"]},{"text":"The municipality's municipal zoning plan is definitively adopted (section 4.2.8).","evidenceIds":["e2"]},{"text":"The discharge lies in the outlying area to be optimised individually or collectively (subsection 4.2.8.1).","evidenceIds":["e3"]},{"text":"The discharge meets the conditions of art. 4.2.8.1.1 (general discharge conditions for household wastewater in those outlying areas, § 1).","evidenceIds":["e1","e7"]},{"text":"Chapter 4.2 covers household wastewater as referred to in rubric 3.2; the conditions for household wastewater from dwellings, and for other household wastewater with a flow of at most 600 m3 per year, each with any associated treatment installation, are in part 6 (art. 4.2.1.1).","evidenceIds":["e4","e5","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.8.1.2 in its version from 1 August 2008, art. 4.2.8.1.1 from 1 October 2019 and art. 4.2.1.1 from 8 April 2025, all without end date; the section headings carry no version date. The authentic Belgian Official Gazette text was not checked.","The prohibition of art. 4.2.1.3 § 3 that applies where the public road does have a public sewer is stated in lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca. The part 6 rules for household wastewater from dwellings and small discharges, the municipal zoning plans and the boundaries of the outlying areas were not read; whether a site lies in such an area is not concluded here. Whether 'dezelfde voorwaarden als deze van artikel 4.2.8.1.1' also includes the deemed-compliance rules of art. 4.2.8.1.1 §§ 2-4 is not stated in the text and stays open.","LR5 improvement 2026-12-25: the scope of section 4.2.8 (definitive zoning plan) and subsection 4.2.8.1 (outlying area to be optimised individually or collectively) and the chapter 4.2 scope of art. 4.2.1.1 (rubric 3.2, with dwellings and discharges up to 600 m3 per year left to part 6) were added to the title, actor and conditions with quotations; a DEPENDS_ON link to the record stating art. 4.2.8.1.1 was added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-9c6ff593-9532-43fa-ae55-42384157b4a2","evidenceIds":["e1","e7"],"note":"Art. 4.2.8.1.2 permits the discharge under the same conditions as art. 4.2.8.1.1, whose general conditions (§ 1) are stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e4","e5","e6","e1","e7"],"note":"Later than strictly necessary. Latest start among the quoted parts: the scope of chapter 4.2 in art. 4.2.1.1 of VLAREM II is archived in the version from 8 April 2025. Art. 4.2.8.1.2 itself starts on 1 August 2008 and the quoted conditions of art. 4.2.8.1.1 on 1 October 2019. In a given municipality the rule applies only once its zoning plan is definitively adopted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-362cce7c-421a-4576-98a5-b33e47e2c78b

- inputSha256: `2f87e1a4362ca94ceda9dac1eea20528e98b6488a240b24e47baf0e6e9e5661c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-624daf98c9489a69537fac4b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-e3d742ec1ab40b8a78082527 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-25bd5f1ab72953fddfa80498 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-362cce7c-421a-4576-98a5-b33e47e2c78b","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, first paragraph (Part 4, general environmental conditions for classified installations, version from 1 March 2009): without prejudice to the provisions on water, soil, groundwater and air pollution and on waste management, and in accordance with Directive 87/217/EEC, the necessary measures are taken in the use of asbestos and in work with asbestos-containing products so that asbestos emissions into the environment and asbestos waste are reduced and prevented at source as far as is reasonably possible; in the use of asbestos these measures imply the use of the best available techniques, including recycling or treatment where appropriate","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-e3d742ec1ab40b8a78082527","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-e3d742ec1ab40b8a78082527","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."}],"actor":{"text":"Whoever uses asbestos or works with asbestos-containing products within a classified installation or activity (Part 4, art. 3.1.1, § 1). Under art. 1.1.2, 'gebruik van asbest' (use of asbestos) means activities in which more than 100 kg of raw asbestos a year is treated and which concern the production of raw asbestos from asbestos-bearing rock or the manufacture and industrial finishing of products containing raw asbestos; 'werken met asbesthoudende produkten' (work with asbestos-containing products) means other activities through which asbestos can enter the environment. The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3","e6","e7"]},"action":{"text":"Takes the necessary measures so that asbestos emissions into the environment and asbestos waste are reduced and prevented at source, as far as is reasonably possible; in the use of asbestos, uses the best available techniques, including recycling or treatment where appropriate.","evidenceIds":["e5"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"Without prejudice to the provisions on water, soil, groundwater and air pollution and on waste management; in accordance with Directive 87/217/EEC.","evidenceIds":["e5"]},{"text":"The best-available-techniques sentence applies to the 'use of asbestos' ('Bij gebruik van asbest'), as defined in art. 1.1.2, and not to other work with asbestos-containing products.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The definitions were read in the archived art. 1.1.2 version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12), in the asbestos definitions for chapters 2.6, 4.7 and 6.4. For existing installations, art. 4.7.0.2 lists factors to take into account when applying the best-available-techniques requirement (lk-7016b71a-2f4a-42a2-af92-000000000061). Directive 87/217/EEC is not archived and was not read.","The other rules of art. 4.7.0.1, § 1 are: point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states the first paragraph of art. 4.7.0.1, § 1, with the Part 4 classified-installation scope and the art. 1.1.2 definitions. Quotations re-checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, first paragraph (reduction at source, best available techniques)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e6","e7","e1","e3","e4","e5"],"note":"Later than strictly necessary. Latest start among the quoted parts: the asbestos definitions of art. 1.1.2 of VLAREM II are quoted from the version from 12 December 2026. Art. 4.7.0.1 itself starts on 1 March 2009 and the scope article 3.1.1 on 23 February 2017, so the rule applied before 12 December 2026. Outside classified installations art. 6.4.0.1 has a parallel text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9578988e-bd57-4a7b-9312-c82e064d7143

- inputSha256: `042d238d110a1dfa77ac2c2928df23441bc752cfe529379998a3ecee9a52d2f4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9578988e-bd57-4a7b-9312-c82e064d7143","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 1° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that during transport, loading and unloading of waste containing asbestos fibres or asbestos dust, these fibres and dust are not released into the air and no liquids that may contain asbestos fibres are lost","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"}],"actor":{"text":"Whoever transports, loads or unloads waste containing asbestos fibres or asbestos dust within the scope of Part 4 (classified installations or activities, art. 3.1.1, § 1). The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3"]},"action":{"text":"Takes the necessary measures so that, during transport, loading and unloading of waste containing asbestos fibres or asbestos dust, the fibres and dust are not released into the air and no liquids that may contain asbestos fibres are lost.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 1° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e3","e4","e1","e5","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: art. 3.1.1, § 1, of VLAREM II, on the scope of parts 3 to 5, is archived in the version from 23 February 2017. Art. 4.7.0.1 itself starts on 1 March 2009. Outside classified installations art. 6.4.0.1 has a parallel text (version from 5 September 2016)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72

- inputSha256: `bd2fe61499fee6698427b52ef3900e3bf2e3d6a922026fa3c3f5741fc1e69cdb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 2° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that waste containing asbestos fibres or dust, if deposited at places where this is possible under a permit, is treated, packed or covered, taking account of local circumstances, so that no asbestos particles enter the environment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"}],"actor":{"text":"Whoever deposits waste containing asbestos fibres or dust at a place where this is possible under a permit, within the scope of Part 4 (classified installations or activities, art. 3.1.1, § 1). The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3"]},"action":{"text":"Takes the necessary measures so that such waste is treated, packed or covered, taking account of local circumstances, so that no asbestos particles enter the environment.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"Only for waste deposited at places where this is possible under a permit ('indien gestort op plaatsen waar zulks met vergunning mogelijk is').","evidenceIds":["e5"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 2° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 2°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e3","e4","e1","e5","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: art. 3.1.1, § 1, of VLAREM II, on the scope of parts 3 to 5, is archived in the version from 23 February 2017. Art. 4.7.0.1 itself starts on 1 March 2009. Outside classified installations art. 6.4.0.1 has a parallel text (version from 5 September 2016)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca

- inputSha256: `2a97767a2b1705056e8febab0202342aca6eb26d88ee600ac2afb36956c3b7e6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-624daf98c9489a69537fac4b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-e3d742ec1ab40b8a78082527 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-25bd5f1ab72953fddfa80498 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 3° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that activities connected with work with asbestos-containing products cause no appreciable environmental pollution by asbestos fibres or dust","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-e3d742ec1ab40b8a78082527","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."}],"actor":{"text":"Whoever carries out activities connected with work with asbestos-containing products within a classified installation or activity (Part 4, art. 3.1.1, § 1); art. 1.1.2 defines such work as activities other than the use of asbestos through which asbestos can enter the environment. The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3","e7"]},"action":{"text":"Takes the necessary measures so that activities connected with work with asbestos-containing products cause no appreciable ('geen noemenswaardige') environmental pollution by asbestos fibres or dust.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The definition was read in the archived art. 1.1.2 version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12).","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 4° (demolition and removal) in lk-39846d18-e072-4eb1-99d1-e9e5fc207613.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 3° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 3°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e7","e1","e3","e4","e5","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: the asbestos definitions of art. 1.1.2 of VLAREM II are quoted from the version from 12 December 2026. Art. 4.7.0.1 itself starts on 1 March 2009 and the scope article 3.1.1 on 23 February 2017, so the rule applied before 12 December 2026. Outside classified installations art. 6.4.0.1 has a parallel text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-39846d18-e072-4eb1-99d1-e9e5fc207613

- inputSha256: `840cc7f4f564a3a80caea79408ccfab54c99f15a7b2d0e1797808aad46cd776d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39846d18-e072-4eb1-99d1-e9e5fc207613","kind":"obligation","title":"VLAREM II art. 4.7.0.1, § 1, second paragraph, point 4° (Part 4, general environmental conditions for classified installations, version from 1 March 2009): the necessary measures are taken so that in the demolition of asbestos-containing buildings, structures and installations and the removal of asbestos or asbestos-containing materials from them, where asbestos fibres or dust can be released, no asbestos enters the environment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:"}],"actor":{"text":"Whoever demolishes asbestos-containing buildings, structures or installations, or removes asbestos or asbestos-containing materials from them, within the scope of Part 4 (classified installations or activities, art. 3.1.1, § 1). The paragraph is worded passively and names no specific person.","evidenceIds":["e5","e3"]},"action":{"text":"Takes the necessary measures so that, in such demolition or removal where asbestos fibres or dust can be released, no asbestos enters the environment.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Part 4 of VLAREM II sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to all classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3","e4"]},{"text":"Only where asbestos fibres or asbestos dust can be released during the demolition or removal.","evidenceIds":["e5"]},{"text":"This sentence ('Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat') is separate from the first paragraph and does not carry its 'as far as is reasonably possible' qualifier.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.7.0.1 in its version from 1 March 2009 and art. 3.1.1 in its version from 23 February 2017, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.7.0.1 as (01/03/2009 - ...) with the same wording. The archived text prints no '§ 1' label before the first part of the article; art. 4.7.0.2 refers to it as 'artikel 4.7.0.1. § 1'. The authentic Belgian Official Gazette text was not checked.","The other rules of art. 4.7.0.1, § 1 are: the general duty of the first paragraph (reduction and prevention at source, best available techniques in the use of asbestos) in lk-362cce7c-421a-4576-98a5-b33e47e2c78b; point 1° (transport, loading and unloading of asbestos waste) in lk-9578988e-bd57-4a7b-9312-c82e064d7143; point 2° (asbestos waste deposited where a permit allows it) in lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72; point 3° (work with asbestos-containing products) in lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca.","Paragraphs 2 to 5 of art. 4.7.0.1 (removal by non-specialists of listed applications, removal measures, separate storage, ban on high-speed tools, the last in lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15) are separate rules not stated here. For non-classified installations, art. 6.4.0.1, § 1 (Part 6) has a parallel text (lk-66823804-3150-4460-9b0c-8e13b858e6f9); its point 2° is not limited to waste deposited where a permit allows it and its point 4° adds the emission limit values of annex 4.4.2, 15°.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately. The text names no specific person; whether it reaches a carrier or demolition contractor who is not the operator of the classified installation or activity is not stated.","LR5 improvement 2026-12-25: split from the compound record lk-ba284db2-2b1b-4861-ab42-f38da7c49b13; this record states point 4° of the second paragraph of art. 4.7.0.1, § 1, with its own required result and the Part 4 classified-installation scope. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e5"],"note":"Atomic successor: art. 4.7.0.1, § 1, second paragraph, point 4°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e3","e4","e1","e5","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: art. 3.1.1, § 1, of VLAREM II, on the scope of parts 3 to 5, is archived in the version from 23 February 2017. Art. 4.7.0.1 itself starts on 1 March 2009. Outside classified installations art. 6.4.0.1 has a parallel text (version from 5 September 2016)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c222253d-cf7f-44b2-bc62-b358df08778e

- inputSha256: `72bf2ff4e130058d66f19dda5d04bd08dab2cbce91b1107247e9bf636191453f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (cited), flemish-vlarem-ii-1995/p-21a789b4f2f0ea78fa7f8745 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c222253d-cf7f-44b2-bc62-b358df08778e","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 2 (LPG refuelling stations, version from 1 October 2019): only LPG containers on board motor vehicles that serve as fuel tank may be filled; LPG containers of at most 120 litres may nevertheless be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for maximum filling, and are filled not by self-service but only by the operator or an informed appointee after checking the fittings, the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tank shows no evident leak or other abnormality indicating increased risk; for motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, including this paragraph (art. 5.16.4.4.0, 6°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's informed appointee.","evidenceIds":["e3","e5","e7"]},"action":{"text":"Fills only LPG containers on board motor vehicles that serve as their fuel tank, except containers of at most 120 litres that meet the conditions.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]},{"text":"The check of the test date and stamp refers to art. 5.16.4.2.1, whose archived text states no test date or stamp.","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"LPG containers of 120 litres or less may be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for checking maximum filling; they are not filled by self-service, only by the operator or a duly informed appointee, after checking the fittings, that the tanks bear the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tanks show no evident leak or other abnormality indicating increased risk.","evidenceIds":["e4","e5","e9"]},{"text":"For refuelling motor vehicles that stay within the company and are refuelled there with LPG, the environmental permit may impose conditions that derogate from subsection 5.16.4.4, to which art. 5.16.4.4.7 and this paragraph belong (art. 5.16.4.4.0, opening words and 6°, version from 1 October 2019); where the permit does so, its conditions govern that refuelling. Whether a given permit contains such conditions is not known here.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"quantities":[{"text":"120 litres maximum capacity for the container exception.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Cross-reference not resolved: § 2, 2° refers to the test date and stamp 'prescribed in art. 5.16.4.2.1', but the archived art. 5.16.4.2.1 (undated version, the only one in both archived consolidations, e10) prohibits filling portable receptacles for gases above the permitted load or when they do not meet their product rules and states no test date, stamp or retest term. Which marks and which retest term are meant is not established here; the reference is quoted as written.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 2 only, with the 1° fittings quoted (e9) and the unresolved cross-reference to art. 5.16.4.2.1 (e10) disclosed.","LR5 improvement 2026-12-25: the permit derogation of art. 5.16.4.4.0, 6° (e11, e12) for in-company motor vehicles refuelled with LPG on site is added as an exception. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.16.4.4.0 in its table of contents only as '01/10/2019 - ...'. Whether a company's own LPG fuelling point is a subrubric 16.4 installation, and what its permit says, was not checked.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: art. 5.16.4.4.7 § 2 (only on-board fuel tanks, with the 120-litre container exception)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-572f98e7f93f53e03073c68a (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b9f61c82ddf76f187b9da439 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. De exploitant van een inrichting, die ingedeeld is in klasse 1, houdt een register of een alternatieve informatiedrager bij waarin ten minste de aard en de hoeveelheden van de opgeslagen brandbare vloeistoffen worden vermeld.
Deze gegevens worden zo opgeslagen dat het mogelijk is om op elk ogenblik de in het bedrijf aanwezige hoeveelheden brandbare vloeistoffen te bepalen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c2299fb3f49a03d011abafa7 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-9cb6be9a58efa360ed48daf1 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§3. Voor installaties waarop het Algemeen Reglement op de Elektrische Installaties nog niet van toepassing is, geschiedt de zone-indeling overeenkomstig artikel 105 van dit Algemeen Reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-74a5f7c63978ac49c1dd2210 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§ 2. Deze voorzieningen en hun toegangswegen zijn steeds gemakkelijk en veilig toegankelijk en maken het mogelijk de metingen en monsternames op veilige wijze te verrichten.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-a4d9000f-0b2a-40f6-a23c-4ca81fed03b5)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarebo-2007 p-bebc3d888a9c61ad817d7a90 (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7)

```text
i)
meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3)
meer dan 200 kW
A
c)
Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:
1)
i)
5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
2)
i)
```

### flemish-vlarebo-2007 p-fe1280d007e83e5ce2779b9e (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645)

```text
meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
ii)
meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied
A
3)
meer dan 200 kW
A
4.4.
Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3
A
4.5.
Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48.
A
4.6.
De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar.
B
Rubriek 5. PESTICIDEN (biociden en gewasbeschermingsmiddelen)
5.1.
Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4
```

### flemish-vlarebo-2007 p-cf622d7d058916cb5ee273a9 (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645)

```text
B
5.2.
Inrichtingen voor het verpakken van pesticiden
B
5.3.
Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1°
b)
meer dan 1 ton tot en met 2 ton
A
2°
meer dan 2 ton
A
5.4.
Productie van pesticiden met een jaarcapaciteit:
1°
tot en met 30.000 ton
B
2°
meer dan 30.000 ton
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78, lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645, lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7)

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

### flemish-vlarebo-2007 p-a5a6deb19383915e82380568 (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7)

```text
2) i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3) meer dan 200 kW A
c) Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen, andere dan onder sub a) en sub b) bedoelde inrichtingen met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 25 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 10 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2) i) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 10 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3) meer dan 200 kW A
4.4. Inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen bedekt met bedekkingsmiddelen, wanneer het inwendig volume van de ovens groter is dan 0,25 m3 A
4.5. Opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen met uitzondering van deze bedoeld in rubrieken 17 en 48. A
4.6. De oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven, reinigen of impregneren, met een verbruikscapaciteit van meer dan 150 kg organisch oplosmiddel per uur, of meer dan 200 ton per jaar. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-8c970f8239eebca5fe51c974 (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 7. CHEMICALIËN (zie ook rubrieken 17 en 20.4)
7.1 Niet elders ingedeelde inrichtingen, voor de productie of behandeling van organische of anorganische chemicaliën waarbij, gebruik gemaakt wordt van:
• alkylering
• aminering met ammoniak
• carbonylering
• condensatie
• dehydrogenering
• verestering
• halogenering en fabricage van halogenen
• hydrogenering
• hydrolyse
• oxidatie
• polymerisatie
• ontzwaveling, synthese en omzetting van zwavelhoudende verbindingen
• nitrering en synthese van stikstofhoudende verbindingen
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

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

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-a5a3cc0e-957c-4ba1-8023-a8f83a2c7ad7, lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-19ec668b8dd7e3f32ed9153f (context by lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
A
42.3.
Installaties voor de bouw en reparatie van luchtvaartuigen
A
42.4.
Inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
```

### flemish-vlarebo-2007 p-7f621760f385383ec722e5c9 (cited by lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
42.5.
Spoorwegmaterieelfabrieken
A
Rubriek43. STOOKINSTALLATIES
43.1.
Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
3°
meer dan 5.000 kW
A
43.3.
Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer
A
43.4
Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval.
A
Rubriek44. VETTEN, WASSEN, OLIEN, PARAFFINE, GLYCERINE, STEARINE, HARSEN EN ANDERE NIET VOOR VOEDING BESTEMDE SOORTGELIJKE PRODUCTEN (zie ook rubriek 2.1.1)
44.1.
Vetsmelterijen met een geïnstalleerde totale drijfkracht van:
2°
meer dan 200 kW
```

### flemish-vlarebo-2007 p-930b5bb9a65680fa9807228a (context by lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
A
44.2.
Inrichtingen voor het vervaardigen of behandelen van plantaardige en/of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen, andere dan deze bedoeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
Rubriek45. VOEDINGS- EN GENOTMIDDELENINDUSTRIE (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1.
De exploitatie van slachthuizen:
```

### flemish-vlarebo-2007 p-9f26d8c07550e504acd7167d (context by lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-a3f66502d41785206c6716b9 (cited by lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 43. STOOKINSTALLATIES
43.1. Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
3° meer dan 5.000 kW A
43.3. Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer A
43.4 Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-0861125f862c4beb31c8be33 (context by lk-a8e4c978-72a3-4361-9e6e-0cb7cb1f1a78)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 44. VETTEN, WASSEN, OLIEN, PARAFFINE, GLYCERINE, STEARINE, HARSEN EN ANDERE NIET VOOR VOEDING BESTEMDE SOORTGELIJKE PRODUCTEN (zie ook rubriek 2.1.1)
44.1. Vetsmelterijen met een geïnstalleerde totale drijfkracht van:
2° meer dan 200 kW A
44.2. Inrichtingen voor het vervaardigen of behandelen van plantaardige en/of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen, andere dan deze bedoeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-bebb0078352e4f28b8f4d039 (context by lk-a50cfbe9-bb05-44e7-a46c-43dd60c8d645)

```text
B
5.5.
Fabricage van pesticiden
B
Rubriek 6. BRANDSTOFFEN
6.1.
Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-cf0b7b9f6252e91e27aeb1ba (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-bfdf4b4ceb02273c4f8ed5d6 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-22816d4edede6200c82a2a4e (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-c81a2455c3fa037b4d5e4138 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-soil-decree-2006 p-c384dca2577112959bf4efd0 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 4. Voorzorgsmaatregelen worden uitgevoerd onder leiding van een bodemsaneringsdeskundige.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 2. ...
```

### flemish-soil-decree-2006 p-5a965ced4a7aaf553ada727d (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
De bepalingen van dit decreet treden in werking op de data, die door de Vlaamse Regering worden bepaald.
```

### flemish-soil-decree-2006 p-495fa598aba771ad91d1021b (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
```

### flemish-soil-decree-2006 p-c13248e9a4fbf00dc1a55fb1 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld, op voorwaarde dat de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren zich schriftelijk akkoord verklaren met de uitvoering van de bodemsaneringswerken. De beperkte impact kan nader omschreven worden in de standaardprocedure, vermeld in artikelen 57 en 47, § 2.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-c347a932-09c6-4d9a-b75b-d0d00aafb8cd)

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

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-839439c352c2f865e907d9ca (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis.
De gebruikte toestellen en/of apparaten zin deskundig gereinigd en gespoeld zodanig dat kruiscontaminatie uitgesloten is.
4. Wijze van uitvoering
4.1. Water- en slibbemonstering en analyse
Water- en slibbemonstering gebeurt door middel van een in messing uitgevoerde sonde. Via de onderopening van de sonde kan het eventueel aanwezige water en/of slib worden bemonsterd. De onderopening sluit automatisch bij het aar boven halen van de sonde; hierdoor wordt het aanwezige slib/water gevangen in de sonde. Bij het bovenhalen laat men de sonde leeglopen boven een filter, die boven een scheitrechter in aangebracht. Het eventueel aanwezige slib wordt in de filter opgevangen. De vloeistof loopt doorheen de filter in de scheitrechter, waar de waterige fase zich ontmengt van de olieachtige fase. De waterfase wordt afgelaten uit de scheitrechter in een beker. Met behulp van een geijkte geleidbaarheidsmeter en een geijkte pHmeter worden respectievelijk de elektrische geleidbaarheid en de pH gemeten. De beoordeling gebeurt op volgende basis:
a) indien geen water en geen bezinksel in de houder wordt aangetroffen is verdere inwendige inspectie niet noodzakelijk;
b) indien bezinksel in de houder wordt aangetroffen is inwendige inspectie noodzakelijk;
c) indien alleen water in de houder wordt aangetroffen is inwendige inspectie noodzakelijk indien:
- de specifieke elektrische geleidbaarheid meer is dan 300 [mS/cm (verv. B.V.R. 28 november 2003, art. 55, I: 1 apri 2004)]
- de zuurtegraad lager is dan pH 6.
4.2. Vaststelling van bodemverontreiniging buiten de houder
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis. Hierbij wordt in de vulput (mangat) nagekeken of er zich geen morsingen hebben voorgedaa. Verder kunnen met behulp van een handboor op verschillende visuele plaatsen rond het vulpunt oppervlakkige monsters worden genomen. Op basis van geurwaarnemingen kan vastgesteld worden of er zich bodemverontreiniging heeft voorgedaan.
Indien uit de organoleptische waarnemingen bodemverontreinging blijkt, is nader bodemonderzoek noodzakelijk door een erkend deskundige (laboratorium). (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
BIJLAGE 5.17.5. (vanaf )
[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN
1.1. INLEIDING
Van ondergrondse opslagtanks verwacht men een lange levensduur. Vele halen dit echter niet en falen door corrosie. Het gevolg is o.m. het verlies van de inhoud van de tank en een vervuiling van het milieu, met als resultaten een vernietiging van de lokale plantengroei, vervuiling van het grondwater en mogelijk zelfs veiligheids- of gezondheidsrisico's.
Het tijdig detecteren van corrosie bij ingegraven opslagtanks is niet eenvoudig en de kosten voor het herstellen van de corrosieschade liggen zeer hoog. Daarom moet men vooraf de risico's op corrosie onderzoeken en, op basis hiervan, een efficiënte bescherming tegen corrosie voorzien.
In deze tekst zullen de verschillende specifieke factoren, die het ondergronds corrosieproces beïnvloeden, behandeld worden en zal worden aangegeven hoe de corrosiviteit van een bepaalde bodem kan worden geschat. Tevens wordt beschreven hoe kan worden voorzien in een adequate corrosiebescherming, bijvoorbeeld d.m.v. een zgn. kathodische bescherming (KB).
1.2. CORROSIE: OMSCHRIJVING
```

### flemish-vlarem-ii-1995 p-861cf63ea76c5741742b0917 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
Corrosie. is de fysische en chemische verandering van een metaal onder de invloed van een vochtig agressief milieu, waarbij zijn functionele eigenschappen degenereren. Metalen constructies in water of in een vochtige bodem kunnen ernstig worden aangetast. Vooral staal is erg gevoelig voor corrosie, maar ook zink (incl. gegalvaniseerd ijzer of staal), aluminium, lood en koper kunnen onder bepaalde omstandigheden corroderen.
Allerlei factoren spelen een rol in het corrosieproces van een metaal: de aard van het metaal, de aard van de bodem of het milieu (incl. de aanwezigheid en de samenstelling van het grondwater, de temperatuur, enz...), evenals uitwendige elektrische invloeden waaraan het materiaal mogelijk is blootgesteld (bv. zwerfstromen), of de doeltreffendheid van eventueel aanwezige beschermingen.
1.3. INVLOEDSFACTOREN EN BIJZONDERE CORROSIEPROBLEMEN BIJ ONDERGRONDSE STRUCTUREN
1.3.1. Het zuurstofgehalte
Corrosie betekent in vele gevallen het vormen van metaaloxides. Hiervoor is de aanwezigheid van zuurstof in de grond noodzakelijk (tenzij bij aantasting door sommige zuren en bij bacteriologische corrosie). Het totaal zuurstofgehalte is afhankelijk van de grond, en in het bijzonder van de porositeit. Het zuurstofgehalte varieert eveneens als functie van de temperatuur en de druk van de externe atmosfeer. Zo zal - in principe - in goed verluchte gronden de corrosiereactie vlugger kunnen verlopen dan in gronden waar de zuurstoftoevoer belemmerd wordt. Dit is in praktijk echter vaak net niet het geval, door een veelheid van andere secundaire factoren, waaronder het optreden van differentiële beluchting, of door bacteriologische activiteit in anaërobe gronden.
De samenstelling van de lucht in de grond is gelijkaardig aan die boven de grond, maar de C02-concentratie ligt iets hoger tengevolge van de biologische processen in de grond.
Tenslotte is de zuurstoftoevoer boven het grondwaterniveau groter dan eronder.
1.3.2. Differentiële beluchting
Wanneer de zuurstoftoevoer verschilt tussen twee zones van een opslagtank, kan dit tot significante corrosieproblemen leiden. Immers, het gevolg hiervan is het ontstaan van een galvanische zuurstofcel. Zo' n situatie kan bv. ontstaan wanneer een gedeelte van de tank onder het grondwaterniveau ligt, of wanneer verschillende zijden van de tank zij n blootgesteld aan sterk ongelijksoortige bodemsoorten. Dit laatste kan bijvoorbeeld gebeuren wanneer een nieuwe tank op de ongeroerde bodem van een kuil wordt geplaatst en (slechts gedeeltelijk) met een verschillende grondsoort wordt omstort.
1.3.3. Het watergehalte
De aanwezigheid van water is een noodzaak voor de goede werking van de corrosiecellen. Grote verschillen in watergehalte zijn te vinden boven het grondwaterniveau {eronder is de grond immers verzadigd aan water). Het water is hier gevangen in de poriën tussen de grondkorrels, terwijl er eveneens waterdoorsijpeling aanwezig is tengevolge van regen, het smelten van sneeuw, enz...
Het is dus dit water, afhankelijk van de lokale klimaatsomstandigheden, dat samen met de elektrische geleidbaarheid (zie verder), het zuurstof- en het C02-gehalte de belangrijkste parameters voor de ondergrondse corrosie vormt. Water dat C02 bevat zal bij voorkeur basische carbonaten oplossen, waardoor de buffercapaciteit verminderd wordt en mogelijk de pH van de bodem gaat dalen.
Ook organische stoffen in het grondwater zijn in dit opzicht belangrijk. Deze organische stoffen zijn voornamelijk afkomstig van rottende planten en van de bacteriologische activiteit. Ze worden door het water in de bovenste humusrijke . grondzones geabsorbeerd en degraderen voor het grootste deel tijdens de doorsijpeling. De zuren vormen de belangrijkste fractie. Zo kan het grondwater in veengronden pH-waarden tot 3 bereiken; Over het algemeen moet het grondwater onder humusrijke grond als corrosief beschouwd worden.
De organische zuren die in sommige gronden door microbiologische processen gevormd worden (bv. melk-, wijnsteen-, citroen-, boter- en salicylzuur) zijn niet stabiel in de grond. Maar, zoals de anorganische zuren (bv. koolzuur) zorgen ze wel voor een versnelde 'oplossing van de minerale bestanddelen in het grondwater.
1.3.4. Chemische eigenschappen van de grond
De pH-waarde - De pH-waarde van een bodem wordt bepaald door het koolzuurgehalte, 'de mineralen, de organische en anorganische zuren geproduceerd door de micro-organismen en, meer recentelijk, door de vervuilingen tengevolge van de menselijke activiteiten (bv. zure regen, bemesting, strooizouten, ...).
Meestal zal men een pH tussen 5 en 8 vinden. Bij deze pH-condities zal de corrosiviteit door andere factoren dan de pH bepaald worden. In ontkalkte gronden, turfgronden, vervuilde gronden en gronden gelegen onder zuur plantaardig materiaal (bv. onder naaldbomen) kan de pH tot 4,5 - 3,5 dalen. Onder deze omstandigheden kan er bv. op staal geen sprake meer zijn van een passiverende roestlaag.
Oplosbare zouten - Deze ontstaan door de actie van het grondwater op de grondmineralen. De zoutconcentratie is relatief laag (tussen 8O.en 1500 ppm) in gebieden met weinig regenval. In regio's met hevige neerslag stijgt de zoutconcentratie in de diepere ondergronden, en dit tengevolge van de beduidende uitloging.
In droge gebieden ligt het zoutgehalte meestal hoog. Deze zouten blijven immers bij het verdampen van het water achter in de bovenste grondlagen. Zo vindt men ook hoge zoutconcentraties in gebieden waar vroeger zeebeddingen waren. Verdamping beïnvloedt vooral de natriumsulfaat- en de natriumchlorideconcentraties.
Het natuurlijk zoutgehalte kan plaatselijk verstoord worden door bemesting, industrieel afval of strooizouten.
```

### flemish-vlarem-ii-1995 p-e874801a24d931b5a507af4f (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
Bijlage 5.16.3.
5.16.3. (01/06/2015 - ...)
BIJLAGE 5.16.4.
Bijlage 5.16.4.
5.16.4. (01/03/2009 - ...)
BIJLAGE 5.16.5. Lijst van gefluoreerde broeikasgassen
Bijlage 5.16.5.
5.16.5. (03/05/2013 - ...)
BIJLAGE 5.16.6. Standaardcriteria en minimale technische eisen voor LPG-stations
Bijlage 5.16.6.
5.16.6. (05/09/2016 - ...)
BIJLAGE 5.16.7. Keuringsschema aardgastankstations
Bijlage 5.16.7.
5.16.7. (20/09/2013 - ...)
[BIJLAGE 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 12 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4° (ing. BVR 8 januari 2021, art. 4, I: 7 maart 2021)]
Bijlage 5.16.8.
5.16.8. (01/01/2026 - ...)
BIJLAGE 5.17.1. Afstandentabel voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
Bijlage 5.17.1.
5.17.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-2028f61479d1caa06b6fd320 (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
BIJLAGE 5.17.2. [Codes van goede praktijk inzake bouw en controle van vaste houders (verv. B.V.R. 15 juni 1999, art. 14, I: 1 mei 1999)]
Bijlage 5.17.2.
5.17.2. (01/01/2025 - ...)
BIJLAGE 5.17.3. Het permanent lekdetectiesysteem
Bijlage 5.17.3.
5.17.3. (01/01/2025 - ...)
BIJLAGE 5.17.4. Bepaling van water en slib in de houder en verontreiniging buiten de houder
Bijlage 5.17.4.
5.17.4. (... - ...)
BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.5.
5.17.5. (... - ...)
[BIJLAGE 5.17.6. Ontwerp en uitvoering van een groeve (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.6.
5.17.6. (23/02/2017 - ...)
BIJLAGE 5.17.7. Overvulbeveiliging
Bijlage 5.17.7.
5.17.7. (01/01/2025 - ...)
BIJLAGE 5.17.8. [Aanvraagformulier bevoegde deskundige (verv. BVR 3 mei 2019, art. 205, I: 1 oktober 2019)]
Bijlage 5.17.8.
```

### flemish-vlarem-ii-1995 p-59c7dd957a403bd65679a653 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
5.17.8. (01/10/2019 - ...)
BIJLAGE 5.17.9. Emissiebeperkingen VOS [- Damprecuperatie fase 1 (ing. B.V.R. 20 april 2001, art. 14, I: 10 september 2001)]
Bijlage 5.17.9.
5.17.9. (01/10/2019 - ...)
BIJLAGE 5.17.10. Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.10
5.17.10. (01/06/2015 - ...)
BIJLAGE 5.17.11 Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.11.
5.17.11. (01/06/2015 - ...)
BIJLAGE 5.17.12. Berekening van de emissies van vluchtige organische stoffen door op- en overslagactiviteiten
Bijlage 5.17.12.
5.17.12. (07/09/2009 - ...)
[BIJLAGE 5.17.13. Voorwaarden voor het meten van de damp-benzineverhouding door een hersteller (ing. BVR 1 maart 2013, art. 32)]
Bijlage 5.17.13.
5.17.13. (05/09/2016 - ...)
BIJLAGE 5.20.2.
Bijlage 5.20.2.
5.20.2. (... - ...)
BIJLAGE 5.20.6.1. Richtwaarden voor windturbinegeluid
```

### flemish-vlarem-ii-1995 p-1ff4f34c4d4cb22cfbfc7f45 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
4.1.6. Redoxpotentiaal van de bodem, of -alternatief bij bestaande structuren : electrochemische potentiaal van de tank
a) Redox potentiaal (mV t.o.v. verzadigd Cu/CuS04):
> +400 | +2
> +200 tot 400 | 0
> 0 tot +200 | -2
< 0 | -4
b) Tank potentiaal (mV t.o.v. verzadigd Cu/CuS04)
-600 tot -500 | 0
> -500 tot -400 | -2
> -400 | -4
Tabel 2: Beoordeling bodemcorrosiviteit
Som van de kengetallen | Bodem beoordeling
>= 0 | weinig corrosief
-1 tot -4 | matig corrosief
-5 tot -10 | corrosief
< -l0 | sterk corrosief
2.2. BODEMONDERZOEK - BEPALINGSWIJZEN EN MEETTECHNIEKEN
De verschillende corrosiviteitsfactoren (i.e., kengetallen) mogen op de hierna beschreven manieren worden bepaald. Voor meer bijzonderheden en praktische richtlijnen voor de bepaling van parameters waarvoor hier niet expliciet een methode wordt vermeld, kan o.m. verwezen worden naar:
- De Franse Norm NFA 05-250/251 (Annexe A);
- De Duitse Norm DIN 50 929 (Deel 3);
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-ee43945e5b612f891767ea6d (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.3.2. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-ee22fec544a676d7a90e40a5 (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.3. (vanaf 2011-01-01)
Als referentiestandaard voor immissiemetingen als vermeld in artikel 1.3.4.1, gelden de ijkbank van de Vlaamse Milieumaatschappij en de Intergewestelijke Cel voor Leefmilieu (IRCEL).
```

### flemish-vlarem-ii-1995 p-fb4fa37b2befc673f9a2ddcc (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 4.1.9.1.6. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-c9c642778e009fee8ea7dbda (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 2.10.4.1. (vanaf 2021-01-01)
De Vlaamse Milieumaatschappij stelt voor de verontreinigende stoffen, vermeld in tabel A van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, emissie-inventarissen op, en werkt die jaarlijks bij.
De Vlaamse Milieumaatschappij kan voor de verontreinigende stoffen, vermeld in tabel B van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, emissie-inventarissen opstellen, en die jaarlijks bijwerken.
De Vlaamse Milieumaatschappij stelt voor de verontreinigende stoffen, vermeld in tabel C van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, om de vier jaar ruimtelijk gedesaggregeerde nationale emissie-inventarissen en inventarissen van grote puntbronnen op.
De Vlaamse Milieumaatschappij stelt voor de verontreinigende stoffen, vermeld in tabel C van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, om de twee jaar nationale emissieprognoses op die ze actualiseert.
De Vlaamse Milieumaatschappij stelt een informatief inventarisrapport op dat bij de emissie-inventarissen en -prognoses, vermeld in het eerste tot en met het vierde lid, wordt gevoegd, conform de voorschriften, vermeld in tabel D van bijlage 2.10.G.
Als het Vlaamse Gewest gebruikmaakt van een vorm van flexibiliteit als vermeld in afdeling 2.10.2, neemt de Vlaamse Milieumaatschappij in het informatieve inventarisrapport voor het desbetreffende jaar de informatie op die aantoont dat het gebruik van die vorm van flexibiliteit aan de toepasselijke voorwaarden voldoet.
```

### flemish-vlarem-ii-1995 p-7646939b05d6272458b94219 (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.1. (vanaf 2021-06-24)
De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, wordt erkend voor het uitbouwen en exploiteren van meetnetten voor het meten van de verontreiniging van de omgevingslucht en het bewaken van de luchtkwaliteit als vermeld in artikel 2.2.6 en 10.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Hierbij gaat het om het exploiteren en het meten van de verontreiniging van de omgevingslucht in het kader van de volgende meetnetten:
1° telemetrisch meetnet lucht, voor de voortgangsbewaking van de algemene luchtkwaliteit voor luchtverontreinigende stoffen, inzonderheid: SO2, NO, NO2, O3, CO, CO2, BTEX, VOS, bemonstering en gravimetrische bepaling van stofdeeltjes, de continue meting van stofdeeltjes met specifieke grootte-karakteristiek;
2° lokale meetnetten in gebieden met acute lokale problemen van luchtverontreiniging, inzonderheid: SO2, H2S, organi-sche zwavelverbindingen, NO, NO2, O3, CO, CO2, BTEX, VOS, bemonstering en analyse zwarte rook volgens de OESO-methode, bemonstering en gravimetrische bepaling van stofdeeltjes, de continue meting van stofdeeltjes met specifieke grootte-karakteristiek;
3° mobiele metingen van luchtverontreiniging voor luchtverontreinigende stoffen, inzonderheid: SO2, H2S, organische zwavelverbindingen, NO, NO2, O3, CO, CO2, BTEX, VOS, totaal koolwaterstoffen en totaal stofgehalte;
4° meetnet voor zware metalen in zwevend stof, inzonderheid: As, Cd, Cu, Ni, Pb, Sb en Zn;
5° meetnet voor zware metalen in neervallend stof, inzonderheid: As, Cd, Cu, Ni, Pb en Zn;
6° depositienet verzuring voor de bepaling van anorganische stoffen in de omgevingslucht, in droge, natte en totale depositie, inzonderheid: ammoniak, ammonium, calcium, chloriden, fluoriden, kalium, magnesium, natrium en sulfaten;
7° meetnetten voor de bepaling van organische stoffen in de omgevingslucht, in droge, natte en totale depositie, inzonderheid: PAK's, nitro-aromatische koolwaterstoffen, VOS, en ZVOS;
```

### flemish-vlarem-ii-1995 p-9e8daba4a704169deaeb5b19 (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.2. (vanaf 2021-06-24)
De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht:
1° maakt jaarlijks een verslag op over de geleverde prestaties en de interne kwaliteitszorg, en stuurt dit aan de afdeling, bevoegd voor erkenningen;
2° neemt deel, rechtstreeks of via de Intergewestelijke Cel voor Leefmilieu (IRCEL), aan de door het referentie-laboratorium van de EU georganiseerde externe kwaliteitscontroles inzake meetnetten voor de luchtkwaliteit; de resultaten van deze activiteiten worden opgenomen in het jaarverslag, bedoeld in 1°.
```

### flemish-vlarem-ii-1995 p-bbb08928fcf6f73ba107f87d (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
1.2.2ter.2. (23/02/2017 - ...)
1.2.2ter.3.
1.2.2ter.3. (23/02/2017 - ...)
1.2.2ter.4.
1.2.2ter.4. (23/02/2017 - ...)
1.2.2ter.5.
1.2.2ter.5. (23/02/2017 - ...)
1.2.2ter.6.
1.2.2ter.6. (23/02/2017 - ...)
1.2.2ter.7.
1.2.2ter.7. (23/02/2017 - ...)
Afdeling 1.2.3. [Afwijkingen tijdens een civiele noodsituatie met betrekking tot de volksgezondheid (ing. BVR 3 april 2020, art. 1, I: 3 april 2020)]art. ]
1.2.3.1.
1.2.3.1. (03/04/2020 - ...)
Afdeling 1.2.3bis Afwijkingen tijdens een crisis als gevolg van buitengewone omstandigheden die leiden tot ernstige verstoring van of een tekort aan de energievoorziening, hulpbronnen, materialen of benodigdheden
1.2.3bis.1.
1.2.3bis.1. (03/11/2026 - ...)
Afdeling 1.2.4. [... (opgeh. BVR 27 november 2015, art. 172, I: 23 februari 2017)]
1.2.4.1.
1.2.4.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-6fdffee3acd140b4d9c426fa (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
HOOFDSTUK 1.3. ERKENDE MILIEUDESKUNDIGEN
Afdeling 1.3.1. Algemene bepalingen
1.3.1.1.
1.3.1.1. (01/04/2019 - ...)
Afdeling 1.3.2. Erkenningsvoorwaarden en -procedure
1.3.2.1.
1.3.2.1. (01/01/2011 - ...)
1.3.2.2.
1.3.2.2. (01/01/2011 - ...)
1.3.2.3.
1.3.2.3. (01/01/2011 - ...)
Afdeling 1.3.3. Verplichtingen van de erkende milieudeskundige
1.3.3.1.
1.3.3.1. (01/01/2011 - ...)
1.3.3.2.
1.3.3.2. (01/01/2011 - ...)
[Afdeling 1.3.4. Overheidslaboratoria]
1.3.4.1.
1.3.4.1. (24/06/2021 - ...)
1.3.4.2.
```

### flemish-vlarem-ii-1995 p-b63636a7e3521f097207a234 (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
1.3.4.2. (24/06/2021 - ...)
1.3.4.3.
1.3.4.3. (01/01/2011 - ...)
[HOOFDSTUK 1.4. EVALUATIES (ing. BVR 27 november 2016, art. 173, I: 1 januari 2018)]
[Afdeling 1.4.1. Algemene evaluaties van GPBV-installaties (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.1.1.
1.4.1.1. (03/11/2026 - ...)
[Afdeling 1.4.2. Gerichte evaluaties (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.2.1.
1.4.2.1. (01/01/2018 - ...)
[Afdeling 1.4.3. Meerjarenprogramma voor evaluaties van GPBV-installaties (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
[Onderafdeling 1.4.3.1. Vaststellen van het meerjarenprogramma (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.3.1.1.
1.4.3.1.1. (26/11/2022 - ...)
[Onderafdeling 1.4.3.2. Bekendmaking van het meerjarenprogramma (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.3.2.1.
1.4.3.2.1. (01/01/2018 - ...)
[Onderafdeling 1.4.3.3. Rapportage over de uitvoering van het meerjarenprogramma (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.3.3.1.
1.4.3.3.1. (01/01/2018 - ...)
```

### flemish-vlarem-ii-1995 p-1a672e2bbb41219d98cbca47 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 5.19.2.3.5 (vanaf 2009-09-07)
Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen.
BIJLAGE 5.17.12. (vanaf 2009-09-07)
De emissies van vluchtige organische stoffen van op- en overslagactiviteiten worden met een van de volgende methoden berekend :
1° diffuse emissies en emissies bij op- en overslag, Handboek emissiefactoren. Rapportagereeks Milieumonitor, nummer 14 (van der Auweraert, Schuttinga, maart 2004);
2° de publicaties van het American Petroleum Institute of van de Environmental Protection Agency van de Verenigde Staten, waarnaar verwezen wordt in de publicatie, vermeld in 1°;
3° een gelijkwaardige methode, na schriftelijke goedkeuring ervan door de toezichthoudende overheid.
Als een recentere versie van de publicaties vermeld in 1° en 2°, beschikbaar is, wordt die versie gehanteerd vanaf het jaar dat volgt op het jaar van de publicatie.
```

### flemish-vlarem-ii-1995 p-9cae96df4ab86f46dc7c5af2 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995 p-e0d4a4c29bd4285d81f5a785 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28, lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28, lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28, lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-c102f23fcde897b56dab7d1f (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 2.7.0.3. (vanaf )
(ing. B.V.R. 24 maart 1998, art. 5) ] [... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-4bd7e81b3c7c82088b1a2b02 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.0.1. (vanaf )
De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid.
```

### flemish-vlarem-ii-1995 p-5d5140be6ee69c7640a2aee3 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.1.1. (vanaf )
Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.
Deze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e9553c98f06931bae186369a (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 5.19.2.3.5 (vanaf 2009-09-07)
Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen.
BIJLAGE 5.17.12. (vanaf 2009-09-07)
De emissies van vluchtige organische stoffen van op- en overslagactiviteiten worden met een van de volgende methoden berekend :
1° diffuse emissies en emissies bij op- en overslag, Handboek emissiefactoren. Rapportagereeks Milieumonitor, nummer 14 (van der Auweraert, Schuttinga, maart 2004);
2° de publicaties van het American Petroleum Institute of van de Environmental Protection Agency van de Verenigde Staten, waarnaar verwezen wordt in de publicatie, vermeld in 1°;
3° een gelijkwaardige methode, na schriftelijke goedkeuring ervan door de toezichthoudende overheid.
Als een recentere versie van de publicaties vermeld in 1° en 2°, beschikbaar is, wordt die versie gehanteerd vanaf het jaar dat volgt op het jaar van de publicatie.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-22a716965572fb16e2b89b87 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-908791b91642b4fbe396246c (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-c939918421ef9bebe9b391cb (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 2.12.0.2. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-2c111cac6e1e3029a928caa6 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
Subafdeling 4.2.5.1. Controle-inrichting en bemonsteringsapparatuur
4.2.5.1.1.
4.2.5.1.1. (23/02/2017 - ...)
4.2.5.1.2.
4.2.5.1.2. (23/02/2017 - ...)
Subafdeling 4.2.5.2. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.5.2.1.
4.2.5.2.1. (01/10/2019 - ...)
Subafdeling 4.2.5.3. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.5.3.1.
4.2.5.3.1. (05/12/2025 - ...)
Subafdeling 4.2.5.4. Controleprogramma bij de lozing van afvalwaterzuiveringsinstalla-ties waarin "stedelijk" afvalwater wordt behandeld
4.2.5.4.1.
4.2.5.4.1. (23/02/2017 - ...)
4.2.5.4.2.
4.2.5.4.2. (20/09/2013 - ...)
Afdeling 4.2.6. Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.2.6.1.
4.2.6.1. (08/04/2025 - ...)
TUSSENTITEL LOZING VAN HUISHOUDELIJK AFVALWATER
```

### flemish-vlarem-ii-1995 p-846c3900c21a9f6d733b184f (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
Afdeling 4.2.7. [... (opgeh. BVR 23 december 2011, art. 48, I: 31 maart 2012)]
Subafdeling 4.2.7.1. Lozing van huishoudelijk afvalwater in de gewone oppervlaktewaters of in de kunstmatige afvoerwegen voor hemelwater
4.2.7.1.1.
4.2.7.1.1. (31/03/2012 - ...)
4.2.7.1.2.
4.2.7.1.2. (31/03/2012 - ...)
Subafdeling 4.2.7.2. Lozing van huishoudelijk afvalwater in de openbare riolering
4.2.7.2.1.
4.2.7.2.1. (31/03/2012 - ...)
Subafdeling 4.2.7.3. Werking en onderhoud van individuele voorbehandelingsinstallaties, zoals septische putten
4.2.7.3.1.
4.2.7.3.1. (31/03/2012 - ...)
Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 4.2.8.1. [Lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied (verv. BVR 20 november 2009, art. 9)]
4.2.8.1.1.
4.2.8.1.1. (01/10/2019 - ...)
4.2.8.1.2.
4.2.8.1.2. (01/08/2008 - ...)
Subafdeling 4.2.8.2. [Lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied (verv. BVR 20 november 2009, art. 11)]
4.2.8.2.2.
```

### flemish-vlarem-ii-1995 p-1d8bb8aff95040868def4c6d (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
4.2.8.2.2. (05/09/2016 - ...)
4.2.8.2.1.
4.2.8.2.1. (05/03/2010 - ...)
Subafdeling 4.2.8.3. Werking en onderhoud van individuele voorbehandelingsinstallaties
4.2.8.3.1.
4.2.8.3.1. (04/10/2014 - ...)
Subafdeling 4.2.8.4. Overgangsregels
4.2.8.4.1.
4.2.8.4.1. (05/03/2010 - ...)
Afdeling 4.2.9. Lozing van bemalingswater
4.2.9.1.
4.2.9.1. (08/04/2025 - ...)
HOOFDSTUK 4.3. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING
Afdeling 4.3.1. Algemene bepalingen
4.3.1.1.
4.3.1.1. (08/04/2025 - ...)
4.3.1.2.
4.3.1.2. (08/04/2025 - ...)
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-1bcdcfa8f9540ed1c51d8c0a (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
ART. 4.2.8.1.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-ffb9c4dff1b9b58a38210178 (cited by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, luiden de algemene voorwaarden voor de lozing van huishoudelijk afvalwater gelegen in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied als volgt :
1° het te lozen afvalwater dat in zodanige hoeveelheden pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet, moet ontsmet worden;
2° de pH van het geloosde water mag niet meer dan 9 of niet minder dan 6,5 bedragen;
3° het biochemisch zuurstofverbruik in vijf dagen bij 20 °C van het geloosde water mag volgende waarde niet overschrijden :
25 milligram zuurstofverbruik per liter
4° in het geloosde afvalwater mag het volgende gehalte niet overschreden worden :
60 milligram per liter voor de zwevende stoffen;
5° bovendien mag het geloosde afvalwater geen stoffen bevatten van bijlage 2C in concentraties die hoger zijn dan tien keer de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1 van dit besluit, noch alle andere stoffen, met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora of fauna;
6° een representatief monster van het geloosde afvalwater mag geen oliën, vetten of andere drijvende stoffen bevatten in zulke hoeveelheden dat een drijvende laag op ondubbelzinnige wijze kan vastgesteld worden; in geval van twijfel, kan dit vastgesteld worden door het monster over te gieten in een schei-trechter en door vervolgens na te gaan of twee fasen gescheiden kunnen worden
7° de installatie moet lekvrij zijn, structureel stabiel, duurzaam en corrosiebestendig.
```

### flemish-vlarem-ii-1995 p-19f2b75eebb667781f6db77d (context by lk-df66a17f-420f-443e-bc04-79dfb8d51c13)

```text
§ 2. Voor lozingen gelegen in een individueel te optimaliseren buitengebied wordt geacht aan de voorwaarden vermeld in paragraaf 1 te zijn voldaan indien het water minstens wordt gezuiverd door middel van een individuele behandelingsinstallatie voor afvalwater, waarvan de capaciteit is afgestemd op het aangesloten IE. Het verwijderingspercentage van deze individuele behandelingsinstallatie bedraagt minimaal 90 % voor biochemisch zuurstofverbruik en minimaal 70 % voor zwevende stoffen.
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-4844d8152bb0904ece1d735b (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-9578988e-bd57-4a7b-9312-c82e064d7143, lk-adb5993c-d1dc-4518-a4c1-ebcfcfd42c72, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca, lk-39846d18-e072-4eb1-99d1-e9e5fc207613)

```text
§ 3. De informatie die is opgenomen in een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit die de indelingsrubriek 2.3.11 omvat, met uitzondering van wat betrekking heeft op het inert afval, afval uit de winning, de behandeling en de opslag van turf en het niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van categorie A, en met uitzondering van de afvalvoorzieningen vermeld in artikel 5.2.6.10.1, § 3, wordt beschikbaar gesteld aan de bevoegde nationale en communautaire statistische autoriteiten als dat voor statistische doeleinden wordt verlangd. Gevoelige informatie van louter commerciële aard, zoals informatie over zakelijke relaties en kostencomponenten en de omvang van economische mineralenreserves, wordt niet openbaar gemaakt.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-624daf98c9489a69537fac4b (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-e3d742ec1ab40b8a78082527 (cited by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-25bd5f1ab72953fddfa80498 (context by lk-362cce7c-421a-4576-98a5-b33e47e2c78b, lk-6a35e722-42ca-4eb9-9fb9-0e8c78ea16ca)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-f50a3374425bce14aea75a4d (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 2. Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld.
LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:
1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;
2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen.
```

### flemish-vlarem-ii-1995 p-21a789b4f2f0ea78fa7f8745 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 3. De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt.
Bij een lpg-station moet de exploitant of zijn aangestelde tijdens de bedrijfsuren in het bevoorradingsstation bestendig aanwezig zijn en zelf de vuloperaties verrichten of toezicht houden vanuit de controlecabine.
Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

