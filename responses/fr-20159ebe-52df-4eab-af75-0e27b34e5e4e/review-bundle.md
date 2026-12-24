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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 }
]
```

## lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8

- inputSha256: `aecf22d88aa1b50a0629f4a7e030ad32c43eafa9e4142270b740fa65c62a0c0b`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8","kind":"deadline","title":"Brudalex art. 4.9.3 § 1, second paragraph (from 1 August 2025): an irregularity under chapter 9 found by a registered management organisation is reported to Brussels Environment within five working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The registered management organisation that finds the irregularity (read from 'vastgestelde'; the sentence is in the passive).","evidenceIds":["e1"]},"action":{"text":"Report the irregularity to Brussels Environment.","evidenceIds":["e1"]},"timing":[{"text":"Within five working days. The text does not state the starting point; the finding of the irregularity is the natural reading.","evidenceIds":["e1"]},{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.3 § 1, second paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Whether an irregularity the organisation only received from an expert must also be passed on is not stated.","Split on 23 December 2026 from lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9; this record states only the registered management organisation's report of an irregularity (art. 4.9.3 § 1, second paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Start of Art. 4.9.3 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","evidenceIds":["e1"],"note":"Atomic successor: the registered management organisation's report of an irregularity (art. 4.9.3 § 1, second paragraph)."}]}
```

## lk-014f0c5f-28ff-4a24-bc1b-6642078e4365

- inputSha256: `a9d69f004602b5d15b8de9a76e4605ef4ef48275dc548f2261477f4678569b6d`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.2.0","id":"lk-014f0c5f-28ff-4a24-bc1b-6642078e4365","kind":"obligation","title":"Brudalex art. 4.8.4 §§ 4-6 (future law from 13 August 2027): the crusher operator accepts only rubble that is not harmful to the environment and health and yields acceptable end-of-waste materials, checks asphalt rubble with the PAH spray test, and may not accept rubble with the listed materials, contamination or origin or with more than 5 % (mass) gypsum, glass, wood, aerated concrete and plastics","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 5. Het puin bevat de volgende stoffen en materialen niet:\n1. teerhoudend asfalt;\n2. roofing;\n3. spoorwegballast;\n4. vlieg- en bodemassen, slakken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Het puin is niet:\n1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;\n2. afkomstig van een site waar een brand heeft plaatsgevonden;\n3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;\n4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1\n----------\n(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"The operator of the crusher.","evidenceIds":["e1","e2"]},"action":{"text":"Accept only rubble that is not harmful to the environment and health and that after processing yields end-of-waste materials that are sound for environmental hygiene and construction; check asphalt rubble additionally with the PAH spray test on acceptance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rubble does not contain tar-containing asphalt, roofing, railway ballast, fly or bottom ash or slag.","evidenceIds":["e3"]},{"text":"The rubble is not visually or organoleptically contaminated with asbestos fibres or suspected asbestos materials, tar or other hazardous waste and contaminants (such as soot, lead paint, mineral oils), does not come from a site where a fire took place or from soil treatment works under the soil ordinance, and is not physically contaminated with more than 5 % (mass/mass) of gypsum, glass, wood, aerated concrete and plastics.","evidenceIds":["e4"]},{"text":"Physical contamination with soil and sand may not hinder the production of compliant recycled aggregates; the criteria are set in the quality management system.","evidenceIds":["e5"]},{"text":"Other substances in a quantity that may endanger the quality of the recycled aggregates, as set in art. 4.8.7, are prohibited (§ 6).","evidenceIds":["e6"]}],"timing":[{"text":"Future law: this wording applies from 13 August 2027.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than 5 % (mass/mass) of gypsum, glass, wood, aerated concrete and plastics excludes the rubble.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.8.4 §§ 4-6. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The archived copy holds no earlier or current version of art. 4.8.4; until 13 August 2027 this rule is not in Brudalex chapter 8 as archived.","The PAH spray test details are left to a code of good practice of Bruxelles Environnement; the 'other substances' of § 6 refer to art. 4.8.7 (separate proposition).","For a demolition contractor the practical consequence is upstream: rubble offered to a crusher must be free of the listed materials, which presupposes selective demolition; that inference is not in the text.","Split on 23 December 2026 from lk-41befcf4-e1af-4d46-a39e-77d89d33971a; this record states only which rubble the crusher operator may accept (art. 4.8.4 §§ 4-6).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e8"],"note":"Future rule: Justel shows 13 August 2027 as the start of Art. 4.8.4 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 2 of the Decree of 24 October 2024. A later postponement is not checked, and the amending decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","evidenceIds":["e1"],"note":"Atomic successor: which rubble the crusher operator may accept (art. 4.8.4 §§ 4-6)."}]}
```

## lk-023ac60b-e625-4a63-b283-42f4746ff94f

- inputSha256: `9b1c9606d2652618547f85d504f8bab507212458a4b0baa8e8f478e88c73ab51`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-4d613a8144f870ba8e19b0de (context), brussels-planning-code-cobat-2004/p-8d0ba2fd86af8d37ad8771e0 (cited), brussels-planning-code-cobat-2004/p-4eb6a2c67b298a1830db9b7a (cited), brussels-planning-code-cobat-2004/p-9a127ffc2c3f8cccb4f37750 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-023ac60b-e625-4a63-b283-42f4746ff94f","kind":"obligation","title":"Brussels Planning Code art. 98 § 1: no one may, without a prior written and express urban planning permit, build or place fixed installations, alter an existing building (other than conservation and maintenance work), lay out or change the profile of a road, demolish, rebuild, change the designated use or a listed use, significantly change the soil relief, fell tall trees, habitually use land for storing materials or waste, work on protected heritage or change the number of dwellings","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"Niemand mag zonder voorafgaande schriftelijke en uitdrukkelijke [6 stedenbouwkundige]6 vergunning [6 die is afgeleverd overeenkomstig de bepalingen van onderhavig Wetboek]6 :\n1� bouwen, een grond gebruiken voor het plaatsen van ��n of meer vaste inrichtingen, reclame-inrichtingen en uithangborden inbegrepen;"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"verbouwen van een bestaand bouwwerk met uitzondering van instandhoudings- en onderhoudswerken; onder verbouwen wordt verstaan de wijziging - binnen of buiten - van een gebouw, kunstwerk of een inrichting, door onder meer toevoeging of afschaffing van een plaats, een dak, [1 wijziging van het uitzicht van het bouwwerk]1 of het gebruik van andere materialen, zelfs als deze werken de omvang van het bestaande gebouw niet wijzigen;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"aanleg of het profiel van een weg wijzigen;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"een bouwwerk afbreken;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"het reli�f van de bodem aanzienlijk wijzigen;"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"hoogstammige bomen vellen, verplaatsen of ze onderwerpen aan elke ingreep die de overleving van de bomen in het gedrang kan brengen. De Regering bepaalt wat in de zin van deze bepaling moet worden verstaan onder \" hoogstammige boom \";"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"een grond gewoonlijk gebruiken voor :\na) het opslaan van ��n of meer gebruikte voertuigen, van schroot, van materialen of afval;"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"handelingen en werken ondernemen of laten ondernemen voor de restauratie, de uitvoering van opgravingen of wijziging van het uitzicht van delen of van het geheel van een goed dat is beschermd of ingeschreven op de bewaarlijst, of waarvoor de inschrijvings- of beschermingsprocedure geopend is of over te gaan tot het verplaatsen van een dergelijk goed."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"het aantal woningen in een bestaand bouwwerk wijzigen."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"wijzigen, zelfs als deze wijziging geen werken vereist, voor het geheel of een deel van een bebouwd of onbebouwd goed, van :\na) de bestemming ervan, d.w.z. de functie waarvoor het goed moet worden gebruikt volgens de bouwvergunning of de stedenbouwkundige vergunning die erop betrekking heeft. Bij ontstentenis van een vergunning of inlichtingen dienaangaande in de vergunning, is de bestemming die welke aan het goed werd gegeven door de plannen waaraan titel II van het Wetboek verordenende waarde toekent;"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"onder bouwen en plaatsen van vaste inrichtingen wordt verstaan het oprichten van een gebouw of een kunstwerk of het plaatsen van een inrichting, zelfs uit niet duurzame materialen, die in de grond is ingebouwd, op de grond of op een bestaand bouwwerk is bevestigd of op de grond steun vindt ten behoeve van de stabiliteit en bestemd is om ter plaatse te blijven staan, al kan zij ook uit elkaar genomen of verplaatst worden;"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"herbouwen;"},{"id":"e13","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8d0ba2fd86af8d37ad8771e0","quote":"het gebruik ervan, in de gevallen waarvan de Regering de lijst heeft opgesteld teneinde de verenigbaarheid van het geplande gebruik met de omgeving te controleren. Het gebruik betreft, binnen de bestemming bedoeld in het vorige punt, de welbepaalde activiteit die wordt uitgevoerd in of op het goed."},{"id":"e14","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4eb6a2c67b298a1830db9b7a","quote":"(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Anyone, including the building owner and a contractor who carries out or has works carried out (\"ondernemen of laten ondernemen\" for heritage works).","evidenceIds":["e1","e8"]},"action":{"text":"Must hold a prior, written and express urban planning permit before carrying out any of the acts and works listed in art. 98 § 1.","evidenceIds":["e1"]},"conditions":[{"text":"Building and placing fixed installations, including advertising installations and signs; 'building' covers any structure fixed to or resting on the ground and intended to stay, even if made of non-durable materials or removable.","evidenceIds":["e1","e11"]},{"text":"Altering an existing building inside or outside, including adding or removing a room or roof, changing its appearance or using other materials, even without changing its volume.","evidenceIds":["e2"]},{"text":"Laying out or changing the profile of a road; demolishing a building; rebuilding.","evidenceIds":["e3","e4","e12"]},{"text":"Significantly changing the soil relief; felling, moving or endangering tall trees (as defined by the Government).","evidenceIds":["e5","e6"]},{"text":"Habitually using land to store used vehicles, scrap, materials or waste.","evidenceIds":["e7"]},{"text":"Restoration, excavation or change of appearance of a protected or listed property, or one in the protection procedure.","evidenceIds":["e8"]},{"text":"Changing the number of dwellings in an existing building; changing, even without works, the designated use (the function under the building or planning permit or, failing that, under the plans) or, in the cases listed by the Government, the use (the specific activity carried out within that designated use).","evidenceIds":["e9","e10","e13"]}],"exceptions":[{"text":"Conservation and maintenance work (instandhoudings- en onderhoudswerken) is excluded from 'altering'.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Paragraph 2 of the same article lets the Government list minor works exempt from a permit (separate proposition lk-dd05f7d5). That list, the government decree of 13 November 2008, is archived as source brussels-permit-architect-exemption-decree-2008-11-13 and was not re-read for this proposition. Deforestation (7°), changing the silhouette of a listed tree (8°/1), protected vegetation (9°) and parking and caravans (10° b and c) are in the passage but not quoted.","Whether a given job needs a permit depends on the exemption decree, plans, regulations and heritage status; Flie must not decide that a job is permit-free. A site record could hold the permit reference before works start.","Most of the wording was amended by the ordinance of 30 November 2017 (in force 1 September 2019); the change-of-appearance words in 2° and 12° (number of dwellings) come from the ordinance of 14 May 2009 (in force 1 January 2010), per the Justel notes.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e14"],"note":"Start that Justel shows for Art. 98 § 1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. Parts of it are older (1 January 2010 or original). The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-110be243-49c6-4f96-890b-9adf66db12a2

- inputSha256: `b655aa96d644e3a83beda77db40f7b184fb562a862743f975d0a9148b8c8d25f`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.2.0","id":"lk-110be243-49c6-4f96-890b-9adf66db12a2","kind":"prohibition","title":"Brudalex art. 4.8.4 § 3 (future law from 13 August 2027): a mobile crusher on a building or demolition site processes only rubble from that site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"A mobile crusher on a building or demolition site, that is, whoever operates it.","evidenceIds":["e1"]},"action":{"text":"Process only rubble from the site concerned.","evidenceIds":["e1"]},"timing":[{"text":"Future law: this wording applies from 13 August 2027.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.8.4 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The archived copy holds no earlier or current version of art. 4.8.4; until 13 August 2027 this rule is not in Brudalex chapter 8 as archived.","Split on 23 December 2026 from lk-41befcf4-e1af-4d46-a39e-77d89d33971a; this record states only rubble that a mobile crusher on a site may process (art. 4.8.4 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e3"],"note":"Future rule: Justel shows 13 August 2027 as the start of Art. 4.8.4 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 2 of the Decree of 24 October 2024. A later postponement is not checked, and the amending decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","evidenceIds":["e1"],"note":"Atomic successor: rubble that a mobile crusher on a site may process (art. 4.8.4 § 3)."}]}
```

