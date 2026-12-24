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

## lk-7016b71a-2f4a-42a2-af92-000000000001

- inputSha256: `c3f9c12187a1159f355953f0ec170eb0e21025d3c545cd598a7a2593b7f5ae83`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-38c41a327578e6313432f5fb (context), flemish-vlarebo-2007/p-e0a8606ebdbefee60f316030 (cited), flemish-vlarebo-2007/p-5344f5a063f5d258635c2b95 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000001","kind":"obligation","title":"VLAREBO art. 17, third paragraph (from 1 January 2026): professional applicants must request a soil certificate through the Vastgoedinformatieplatform, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"In afwijking van het eerste lid zijn professionele aanvragers, vermeld in artikel 2, 18°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform, verplicht een bodemattest aan te vragen via de wijze, vermeld in het eerste lid, 1°. Als ze het bodemattest niet op die wijze aanvragen, is de aanvraag niet ontvankelijk."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"Op straffe van niet-ontvankelijkheid van de aanvraag wordt een bodemattest aangevraagd via:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"1° het Vastgoedinformatieplatform, vermeld in artikel 2, 20°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-e0a8606ebdbefee60f316030","versionId":"1535334","versionStart":"2026-01-01","quote":"In afwijking van het eerste lid wordt een bodemattest waarvoor de retributie 0 euro bedraagt conform artikel 4.160/1 van het Besluit Vlaamse Codex Wonen van 2021, bij de OVAM aangevraagd."}],"actor":{"text":"A professional applicant (professionele aanvrager) as referred to in art. 2, 18° of the decree of 22 December 2023 on the Vastgoedinformatieplatform; that definition is not archived, so who qualifies is UNKNOWN here.","evidenceIds":["e1"]},"action":{"text":"Request the soil certificate through the Vastgoedinformatieplatform (art. 17, first paragraph, 1°); a request made otherwise is inadmissible. The alternative of art. 17, first paragraph, 2° (a completed application form filed with the Vlaams Datanutsbedrijf) is not open to professional applicants.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 17, second paragraph, separately derogates from the first paragraph: a soil certificate whose fee is EUR 0 under art. 4.160/1 of the Besluit Vlaamse Codex Wonen van 2021 is requested at OVAM (record lk-7016b71a-2f4a-42a2-af92-000000000002). The text does not say which derogation prevails when a professional applicant requests such a zero-fee certificate; that interaction is UNKNOWN and is not resolved here.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 17 in this wording applies from 1 January 2026 (version 1535334, no later version archived); earlier versions are not archived.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The decree of 22 December 2023 on the Vastgoedinformatieplatform (art. 2, 18°, 20° and 23°) is not archived: the definition of professional applicant and the platform and data utility it refers to are UNKNOWN. This record does not state whether a construction company is a professional applicant.","LR5 improvement 2026-12-16: bounded the unconditional rule by recording the art. 17, second paragraph, zero-fee OVAM route and stating that its interaction with the professional-applicant rule is unknown; added the first-paragraph channel the third paragraph refers to, the application date of 1 January 2026 and the unknown professional-applicant definition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 17, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000005