## lk-1322e283-e322-4d25-8907-83c79ab6fb8c

- inputSha256: `e9ad6a213c1b5a6d9e4bac1c9955a4cd41e1e2765fbc809c9845dd815d5de4e9`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (cited), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1322e283-e322-4d25-8907-83c79ab6fb8c","kind":"threshold","title":"Brudalex art. 4.9.5 § 1 (from 1 August 2025): soil is used in or on the soil only if it has at most 5 % by mass of stones or stony foreign matter with a grain size of at most 50 mm, at most 1 % by mass and volume of other foreign matter, no hazardous waste and no invasive species","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"Art. 4.9.5. [1 § 1. Onverminderd artikel 4.9.4 worden gronden enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan stenen of steenachtige bodemvreemde stoffen bedraagt maximaal vijf massaprocent;\n2. de granulometrie van de stenen of steenachtige bodemvreemde stoffen, is niet groter dan vijftig millimeter;\n3. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;\n4. ze bevatten geen gevaarlijke afvalstoffen;\n5. ze bevatten geen invasieve dier- of plantensoorten in de zin van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud en de verordening (EU) Nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-7b1bebdb0842629d66cd451d","quote":"Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses soil (gronden) in or on the soil in the Brussels-Capital Region, for example an earthworks contractor; the text is in the passive.","evidenceIds":["e1"]},"action":{"text":"Use soil in or on the soil only if all conditions of § 1 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Cumulative conditions: stones or stony foreign matter at most five per cent by mass, with a grain size not above fifty millimetres; foreign matter other than stony materials at most one per cent by mass and volume; no hazardous waste; no invasive animal or plant species within the meaning of the ordinance of 1 March 2012 and Regulation (EU) No 1143/2014.","evidenceIds":["e1"]},{"text":"Art. 4.9.4 continues to apply (contaminant concentrations at or below the remediation standards of the soil ordinance). Material not used under a construction must also meet § 3 (lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"5 % by mass; 50 mm; 1 % by mass and volume.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.5 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Art. 4.9.5 § 1 counts 'stones or stony foreign matter' (5%), which is wider than the 25% limit on stony foreign matter in the definition of 'soil' in art. 4.9.1 § 1, 1° (separate proposition): the text of § 1 also names stones as such.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Split on 23 December 2026 from lk-754a0b54-e2a8-4450-bff9-291567095365; this record states only the use of soil in or on the soil (art. 4.9.5 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Start of Art. 4.9.5 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-754a0b54-e2a8-4450-bff9-291567095365","evidenceIds":["e1"],"note":"Atomic successor: the use of soil in or on the soil (art. 4.9.5 § 1)."}]}
```

## lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d

- inputSha256: `9d2c54148d89a3827f8c9dab1d25977d26027c8d6c8dfa05646e659e592bc1f6`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d","kind":"exception","title":"Brudalex art. 4.9.6 § 3 (from 1 August 2025): by derogation from art. 4.9.4, excavated existing fill with only orphan pollution by PAHs or heavy metals may be used in or on the soil in a work zone if those concentrations are below 80 % of the intervention values and no parcel is entered in, or changes category in, the soil-status inventory, under further cumulative conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"§ 3. In afwijking met de voorwaarden van artikel 4.9.4 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een werkzone, in of op de bodem gebruikt worden, indien de concentraties aan deze verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de ordonnantie bodem en dit onder de volgende cumulatieve voorwaarden:\n1. ze veroorzaakt geen inschrijving van een perceel of wijziging van de categorie van een perceel in de inventaris van de bodemtoestand;\n2. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;\n3. ze veroorzaakt geen toename van verontreiniging in de zin van artikel 3 25° van de ordonnantie bodem;\n4. ze wordt gebruikt in een zone waar een reeds bestaande ophoging van dezelfde aard aanwezig is;\n5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.]1"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses excavated existing fill in a work zone, for example an earthworks contractor or client.","evidenceIds":["e1"]},"action":{"text":"May use the fill in or on the soil in a work zone by derogation from art. 4.9.4.","evidenceIds":["e1"]},"conditions":[{"text":"The existing fill contains only orphan pollution by polycyclic aromatic hydrocarbons (PAHs) or heavy metals.","evidenceIds":["e1"]},{"text":"The concentrations of these contaminants are below 80 % of the intervention values of the soil ordinance.","evidenceIds":["e1"]},{"text":"Cumulative conditions: no entry of a parcel in, or change of a parcel's category in, the inventory of the soil status; no risk or use restriction under the soil ordinance; no increase of pollution; use in a zone with existing fill of the same nature; within the horizontal limits and depth of that fill.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Below 80 % of the intervention values.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.6 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Unlike § 2, § 3 derogates from art. 4.9.4 only, not from art. 4.9.5 § 1. The definition of 'work zone' (werkzone) is not quoted here.","The intervention values, remediation standards, 'increase of pollution' (art. 3, 25°) and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, which was not read here.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only use of existing fill in a work zone (art. 4.9.6 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Start of Art. 4.9.6 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: use of existing fill in a work zone (art. 4.9.6 § 3)."}]}
```

## lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7

- inputSha256: `cba7ace347c17fd93cb7b152091a061660e0c3b449ec848a7c32e6ce29a96936`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08cb072e3683f74841c83075 (cited), brussels-brudalex-2016/p-3d1aff8e368e19fcb750dfea (cited), brussels-brudalex-2016/p-24da6e437dd31243626e0195 (cited), brussels-brudalex-2016/p-9855cc938a84708e66073f74 (context), brussels-brudalex-2016/p-4aee311ab360c9ed2c1f83c9 (cited), brussels-brudalex-2016/p-a24cfb18f6175e92eeb493b2 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7","kind":"obligation","title":"Brudalex art. 1.8 § 4: the Institute may request a waste report from any person who keeps a waste register under art. 1.7 § 1; it selects those persons and publishes the selection, the modalities and the date of submission on its website by 31 December of the year before the reporting year","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"In dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.\nZij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:\n- de selectie van de personen;\n- de modaliteiten van het afvalstoffenrapport;"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4aee311ab360c9ed2c1f83c9","quote":"§ 1. Het afvalstoffenregister wordt bijgehouden door:\n1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"- de datum van indiening."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 2. Artikel 1.8 treedt in werking op 1 januari 2018."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-08cb072e3683f74841c83075","quote":"(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Any person of art. 1.7 § 1 whom the Institute (Bruxelles Environnement) selects, among them the holder of non-household waste for the waste it produces or holds.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Send the waste report requested by the Institute.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The duty arises only if the Institute selects the person. It publishes the selection, the modalities of the report and the date of submission on its website.","evidenceIds":["e2","e4"]},{"text":"A waste holder's report distinguishes only by waste-list code (1), collector, dealer or broker (4), receiving undertaking (5) and type of treatment, D or R code (6).","evidenceIds":["e5"]},{"text":"It is sent electronically, in the form and under the modalities set by the Institute (§ 5).","evidenceIds":["e6"]}],"timing":[{"text":"On the date of submission the Institute publishes. The publication is due at the latest on 31 December of the year before the reporting year.","evidenceIds":["e2","e4"]},{"text":"Art. 1.8 is in force from 1 January 2018.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.8 §§ 1, 4 and 5. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","Art. 1.7 § 1 (same archived source) lists who keeps a waste register: the holder of non-household waste, the carrier, the collector, dealer and broker, the operator of a collection or treatment facility and, since 1 August 2025, the producer of recycled aggregates and the end user of recycled aggregates and soils. A construction company holding non-household waste is therefore among the persons the Institute may select under § 4; whether it has been selected in a given year is not in the text.","Split on 23 December 2026 from lk-2f748e43-537e-4f5c-afdc-b927fb98bebf; this record states only the waste report on selection by the Institute (art. 1.8 § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e8","e7"],"note":"Latest start among the parts used: Art. 1.7 § 1 of the Brussels waste decree of 1 December 2016 (Brudalex), whose list of persons keeping a register was extended from 1 August 2025 by the Decree of 24 October 2024. Art. 1.8 itself applies from 1 January 2018 (Art. 5.7 § 2) and applied before to a shorter list of persons; § 5 was changed on 8 August 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2f748e43-537e-4f5c-afdc-b927fb98bebf","evidenceIds":["e1"],"note":"Atomic successor: the waste report on selection by the Institute (art. 1.8 § 4)."}]}
```

## lk-5bdff624-04c8-4105-89c1-6797e8f580dc

- inputSha256: `6b188ef7653ea19421baa2ed52218b44a39735096d9937b27d94b51ba1482fac`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bdff624-04c8-4105-89c1-6797e8f580dc","kind":"deadline","title":"Brudalex art. 4.9.3 § 1, first paragraph (from 1 August 2025): an irregularity under chapter 9 found by a soil-pollution expert is reported to a registered management organisation within five working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"§ 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The soil-pollution expert who finds the irregularity (read from 'vastgestelde'; the sentence is in the passive).","evidenceIds":["e1"]},"action":{"text":"Report the irregularity to a registered management organisation.","evidenceIds":["e1"]},"timing":[{"text":"Within five working days. The text does not state the starting point; the finding of the irregularity is the natural reading.","evidenceIds":["e1"]},{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.3 § 1, first paragraph. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Split on 23 December 2026 from lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9; this record states only the soil-pollution expert's report of an irregularity (art. 4.9.3 § 1, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Start of Art. 4.9.3 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","evidenceIds":["e1"],"note":"Atomic successor: the soil-pollution expert's report of an irregularity (art. 4.9.3 § 1, first paragraph)."}]}
```

## lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42