- inputSha256: `c01211cad6656974f155d94aa340ed307e21483156fc7bebc11ff0b8b7747a37`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-c5b42a6464c57174be2f1e1a (context), flemish-vlarebo-2007/p-3f004aeb39bfb58c61f35c55 (cited), flemish-vlarebo-2007/p-0630d709cc90f4b2dcd70c12 (context), flemish-vlarebo-2007/p-c34d266a7e5381b38b2e41d3 (context), flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (cited), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (context), flemish-vlarebo-2007/p-366465094661da4f7f0ee603 (context), flemish-vlarebo-2007/p-7e9f1b78f2384d2661ac935a (cited), flemish-vlarebo-2007/p-375d342eac61bc2b67b183df (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000005","kind":"definition","title":"VLAREBO archived classification legend B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3f004aeb39bfb58c61f35c55","versionId":"1540322","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-92db4e3b25536d257e3fc1bf","versionId":"1540340","versionStart":"2014-10-04","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7e9f1b78f2384d2661ac935a","versionId":"1540440","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."}],"actor":{"text":"Installation assigned category B in the applicable classification list.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Orienting soil investigation is required at the specified events and periodically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Classification B applies under the Bodemdecreet and decree.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Transfer, closure, bankruptcy and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Repeated legend consolidated across five packages; not a classification of a particular business. Current A*/B* and special cases require separate analysis."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000097

- inputSha256: `e2ddff9358bfba0bb56cbd64ad019d45ca4417899c269589b12e5c2891f85182`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000097","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.2, 1°: production of articles of clay, gypsum, ash and the like, ceramics, fired earth, concrete and similar materials (not rubrics 20.3.5, 30.2, 2° or 30.9) with total installed motive power above 10 kW is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"30.2. De productie van:\n1° voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :\nb) meer dan 10 kW tot en met 200 kW O\nc) meer dan 200 kW O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"30.2.\nDe productie van:\n1°\nvoorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :\nb)\nmeer dan 10 kW tot en met 200 kW\nO\nc)\nmeer dan 200 kW"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment producing articles of clay, gypsum, ash (asse) and the like, or of ceramics, fired earth (gebakken aarde), concrete and other similar materials, with a total installed motive power above 10 kW (VLAREBO Annex I, rubric 30.2, 1°, b) and c)).","evidenceIds":["e1","e2"]},"action":{"text":"Category O in both listed power bands, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e4"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e5"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not this rubric: production covered by rubric 20.3.5, by rubric 30.2, 2° (cement clinker, lk-7016b71a-2f4a-42a2-af92-000000000098) or by rubric 30.9 (brickworks, lk-93fe33b2-6e29-4891-b425-b574fc979746). Under Annex I footnote (3) the reference to rubric 20.3.5 means that rubric as it stood in the VLAREM I Annex 1 list of 31 May 2015, which is not archived; its content is UNKNOWN here.","evidenceIds":["e1","e2","e12"]},{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e6"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e7","e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e9","e10"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e13"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation.","evidenceIds":["e3"]}],"quantities":[{"text":"Total installed motive power more than 10 kW up to and including 200 kW (b): category O; more than 200 kW (c): category O. The row lists no band of 10 kW or less; this record states nothing about such establishments.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) and a GPT-6.2 review (chatgpt-p1-018-20261213) found that the record gave the rubric 30.2, 1° category without the VLAREBO art. 21 scope (Annex I covers only risk establishments whose exploitation began before 1 June 2015; later ones follow DABM column 8) and without the art. 21, second paragraph, exclusions (closed before 11 February 1946, temporary, mobile or movable, functional paving with waste, remediation-works establishments), and the GPT review that the actor dropped ash and fired earth and the three rubric exclusions. Rebuilt on art. 21 (version 1494946, from 12 February 2024), the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata), the category O legend and footnotes (1), (3) and (4). The VLAREM I list of 31 May 2015 (footnote 4) and DABM art. 5.1.1 and column 8 were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000098

- inputSha256: `a75048e955497fdf8be6495972acd16352c97bacfc51c213460ef486f5252ecd`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-4c26cbbf4b8071721c8ef43e (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (cited), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000098","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.2, 2°: production of cement clinker in rotary kilns with a production capacity above 500 tonnes per day or in other kilns above 50 tonnes per day is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"2° cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e4eade3c2e83b957d11b808d","versionId":"1356683","versionStart":"2019-04-01","quote":"30.2.\nDe productie van:"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"2°\ncementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag\nO"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment producing cement clinker in rotary kilns (draaiovens) with a production capacity above 500 tonnes per day, or in other kilns above 50 tonnes per day (VLAREBO Annex I, rubric 30.2, 2°).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Category O, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e6"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e12"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e13"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation.","evidenceIds":["e4"]}],"quantities":[{"text":"Production capacity of more than 500 tonnes per day in rotary kilns, or more than 50 tonnes per day in other kilns; each threshold is strict (more than).","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) and a GPT-6.2 review (chatgpt-p1-018-20261213) found that the record gave the rubric 30.2, 2° category without the VLAREBO art. 21 scope (Annex I covers only risk establishments whose exploitation began before 1 June 2015; later ones follow DABM column 8) and without the art. 21, second paragraph, exclusions. Rebuilt on art. 21 (version 1494946, from 12 February 2024), the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata), the category O legend and footnotes (1), (3) and (4); the kiln-type thresholds are kept separate and category O is not read as excluding any Soil Decree art. 33bis duty for later establishments (column 8, not read). The VLAREM I list of 31 May 2015 (footnote 4) and DABM art. 5.1.1 were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000101

- inputSha256: `7166f2597ede5b484a2cd5df8bb2e8a22607816d30abb1d26a177a3567624b2d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2a96ffdefbe9e7699cec3bda (context), flemish-vlarebo-2007/p-b64933fbc3944967935420ba (cited), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (context), flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (cited), flemish-vlarebo-2007/p-b294012d1bf4cfa391bfff1b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000101","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 30.6: establishments mechanically working objects that contain asbestos are category A with total motive power above 10 kW up to and including 200 kW (orienting soil investigation at transfer, closure and bankruptcy and every twenty years) and category B above 200 kW (the same and every ten years), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b64933fbc3944967935420ba","versionId":"1540326","versionStart":"2014-10-04","quote":"30.6. Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:\n2. meer dan 10 kW tot en met 200 kW A\n3. meer dan 200 kW B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"30.6.\nInrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:\n2.\nmeer dan 10 kW tot en met 200 kW"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"A\n3.\nmeer dan 200 kW\nB"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for the mechanical working (mechanisch bewerken) of objects that contain asbestos with a total motive power above 10 kW (VLAREBO Annex I, rubric 30.6, bands 2 and 3).","evidenceIds":["e1","e2","e3"]},"action":{"text":"For a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): category A for more than 10 kW up to and including 200 kW, so that under the Annex I legend an orienting soil investigation is required at transfer, closure and bankruptcy and every twenty years (operator's schedule: art. 62); category B for more than 200 kW, so that it is required at transfer, closure and bankruptcy and every ten years (operator's schedule: art. 61).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e8"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e9"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e15"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e11","e12"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e13","e14"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e16"]}],"timing":[{"text":"Annex I legend: category A, orienting soil investigation at transfer, closure and bankruptcy and every twenty years; category B, the same and every ten years.","evidenceIds":["e4","e5"]},{"text":"Category A operator schedule, VLAREBO art. 62 (version in force from 6 December 2026): a first orienting investigation at the operator's own expense before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the entry into force of VLAREBO; for later exploitation within twelve years of its start if no orienting investigation was carried out on the land in the ten years before, otherwise within twenty years; then every twenty years.","evidenceIds":["e6"]},{"text":"Category B operator schedule, VLAREBO art. 61 (version in force from 23 February 2017): first investigation before 31 December 2011 for exploitation begun before 29 October 1995; before 31 December 2015 for exploitation begun between 29 October 1995 and the entry into force of VLAREBO; for later exploitation within six years if no orienting investigation in the ten years before, otherwise within ten years; then every ten years. The actual due date depends on the site history.","evidenceIds":["e7"]}],"quantities":[{"text":"Total motive power more than 10 kW up to and including 200 kW: category A; more than 200 kW: category B. The row lists no band of 10 kW or less; this record states nothing about such establishments.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","This rubric concerns establishments that mechanically work asbestos-containing objects; it is not a rule on asbestos removal, waste handling or worker protection and does not authorise any work with asbestos.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) and a GPT-6.2 review (chatgpt-p1-018-20261213) found that the record gave the rubric 30.6 categories without the VLAREBO art. 21 scope (Annex I covers only risk establishments whose exploitation began before 1 June 2015; later ones follow DABM column 8) and without the art. 21, second paragraph, exclusions. Rebuilt on art. 21 (version 1494946, from 12 February 2024), the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540326, whose 2014 Codex start date is publisher metadata), the A and B legend, the operator schedules of art. 62 (version from 6 December 2026, which changed only a cross-reference) and art. 61, and footnotes (1), (3) and (4). The two bands stay in one record because they are one rubric row. The VLAREM I list of 31 May 2015 (footnote 4) and DABM art. 5.1.1 were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000103

- inputSha256: `2db870de882c7416587690a1a7bdb2b04bac8fb947854565f5c5df3a9562ac1f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b64933fbc3944967935420ba (context), flemish-vlarebo-2007/p-88fa5f212359d51c074da825 (cited), flemish-vlarebo-2007/p-93534e04d61af0f79f95de41 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000103","kind":"reference","title":"VLAREBO Annex I footnotes (1) to (4) (list of risk establishments whose exploitation began before 1 June 2015): rubric numbers are only indicative; legislation named in a rubric is read as in force on 31 May 2015 unless expressly stated otherwise; references to other rubrics, and the explanations, remarks and exceptions of each rubric, are those of the VLAREM I Annex 1 list as in force on 31 May 2015","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-88fa5f212359d51c074da825","versionId":"1540326","versionStart":"2014-10-04","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.\n(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).\n(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).\n(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"An operator (exploitant) or transferor (overdrager) applying the VLAREBO Annex I list of risk establishments, or anyone reading a rubric of that list.","evidenceIds":["e1","e2"]},"action":{"text":"Read the Annex I rubrics as follows. Footnote (1): the number before each establishment corresponds to the rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative, so a change of that classification list does not affect the operator's and transferor's obligations under the Soil Decree or VLAREBO. Footnote (2): unless expressly stated otherwise, legislation referred to in a rubric description is that legislation as in force on 31 May 2015. Footnote (3): a reference in a description to another rubric or subrubric means that rubric as listed in the VLAREM I Annex 1 list as in force on 31 May 2015. Footnote (4): the explanations, remarks and exceptions given in the rubric descriptions of that 31 May 2015 list apply correspondingly to the matching Annex I rubrics.","evidenceIds":["e1","e4","e5","e6","e7"]},"conditions":[{"text":"The footnotes govern Annex I only. Under VLAREBO art. 21, first paragraph, 1° (version in force from 12 February 2024) Annex I is the list of risk establishments whose exploitation began before 1 June 2015.","evidenceIds":["e2"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (art. 21, first paragraph, 2°); for those the current classification list is used and its later changes do matter. Column 8 was not read.","evidenceIds":["e3"]}],"exceptions":[{"text":"Footnote (2) only: 'unless expressly stated otherwise' qualifies the reading of referenced legislation; footnotes (1), (3) and (4) carry no such qualifier.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Reference date for the referenced legislation, rubrics and rubric exceptions: 31 May 2015.","evidenceIds":["e1","e4","e5","e6","e7"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","The OVAM website mentioned in footnotes (2) and (3) is only where the texts can be consulted; it is not a source of law. The VLAREM I Annex 1 list of 31 May 2015 and the legislation it refers to are not archived, so the content they import is UNKNOWN in the rubric records.","Overlap resolved 2026-12-16: lk-2ce2101e-6e21-45bc-897a-defa342c4b84 stated the same footnotes from the consolidated Annex I (version 1356683) and is merged into this record (MERGED_FROM).","LR5 improvement 2026-12-16: a GPT-6.2 review (chatgpt-p1-018-20261213, MAJOR) and two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b, MINOR) found that the action merged footnotes (2) to (4) into one rule, attached 'unless expressly stated otherwise' to all of them, and did not state that the footnotes govern only Annex I, which art. 21 limits to establishments whose exploitation began before 1 June 2015. The action now restates each footnote separately with the qualifier only in (2), and art. 21, first paragraph, 1° and 2° (version 1494946, from 12 February 2024) are added as conditions; the sentence on later changes is confined to Annex I. The cited fragment 1540326 has the same wording as the consolidated Annex I 1356683; its 2014 Codex start date is publisher metadata.","LR5 improvement 2026-12-16 (final reviews run-lr5-opus-w18-g2-fa and -fb, MINOR): both reviews found that lk-2ce2101e-6e21-45bc-897a-defa342c4b84 duplicated this record. Verified: its four quotations of footnotes (1) to (4) from the consolidated Annex I version 1356683 (from 1 April 2019, open-ended) have the same wording as the fragment 1540326 cited here. That record is merged into this one. Carried over, because missing here: the footnotes quoted separately from the consolidated version 1356683 (e4 to e7), so the action and timing no longer rest only on the fragment whose 2014 Codex start date is publisher metadata. Nothing else was carried over: its actor ('pre-June 2015 installations') and condition add nothing this record does not state with the art. 21 scope. What the VLAREM I list of 31 May 2015 and the legislation it refers to contained stays UNKNOWN."],"relationships":[{"type":"MERGED_FROM","target":"lk-2ce2101e-6e21-45bc-897a-defa342c4b84","evidenceIds":["e1","e4","e5","e6","e7"],"note":"lk-2ce2101e-6e21-45bc-897a-defa342c4b84 stated the same VLAREBO Annex I footnotes (1) to (4) from the consolidated Annex I version 1356683 with the same wording as the fragment 1540326; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000104

- inputSha256: `f942ff08cf96d54f3a0fc2040e5db4b1e1b60700c49e1c3f5ad2f9fd50722f45`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9c74c985c71f1b74d2a1adf7 (context), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (cited), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-9ba3dfeb6fe246350645f440 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (cited), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000104","kind":"threshold","title":"VLAREBO Annex I (risk establishments whose exploitation began before 1 June 2015), rubric 60, 2°: wholly or partly filling quarries, pits, excavations and other holes, including ponds and water bodies, with uncontaminated excavated soil and uncontaminated dredging and clearing spoil, with a capacity above 10,000 m³, is category O (orienting soil investigation at transfer, closure and bankruptcy), unless art. 21 excludes the establishment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3a3cdf867b23d11a83f77919","versionId":"1540345","versionStart":"2014-10-04","quote":"60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers\n2° met een capaciteit van meer dan 10.000 m³ O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6bcb27c7cf08b2caff54e0ef","versionId":"1356683","versionStart":"2019-04-01","quote":"Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN\n60\nGeheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers\n2°\nmet een capaciteit van meer dan 10.000 m³\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment that wholly or partly fills quarries, excavation pits (graverijen), excavations and other holes, including ponds and water bodies (waterplassen en vijvers), with uncontaminated excavated soil and uncontaminated dredging and clearing spoil (bagger- en ruimingspecie), with a capacity above 10,000 m³ (VLAREBO Annex I, rubric 60, 2°).","evidenceIds":["e1","e2"]},"action":{"text":"Category O, for a risk establishment within VLAREBO art. 21 (Annex I covers establishments whose exploitation began before 1 June 2015): under the Annex I legend an orienting soil investigation is required, in accordance with the Soil Decree and VLAREBO, at transfer, closure and bankruptcy. The legend gives category O no periodic investigation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°, version in force from 12 February 2024).","evidenceIds":["e4"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1 (decree of 5 April 1995), not Annex I (art. 21, first paragraph, 2°); that column was not read, so this record states nothing about such establishments, including any Soil Decree art. 33bis investigation duty.","evidenceIds":["e5"]},{"text":"Annex I footnote (1): the rubric number corresponds to the VLAREM I Annex 1 classification list as in force on 31 May 2015 and is only indicative; a later change of that list does not change the operator's or transferor's Soil Decree or VLAREBO obligations. The description of the rubric controls.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and VLAREBO (art. 21, second paragraph, 1°): establishments closed before 11 February 1946.","evidenceIds":["e6"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 2° and 3°): temporary establishments and activities (DABM art. 5.1.1, 11°) and mobile or movable establishments or activities (DABM art. 5.1.1, 10°); those DABM definitions were not read for this record.","evidenceIds":["e7","e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph, 4° and 5°): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil-remediation works whose conformity certificate for the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e9","e10"]},{"text":"Annex I footnote (4): the explanations, remarks and exceptions in the corresponding rubric of the VLAREM I Annex 1 classification list as in force on 31 May 2015 apply correspondingly. That list is not archived, so those rubric-specific exceptions are UNKNOWN in this record.","evidenceIds":["e12"]}],"timing":[{"text":"Annex I legend, category O: orienting soil investigation at transfer, at closure and at bankruptcy; no periodic investigation.","evidenceIds":["e3"]}],"quantities":[{"text":"Capacity of more than 10,000 m³ (strict). The row lists only band 2°; this record states nothing about smaller fillings.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","O, A and B are soil-investigation categories under the Soil Decree and VLAREBO, not environmental-permit classes; the classification says nothing about whether the activity is permitted. Whether a transfer of risk land needs a new orienting investigation is governed by VLAREBO art. 64, § 1 and the Soil Decree, not restated here.","The rubric is a historical soil-investigation category for filling establishments; it does not decide whether a filling needs a permit today or whether soil materials may be used (VLAREBO earth-moving chapter, not restated here).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) and a GPT-6.2 review (chatgpt-p1-018-20261213) found that the record gave the rubric 60, 2° category without the VLAREBO art. 21 scope (Annex I covers only risk establishments whose exploitation began before 1 June 2015; later ones follow DABM column 8) and without the art. 21, second paragraph, exclusions, and the GPT review that the actor dropped partial filling and ponds and water bodies. Rebuilt on art. 21 (version 1494946, from 12 February 2024), the consolidated Annex I (version 1356683, from 1 April 2019; same wording as the cited fragment 1540345, whose 2014 Codex start date is publisher metadata), the category O legend and footnotes (1), (3) and (4). The GPT review also reported, from an OVAM copy of the VLAREM I list of 31 May 2015 that is not archived, that rubric 60 there sends waste filling to rubric 2 and excludes some functional raising or backfilling for site preparation or construction works; that content was not verified and is not stated as law here (footnote 4 exceptions stay UNKNOWN). DABM art. 5.1.1 was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 21, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000106

- inputSha256: `75833a5cded9bb893c8e4c19c01c641f21953ba015658b2cdab1b0fb18db638e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000106","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions), rubric 2.1.2: storage and transshipment of waste not linked to processing with a storage capacity above 1 tonne, either for waste that may also include bonded asbestos waste (b) or for bonded asbestos-cement or other asbestos-containing building-material waste (c), is category A (orienting soil investigation at transfer, closure and bankruptcy and every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:\nb) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A\nc) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an establishment for storage and transshipment of waste not linked to processing under rubric 2.1.2, in either of two alternative subrubrics: b) storage capacity above 1 tonne for waste that may also include asbestos waste as in c); c) storage capacity above 1 tonne for asbestos waste consisting of asbestos cement or other asbestos-containing building materials in which asbestos is present in bonded form. The in-force row lists no subrubric a).","evidenceIds":["e1","e3"]},"action":{"text":"Category A for subrubric b) and for subrubric c), each above 1 tonne storage capacity. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e5","e12"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly (footnote 4); they were not read. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e2"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e12"]}],"quantities":[{"text":"Storage capacity more than 1 tonne (subrubric b) or c)).","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","LR5 improvement 2026-12-16: the record stated the annex I category without the scope of art. 21 VLAREBO (findings f1 of reviews run-lr5-opus-w18-bf13-a and -b). Added, as in the corrected sibling lk-7016b71a-2f4a-42a2-af92-000000000108 and from the archived texts: annex I covers risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, version 1494946 from 12 February 2024, in force; no later version archived); later ones fall under column 8 of the classification list of art. 5.2.1, § 1 DABM (not read; stays unknown); the art. 21, second paragraph exclusions (closed before 11 February 1946, temporary and mobile establishments or activities, functional paving with waste, establishments within soil remediation works); the legend meaning of each category used and footnotes (1) and (4); and the operative schedules in art. 62 (version 1553778, in force from 6 December 2026) and/or art. 61 (version 1310285). DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) and VLAREM I annex 1 as in force on 31 May 2015 were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","On-site storage of asbestos waste during demolition or renovation works may be a temporary activity excluded by art. 21, second paragraph, 2°; whether it is depends on DABM art. 5.1.1, 11°, which was not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000107

- inputSha256: `c597aa060d4042885fca4d723d213b15e8ae64ee9ac7d652bce04d2933600470`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000107","kind":"threshold","title":"VLAREBO annex I (risk establishments whose exploitation began before 1 June 2015, subject to the art. 21 exclusions), rubric 2.1.3: an intermediate storage site for excavated soil that does not meet a use under the Soil Decree and VLAREBO is category O up to 10,000 m3 capacity (orienting soil investigation at transfer, closure and bankruptcy) and category A above 10,000 m3 (also every twenty years, per art. 62)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.\n1° met een capaciteit van maximaal 10.000 m3 O\n2° met een capaciteit van meer dan 10.000 m3 A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, an intermediate storage site (tussentijdse opslagplaats) for excavated soil that does not meet a use as referred to in the Soil Decree and the VLAREBO, under rubric 2.1.3.","evidenceIds":["e1","e4"]},"action":{"text":"Category O for a capacity of at most 10,000 m3; category A for a capacity of more than 10,000 m3. This applies only to a risk establishment within art. 21 VLAREBO (annex I covers establishments whose exploitation began before 1 June 2015). Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O. Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years. The operative periodic schedules are in art. 62 (A) and art. 61 (B).","evidenceIds":["e1","e2","e3","e6","e13"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e6"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e8"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e9","e10"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e11","e12"]},{"text":"The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly (footnote 4); they were not read. The rubric number refers to that VLAREM I list and is only indicative (footnote 1).","evidenceIds":["e4","e5"]}],"timing":[{"text":"Category O (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy; the legend sets no periodic investigation for O.","evidenceIds":["e2"]},{"text":"Category A (annex I legend): orienting soil investigation compulsory at transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e3"]},{"text":"Art. 62 (version 1553778, in force from 6 December 2026; the earlier version 1310286 of 23 February 2017 to 5 December 2026 had the same schedule and referred to the VLAREM I 'VLAREBO' column instead of column 8) requires operators of category A risk establishments to carry out an orienting soil investigation at their own expense: first before 31 December 2013 for exploitation begun before 29 October 1995; before 31 December 2017 for exploitation begun between 29 October 1995 and the decree's entry into force; for exploitation begun after entry into force, within twelve years if no orienting investigation was done in the preceding ten years, otherwise within twenty years of commencement; then every twenty years. These are the statutory terms; the actual due date needs the site history.","evidenceIds":["e13"]}],"quantities":[{"text":"At most 10,000 m3: O; more than 10,000 m3: A.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","LR5 improvement 2026-12-16: the record stated the annex I category without the scope of art. 21 VLAREBO (findings f1 of reviews run-lr5-opus-w18-bf13-a and -b). Added, as in the corrected sibling lk-7016b71a-2f4a-42a2-af92-000000000108 and from the archived texts: annex I covers risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, version 1494946 from 12 February 2024, in force; no later version archived); later ones fall under column 8 of the classification list of art. 5.2.1, § 1 DABM (not read; stays unknown); the art. 21, second paragraph exclusions (closed before 11 February 1946, temporary and mobile establishments or activities, functional paving with waste, establishments within soil remediation works); the legend meaning of each category used and footnotes (1) and (4); and the operative schedules in art. 62 (version 1553778, in force from 6 December 2026) and/or art. 61 (version 1310285). DABM art. 5.1.1, 10° and 11° (meaning of temporary and mobile establishments) and VLAREM I annex 1 as in force on 31 May 2015 were not read.","The annex I legend and arts. 61 and 62 do not establish a site's actual investigation deadline or whether a transfer requires a new investigation; the transfer exemptions of art. 64 and the Soil Decree transfer rules are not stated here. For a construction company the row rarely applies to site work, since temporary and mobile establishments or activities are excluded by art. 21; it can apply to a permanent yard or workshop begun before 1 June 2015.","This record covers only the annex I soil-investigation category. The earth-moving (grondverzet) chapter of VLAREBO separately defines an intermediate storage site (art. 158, 9°) and regulates its registration with a recognised soil management organisation, acceptance of soil materials and transport documents (e.g. arts. 174/1, 175, 183); those duties are not stated here and the category alone does not establish when a site-bound temporary soil storage is itself a risk establishment (see the art. 21 exclusion of temporary establishments and activities)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 62, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000108

- inputSha256: `bcc7567e79d0cdc8be9f99d4f84fda4a7f3afd2fd77dbe0aee419c3aefba05e7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (cited), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context), flemish-vlarebo-2007/p-30d19601cf2c99135f1bf068 (cited), flemish-vlarebo-2007/p-5c3e48a5bca3b385c4cebe29 (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000108","kind":"threshold","title":"VLAREBO annex (list of risk establishments), rubric 2.4.4, for risk establishments whose exploitation began before 1 June 2015 and that art. 21 does not exclude: a landfill other than for inert waste that receives more than 10 tonnes per day or has a total capacity above 25,000 tonnes is category B (orienting soil investigation at transfer, closure and bankruptcy and every ten years, subject to the operative schedule and transfer exceptions)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ed03268162a6e284f069ec81","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-30d19601cf2c99135f1bf068","versionId":"1310285","versionStart":"2017-02-23","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de tien jaar."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.4."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"2.4. Afvalbeheer in het kader van industriële emissies"}],"actor":{"text":"The operator (exploitant) of, or the transferor (overdrager) of land with, a landfill other than an inert waste landfill classified under rubric 2.4.4 in the VLAREBO list of risk establishments.","evidenceIds":["e1","e3","e14","e15","e16"]},"action":{"text":"Category B for the specified capacity, for a risk establishment within art. 21 VLAREBO (annex I applies to establishments whose exploitation began before 1 June 2015): the Annex I legend provides for orienting investigation at transfer, closure and bankruptcy and every ten years, subject to the applicable Soil Decree and VLAREBO conditions, including the operative periodic schedule in art. 61 and transfer exceptions in art. 64 § 1.","evidenceIds":["e1","e2","e5","e12","e13"]},"conditions":[{"text":"Annex I (column 'Categorie') is the list of risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°, of the VLAREBO, version from 12 February 2024).","evidenceIds":["e5"]},{"text":"For risk establishments whose exploitation began after 31 May 2015 the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (DABM), not annex I; that column was not read, so this record does not state the soil-investigation duty of such establishments.","evidenceIds":["e6"]},{"text":"Table context: row 2.4.4 sits under Annex I rubric 2 'Afvalstoffen' (establishments for the processing of waste under the decree of 2 July 1981 on the prevention and management of waste and its implementing decrees, as in force on 31 May 2015 under footnote (2)) and sub-heading 2.4 'Waste management in the context of industrial emissions'.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Not regarded as risk establishments for the Soil Decree and the VLAREBO (art. 21, second paragraph): establishments closed before 11 February 1946.","evidenceIds":["e7"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): temporary establishments and activities as in art. 5.1.1, 11° of the DABM, and mobile or transportable establishments or activities as in art. 5.1.1, 10° of the DABM.","evidenceIds":["e8","e9"]},{"text":"Not regarded as risk establishments (art. 21, second paragraph): use of waste for a functional paving on top of an existing soil where the waste is clearly distinguishable from the soil material, and establishments within soil remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e10","e11"]},{"text":"The remarks, explanations and exceptions given in the corresponding rubric of annex 1 of VLAREM I as in force on 31 May 2015 apply correspondingly; they were not read.","evidenceIds":["e4"]},{"text":"Art. 64 § 1 (version from 23 January 2025) exempts covered risk-land transfers from a new orienting investigation if no risk installation was present since signature of the most recent report, or if one was present and that signature is less than one year before transfer. A new investigation is nevertheless required for a spatial mismatch (unless the land is wholly within the investigated area or comprises investigated land plus land with no past or present risk installation), a changed destination type with a lower remediation standard, a damage event since signature, or a pre-report art. 21 first paragraph 3° risk installation unless the investigation dates after 12 February 2024. The exception is for transfer under Soil Decree arts. 29, 30 and 102, not a blanket waiver of periodic duties.","evidenceIds":["e13"]}],"timing":[{"text":"Orienting investigation at transfer, at closure, at bankruptcy and every ten years.","evidenceIds":["e2"]},{"text":"Art. 61 (version from 23 February 2017) requires the operator to undertake the first investigation at its own expense: before 31 December 2011 for operations started before 29 October 1995; before 31 December 2015 for operations started between 29 October 1995 and the decree's entry into force; for operations started after entry into force, within six years if no orienting investigation occurred in the preceding ten years, otherwise within ten years of commencement. Subsequently every ten years. These are the statutory terms; the actual due date requires the site history and other applicable provisions.","evidenceIds":["e12"]}],"quantities":[{"text":"More than 10 tonnes/day or total capacity more than 25,000 tonnes.","evidenceIds":["e1"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Classification labels are historical; no implication that the activity is permitted. Preserve original table hierarchy and footnotes.","LR5 improvement 2026-12-10: this record stated the rubric 2.4.4 capacity threshold and 'archived category B' without the scope conditions of art. 21 VLAREBO that the corrected sibling lk-7016b71a-2f4a-42a2-af92-000000000109 (rubric 2.4.5) carries. Added from the same archived passages: annex I covers risk establishments whose exploitation began before 1 June 2015 (art. 21, first paragraph, 1°); for later ones the list is column 8 of the classification list of art. 5.2.1, § 1 of the decree of 5 April 1995 (not read); establishments closed before 11 February 1946, temporary and mobile establishments or activities, functional paving with waste and establishments within soil remediation works are not regarded as risk establishments (art. 21, second paragraph); the category B meaning and footnotes (1) and (4) of the annex legend. Scope limits are cited from art. 21 in the version from 12 February 2024 (version 1494946); earlier versions were not compared. The VLAREM I annex 1 of 31 May 2015 (footnote 4) was not read. For a construction company the record rarely applies, since temporary and mobile site establishments are excluded.","The Annex I legend does not establish a site's actual investigation deadline or whether a transfer requires a new investigation. Apply art. 61 and art. 64 § 1 on actual site history; art. 64 § 3 concerns the distinct Soil Decree art. 33bis § 2 investigation duty and is not claimed here.","LR5 improvement 2026-12-16: merged lk-e00f8af6-e41e-43e1-9533-45225bc65b26 into this record after the final blind Opus reviews run-lr5-opus-w19-g2-fa and -fb (MAJOR, duplicate; -fa proposed this record as survivor, -fb the other). Both state Annex I row 2.4.4., category B; verified in the consolidated Annex I 1356683 and the per-rubric Codex piece 1540429, which read the same. This record was kept because it also carries the quantity and the art. 64, § 1 transfer cases with their quotation; carried over the other record's quotations of the consolidated Annex I 1356683 (row, category and category B legend). Named the parent headings of rubric 2 and 2.4 (MINOR finding of -fb). Row, category and schedule unchanged."],"relationships":[{"type":"MERGED_FROM","target":"lk-e00f8af6-e41e-43e1-9533-45225bc65b26","evidenceIds":["e1","e14","e15","e16","e17"],"note":"lk-e00f8af6-e41e-43e1-9533-45225bc65b26 stated the same Annex I row 2.4.4. and category B from the consolidated Annex I 1356683; its row quotations are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-38c41a327578e6313432f5fb (context by lk-7016b71a-2f4a-42a2-af92-000000000001)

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

### flemish-vlarebo-2007 p-e0a8606ebdbefee60f316030 (cited by lk-7016b71a-2f4a-42a2-af92-000000000001)

```text
Op straffe van niet-ontvankelijkheid van de aanvraag wordt een bodemattest aangevraagd via:
1° het Vastgoedinformatieplatform, vermeld in artikel 2, 20°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform;
2° een volledig ingevuld aanvraagformulier, in te dienen bij het Vlaams Datanutsbedrijf, vermeld in artikel 2, 23°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform.
In afwijking van het eerste lid wordt een bodemattest waarvoor de retributie 0 euro bedraagt conform artikel 4.160/1 van het Besluit Vlaamse Codex Wonen van 2021, bij de OVAM aangevraagd.
In afwijking van het eerste lid zijn professionele aanvragers, vermeld in artikel 2, 18°, van het decreet van 22 december 2023 over het Vastgoedinformatieplatform, verplicht een bodemattest aan te vragen via de wijze, vermeld in het eerste lid, 1°. Als ze het bodemattest niet op die wijze aanvragen, is de aanvraag niet ontvankelijk.
```

### flemish-vlarebo-2007 p-5344f5a063f5d258635c2b95 (context by lk-7016b71a-2f4a-42a2-af92-000000000001)

```text
§1. Het bedrag van de bronretributie voor de uitreiking van een bodemattest op aanvraag, vermeld in artikel 5, §2, derde lid, en artikel 101, §1, van het Bodemdecreet, wordt op de volgende wijze vastgesteld:
1° voor een grond die een of meer percelen omvat, bedraagt de bronretributie 67 euro per perceel;
2° voor een grond zonder perceelnummer die in het grondgebied ligt van één gemeente, bedraagt de bronretributie 67 euro per aaneengesloten deel;
3° voor een grond die een of meer delen van een perceel omvat, bedraagt de bronretributie 269 euro per deel van een perceel.
```

### flemish-vlarebo-2007 p-173acca20b88f796baccbcc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
Van de ontvangsten van de bronretributie voor het bodemattest wordt 25 % toegewezen aan het Bodembeschermingsfonds, vermeld in artikel 17 van het decreet van 19 december 2003 houdende bepalingen tot begeleiding van de begroting 2004.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-c5b42a6464c57174be2f1e1a (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-3f004aeb39bfb58c61f35c55 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-0630d709cc90f4b2dcd70c12 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c34d266a7e5381b38b2e41d3 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-366465094661da4f7f0ee603 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
7.14. De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7e9f1b78f2384d2661ac935a (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-375d342eac61bc2b67b183df (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (context by lk-7016b71a-2f4a-42a2-af92-000000000005)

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

### flemish-vlarebo-2007 p-2a96ffdefbe9e7699cec3bda (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101)

```text
b) 1.000 ton tot en met 25.000 ton mest B
c) meer dan 25.000 ton mest B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b64933fbc3944967935420ba (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103)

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

### flemish-vlarebo-2007 p-88fa5f212359d51c074da825 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-4c26cbbf4b8071721c8ef43e (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098)

```text
meer dan 300 l tot en met 5.000 l, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
c)
meer dan 5.000 l
B
29.5.8.
Inrichting voor het uitstampen van metalen door middel van springstoffen
O
29.5.9.
Installaties voor de verwerking van ferrometalen door:
-
warmwalsen;
-
koudwalsen van vlakke platen;
-
smeden met hamers;
-
het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer.
B
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101)

```text
29.5.10.
Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2°
Overige:
a)
tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden;
O
b)
meer dan 0,2 MW.
A
Rubriek30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2.
De productie van:
1°
voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b)
meer dan 10 kW tot en met 200 kW
O
c)
meer dan 200 kW
```

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101)

```text
O
2°
cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
3°
kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
4°
magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag
O
30.4.
Asfaltbetoncentrales
A
30.5.
Inrichtingen voor het verwerken van vrij asbest
B
30.6.
Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2.
meer dan 10 kW tot en met 200 kW
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103, lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103, lk-7016b71a-2f4a-42a2-af92-000000000104)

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

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103, lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-7016b71a-2f4a-42a2-af92-000000000097, lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000103, lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000098, lk-7016b71a-2f4a-42a2-af92-000000000101)

```text
A
3.
meer dan 200 kW
B
30.9.
Steenbakkerijen
O
Rubriek 32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
32.7.
Schietstanden
2°
voor kleiduifschieten met vuurwapens
O
3°
voor vuurwapens, uitgezonderd paintball shooting en kleiduifschieten
O
Rubriek33. PAPIER (papierdeeg, papier, karton en soortgelijke materialen)
33.1.
De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen
O
```

### flemish-vlarebo-2007 p-b294012d1bf4cfa391bfff1b (context by lk-7016b71a-2f4a-42a2-af92-000000000101)

```text
33.2.
Papier- en kartonfabrieken:
a)
Vervaardigen van papier met minder dan 15 % as van kraft-liner en edele verpakkingen en/of van tissues met een geïnstalleerde totale drijfkracht van:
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
A
3°
a)
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107)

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

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-30d19601cf2c99135f1bf068 (cited by lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2015;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de tien jaar.
```

### flemish-vlarebo-2007 p-5c3e48a5bca3b385c4cebe29 (context by lk-7016b71a-2f4a-42a2-af92-000000000101, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in de lijst in bijlage 1 van VLAREM I in de kolom 'VLAREBO' met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-93534e04d61af0f79f95de41 (context by lk-7016b71a-2f4a-42a2-af92-000000000103)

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

### flemish-vlarebo-2007 p-9c74c985c71f1b74d2a1adf7 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-7016b71a-2f4a-42a2-af92-000000000104, lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-9ba3dfeb6fe246350645f440 (context by lk-7016b71a-2f4a-42a2-af92-000000000104)

```text
59.13
Aanbrengen van lijmlagen
1°
met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton
B
2°
met een jaarlijks oplosmiddelverbruik van meer dan 15 ton
B
59.14
Vervaardiging van coatingmengsels, lak, inkt en kleefstoffen
1°
met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton
B
2°
met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton
B
59.15
Bewerking van natuurlijk of synthetisch rubber
1°
met een jaarlijks oplosmiddelverbruik van meer dan 15 ton
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-7016b71a-2f4a-42a2-af92-000000000106, lk-7016b71a-2f4a-42a2-af92-000000000107, lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
§ 2. ...
```

### flemish-vlarebo-2007 p-65bea184d5d14c0141525a99 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
behandeling van slakken en as;
B
5°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
b)
nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1°
biologische behandeling;
A
2°
voorbehandeling van afval voor verbranding of meeverbranding;
A
3°
behandeling van slakken en as;
B
4°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
```

### flemish-vlarebo-2007 p-6c42be50ae432ae1e943743f (cited by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
2.4.4.
Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen.
B
2.4.5.
Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat.
B
2.4.6.
Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.
B
2.4.7.
De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.
A
Rubriek 3. AFVALWATER EN KOELWATER
3.6.
Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3.
voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2°
van meer dan 5 m3/h tot en met 50 m3/h
A
```

### flemish-vlarebo-2007 p-068d7820ee369a04e469000a (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

```text
3°
van meer dan 50 m3/h
B
4.
voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3°
met een capaciteit van 500 tot 100.000 inwonerequivalenten
O
4°
met een capaciteit van 100.000 inwonerequivalenten of meer
A
6.
onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer
A
7.
Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013
A
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1.
Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarebo-2007 p-b1f580e7776e7b703968adb6 (context by lk-7016b71a-2f4a-42a2-af92-000000000108)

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