- inputSha256: `1f46de293563b1f30a3bb1ac5477aae2de6641ae53e28179d48a5fe711293d7d`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42","kind":"exception","title":"Brudalex art. 4.9.6 § 2 (from 1 August 2025): by derogation from arts. 4.9.4 and 4.9.5 § 1, excavated existing fill with only orphan pollution by PAHs or heavy metals may be reused in or on the soil of the same parcel, within existing fill of the same nature with equal or higher concentrations and under further cumulative conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"§ 2. In afwijking van de voorwaarden van artikel 4.9.4 en 4.9.5 § 1 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een zelfde perceel van waar ze ontgraven is in of op de bodem hergebruikt worden, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;\n2. ze bevat geen gevaarlijke afvalstoffen en ze is zelf geen gevaarlijke afvalstof;\n3. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;\n4. ze wordt gebruikt in een zone van het perceel waar een reeds bestaande ophoging van dezelfde aard aanwezig is en waarvan de maximale en gemiddelde concentraties aan polycyclische aromatische koolwaterstoffen en zware metalen gelijk of hoger zijn;\n5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever reuses excavated existing fill on the parcel where it was excavated, for example an earthworks contractor or client.","evidenceIds":["e1"]},"action":{"text":"May reuse the fill in or on the soil of the same parcel by derogation from arts. 4.9.4 and 4.9.5 § 1.","evidenceIds":["e1"]},"conditions":[{"text":"The existing fill contains only orphan pollution by polycyclic aromatic hydrocarbons (PAHs) or heavy metals.","evidenceIds":["e1"]},{"text":"Cumulative conditions: foreign matter other than stony materials at most one per cent by mass and volume; no hazardous waste, and the fill is not itself hazardous waste; no risk or use restriction under the soil ordinance; use in a zone of the parcel with existing fill of the same nature whose maximum and average concentrations of PAHs and heavy metals are equal or higher; within the horizontal limits and depth of that fill.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"At most 1 % by mass and volume of non-stony foreign matter.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.6 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The intervention values, remediation standards, 'increase of pollution' (art. 3, 25°) and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, which was not read here.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only reuse of existing fill on the same parcel (art. 4.9.6 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Start of Art. 4.9.6 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: reuse of existing fill on the same parcel (art. 4.9.6 § 2)."}]}
```

## lk-8b2a1fdd-e341-464d-ab95-a12d072da39f

- inputSha256: `39ef117b46d6f0624ef862a4bf8861321ee2cf73305374c7682d2535bd455286`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-08cb072e3683f74841c83075 (context), brussels-brudalex-2016/p-3d1aff8e368e19fcb750dfea (cited), brussels-brudalex-2016/p-24da6e437dd31243626e0195 (cited), brussels-brudalex-2016/p-a24cfb18f6175e92eeb493b2 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8b2a1fdd-e341-464d-ab95-a12d072da39f","kind":"deadline","title":"Brudalex art. 1.8 § 2: collectors, dealers and brokers of waste, and operators of waste collection or treatment facilities subject to an environmental permit (except art. 3.5.15 facilities), send the Institute a waste report every year before 15 March of the year after the reporting year","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:\n1. de inzamelaar, handelaar en makelaar van afvalstoffen;\n2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-3d1aff8e368e19fcb750dfea","quote":"§ 3. Het afvalstoffenrapport wordt opgesteld per:\n- maatschappelijke zetel door de inzamelaar, handelaar en makelaar;\n- uitbatingszetel door de uitbater van de inzamel- of verwerkingsinrichting van afvalstoffen."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 2. Artikel 1.8 treedt in werking op 1 januari 2018."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-24da6e437dd31243626e0195","quote":"(1)<BESL 2022-06-23/14, art. 1.8, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"Collectors, dealers and brokers of waste; operators of a waste collection or treatment facility subject to an environmental permit, for the waste they collect or treat and, as waste holder, for the waste they produce or hold.","evidenceIds":["e1"]},"action":{"text":"Send the Institute (Bruxelles Environnement) a waste report with at least the calendar-year totals per waste stream recorded in the waste register.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The report is drawn up per registered office by collectors, dealers and brokers, and per operating site by the operator of a collection or treatment facility (§ 3).","evidenceIds":["e3"]},{"text":"It is sent electronically, in the form and under the modalities set by the Institute (§ 5).","evidenceIds":["e4"]}],"exceptions":[{"text":"The operator of a facility described in art. 3.5.15 is excluded.","evidenceIds":["e1"]}],"timing":[{"text":"Every year, before 15 March of the year following the reporting year.","evidenceIds":["e1"]},{"text":"Art. 1.8 is in force from 1 January 2018.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 1.8 §§ 1-3 and 5. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. § 1, point 3 and § 5 carry amendment markers of the decree of 23 June 2022, in force 8 August 2022.","The breakdown of the report (§ 1, points 1 to 6) is quoted only in part.","Split on 23 December 2026 from lk-2f748e43-537e-4f5c-afdc-b927fb98bebf; this record states only the yearly waste report of collectors, dealers, brokers and permitted facilities (art. 1.8 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-08","evidenceIds":["e6","e5"],"note":"Start of the present wording of Art. 1.8 of the Brussels waste decree of 1 December 2016 (Brudalex), changed by the Decree of 23 June 2022 with effect from 8 August 2022. An earlier wording applied before. Art. 1.8 applies since 1 January 2018 (Art. 5.7 § 2); the change in the quoted § 5 deleted words that are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2f748e43-537e-4f5c-afdc-b927fb98bebf","evidenceIds":["e1"],"note":"Atomic successor: the yearly waste report of collectors, dealers, brokers and permitted facilities (art. 1.8 § 2)."}]}
```

## lk-961e32ba-885d-4f41-9116-372707b2af12

- inputSha256: `6f690b0bfeca02e41c41ed2ad99e4194514a669f5f1fa23ef4b4c574c82145ba`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (context), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (cited), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-961e32ba-885d-4f41-9116-372707b2af12","kind":"prohibition","title":"Brudalex art. 4.9.2 (in force from 1 August 2025): mixing batches of soil or recycled aggregates of different environmental quality, or with other materials, with the aim or result of making the mixed batch eligible for a use not allowed for the unmixed batches is prohibited; soils or aggregates may undergo physical, chemical or biological treatment to meet chapter 9","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef5ecd1f1d70991cfc21d3e0","quote":"Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef5ecd1f1d70991cfc21d3e0","quote":"§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ef5ecd1f1d70991cfc21d3e0","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone handling batches of excavated soil or recycled aggregates in the Brussels-Capital Region (earthworks contractor, soil treatment centre, client).","evidenceIds":["e1"]},"action":{"text":"Does not mix batches of different environmental quality, or with other materials, so that the mix qualifies for a use the separate batches would not.","evidenceIds":["e1"]},"exceptions":[{"text":"Physical, chemical or biological treatment to meet the chapter's conditions is allowed.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the decree of 24 October 2024, in force on 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","A batch (partij) is at most 5,000 tonnes of homogeneous environmental quality (art. 1.1, 50°, separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e3"],"note":"Start of Art. 4.9.2 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5

- inputSha256: `4974235b8d627e9ff105a4517dbd9a74ebd2342cffd2ea926c79eaeac322bdb2`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5","kind":"threshold","title":"Brudalex art. 4.9.5 § 3 (from 1 August 2025): soil or recycled aggregates not used under a construction must also keep at least 2 % organic matter in a root zone, guarantee the infiltration potential of the soil, avoid erosion and preserve the original biodiversity of the soil and the site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses soil or recycled aggregates in or on the soil other than under a construction; the text is in the passive.","evidenceIds":["e1"]},"action":{"text":"Meet the extra cumulative conditions of § 3, on top of art. 4.9.4 and §§ 1 and 2.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to soil or recycled aggregates that are not used under a construction. Conditions: organic matter in a root zone at least 2 %; preservation of the soil's infiltration potential guaranteed; erosion avoided; preservation of the original biodiversity of the soil and the site from before the start of the works.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"2 % organic matter in a root zone.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.5 § 3. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The soil conditions of § 1 are in lk-1322e283-e322-4d25-8907-83c79ab6fb8c and the aggregate conditions of § 2 in lk-dffe338a-e568-4c28-8ef0-ebfb88597b11.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Split on 23 December 2026 from lk-754a0b54-e2a8-4450-bff9-291567095365; this record states only the extra conditions for material not used under a construction (art. 4.9.5 § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Start of Art. 4.9.5 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-754a0b54-e2a8-4450-bff9-291567095365","evidenceIds":["e1"],"note":"Atomic successor: the extra conditions for material not used under a construction (art. 4.9.5 § 3)."}]}
```

## lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3

- inputSha256: `3497a15479f73176ae37dddd4b80668bbb99c88eb3b5af91464402400659f63e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3","kind":"obligation","title":"Brudalex art. 4.9.3 § 2 (from 1 August 2025): where soil or recycled aggregates are used in or on the soil contrary to chapter 9, the parcel is entered in category 0 of the soil-status inventory, unless it is already in category 4, and the material is removed under the soil ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"The parcel on which the material was used; § 2 does not name who enters it in the inventory or who removes the material.","evidenceIds":["e1","e2"]},"action":{"text":"The parcel is entered in category 0 of the inventory of the soil status; the soil or aggregates are removed in accordance with the soil ordinance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Trigger: soil or recycled aggregates were used in or on the soil contrary to the provisions of chapter 9.","evidenceIds":["e1"]}],"exceptions":[{"text":"No entry in category 0 if the parcel is already in category 4.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.3 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The legal effects of category 0 under the soil ordinance (for example investigation duties on sale or permit) were not read here; who pays for removal is not stated in the passage.","Split on 23 December 2026 from lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9; this record states only the consequence for the parcel of use contrary to chapter 9 (art. 4.9.3 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e3"],"note":"Start of Art. 4.9.3 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","evidenceIds":["e1"],"note":"Atomic successor: the consequence for the parcel of use contrary to chapter 9 (art. 4.9.3 § 2)."}]}
```

## lk-cdde6063-8c55-497f-83c9-57ab88747864

- inputSha256: `ec37c84be5c4a4425dbbd3de1ed49fdf3f39e707311159c765d167bc487e9436`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-067ce8fe470d4ee5255b07fe (cited), brussels-brudalex-2016/p-d9808de8cebaeba70cb310f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdde6063-8c55-497f-83c9-57ab88747864","kind":"exception","title":"Brudalex art. 4.9.6 § 1 (from 1 August 2025): by derogation from art. 4.9.4, soil may be used in or on the soil of the same parcel where it was excavated if contaminant concentrations are below 80 % of the intervention values, it causes no increase of pollution and it contains no substances that must be remediated","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"Art. 4.9.6. [1 § 1. In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die op hetzelfde perceel van waar ze ontgraven zijn in of op de bodem gebruikt worden, indien de concentraties aan verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de bodemordonnantie en dit onder de volgende cumulatieve voorwaarden:\n1. de gronden brengen geen toename van verontreiniging teweeg in de zin van artikel 3 25° van de ordonnantie bodem. In dit opzicht betreffen de overschrijdingen van de saneringsnormen in deze gronden uitsluitend (groepen van) verontreinigingen die i) de saneringsnormen van de ter plekke zijnde bodem, in de onmiddellijke omtrek van de uitgraving overschrijden en ii) die geen (groepen van) te saneren verontreinigingen zijn;\n2. de verontreinigingen betreffen geen stoffen die, overeenkomstig de ordonnantie bodem, door sanering moeten behandeld worden."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-067ce8fe470d4ee5255b07fe","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever reuses excavated soil on the parcel where it was excavated, for example an earthworks contractor or client.","evidenceIds":["e1"]},"action":{"text":"May use the soil in or on the soil of the same parcel by derogation from art. 4.9.4.","evidenceIds":["e1"]},"conditions":[{"text":"Contaminant concentrations are below 80 % of the intervention values of the soil ordinance.","evidenceIds":["e1"]},{"text":"The soil causes no increase of pollution: exceedances of the remediation standards concern only (groups of) contaminants that already exceed those standards in the soil in the immediate surroundings of the excavation and that are not contaminants to be remediated.","evidenceIds":["e1"]},{"text":"The contaminants are not substances that must be treated by remediation under the soil ordinance.","evidenceIds":["e1"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Below 80 % of the intervention values.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.6 § 1. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","The derogation concerns art. 4.9.4 only; art. 4.9.5 § 1 (stones, foreign matter, hazardous waste, invasive species) is not set aside.","The intervention values, remediation standards, 'increase of pollution' (art. 3, 25°) and 'orphan pollution' (weesverontreiniging) are concepts of the soil ordinance, which was not read here.","Split on 23 December 2026 from lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4; this record states only reuse of excavated soil on the same parcel (art. 4.9.6 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e2"],"note":"Start of Art. 4.9.6 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d74080d6-65f3-4b07-bdd0-50c2c3a204e4","evidenceIds":["e1"],"note":"Atomic successor: reuse of excavated soil on the same parcel (art. 4.9.6 § 1)."}]}
```

## lk-dffe338a-e568-4c28-8ef0-ebfb88597b11

- inputSha256: `cfadc75a07174d56f6fa024e133e98c50fff960d2c60e806bde17c75e52ab6f2`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (cited), brussels-brudalex-2016/p-8400a532ee589c8ceca2d5a8 (cited), brussels-brudalex-2016/p-63972c5e61480dc55a17f533 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dffe338a-e568-4c28-8ef0-ebfb88597b11","kind":"threshold","title":"Brudalex art. 4.9.5 § 2 (from 1 August 2025): recycled aggregates are used in or on the soil only if other waste is at most 1 % by mass and volume, the layer is no thicker than strictly necessary for the building project, the grain size is below 4 mm on a parcel in the 'residential area' class (except specific applications in the code of good practice), and the parcel is not in the 'special zone' class","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 2. Onverminderd artikel 4.9.4 worden gerecycleerde granulaten enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:\n1. het gehalte aan afvalstoffen andere dan de gerecycleerde granulaten zelf, bedraagt maximaal één massa- en volumeprocent;\n2. de dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject;\n3. de granulometrie is lager dan 4 mm indien de gerecycleerde granulaten gebruikt worden op een perceel dat ingedeeld is in de kwetsbaarheidsklasse \"woonzone\" in de zin van de bodemordonnantie, met uitzondering van de gerecycleerde granulaten die ingezet worden voor specifieke toepassingen zoals vastgelegd in de code van goede praktijken;\n4. ze worden niet gebruikt op een perceel dat ingedeeld is in de kwetsbaarheidsklasse \"bijzondere zone\" zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-7b1bebdb0842629d66cd451d","quote":"Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:\n1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;\n2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;\n3. het vermijden van erosie;\n4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8400a532ee589c8ceca2d5a8","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever uses recycled aggregates in or on the soil in the Brussels-Capital Region; the text is in the passive.","evidenceIds":["e1"]},"action":{"text":"Use recycled aggregates in or on the soil only if all conditions of § 2 are met.","evidenceIds":["e1"]},"conditions":[{"text":"Cumulative conditions: waste other than the aggregates themselves at most one per cent by mass and volume; layer thickness limited to what is strictly necessary for the building project; grain size below 4 mm on a parcel in the vulnerability class 'woonzone', except for specific applications laid down in the code of good practice; no use on a parcel in the vulnerability class 'bijzondere zone'.","evidenceIds":["e1"]},{"text":"Art. 4.9.4 continues to apply (contaminant concentrations at or below the remediation standards of the soil ordinance). Material not used under a construction must also meet § 3 (lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5).","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"In force from 1 August 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"1 % by mass and volume; below 4 mm in the 'woonzone' class.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.9.5 § 2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared. Chapter 9 of title IV was inserted by the decree of 24 October 2024, art. 3.","Bruxelles Environnement may set technical details in a code of good practice (§ 4), not read; the remediation standards and vulnerability classes of the soil ordinance and the decree of 29 March 2018 were not read. Derogations are in arts. 4.9.6-4.9.7 (separate proposition).","Split on 23 December 2026 from lk-754a0b54-e2a8-4450-bff9-291567095365; this record states only the use of recycled aggregates in or on the soil (art. 4.9.5 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Start of Art. 4.9.5 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-754a0b54-e2a8-4450-bff9-291567095365","evidenceIds":["e1"],"note":"Atomic successor: the use of recycled aggregates in or on the soil (art. 4.9.5 § 2)."}]}
```

## lk-e2044324-950c-428f-8769-02d3923bc2be

- inputSha256: `8d085bb437339bc534ffa9a25caf1c612497a752b5e07bfdbd19288ece81a359`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-b5301b70fd07695cfff023f8 (cited), brussels-brudalex-2016/p-a5b24b84b838b0f9c136b737 (cited), brussels-brudalex-2016/p-152c6e95ceb199406b9a64af (context), brussels-brudalex-2016/p-fa10355aaf03d15f5a1fce5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e2044324-950c-428f-8769-02d3923bc2be","kind":"obligation","title":"Brudalex art. 4.9.11 (technical report, in force from 1 August 2025): before soil or recycled aggregates are used in or on the soil, the initial waste holder has a technical report drawn up and sends it to a registered soil management organisation, which approves or rejects it or asks for additions within 30 days (then 15 days after receiving them) and states the conditions of use; no report is needed for soil from a parcel not in the soil-status inventory or only in category 1 with less than 250 m³ excavated on that parcel, soil from a soil treatment used under its conformity declaration or limited-duration treatment, soil reused on the spot on the public road where the works are not on a category 0 parcel, or soil from outside Brussels below 250 m³ with no sign of pollution","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:\n1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;\n2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;\n3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;\n4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:\n- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;\n- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.\n§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.\n§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:\n- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;\n- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-a5b24b84b838b0f9c136b737","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-b5301b70fd07695cfff023f8","quote":"§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel."}],"actor":{"text":"The initial waste holder of the excavated soil or aggregates (under art. 4.9.1 § 2 first the client of the earthworks, then the contractor responsible for them).","evidenceIds":["e2"]},"action":{"text":"Has a technical report drawn up by a soil-pollution expert and sends it to a registered soil management organisation before the soil or aggregates are used in or on the soil.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The organisation approves or not within 30 days, or imposes additions within a reasonable period and then decides within 15 days; the approval states the conditions of use and is notified to the initial waste holder and the holder of real rights of the excavation parcel.","evidenceIds":["e4"]}],"exceptions":[{"text":"No technical report: (1) soil from a parcel not in the soil-status inventory or only in category 1, with less than 250 m³ excavated on that parcel; (2) soil from a soil treatment used under the conformity declaration of the remediation or risk-management proposal or a limited-duration treatment; (3) soil reused on the spot on the public road, the works not being on a category 0 parcel; (4) soil from outside the Brussels-Capital Region, less than 250 m³ in total, with no indication of pollution.","evidenceIds":["e1"]}],"timing":[{"text":"Report sent before use; 30 days for the organisation's decision, 15 days after additions; in force from 1 August 2025.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"250 m³ thresholds in exceptions (1) and (4).","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","Arts. 4.9.9, 4.9.12 and 4.9.13 (same archived source, in force 1 August 2025) were read for the second opinion; they are not quoted here and have no proposition yet. Art. 4.9.12: the party ordering the transport and the carrier are registered with a registered soil management organisation; a prior transport declaration (or, for reuse on the parcel of excavation, a use declaration by the waste holder) goes to the organisation, which answers within five days with a request to complete, an objection, or a transport or use authorisation; the traceability documents follow within five days after each transport. Art. 4.9.13: the end user, or the contractor or subcontractor it engaged, sends a receipt declaration within fifteen days after receiving the material. Art. 4.9.9: the waste holder and the end user put clauses in the tender or contract documents that guarantee the chapter is applied. Art. 4.9.8 (electronic exchange) is marked with an in-force date of 13 August 2027.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e5"],"note":"Start of Art. 4.9.11 of the Brussels waste decree of 1 December 2016 (Brudalex), inserted by Art. 3 of the Decree of 24 October 2024 and in force 1 August 2025. That amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e4e2a16f-053a-4bb8-b41e-ecb956203267

- inputSha256: `b55b3642f09bddbd1049a30ab9bde321f064df1fcf5326615cebdbe878dbb2b2`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context), brussels-brudalex-2016/p-7014d11d38f98b9a4337408a (cited), brussels-brudalex-2016/p-0c57958f912cae5e3441d6a4 (cited), brussels-brudalex-2016/p-887e64be3229d9eb1b766b4e (cited), brussels-brudalex-2016/p-338f855cc5e11c0f08ac1a33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4e2a16f-053a-4bb8-b41e-ecb956203267","kind":"obligation","title":"Brudalex arts. 1.3 and 1.4 (Brussels waste decree of 1 December 2016): traceability of waste is guaranteed by a traceability document; for non-hazardous waste it contains at least the date of transport or delivery (or collection frequency), the name, address and enterprise number of the waste holder and the pick-up address, the collector, dealer or broker and the carrier(s) with their registration numbers, the receiving undertaking, the D or R code, the quantity, a description and the waste-list code; for hazardous waste also composition and physical properties, type and number of packages and special transport instructions; an invoice containing these data can serve as the document, and for recycled aggregates not used in or on the soil the data of the declaration of conformity apply instead","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-7014d11d38f98b9a4337408a","quote":"Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:\n1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;\n2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;\n3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;\n4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;\n5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;\n6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);\n7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;\n8. omschrijving van de afvalstoffen;\n9. de code van de afvalstoffenlijst."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:\n1. samenstelling en fysische eigenschappen van de afvalstof;\n2. type en aantal verpakkingen;\n3. speciale instructies voor het vervoer indien van toepassing."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.\n2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-887e64be3229d9eb1b766b4e","quote":"§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:\n1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;\n2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;\n3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-887e64be3229d9eb1b766b4e","quote":"(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Whoever issues or keeps the traceability document for a waste transfer in the Brussels-Capital Region (waste holder, collector, carrier, receiving undertaking), including a contractor removing construction and demolition waste.","evidenceIds":["e1"]},"action":{"text":"Ensures traceability of waste through a traceability document containing at least the listed data.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Non-hazardous waste: date of transport or delivery (or collection frequency); name, address and enterprise number of the waste holder and the pick-up address if different; name, address and registration or recognition number of the collector, dealer or broker; name, address and registration number of the carrier(s); name, enterprise number and operating address of the receiving undertaking; D or R code; quantity in t, kg or m³ (or a summary of collected quantities); description; waste-list code.","evidenceIds":["e2"]},{"text":"Hazardous waste additionally: composition and physical properties, type and number of packages, special transport instructions if applicable.","evidenceIds":["e3"]},{"text":"Soils and recycled aggregates intended for use in or on the soil (§ 7): in addition to §§ 1 and 2, where applicable, the reference and date of the approval of the technical report and of the soil-movement authorisation, of the conformity declaration of the remediation or risk-management proposal, and of the notification of a limited-duration treatment.","evidenceIds":["e7"]}],"exceptions":[{"text":"Household waste is outside this traceability until accepted by a licensed installation or undertaking for collection, disposal or recovery.","evidenceIds":["e1"]},{"text":"An invoice containing the data of §§ 1 and 2 can serve as traceability document.","evidenceIds":["e4"]},{"text":"For recycled aggregates intended for use not in or on the soil, the document contains the data of the declaration of conformity of arts. 4.8.15-4.8.16 as confirmed in the aggregates management report.","evidenceIds":["e5"]},{"text":"For cross-border shipments under Regulation (EC) 1013/2006, and for animal by-products (except category 3 catering waste), the documents of those regulations count as traceability document.","evidenceIds":["e6"]}],"timing":[{"text":"§§ 6 and 7 were added by the decree of 24 October 2024, art. 1.3, in force on 1 August 2025.","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Arts. 1.3 and 1.4 as shown; § 5 was added by the decree of 23 June 2022 (in force 8 August 2022) and §§ 6 and 7 by the decree of 24 October 2024 (in force 1 August 2025), per the notes under the article. Whether this is the text in force on 9 December 2026 was not verified.","Art. 46 of the waste ordinance of 14 June 2012 (archived as brussels-waste-ordinance-2012) requires a traceability document for hazardous waste and lets the Government extend the duty to non-hazardous non-household waste; it is not quoted here. The model document of Bruxelles Environnement (§ 4) was not read. Who fills in and signs the document before transport is set by art. 1.5 § 5 (the waste holder carrying or having carried its own waste, or the collector, dealer or broker; no proposition yet), and the signature of the person accepting the waste by art. 1.6 (separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e8"],"note":"Start of §§ 6 and 7 of Art. 1.4 of the Brussels waste decree of 1 December 2016 (Brudalex), added by the Decree of 24 October 2024; the other parts are older. § 6 refers to the declaration of conformity of Arts. 4.8.15 and 4.8.16, which start only on 13 August 2027, so its practical effect before then is uncertain."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe

- inputSha256: `e67d2b97caba3ba0f40680855d058092cc717a40d4f9984a54b1f2c8d3b7b0ca`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (context), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (cited), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (cited), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe","kind":"obligation","title":"Brudalex art. 4.8.4 §§ 1-2 (future law from 13 August 2027): the crusher has a web-based information system linked to a GPS tracking system that independently sends at least its position, activity status and production period to a central server followed by the registered management organisation and open to Brussels Environment at any time","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:\n1. de correcte positie van de installatie;\n2. de activiteitsstatus van de installatie;\n3. de productieperiode."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-6c6119eeb7a4a70e2a61e28b","quote":"Art. 4.8.4.TOEKOMSTIG_RECHT."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-acebd09b5b612318ffb3d40f","quote":"(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"The crusher (de breker), that is, whoever operates the crushing installation; § 1 names only 'the crusher'.","evidenceIds":["e1"]},"action":{"text":"Have a web-based information system linked to a GPS tracking system that independently and wirelessly sends information to a central server.","evidenceIds":["e1"]},"conditions":[{"text":"The information covers at least the correct position of the installation, its activity status and the production period. The registered management organisation follows the server; Brussels Environment may consult its data at any time.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Future law: this wording applies from 13 August 2027.","evidenceIds":["e3","e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (source brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text, art. 4.8.4 §§ 1-2. Later amendments and whether this wording is in force on 23 December 2026 were not verified; the French text, equally authentic, was not compared.","The archived copy holds no earlier or current version of art. 4.8.4; until 13 August 2027 this rule is not in Brudalex chapter 8 as archived.","The system tracks the installation. It is no ground for tracking the location of workers.","Split on 23 December 2026 from lk-41befcf4-e1af-4d46-a39e-77d89d33971a; this record states only the crusher's GPS-linked information system (art. 4.8.4 §§ 1-2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-08-13","evidenceIds":["e4"],"note":"Future rule: Justel shows 13 August 2027 as the start of Art. 4.8.4 of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 2 of the Decree of 24 October 2024. A later postponement is not checked, and the amending decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-41befcf4-e1af-4d46-a39e-77d89d33971a","evidenceIds":["e1"],"note":"Atomic successor: the crusher's GPS-linked information system (art. 4.8.4 §§ 1-2)."}]}
```

## lk-f550e5ce-2796-4d99-9713-ff0d51bb645e

- inputSha256: `64aae804eed3aa1764bfe4f7218c132d01682263e57f1b6dc55e3c1e25b63549`
- dependencyDigests: `{}`
- passages: brussels-cobat-194-2-notice-decree-2011-09-08/p-bbf7f5ceecd0dc9aff7a8ae6 (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-e656cd7159e9f1de6127cefb (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-4bcf474ee53daf30302e1a53 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-39a571f7a095f377980efdff (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-b200dcb18c0eac9bc6e38f6c (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-8b5c353ecfd2ed65b4c763b5 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-d0624c953c169a7cba4984a4 (context), brussels-planning-code-cobat-2004/p-ec2415b4a7d8b6a93bd51b3d (context), brussels-planning-code-cobat-2004/p-d336fe2f7faad4a977cfb256 (cited), brussels-planning-code-cobat-2004/p-727d3b9a0ebc49ddabae7849 (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-daf0a01577c9b094b91254ef (context), brussels-cobat-194-2-notice-decree-2011-09-08/p-e7f0c280009a80baafd09103 (cited), brussels-cobat-194-2-notice-decree-2011-09-08/p-2e4069298e74fd5887f701db (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f550e5ce-2796-4d99-9713-ff0d51bb645e","kind":"obligation","title":"Brussels government decree of 8 September 2011 (COBAT art. 194/2) art. 5: the notice that a planning permit was granted is printed black on white DIN A3 paper and displayed legibly at the boundary of the property and the adjacent public road, parallel to it, at a height of 1.50 m, if need be on a hoarding or a panel on a post, and kept visible and legible for the whole display period; for infrastructure works it is displayed at least at two places on the section concerned, and every 100 m or on each section for works over 100 m or on several sections; for works over 1,000 m² of floor area the annex particulars are also reproduced in large characters on a panel of at least 4 m²","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-e656cd7159e9f1de6127cefb","quote":"Art. 2. L'avis requis par l'article 194/2, alin�a 1er, du CoBAT est conforme au mod�le d'affiche figurant � l'annexe au pr�sent arr�t�."},{"id":"e2","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-b200dcb18c0eac9bc6e38f6c","quote":"L'affiche est imprim�e en noir sur papier blanc de format DIN A3. Elle est dispos�e de fa�on � pouvoir �tre lue ais�ment, � la limite du bien et de la voie publique contigu�, parall�lement � celle-ci et � une hauteur de 1,50 m�tre, au besoin sur une palissade ou sur un panneau sur piquet. Elle est maintenue en parfait �tat de visibilit� et de lisibilit� durant toute la dur�e de l'affichage."},{"id":"e3","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-b200dcb18c0eac9bc6e38f6c","quote":"2. Lorsqu'il s'agit d'un permis d'urbanisme relatif � des travaux d'infrastructure, l'avis doit �tre affich� de la m�me mani�re � deux endroits au moins sur la section de l'infrastructure concern�e.\nSi les actes et travaux portent sur une section de plus de 100 m�tres de long ou sur plusieurs sections diff�rentes, cet affichage est requis, selon le cas, tous les 100 m�tres ou sur chacune des sections."},{"id":"e4","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-b200dcb18c0eac9bc6e38f6c","quote":"3. Lorsqu'il s'agit d'actes ou de travaux portant sur une superficie de plancher de plus de 1 000 m2, les mentions reprises dans l'annexe doivent, en outre, �tre reproduites en grands caract�res sur un panneau d'au moins 4 m2."},{"id":"e5","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-bbf7f5ceecd0dc9aff7a8ae6","quote":"2� \"travaux d'infrastructure : la cr�ation, la modification, la transformation et la suppression des voiries, ponts, tunnels, parkings sur le domaine public, voies ferr�es, m�tro, ouvrages hydrauliques, �gouts, canaux, ports, installations anti-bruit, ainsi que des conduites et installations de transport d'�nergies, de mati�res premi�res et de t�l�communications."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-d336fe2f7faad4a977cfb256","quote":"Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, v��r de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan."},{"id":"e7","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-39a571f7a095f377980efdff","quote":"Art. 4. L'avis est affich� au moins huit jours avant l'ouverture du chantier ou avant de poser les actes pour lesquels le permis a �t� d�livr�."},{"id":"e8","sourceId":"brussels-cobat-194-2-notice-decree-2011-09-08","passageId":"p-e7f0c280009a80baafd09103","quote":"vigueur : 1 octobre 2011"}],"actor":{"text":"The permit applicant, who under COBAT art. 194/2, first paragraph must post the notice on the site ('door de aanvrager'); the decree itself does not name the person.","evidenceIds":["e1","e2","e6"]},"action":{"text":"Displays the notice (model in the annex) as a black-on-white DIN A3 poster, legible, at the boundary between the property and the adjacent public road, parallel to the road, at 1.50 m height, on a hoarding or panel on a post if needed, and keeps it visible and legible throughout the display period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For a planning permit for infrastructure works (roads, bridges, tunnels, public car parks, railways, metro, hydraulic works, sewers, canals, ports, noise barriers and energy, raw-material and telecommunication pipes and installations), the notice is displayed in the same way at least at two places on the section concerned, and every 100 m, or on each section, when the works cover more than 100 m or several sections.","evidenceIds":["e3","e5"]},{"text":"For acts or works on a floor area of more than 1,000 m², the annex particulars are also reproduced in large characters on a panel of at least 4 m².","evidenceIds":["e4"]}],"timing":[{"text":"The notice is displayed at least eight days before the site opens or before the acts for which the permit was issued are carried out (art. 4 of the decree), and under COBAT art. 194/2 before the start of the works and for their whole duration.","evidenceIds":["e7","e6"]},{"text":"The decree entered into force on 1 October 2011.","evidenceIds":["e8"]}],"quantities":[{"text":"Poster format DIN A3, height 1.50 m; at least two places for infrastructure works, one per 100 m beyond 100 m; extra panel of at least 4 m² above 1,000 m² of floor area.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Justel web page of the decree of 8 September 2011 in French (SHA-256 ce3156dd…); the page shows no consolidation date and no later amendment. Whether the decree is still in force unchanged on 9 December 2026, and whether COBAT art. 194/2 has since been renumbered or replaced, was not verified.","COBAT art. 194/2 is archived in Dutch (brussels-planning-code-cobat-2004) and is the subject of proposition lk-797f65bf-0ee7-4105-be1b-d325590496e8; art. 300, 4° of the Code makes non-compliance with art. 194/2 an offence (lk-f817d258-3f2e-4c61-96de-3c9f27a84dec). Art. 194/2 names the applicant as the person who posts the notice and the permit holder as the person who warns the municipality and the delegated official (art. 6 of the decree lists what that warning says). Art. 3 of the decree (contents: municipality, permit type and dates, authority, object, planned duration, contractor or site manager contact, site hours) was read as context and is not part of this proposition. The annex model was republished by an erratum in the Gazette of 27 September 2011.","The definition of infrastructure works quoted is from art. 1, 2°; the extracted text lacks a closing quotation mark after 'travaux d'infrastructure'.","Flie could remind the office to place and keep the poster and could hold the planned site data the poster needs; it cannot check placement on site.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e8"],"note":"Entry into force that Justel shows for the Brussels Government Decree of 8 September 2011. The quoted Art. 194/2 of the planning code (CoBAT) already applied from 1 January 2010. No amendment markers appear in the archived text, whose copy is from 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (cited by lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8, lk-5bdff624-04c8-4105-89c1-6797e8f580dc, lk-961e32ba-885d-4f41-9116-372707b2af12, lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef9d29db7e7167192a2b30fb (cited by lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8, lk-1322e283-e322-4d25-8907-83c79ab6fb8c, lk-5bdff624-04c8-4105-89c1-6797e8f580dc, lk-961e32ba-885d-4f41-9116-372707b2af12, lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
Art. 4.9.3. [1 § 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie.
Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel.
§ 2. Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4.
Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Algemeen gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7b1bebdb0842629d66cd451d (cited by lk-0069dd14-c4ea-4bbd-8280-6811ef7de2a8, lk-1322e283-e322-4d25-8907-83c79ab6fb8c, lk-5bdff624-04c8-4105-89c1-6797e8f580dc, lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5, lk-a99a45f1-a53c-469e-aeb4-7397ad4b15b3, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (context by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2, lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

```text
Art. 4.8.3. [1 Toelatingsaanvraag
§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit.
§ 4. De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing.
§ 5. De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Productie van gerecycleerde granulaten]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (cited by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2, lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

```text
Art. 4.8.4.TOEKOMSTIG_RECHT.
[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:
1. de correcte positie van de installatie;
2. de activiteitsstatus van de installatie;
3. de productieperiode.
§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen.
§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf.
§ 4. Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker.
Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken.
§ 5. Het puin bevat de volgende stoffen en materialen niet:
1. teerhoudend asfalt;
2. roofing;
3. spoorwegballast;
4. vlieg- en bodemassen, slakken.
Het puin is niet:
1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;
2. afkomstig van een site waar een brand heeft plaatsgevonden;
3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;
4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen.
De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem.
```

### brussels-brudalex-2016 p-acebd09b5b612318ffb3d40f (cited by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2, lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

```text
§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (context by lk-014f0c5f-28ff-4a24-bc1b-6642078e4365, lk-110be243-49c6-4f96-890b-9adf66db12a2, lk-e5cb31a5-af57-43ba-96f5-0e64a60951fe)

```text
Art. 4.8.5.TOEKOMSTIG_RECHT.
[1 Kwaliteitbeheersysteem
§ 1. De uitbater van de breker beschikt over een kwaliteitbeheersysteem zoals bepaald in artikel 3.5.4 en dit bevat bijkomend volgende elementen:
1. acceptatiecriteria en -procedure;
2. strategie voor staalname en analyses;
3. procedure bij aanlevering van afvalstoffen die niet voldoen aan de acceptatiecriteria.
§ 2. De acceptatiecriteria zijn op elk moment beschikbaar voor de afvalstoffenhouder en worden aan iedere offerte toegevoegd.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-planning-code-cobat-2004 p-4d613a8144f870ba8e19b0de (context by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
Art. 97.De regels met betrekking tot het opstellen van de gewestelijke en gemeentelijke verordeningen zijn van toepassing op de wijziging [1 en de opheffing ervan]1. (212)
----------
(1)<ORD 2017-11-30/19, art. 75, 025; Inwerkingtreding : 30-04-2018>
TITEL IV. [1 - Vergunning [2 en attesten]2]1
----------
(1)<ORD 2014-05-08/48, art. 4, 017; Inwerkingtreding : 01-07-2014>
(2)<ORD 2017-11-30/19, art. 76, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK I. [1 - Verschillende soorten vergunningen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 76, 025; Inwerkingtreding : 01-09-2019>
[1 Afdeling I.] 1 - Stedenbouwkundige vergunning.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling I.]1 - Handelingen en werken onderworpen aan een stedenbouwkundige vergunning.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-8d0ba2fd86af8d37ad8771e0 (cited by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
Art. 98.� 1. Niemand mag zonder voorafgaande schriftelijke en uitdrukkelijke [6 stedenbouwkundige]6 vergunning [6 die is afgeleverd overeenkomstig de bepalingen van onderhavig Wetboek]6 :
1� bouwen, een grond gebruiken voor het plaatsen van ��n of meer vaste inrichtingen, reclame-inrichtingen en uithangborden inbegrepen;
onder bouwen en plaatsen van vaste inrichtingen wordt verstaan het oprichten van een gebouw of een kunstwerk of het plaatsen van een inrichting, zelfs uit niet duurzame materialen, die in de grond is ingebouwd, op de grond of op een bestaand bouwwerk is bevestigd of op de grond steun vindt ten behoeve van de stabiliteit en bestemd is om ter plaatse te blijven staan, al kan zij ook uit elkaar genomen of verplaatst worden;
2� verbouwen van een bestaand bouwwerk met uitzondering van instandhoudings- en onderhoudswerken; onder verbouwen wordt verstaan de wijziging - binnen of buiten - van een gebouw, kunstwerk of een inrichting, door onder meer toevoeging of afschaffing van een plaats, een dak, [1 wijziging van het uitzicht van het bouwwerk]1 of het gebruik van andere materialen, zelfs als deze werken de omvang van het bestaande gebouw niet wijzigen;
[6 2� /1 " aanleg of het profiel van een weg wijzigen;]6
3� een bouwwerk afbreken;
4� herbouwen;
5� [6 wijzigen, zelfs als deze wijziging geen werken vereist, voor het geheel of een deel van een bebouwd of onbebouwd goed, van :
a) de bestemming ervan, d.w.z. de functie waarvoor het goed moet worden gebruikt volgens de bouwvergunning of de stedenbouwkundige vergunning die erop betrekking heeft. Bij ontstentenis van een vergunning of inlichtingen dienaangaande in de vergunning, is de bestemming die welke aan het goed werd gegeven door de plannen waaraan titel II van het Wetboek verordenende waarde toekent;
b) het gebruik ervan, in de gevallen waarvan de Regering de lijst heeft opgesteld teneinde de verenigbaarheid van het geplande gebruik met de omgeving te controleren. Het gebruik betreft, binnen de bestemming bedoeld in het vorige punt, de welbepaalde activiteit die wordt uitgevoerd in of op het goed. Bij ontstentenis van inlichtingen dienaangaande in de vergunning, wordt het eerste gebruik beschouwd als een wijziging van het gebruik.]6
6� het reli�f van de bodem aanzienlijk wijzigen;
7� ontbossen;
8� [6 hoogstammige bomen vellen, verplaatsen of ze onderwerpen aan elke ingreep die de overleving van de bomen in het gedrang kan brengen. De Regering bepaalt wat in de zin van deze bepaling moet worden verstaan onder " hoogstammige boom ";]6
[6 8� /1 het silhouet wijzigen van een boom die is ingeschreven op de bewaarlijst bedoeld in artikel 207;]6
9� ontginnen of de vegetatie wijzigen van elk gebied waarvan de bescherming noodzakelijk wordt geacht door de Regering;
10� een grond gewoonlijk gebruiken voor :
a) het opslaan van ��n of meer gebruikte voertuigen, van schroot, van materialen of afval;
b) het parkeren van voertuigen, wagens of aanhangwagens voor reclamedoeleinden inbegrepen;
c) het plaatsen van ��n of meer verplaatsbare inrichtingen die voor bewoning kunnen worden gebruikt, zoals woonwagens, kampeerwagens, afgedankte voertuigen, tenten. Er is evenwel geen vergunning vereist voor het kamperen met verplaatsbare inrichtingen op een kampeerterrein in de zin van de wetgeving op het kamperen;
11� handelingen en werken ondernemen of laten ondernemen voor de restauratie, de uitvoering van opgravingen of wijziging van het uitzicht van delen of van het geheel van een goed dat is beschermd of ingeschreven op de bewaarlijst, of waarvoor de inschrijvings- of beschermingsprocedure geopend is of over te gaan tot het verplaatsen van een dergelijk goed.
```

### brussels-planning-code-cobat-2004 p-4eb6a2c67b298a1830db9b7a (cited by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
[1 12� het aantal woningen in een bestaand bouwwerk wijzigen.]1
[5 13� [6 ...]6]5
De Regering stelt de nadere regels voor de toepassing van deze paragraaf vast.
� 2. De Regering kan de lijst vaststellen van de werken en handelingen waarvoor, wegens hun geringe omvang [6 of ontbrekende relevantie van dit vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning vereist is. De lijst is evenwel niet van toepassing op de handelingen en werken aan een goed dat is beschermd of ingeschreven op de bewaarlijst of waarvoor de inschrijvings- of beschermingsprocedure geopend is.
[6 ...]6
[1 � 2/1. De Regering kan, voor goederen die op de bewaarlijst ingeschreven of beschermd zijn of waarvoor de inschrijving of de bescherming in onderzoek is, na het inwinnen van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, een afzonderlijke lijst vaststellen van de handelingen en werken waarvoor, gelet op het gering stedenbouwkundig en/of patrimoniaal belang [6 of ontbrekende relevantie van deze vereiste voor de in overweging genomen handelingen en werken]6, geen vergunning is vereist.
� 2/2. [2 ...]2]1
� 3. De bepalingen van dit Wetboek zijn van toepassing op de niet in � 1 opgesomde handelingen en werken, wanneer een stedenbouwkundige verordening voor de uitvoering ervan een vergunning voorschrijft.
Dergelijke verordening kan evenwel geen betrekking hebben op handelingen en werken die voorkomen [1 op de lijsten bedoeld in � 2 en � 2/1. of in het [3 in een beheersplan voor erfgoed bedoeld in hoofdstuk VIbis van titel V]3]1. (214)
----------
(1)<ORD 2009-05-14/09, art. 30, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 4, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 5, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2013-07-26/05, art. 37, 015; Inwerkingtreding : 13-09-2013>
(5)<ORD 2014-05-08/48, art. 5, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 78, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-9a127ffc2c3f8cccb4f37750 (context by lk-023ac60b-e625-4a63-b283-42f4746ff94f)

```text
Art. 99.[3 ...]3
----------
(3)<ORD 2017-11-30/19, art. 79, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling II.]1 - Stedenbouwkundige lasten.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-brudalex-2016 p-8400a532ee589c8ceca2d5a8 (cited by lk-1322e283-e322-4d25-8907-83c79ab6fb8c, lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
Art. 4.9.5. [1 § 1. Onverminderd artikel 4.9.4 worden gronden enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan stenen of steenachtige bodemvreemde stoffen bedraagt maximaal vijf massaprocent;
2. de granulometrie van de stenen of steenachtige bodemvreemde stoffen, is niet groter dan vijftig millimeter;
3. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;
4. ze bevatten geen gevaarlijke afvalstoffen;
5. ze bevatten geen invasieve dier- of plantensoorten in de zin van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud en de verordening (EU) Nr. 1143/2014 van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten.
§ 2. Onverminderd artikel 4.9.4 worden gerecycleerde granulaten enkel in of op de bodem gebruikt, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan afvalstoffen andere dan de gerecycleerde granulaten zelf, bedraagt maximaal één massa- en volumeprocent;
2. de dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject;
3. de granulometrie is lager dan 4 mm indien de gerecycleerde granulaten gebruikt worden op een perceel dat ingedeeld is in de kwetsbaarheidsklasse "woonzone" in de zin van de bodemordonnantie, met uitzondering van de gerecycleerde granulaten die ingezet worden voor specifieke toepassingen zoals vastgelegd in de code van goede praktijken;
4. ze worden niet gebruikt op een perceel dat ingedeeld is in de kwetsbaarheidsklasse "bijzondere zone" zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen.
§ 3. Onverminderd artikel 4.9.4 en paragrafen 1 en 2, voldoen gronden of gerecycleerde granulaten die niet onder een constructie gebruikt worden, ten minste aan bijkomende cumulatieve voorwaarden voor het maximale behoud van de ecosysteemfuncties:
1. het gehalte aan organisch materiaal in een wortelzone bedraagt minimum 2 %;
2. het behoud van het infiltratiepotentieel van de bodem is gegarandeerd;
3. het vermijden van erosie;
4. het behoud van de oorspronkelijke biodiversiteit van de bodem en het terrein vóór de start van de werken.
§ 4. Leefmilieu Brussel kan de technische details voor deze voorwaarden bepalen via een code van goede praktijken.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 3. [1 - Gebruik van gronden op een zelfde perceel of een werkzone]1
```

### brussels-brudalex-2016 p-63972c5e61480dc55a17f533 (context by lk-1322e283-e322-4d25-8907-83c79ab6fb8c, lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d, lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42, lk-a1f8b92f-1d3c-4943-9bf6-da3ef59cd8e5, lk-cdde6063-8c55-497f-83c9-57ab88747864, lk-dffe338a-e568-4c28-8ef0-ebfb88597b11)

```text
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-067ce8fe470d4ee5255b07fe (cited by lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d, lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42, lk-cdde6063-8c55-497f-83c9-57ab88747864)

```text
Art. 4.9.6. [1 § 1. In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die op hetzelfde perceel van waar ze ontgraven zijn in of op de bodem gebruikt worden, indien de concentraties aan verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de bodemordonnantie en dit onder de volgende cumulatieve voorwaarden:
1. de gronden brengen geen toename van verontreiniging teweeg in de zin van artikel 3 25° van de ordonnantie bodem. In dit opzicht betreffen de overschrijdingen van de saneringsnormen in deze gronden uitsluitend (groepen van) verontreinigingen die i) de saneringsnormen van de ter plekke zijnde bodem, in de onmiddellijke omtrek van de uitgraving overschrijden en ii) die geen (groepen van) te saneren verontreinigingen zijn;
2. de verontreinigingen betreffen geen stoffen die, overeenkomstig de ordonnantie bodem, door sanering moeten behandeld worden.
§ 2. In afwijking van de voorwaarden van artikel 4.9.4 en 4.9.5 § 1 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een zelfde perceel van waar ze ontgraven is in of op de bodem hergebruikt worden, onder de volgende cumulatieve voorwaarden:
1. het gehalte aan bodemvreemde stoffen andere dan steenachtige materialen, bedraagt maximaal één massa- en volumeprocent;
2. ze bevat geen gevaarlijke afvalstoffen en ze is zelf geen gevaarlijke afvalstof;
3. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;
4. ze wordt gebruikt in een zone van het perceel waar een reeds bestaande ophoging van dezelfde aard aanwezig is en waarvan de maximale en gemiddelde concentraties aan polycyclische aromatische koolwaterstoffen en zware metalen gelijk of hoger zijn;
5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.
§ 3. In afwijking met de voorwaarden van artikel 4.9.4 kan een reeds bestaande ophoging die wordt ontgraven en waarin uitsluitend een weesverontreiniging met polycyclische aromatische koolwaterstoffen of zware metalen voorkomt, op een werkzone, in of op de bodem gebruikt worden, indien de concentraties aan deze verontreinigingen lager zijn dan 80 % van de interventienormen zoals gedefinieerd in de ordonnantie bodem en dit onder de volgende cumulatieve voorwaarden:
1. ze veroorzaakt geen inschrijving van een perceel of wijziging van de categorie van een perceel in de inventaris van de bodemtoestand;
2. ze veroorzaakt geen risico of gebruiksbeperking zoals bepaald door de ordonnantie bodem;
3. ze veroorzaakt geen toename van verontreiniging in de zin van artikel 3 25° van de ordonnantie bodem;
4. ze wordt gebruikt in een zone waar een reeds bestaande ophoging van dezelfde aard aanwezig is;
5. ze overschrijdt de horizontale grenzen en de diepte van de reeds bestaande ophoging niet.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 4. [1 - Ander gebruik van gronden]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-d9808de8cebaeba70cb310f4 (context by lk-2bb28a54-eb85-4fc4-8a99-58ea87ff505d, lk-85cd4e4b-1811-424b-8fb2-abda21ddaf42, lk-cdde6063-8c55-497f-83c9-57ab88747864)

```text
Art. 4.9.7. [1 In afwijking van de voorwaarden van artikel 4.9.4 kunnen gronden die verwerkt worden in een ander materiaal gebruikt worden volgens de voorwaarden van artikel 4.8.7.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Traceerbaarheidsprocedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-08cb072e3683f74841c83075 (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
(1)<BESL 2022-06-23/14, art. 1.7, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-3d1aff8e368e19fcb750dfea (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 1.8.Afvalstoffenrapport
§ 1. Het afvalstoffenrapport bevat minstens, de jaartotalen van de hoeveelheden voor elke afvalstroom opgenomen in het afvalstoffenregister per kalenderjaar, en maakt een onderscheid:
1. volgens de codes van de afvalstoffenlijst en
2. tussen enerzijds de huishoudelijke afvalstoffen, straat- en veegvuil, afvalstoffen uit openbare vuilbakken, zwerfafval dat niet kan toegewezen worden aan de afvalstoffenhouder en anderzijds afvalstoffen andere dan huishoudelijke en
3. volgens naam, adres en ondernemingsnummer van de afvalstoffenhouder met uitzondering van de houder van [1 huishoudelijke afvalstoffen]1, en het adres van inontvangstneming van de afvalstoffen indien verschillend en
4. volgens naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing en
5. volgens naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven; indien van toepassing en
6. volgens aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code).
Het afvalstoffenrapport van de afvalstoffenhouder maakt enkel een onderscheid volgens punten 1, 4, 5 en 6 van de huidige paragraaf.
§ 2. Het afvalstoffenrapport wordt jaarlijks vóór 15 maart van het jaar volgend op het rapportagejaar overgemaakt aan het Instituut door:
1. de inzamelaar, handelaar en makelaar van afvalstoffen;
2. de uitbater van een inzamel- of verwerkingsinrichting van afvalstoffen die onderworpen is aan het bekomen van een milieuvergunning, met uitzondering van de uitbater van een inrichting zoals omschreven in artikel 3.5.15, voor de afvalstoffen die hij inzamelt en/of verwerkt en als afvalstoffenhouder voor de afvalstoffen die hij produceert of bezit.
§ 3. Het afvalstoffenrapport wordt opgesteld per:
- maatschappelijke zetel door de inzamelaar, handelaar en makelaar;
- uitbatingszetel door de uitbater van de inzamel- of verwerkingsinrichting van afvalstoffen.
§ 4. Het Instituut kan een afvalstoffenrapport van elke persoon vermeld in artikel 1.7 paragraaf 1, opvragen onder meer om gegevens te verzamelen over de productie en het beheer van afvalstoffen.
In dat geval maakt het Instituut een selectie van de personen die een afvalstoffenrapport dienen over te maken.
Zij publiceert op haar website uiterlijk op 31 december van het jaar voorafgaand aan het rapportagejaar:
- de selectie van de personen;
- de modaliteiten van het afvalstoffenrapport;
```

### brussels-brudalex-2016 p-24da6e437dd31243626e0195 (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
- de datum van indiening.
§ 5. Het afvalstoffenrapport wordt aan het Instituut overgemaakt [1 ...]1via elektronische weg volgens de vorm en de modaliteiten bepaald door het Instituut.
§ 6. Het Instituut kan een model van afvalstoffenrapport ter beschikking stellen van het publiek.
----------
(1)<BESL 2022-06-23/14, art. 1.8, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 3. - Afvalstoffenlijst
```

### brussels-brudalex-2016 p-9855cc938a84708e66073f74 (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
Art. 1.6.Traceerbaarheid bij overdracht
§ 1. Uitgezonderd de gevallen voorzien in paragrafen 2 en 3, wordt elke afgifte van afvalstoffen aangetoond door een traceerbaarheidsdocument, ondertekend door de persoon die de afvalstoffen aanvaardt.
§ 2. [1 § 2. De afgifte van afvalstoffen aan een inrichting zoals bepaald in artikel 3.5.15, 1° door de afvalstoffenhouder kan gebeuren zonder een traceerbaarheidsdocument.]1
§ 3. [1 § 3. In volgende gevallen kan de afgifte van afvalstoffen gebeuren door, minstens jaarlijks een traceerbaarheidsdocument te bezorgen aan de afvalstoffenhouder:
1. de afgifte van niet gevaarlijke niet huishoudelijke afvalstoffen, met uitzondering van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009, ingezameld bij de eerste afvalproducent;
2. de afgifte van afvalstoffen aan een inrichting zoals bepaald in punt 3° van artikel 3.5.15;
3. in afwijking van punt 1, de afgifte van keukenafval en etensresten van categorie 3 ingezameld bij de eerste afvalproducent]1.
§ 4. De afvalstoffenproducent die afvalstoffen produceert in het kader van zijn professionele activiteit aan een installatie of op de site van een derde geeft een traceerbaarheidsdocument af aan de eigenaar en/of beheerder van de installatie of site waar de afvalstoffen worden geproduceerd, indien hij de verantwoordelijkheid neemt voor het verwijderen van de afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.6, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. [1 Register en rapport van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.5, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-4aee311ab360c9ed2c1f83c9 (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7)

```text
Art. 1.7.Afvalstoffenregister
§ 1. Het afvalstoffenregister wordt bijgehouden door:
1. de afvalstoffenhouder van ander dan huishoudelijk afval voor de afvalstoffen die hij produceert of bezit;
2. de vervoerder van afvalstoffen voor de afvalstoffen die hij vervoert;
3. de inzamelaar, handelaar en makelaar voor de afvalstoffen die hij inzamelt, verhandelt of makelt;
4. de uitbater van een inzamel- of verwerkingsinrichting voor de afvalstoffen die hij inzamelt en/of verwerkt. Hij houdt eveneens een afvalstoffenregister bij als afvalstoffenhouder,
[2 5. de producent van gerecycleerde granulaten;
6. de eindgebruiker van gerecycleerde granulaten en gronden]2.
§ 2. Het afvalstoffenregister bevat, in voorkomend geval:
1. de traceerbaarheidsdocumenten, en
2. indien de afvalstoffenproducent zijn afvalstoffen zelf verwerkt, informatie over de hoeveelheid, de omschrijving en de code van de afvalstoffenlijst, en
3. het bewijs van het beheer van ander dan huishoudelijk afval zoals vermeld in artikel 23 paragraaf 4 van de ordonnantie afvalstoffen [2 , en]2
[2 4. de documenten die de productie, het beheer en het gebruik van gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem aantoont, en
5. de documenten die de productie, het beheer en het gebruik van gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem aantoont.]2
§ 3. Het [2 afvalstoffen- en materialenregister]2 ligt ter inzage op de uitbatingszetel en voor binnenschippers op het schip. Deze bepaling geldt niet voor de uitbater van de uitbatingszetel voor zijn afvalstoffen die hij overbrengt naar een inrichting zoals omschreven in punten 1° en 3° van artikel 3.5.15.
§ 4. Het [2 afvalstoffen- en materialenregister]2 wordt op eenvoudig verzoek aan de overheden die belast zijn met het toezicht voorgelegd.
§ 5. De persoon zoals omschreven [2 in punten 1 tot 3 en 5 en 6]2 van paragraaf 1 voegt op regelmatige wijze de bewijsdocumenten toe aan het [2 afvalstoffen- en materialenregister]2. De uitbater van een inzamel- of verwerkingsinrichting voegt dagelijks de bewijsstukken toe.
[1 § 6. De beheerder van de afvalstoffen controleert de gegevens op de traceerbaarheidsdocumenten.
In geval van dierlijke bijproducten bedoeld door de Verordening (EG) nr. 1069/2009 brengt de afvalstoffenhouder Leefmilieu Brussel schriftelijk op de hoogte als op de traceerbaarheidsdocumenten de vermeldingen ontbreken die de afvalstoffen beschrijven en die bewijzen dat de afvalstoffen gehanteerd, verzameld, verwerkt of gebruikt zijn.]1
----------
```

### brussels-brudalex-2016 p-a24cfb18f6175e92eeb493b2 (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 1.9. De lijst van afvalstoffen zoals bepaald in artikel 10 van de ordonnantie afvalstoffen is de lijst zoals vastgelegd door de beschikking van de commissie 2000/532/EG van 3 mei 2000 tot vaststelling van een lijst van afvalstoffen.
HOOFDSTUK 4. [1 Verwerking van persoonsgegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
Afdeling 1. [1 . - Gebruik van de gegevens ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.9, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-3972a8f2-bd2e-481c-ba0b-e4c5ab9f8db7, lk-8b2a1fdd-e341-464d-ab95-a12d072da39f)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (context by lk-961e32ba-885d-4f41-9116-372707b2af12)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-b5301b70fd07695cfff023f8 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.10. [1 Technisch verslag
§ 1. Het technisch verslag bepaalt de milieuhygiënische kwaliteit van de gronden en de gerecycleerde granulaten met een beoogd gebruik in of op de bodem.
§ 2. Het technisch verslag wordt opgesteld door een bodemverontreinigingsdeskundige volgens de codes van goede praktijken ter beschikking gesteld door Leefmilieu Brussel.
§ 3. Een verslag met betrekking tot het gebruik van gronden, opgesteld overeenkomstig de bepalingen van een ander Belgisch gewest, kan gelijk gesteld worden met een technisch verslag, overeenkomstig de bepalingen van dit besluit, onder de volgende cumulatieve voorwaarden:
1. het is opgesteld door een volgens de ordonnantie bodem erkend bodemverontreinigingsdeskundige;
2. het omvat een evaluatie van de gebruiksvoorwaarden zoals bepaald in artikelen 4.9.4, 4.9.5 et 4.9.6.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-a5b24b84b838b0f9c136b737 (cited by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.11. [1 Uitvoering, kennisgeving en goedkeuring van het technisch verslag
§ 1. Voor het gebruik van gronden of gerecycleerde granulaten in of op de bodem wordt een technisch verslag opgemaakt, behalve in de volgende gevallen:
1. de gronden zijn afkomstig van een perceel dat niet in de inventaris van de bodemtoestand opgenomen is of dat enkel opgenomen is in categorie 1, en waarvan het volume gronden dat op dit perceel uitgegraven wordt minder dan 250 m3 bedraagt, of;
2. de gronden zijn afkomstig van een uitgraving in het kader van een bodembehandeling en ze worden gebruikt volgens de voorwaarden van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel, of volgens de voorwaarden van een behandeling van beperkte duur, overeenkomstig de bepalingen van de ordonnantie bodem, of;
3. de gronden op de openbare weg ter plaatse hergebruikt worden en de werken niet plaatsvinden op een perceel in categorie 0 van de inventaris van de bodemtoestand, of;
4. de gronden zijn afkomstig van een terrein buiten het Brussels Hoofdstedelijk Gewest, het totale volume bedraagt minder dan 250 m3 en er zijn geen aanwijzingen dat ze verontreinigd zijn volgens de voor die gronden geldende criteria.
§ 2. Het opstellen van het technisch verslag is ten laste van de initiële afvalstoffenhouder.
§ 3. Het technisch verslag wordt aan de geregistreerde grondbeheerorganisatie overgemaakt, vóór het gebruik van de grond of de gerecycleerde granulaten.
§ 4. Na ontvangst van het technisch verslag heeft de geregistreerde grondbeheerorganisatie 30 dagen de tijd om:
- ofwel het al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk;
- ofwel aanvullingen op te leggen, binnen een door hen gestelde redelijke termijn. Na ontvangst van de aanvullingen heeft de grondbeheerorganisatie vijftien dagen de tijd om het technisch verslag al dan niet goed te keuren overeenkomstig de bepalingen van dit hoofdstuk.
§ 5. In het document van de goedkeuring van het technisch verslag bevestigt de geregistreerde grondbeheerorganisatie, in voorkomend geval, op basis van de conclusies van het technisch verslag, onder welke voorwaarden de gronden of de gerecycleerde granulaten gebruikt kunnen worden.
§ 6. De goedkeuring van het technisch verslag wordt aan de volgende personen ter kennis gebracht:
- de initiële afvalstoffenhouder die de verplichting heeft om het technisch verslag op te stellen;
- de houder van zakelijke rechten van het perceel waarop de gronden zullen worden uitgegraven.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-152c6e95ceb199406b9a64af (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.12. [1 Vervoer en vervoerstoelating
§ 1. Voor de uitvoering van grondwerken en voor het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, is de opdrachtgever voor het vervoer, zoals bepaald in artikel 3.2.7 § 1 en de vervoerder, ingeschreven bij een geregistreerde grondbeheerorganisatie.
§ 2. Vóór het vervoer van gronden of gerecycleerde granulaten met een beoogd gebruik in of op de bodem, bezorgt de opdrachtgever voor het vervoer, een voorafgaande aangifte tot vervoer aan de grondbeheerorganisatie.
§ 3. Vóór het gebruik van gronden op hetzelfde perceel van waar ze ontgraven zijn, bezorgt de afvalstoffenhouder een aangifte tot gebruik aan de grondbeheerorganisatie.
§ 4. Na ontvangst van de voorafgaande aangifte zoals bepaald in paragrafen 2 en 3, maakt de geregistreerde grondbeheerorganisatie binnen een termijn van vijf dagen, aan de aangever het volgende over:
- ofwel een beslissing dat de aangifte onvolledig is en waarin wordt verzocht om ze te vervolledigen. Na de ontvangst van de aanvullingen herbegint de procedure overeenkomstig de huidige paragraaf;
- ofwel een beslissing die zich verzet tegen het vervoer en het gebruik van grond of de gerecycleerde granulaten, wegens niet-naleving van de voorwaarden van dit hoofdstuk;
- ofwel een vervoerstoelating of een gebruikstoelating.
§ 5. De vervoerstoelating bevestigt het beoogde gebruik en staat toe dat de gronden of de gerecycleerde granulaten verplaatst worden naar een voorziene plaats van opslag, behandeling of gebruik.
§ 6. De opdrachtgever voor het vervoer maakt binnen een termijn van vijf dagen na elk transport, de traceerbaarheidsdocumenten over aan de grondbeheerorganisatie.
§ 7. Enkel partijen gronden of gerecycleerde granulaten van dezelfde milieuhygiënische kwaliteit mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders teneinde fysicochemische kruisverontreinigingen te voorkomen.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-fa10355aaf03d15f5a1fce5f (context by lk-e2044324-950c-428f-8769-02d3923bc2be)

```text
Art. 4.9.9. [1 De afvalstoffenhouder en de eindgebruiker nemen in de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten, clausules op die waarborgen dat de regels met betrekking tot de bepalingen van dit hoofdstuk, toegepast worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Administratieve procedure]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7014d11d38f98b9a4337408a (cited by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming.
```

### brussels-brudalex-2016 p-0c57958f912cae5e3441d6a4 (cited by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.4.Traceerbaarheidsdocument
§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:
1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;
2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;
3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;
4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;
5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;
6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);
7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;
8. omschrijving van de afvalstoffen;
9. de code van de afvalstoffenlijst.
§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:
1. samenstelling en fysische eigenschappen van de afvalstof;
2. type en aantal verpakkingen;
3. speciale instructies voor het vervoer indien van toepassing.
§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument.
§ 4. Het Instituut kan een model van het traceerbaarheidsdocument ter beschikking stellen aan het publiek.
[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.
2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1
[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport.
```

### brussels-brudalex-2016 p-887e64be3229d9eb1b766b4e (cited by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:
1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;
2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;
3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2
----------
(1)<BESL 2022-06-23/14, art. 1.4, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-338f855cc5e11c0f08ac1a33 (context by lk-e4e2a16f-053a-4bb8-b41e-ecb956203267)

```text
Art. 1.5.Traceerbaarheid tijdens vervoer
§ 1. Uitgezonderd de gevallen voorzien in § 2, vergezelt een voldoende ingevuld traceerbaarheidsdocument steeds het vervoer van afvalstoffen.
§ 2. In de volgende gevallen kan het vervoer van afvalstoffen gebeuren zonder een traceerbaarheidsdocument:
1. [1 de inzameling in één ophaalronde bij de eerste producenten op voorwaarde dat de lijst van ophaalpunten beschikbaar is in het voertuig:
- van niet gevaarlijke afvalstoffen, of
- van keukenafval en etensresten van categorie 3]1;
2. de inzameling van marktafval en afvalstoffen afkomstig van het reinigen van riolen in één ophaalronde;
3. het vervoer van afvalstoffen onderworpen aan de uitgebreide producentenverantwoordelijkheid door de kleinhandelaar naar zijn uitbatingszetel;
4. het vervoer door de persoon die geen uitbater van een inzamel- of verwerkingsinrichting is, van zijn eigen afvalstoffen naar:
- [1 een inzamel- of verwerkingsinrichting van afvalstoffen voor zover de vervoerde hoeveelheid afvalstoffen niet groter is dan 500 kg en de afvalstoffen geen dierlijke bijproducten of afgeleide producten zijn bedoeld in Verordening (EG) nr. 1069/2009, of]1
- een inrichting zoals bepaald in artikel 3.5.15.
[1 5. het vervoer van mest tussen twee plaatsen op hetzelfde agrarische bedrijf.]1
§ 3. Het traceerbaarheidsdocument, volledig ingevuld, is aanwezig in het vervoersmiddel of kan onmiddellijk ter beschikking gesteld worden van de overheden die belast zijn met het uitvoeren van controles.
Bij gebruik van een traceerbaarheidsdocument in elektronische vorm, worden dit document en de ondersteunende software voorafgaand goedgekeurd door het Instituut.
§ 4. [1 ...]1
§ 5. Het traceerbaarheidsdocument wordt ingevuld en ondertekend vóór het vervoer van de afvalstoffen aanvangt, door:
- de afvalstoffenhouder die zijn eigen afvalstoffen vervoert of laat vervoeren, of
- de inzamelaar, handelaar of makelaar.
Hij is verantwoordelijk voor het opvolgen van het document en bewaart het volledig ingevulde document.
Het document wordt overhandigd aan de vervoerder.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-bbf7f5ceecd0dc9aff7a8ae6 (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Article 1er. Pour l'application du présent arrêté, on entend par :
1° " CoBAT " : Code bruxellois de l'Aménagement du Territoire.
2° "travaux d'infrastructure : la création, la modification, la transformation et la suppression des voiries, ponts, tunnels, parkings sur le domaine public, voies ferrées, métro, ouvrages hydrauliques, égouts, canaux, ports, installations anti-bruit, ainsi que des conduites et installations de transport d'énergies, de matières premières et de télécommunications.
CHAPITRE II. - Obligation d'affichage
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-e656cd7159e9f1de6127cefb (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 2. L'avis requis par l'article 194/2, alinéa 1er, du CoBAT est conforme au modèle d'affiche figurant à l'annexe au présent arrêté.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-4bcf474ee53daf30302e1a53 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 3. L'avis mentionne le nom de la commune concernée, le type de permis délivré, la date de délivrance du permis et celle de son éventuelle prorogation ou reconduction, l'autorité délivrante, l'objet du permis, la durée prévue du chantier, le nom, l'adresse et le numéro de téléphone auquel il est possible d'atteindre l'entrepreneur ou le responsable du chantier, ainsi que les horaires du chantier.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-39a571f7a095f377980efdff (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 4. L'avis est affiché au moins huit jours avant l'ouverture du chantier ou avant de poser les actes pour lesquels le permis a été délivré.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-b200dcb18c0eac9bc6e38f6c (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 5. § 1er. L'affiche est imprimée en noir sur papier blanc de format DIN A3. Elle est disposée de façon à pouvoir être lue aisément, à la limite du bien et de la voie publique contiguë, parallèlement à celle-ci et à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet. Elle est maintenue en parfait état de visibilité et de lisibilité durant toute la durée de l'affichage.
§ 2. Lorsqu'il s'agit d'un permis d'urbanisme relatif à des travaux d'infrastructure, l'avis doit être affiché de la même manière à deux endroits au moins sur la section de l'infrastructure concernée.
Si les actes et travaux portent sur une section de plus de 100 mètres de long ou sur plusieurs sections différentes, cet affichage est requis, selon le cas, tous les 100 mètres ou sur chacune des sections.
§ 3. Lorsqu'il s'agit d'actes ou de travaux portant sur une superficie de plancher de plus de 1 000 m2, les mentions reprises dans l'annexe doivent, en outre, être reproduites en grands caractères sur un panneau d'au moins 4 m2.
CHAPITRE III. - Obligation d'avertissement
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-8b5c353ecfd2ed65b4c763b5 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 6. Dans l'avertissement visé à l'article 194/2, alinéa 3, du CoBAT, le titulaire du permis mentionne les informations suivantes :
1° les références du permis : références du dossier, adresse du bien, date de délivrance du permis, autorité ayant délivré le permis;
2° son nom ou sa raison sociale;
3° la date de commencement des actes ou travaux;
4° la date d'affichage de l'avis indiquant que le permis a été délivré;
5° le nom, l'adresse et le numéro de téléphone de l'entrepreneur ou du responsable du chantier.
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-d0624c953c169a7cba4984a4 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Texte
CHAPITRE Ier. - Définitions
```

### brussels-planning-code-cobat-2004 p-ec2415b4a7d8b6a93bd51b3d (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 194/1.[1 � 1. Het onderzoek van de vergunningsaanvraag en de termijnen voorzien in artikelen 156, 178 en 178/2, worden opgeheven vanaf de kennisgeving van het ontvangstbewijs van het volledige dossier van een voorstel of aanvraag tot bescherming die volledig of gedeeltelijk het door de aanvraag beoogde onroerend goed betreft, tot de kennisgeving van de beslissing van de Regering om al dan niet de in artikelen 222, 223 en 227 beoogde beschermingsprocedure te starten. Een kopie van deze kennisgevingen wordt door de met de in dit hoofdstuk bedoelde vergunningsaanvraag belaste overheid naar de aanvrager verzonden. De bovengenoemde opheffing eindigt ook in de veronderstelling en op het moment dat de procedure met betrekking tot een voorstel of aanvraag tot bescherming van rechtswege nietig is met toepassing van artikel 222, � 5.
Wanneer bij de Regering, met toepassing van afdeling III van dit hoofdstuk, reeds beroep is aangetekend op het moment waarop de ontvangst bevestigd is van het volledig dossier van een voorstel of aanvraag tot bescherming, dan worden het onderzoek van de aanvraag en de in de vernoemde afdeling III gestelde termijnen geschorst vanaf de kennisgeving van dit ontvangstbewijs tot de kennisgeving van de beslissing van de Regering om wel of niet de beschermingsprocedure te starten of tot het moment waarop de procedure van rechtswege nietig is met toepassing van artikel 222, � 5. Hetzelfde geldt wanneer de ontvangst van het volledige dossier wordt bevestigd tijdens de termijn geopend om het beroep bij de Regering aan te tekenen.
� 2. Het onderzoek van de vergunningsaanvraag en de in artikelen 156, 178 en 178/2 gestelde termijnen kunnen worden opgeschort, op verzoek van de aanvrager of op initiatief van de bevoegde overheid, wanneer voor het onderzoek van de vergunningsaanvraag rekening moet worden gehouden met een afzonderlijke bestuurshandeling.
De opschorting gaat in op de datum waarop de bevoegde overheid ze aanvaardt of ertoe beslist en neemt een einde op de datum waarop de afzonderlijke bestuurshandeling definitief is goedgekeurd.]1
----------
(1)<ORD 2017-11-30/19, art. 170, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d336fe2f7faad4a977cfb256 (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 194/2.[1 Een mededeling die te kennen geeft dat de vergunning afgegeven is, moet op het terrein worden aangeplakt door de aanvrager, hetzij, wanneer het werken betreft, v��r de aanvang van de werken en tijdens de hele duur ervan, hetzij, in de overige gevallen, vanaf de voorbereidingen voor de handeling of handelingen en tijdens de hele uitvoering ervan.
Gedurende die tijd, moet de vergunning en het bijhorende dossier, of een door het gemeentebestuur of de gemachtigde ambtenaar gewaarmerkt afschrift van deze stukken, voortdurend ter beschikking van de in [2 artikel 301]2 aangewezen ambtenaren liggen, op de plaats waar de werken worden uitgevoerd en de handeling of handelingen worden verricht.
De houder van de vergunning moet het college van burgemeester en schepenen en de gemachtigde ambtenaar per aangetekend schrijven op de hoogte brengen van de aanvang van de toegestane werken of handelingen alsook van de in het eerste lid bedoelde aanplakking, ten minste acht dagen alvorens de werken aan te vatten.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 97, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 171, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-727d3b9a0ebc49ddabae7849 (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Art. 195.De Regering bepaalt de vorm van de vergunningen, van de beslissingen tot weigering van de vergunning, van de schorsingsbeslissingen en van de vernietigingsbeslissingen van de vergunning.
[1 De Regering bepaalt tevens de termijnen waarbinnen en de modaliteiten volgens welke de vergunnende overheden :
- de bevolking en de overheden die werden geraadpleegd tijdens de behandeling van de vergunningsaanvraag moeten informeren over de goedkeuring van hun beslissingen tot verlening of weigering van vergunning;
- deze beslissingen aan hen ter beschikking moeten stellen.]1
----------
(1)<ORD 2017-11-30/19, art. 172, 025; Inwerkingtreding : 01-09-2019>
Afdeling XI.
<Opgeheven bij ORD 2017-11-30/19, art. 173, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-daf0a01577c9b094b91254ef (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2011090804
Haut de la page
Haut de la page
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-e7f0c280009a80baafd09103 (cited by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Titre
2011031454
8 SEPTEMBRE 2011. - Arrêté du Gouvernement de la Région de Bruxelles-Capitale du 8 septembre 2011 relatif à l'affichage et à l'avertissement prescrits pour les actes et travaux autorisés en matière d'urbanisme
Source: Région de Bruxelles-Capitale
Publication: 21 septembre 2011
Numéro: 2011031454
page: 60553
Dossier numéro: 2011-09-08/04
Entrée en vigueur : 1 octobre 2011
Erratum :Publication du 27 septembre 2011, numéro 2011031473, page 61067 image de la publication officielle
Ce texte modifie le texte suivant:
1992031236
```

### brussels-cobat-194-2-notice-decree-2011-09-08 p-2e4069298e74fd5887f701db (context by lk-f550e5ce-2796-4d99-9713-ff0d51bb645e)

```text
Table des matières
CHAPITRE Ier. - Définitions
```

