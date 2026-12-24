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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 }
]
```

## lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1

- inputSha256: `68fa41d00bd7f835c63e1cf27e51c2b96e52b6efcb321666ddf04624cf864c28`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (cited), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (cited), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (cited), labour-act-1971/p-56896541c7333c44d793c993 (context), labour-act-1971/p-30572a674f52503287340477 (cited), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-d2afdf8307b15e75f29204b4 (context), labour-act-1971/p-f716fe177b57b6da229669f2 (cited), labour-act-1971/p-be9ca3d85e5bfe313c317e59 (cited), labour-act-1971/p-d3a30126a26fcb092d615879 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1","kind":"prohibition","title":"Sunday work is prohibited, with limited exceptions for upkeep, accidents, urgent work, royally designated works, retail shops, seasonal or open-air undertakings with royal permission, shift work and the undertakings and works of the transitional list of art. 66; narrower exceptions for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c7f7c64dcd1660ca97aed747","quote":"Art. 11. Het is verboden werknemers 's zondags tewerk te stellen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a78e32927b256e29166ba5f4","quote":"De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"toezicht op de bedrijfsruimte;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a6e78a280b8b4f7b594cffef","quote":"1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;\n2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-30572a674f52503287340477","quote":"De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f716fe177b57b6da229669f2","quote":"Zolang de Koning geen besluiten genomen heeft ter uitvoering van artikel 13, mogen de werknemers 's zondags tewerkgesteld worden in de volgende bedrijven en instellingen of voor het uitvoeren van de volgende werkzaamheden:"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-f716fe177b57b6da229669f2","quote":"8° ondernemingen voor produktie, verwerking of overbrenging van gas, elektriciteit, stoom of kernenergie en de ondernemingen voor watervoorziening;"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-f716fe177b57b6da229669f2","quote":"11° bedrijven waarin de arbeid wegens de aard niet kan worden onderbroken of uitgesteld;\n12° ondernemingen van vervoer te land en in de lucht, alsmede van het visserijbedrijf;"},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-be9ca3d85e5bfe313c317e59","quote":"22° [1 ondernemingen voor het verhuren van vervoermiddelen;]1"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-be9ca3d85e5bfe313c317e59","quote":"25° depanneren van motorvoertuigen en van distributieautomaten;"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-be9ca3d85e5bfe313c317e59","quote":"26° deelneming aan manifestaties van alle aard, onder meer aan salons, tentoonstellingen, musea, jaarbeurzen"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-be9ca3d85e5bfe313c317e59","quote":"27° laden, lossen en verhalen in havens, losplaatsen en spoorwegstations;"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-be9ca3d85e5bfe313c317e59","quote":"29° [1 ...]1."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employers within the scope of chapter III, section 1 (Sunday rest) of the Labour Act (see exceptions).","evidenceIds":["e1","e15"]},"action":{"text":"Must not employ employees on Sunday.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 12: supervision of premises; cleaning, repair and maintenance needed for regular continuation or next-day restart; work to deal with an accident that happened or threatens; urgent work on machines or equipment or work required by an unforeseen necessity; work to prevent damage to raw materials or products; only insofar as normal operation does not allow another weekday.","evidenceIds":["e2","e3","e4","e6","e7","e8"]},{"text":"Art. 13: Sunday work in undertakings or for works designated by the King.","evidenceIds":["e5"]},{"text":"Art. 14: Sunday work from 08:00 to noon in retail shops where art. 13 does not already allow it (§ 1; see lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a), and in retail shops and hairdressing salons in seaside resorts, health resorts and tourist centres (§ 2; see lk-4d4df839-871a-46bc-9d47-8934e505843d).","evidenceIds":["e10","e11"]},{"text":"Art. 15: the King may allow Sunday work twelve times a year, for at most four consecutive weeks, in undertakings that work only part of the year or more intensely in certain seasons, and in open-air undertakings where bad weather can hamper the work (see lk-3494d022-062a-4e4d-89a4-df65c02cabec).","evidenceIds":["e12","e13"]},{"text":"Art. 17: workers in successive shifts may work on Sunday if their work is interrupted once a week for twenty-four consecutive hours, of which at least eighteen fall on the Sunday.","evidenceIds":["e14"]},{"text":"Art. 66: as long as the King has taken no decrees to implement art. 13, workers may be employed on Sunday in the undertakings and for the works that art. 66 lists (28 items; item 29° is repealed). Among them: undertakings producing, processing or transmitting gas, electricity, steam or nuclear energy and water supply undertakings (8°); undertakings where the work by its nature cannot be interrupted or postponed (11°); undertakings of land and air transport and of fishing (12°); undertakings hiring out means of transport (22°); breakdown service for motor vehicles and vending machines (25°); taking part in events of all kinds, such as trade fairs and exhibitions (26°); and loading, unloading and shifting in ports, unloading places and railway stations (27°). No item names construction works.","evidenceIds":["e27","e28","e29","e30","e31","e32","e33","e34"]},{"text":"Limit on these exceptions for young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21): they may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The other exceptions of arts. 12 to 15, 17 and 66 are therefore not open to them unless the King allows it.","evidenceIds":["e35","e36","e37","e38","e39","e40","e41","e3","e4"]},{"text":"Section 1 of chapter III, which holds art. 11, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e23","e20","e21","e22"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e24","e25","e26"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Art. 16 (catch-up rest within six days) and the notification of a Saturday/Sunday derogation to the social inspection under the royal decree of 30 May 1960 are not part of this record. Flie may warn but must not block a Sunday entry on this basis.","Quotes are exact extracted text of the archived HTML; some were cut. Consult the original before relying on them.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","For construction works the Act of 6 April 1960 (construction-works-act-1960, art. 4) has its own Sunday ban, not cited here.","Two royal decrees designating Sunday work under art. 13 are archived: the royal decree of 3 December 1987 (sunday-work-distribution-royal-decree-1987-12-03, citing arts. 13 and 14, § 1; five distribution-sector joint committees: food trade, independent retail, food chains, large retail, department stores) and the royal decree of 9 November 1979 (sunday-work-education-boarding-royal-decree-1979-11-09, citing arts. 13, 19 and 23; staff needed for the upkeep, education and care of residents in establishments of the joint committee for education and boarding homes). Neither covers construction (PC 124): for a construction employer the art. 13 exception rests on no archived decree, and neither does art. 15. Art. 66 needs no decree: it does not list construction works, but particular work or an undertaking may fall under one of its items; whether item 11° or another item covers a given site operation is not settled by the text. Otherwise Sunday site work remains under the art. 11 prohibition, the exceptions of arts. 12 and 17 and the Act of 6 April 1960.","The royal decrees that extend or limit the exclusions of arts. 3 to 3quater were not read for this record.","The Act does not say whether decrees that implement art. 13 for some sectors only leave the art. 66 list in force for the others. That the FPS Employment presents the list as still applying is reported by secondary sources, not verified in the archive."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1971-04-09","evidenceIds":["e9"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 11, Art. 12, Art. 13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-61a7956c-991d-45d2-91b6-ec2778742ca5

- inputSha256: `809b12d648789b1b3c3416307290b0c47824ce6e63118eaa86231fc6d115319a`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-b504ace78b675cc9a7849805 (context), pc124-cao-2014-06-12-working-time-organisation/p-947f30e4948809623f756d17 (cited), pc124-cao-2014-06-12-working-time-organisation/p-f625b53adbfc599f8cf51b9d (cited), pc124-cao-2014-06-12-working-time-organisation/p-a72fc973e826775bfaeb421e (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (cited), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-a036e4cc44a00f6da7e820a4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ab8615fd4416b25fc96d91dc (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-6442d2d923f0d57f30303013 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-517c42a425be637afa1fc0a3 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-2152f9d41a99f2823e3b345a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d55051bbb9ecf633eea8ec85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61a7956c-991d-45d2-91b6-ec2778742ca5","kind":"obligation","title":"PC 124 working-time CAO of 12 June 2014: who must sign the collective accession agreement (companies with a union delegation or with 50 or more RSZ-declared workers)","actor":{"text":"PC 124 employer that must use the collective accession agreement (art. 7 § 3: it has a union delegation, or it employed 50 or more workers declared to the RSZ on 30 June of the year before accession), and the trade unions concluding that agreement under the 2014 working-time CAO (now used to raise the art. 26bis § 2bis non-recovery quota; until 31 January 2017 also the § 1bis internal limit).","evidenceIds":["e1","e5","e17","e18"]},"action":{"text":"The agreement identifies the company (including its workforce of blue- and white-collar workers at 30 June of the year before accession) and is signed by the employer and by a representative of each trade union sitting in PC 124 that is represented in the company's union delegation.","evidenceIds":["e1","e2","e3","e5","e6","e7","e20"]},"exceptions":[{"text":"If a company that must use the collective accession agreement has no union delegation (so a company with 50 or more workers declared to the RSZ on 30 June of the year before accession), it is signed by the employer and by a representative of at least two trade unions sitting in PC 124 that are the most representative of the company's blue-collar workers (art. 9 § 1, third paragraph).","evidenceIds":["e4","e6","e17","e18"]},{"text":"A company without a union delegation and with fewer than 50 workers declared to the RSZ on 30 June of the year before accession does not use this agreement but the accession act (toetredingsakte), which the employer signs and dates after the consultation of the workers, without union signatures (art. 7 § 2 and art. 8; see lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6).","evidenceIds":["e17","e19"]}],"timing":[{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the action and exception now name the employer's signature (CAO art. 9 § 1, second and third paragraphs, p-22bff2fb6029b164e38a19ea), and the actor no longer describes the agreement as being on the internal limit only: since 1 February 2017 the Labour Act sets the art. 26bis § 1bis internal limit at 143 hours, so the agreement's remaining purpose is the § 2bis non-recovery quota (lk-ee8be655-010c-4ce4-8927-636e8c204e33).","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number 123050/CO/124, extracted by OCR from the deposited copy as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10), so it also binds PC 124 employers outside the signatory organisations (see timing). Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","Model-form footnote repeating art. 9 § 1 of the CAO (context evidence e5); union names (CSC/ACV, Centrale Générale/ABVV, CGSLB/ACLVB) as printed in 2014. Form fields for names of representatives contain no personal data in the source.","The PDF extraction contains scanning noise lines; the checkbox glyph of the model form is extracted as 'D' or '•'. Quotes keep the extracted characters.","Index labels are mechanical: passage p-22bff2fb6029b164e38a19ea is labelled 'Art. 7' but contains art. 9 § 1 of the CAO, and the 'Art. 1' passages are art. 1 of the annexed model accession agreement, not of the CAO.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"Article 1 er. Cette convention collective de travail est conclue entre:"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"- occupant travailleurs (ouvriers et employés) au 30 juin de."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"2 Cette convention doit être signée par un représentant de chacune des organisations syndicales\nsiégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-f625b53adbfc599f8cf51b9d","quote":"syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un\nreprésentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de\nla construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"La convention collective d'adhésion est signée par"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant de chacune des"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"getekend door de werkgever en een"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ab8615fd4416b25fc96d91dc","quote":"§ 2. De ondernemingen die geen vakbondsafvaardiging hebben en op 30 juni van het aan de toetreding voorafgaande jaar minder dan 50 aan de R.S.Z. aangegeven werknemers tewerkstellen, gebruiken het ad hoc-toetredingsformulier met het opschrift \"toetredingsakte\"."},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-6442d2d923f0d57f30303013","quote":"§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift \"collectieve toetredingsovereenkomst\"."},{"id":"e19","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-517c42a425be637afa1fc0a3","quote":"- tekent en dagtekent de werkgever de toetredingsakte;"},{"id":"e20","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-2152f9d41a99f2823e3b345a","quote":"Voor de ondernemingen bedoeld in artikel 7, paragraaf 3, bezorgt de werkgever een kopie van de behoorlijk ingevulde collectieve toetredingsovereenkomst aan de vakbondsafvaardiging."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6540f0df-2a16-4299-956e-722ddb0b395c

- inputSha256: `98de77cdb6264bca0ae2b0fc00a249bd9a61a6b166df178ab902ae43af5498b2`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6540f0df-2a16-4299-956e-722ddb0b395c","kind":"deadline","title":"Labour Act art. 26bis §§ 2-3: catch-up rest for overtime, one full rest day per exceedance reaching the daily limit, within 13 weeks or three months (or a longer period set by the King); no longer granted if it could not be granted during a period of more than six months; for young workers before the end of the following week (art. 33, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."}],"actor":{"text":"Employer whose workers exceeded the limits under art. 22, 3° or, without art. 20bis, under arts. 25 and 26, § 2, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e6"]},"action":{"text":"Grants catch-up rest: for art. 22, 3° within thirteen weeks; for arts. 25 and 26, § 2 the average may be exceeded by 65 hours (or more set by the King) if catch-up rest is granted within three months, or a longer period set by the King, after the reference period.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Under § 3, in the paragraphs after its first paragraph in the consolidated text: one full rest day per exceedance that reaches the daily working time of art. 19; it must fall on a day the worker would normally have worked and counts as working time for the average.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Where the rest cannot be granted in time (the cross-referenced third paragraph), it is granted within three months after the end of the period in which it could not be granted; if that last period lasted more than six months, the catch-up rest is no longer granted.","evidenceIds":["e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e6","e14","e15"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e16","e17","e18"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may do overtime only in the cases of art. 26 (art. 32, § 1), so not under art. 22, 3°, or art. 25. Their catch-up rest equals the overtime worked, is charged against working time and is taken at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83). The periods of thirteen weeks and three months therefore cannot be used for them.","evidenceIds":["e19","e20","e21","e22","e23"]}],"timing":[{"text":"13 weeks after the exceedance (art. 22, 3°); 3 months, or a longer period set by the King, after the reference period (arts. 25, 26, § 2). Where rest could not be granted in time: within 3 months after the end of the period in which it could not be granted, and no longer at all if that period lasted more than six months. Young workers: at once, before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1).","evidenceIds":["e1","e2","e5","e23"]}],"quantities":[{"text":"65 hours above the average, or a higher number set by the King; one full rest day per daily exceedance. Young workers: rest equal to the overtime worked (art. 33, § 1).","evidenceIds":["e2","e3","e22"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The provision's internal cross-references (\"het eerste lid\", \"het derde lid\") are ambiguous in the consolidated text; read the original structure before applying.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The condition stands in the paragraphs of § 3 after its first paragraph; whether these also govern the thirteen-week rest of § 2 is not stated in the consolidated text, and which cases the \"derde lid\" of the exception covers is not settled by it.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."]}
```

## lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32

- inputSha256: `7129c827c21e740c331ba8acc516d16cd1491654debda7c780640fda67bb0aed`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-0d2f65d91e5ca0c669ef5122 (context), pc124-cao-2005-12-22-working-time/p-50003317ddbf674965c9323d (cited), pc124-cao-2005-12-22-working-time/p-c48c7e928a9dda4ad258b6cb (cited), pc124-cao-2005-12-22-working-time/p-14791ddea49229c8a78465ae (cited), pc124-cao-2005-12-22-working-time/p-1f79b9ef684a895991786326 (cited), pc124-cao-2005-12-22-working-time/p-0267d4f6bffa953ca58ff160 (cited), pc124-cao-2005-12-22-working-time/p-e8b398d1d3b6873df952c511 (cited), pc124-cao-2005-12-22-working-time/p-7f1539fb58d4fa60da3219b3 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-8c96f664e19481dfd2f488cd (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-7b1045b25e7e4a49e57c2cb5 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-a8c25ad6736858b4b22f35c4 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-85285b7dac88069920fbc1ed (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-f4ba973c8d0872ff68229ba0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-728b18771bc62a5ca8288666 (context), pc124-cao-2005-12-22-working-time/p-8ead7829c1b19643e692a34b (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (cited), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3f1d7093c0480bd3848b0c40 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-d583c7b3219797a36d6aaede (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-beaccf006cc00b489362c379 (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32","kind":"obligation","title":"PC 124 working-time CAO 2005 arts. 31-33: 10-hour-day regime — 40-hour average kept by shorter schedules (at least 6 hours a day) and/or one paid rest day per 8 extra hours on a normal working day","actor":{"text":"PC 124 employer that has joined the sector 10-hours-a-day regime under the procedures of chapter 6 (art. 35), for its full-time manual workers (arts. 1 and 5).","evidenceIds":["e33","e28","e29","e30","e31","e32"]},"action":{"text":"Keeps the 40-hour weekly average by schedules shorter than 40 hours, with at least 6 hours a day, and/or full paid rest days; where rest days are used, one rest day per 8 extra hours, granted as soon as bad-weather days or a period of lack of work occur that would otherwise have justified temporary unemployment.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e24","e25","e26","e27"]},"conditions":[{"text":"The rest day must coincide with a day on which the worker would normally have worked.","evidenceIds":["e9","e10","e11"]},{"text":"Where the 40-hour average is kept by schedules shorter than the 40 hours of art. 8, the minimum daily working time may not be less than 6 hours (art. 32 § 1).","evidenceIds":["e24","e25","e26","e27"]},{"text":"The provisions apply only to the workers of art. 1 who are employed full time (art. 5), and the 10-hour regime applies only after the employer has joined it under the procedures and rules of chapter 6 (art. 35). The hours and the other conditions of the regime are in lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12.","evidenceIds":["e33","e28","e29","e30","e31","e32"]}],"exceptions":[{"text":"Full rest days at other times only if the 65-hour internal limit (art. 26bis Labour Act) is reached or the qualifying days are insufficient before the end of the 12-month period (art. 32 § 3, context).","evidenceIds":["e12"]}],"timing":[{"text":"Within the 12-month period of art. 48; CAO in force 1 January 2006.","evidenceIds":["e6","e13"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"One rest day per 8 extra hours.","evidenceIds":["e5"]},{"text":"Minimum 6 hours a day under the shorter schedules (art. 32 § 1).","evidenceIds":["e24","e25","e26","e27"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 31 and 32 § 3 are context passages. Art. 34 keeps the 130-hour internal limit of the CAO of 29 September 2005 (not read); that CAO was repealed from 1 January 2014 by art. 14, § 3, of the archived CAO of 12 June 2014, which sets its own art. 26bis limits, so the reference in art. 34 is outdated. The 65 hours is the wording of this 2005 agreement: the current text of art. 26bis of the Labour Act in the saved copy (source labour-act-1971) sets the internal limit of § 1bis at 143 hours since 1 February 2017 and keeps 65 hours only in § 3 for the cases of arts. 25 and 26 § 2, so which limit applies to this regime today was not checked."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"• door het invoeren van uurregelingen met een"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"• en/of door de toekenning van betaalde volledi-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"§ 2. Wanneer de in artikel 8 vastgestelde wekelijk-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"rustdagen, gebeurt de compensatie naar rato van"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één rustdag per acht gepresteerde bijkomende"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"den, bedoeld in artikel 48, zodra:"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één of meerdere dagen slecht weer voor-"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"zich een période van gebrek aan werk"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"Artikel 33. De bij artikel 32, §2 bedoelde inhaalrust"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"moet samenvallen met een dag waarop de"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e8b398d1d3b6873df952c511","quote":"arbeider normaal zou hebben gewerkt indien deze"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0267d4f6bffa953ca58ff160","quote":"• de interne limiet van 65 uren, bedoeld in artikel"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c48c7e928a9dda4ad258b6cb","quote":"ren van uurregelingen van kortere duur dan de in"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-14791ddea49229c8a78465ae","quote":"duur, mag de minimale dagelijkse arbeidsduur niet"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-14791ddea49229c8a78465ae","quote":"korter zijn dan 6 uur"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-7b1045b25e7e4a49e57c2cb5","quote":"de minimale dagelijkse arbeidsduur niet korter zijn dan 6 uur."},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-f4ba973c8d0872ff68229ba0","quote":"de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld."},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-491c64f5ab751b917871e70c","quote":"per dag is van toepassing in de ondernemingen"},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-d583c7b3219797a36d6aaede","quote":"in de ondernemingen bedoeld in artikel 1, nadat de werkgever tot de"},{"id":"e32","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-d583c7b3219797a36d6aaede","quote":"sectorale regeling is toegetreden volgens de procedures en regels van"},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"}],"relationships":[{"type":"MERGED_FROM","target":"lk-b56a2de0-16ba-4801-89d3-55f963a84f4c","evidenceIds":["e1","e2","e3","e4","e5"],"note":"The duplicate stated that the 40-hour week of art. 8 is kept by shorter schedules and/or full paid rest days (arts. 31 to 33) from the FPS Employment posting sheets (guidance); this record states it from the deposited agreement, with the rest-day rules and the 12-month period. The 10 hours a week and 2 hours a day regime of the duplicate is in lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 31, Art. 8, Art. 33, Art. 58."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8

- inputSha256: `5c2086654a44750faf8f8a20036df6541f07d36fbae2e5d6a07814c591723938`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-c3741880a08baa1469c4a2ee (cited), labour-act-1971/p-1e130b79a7a83599013f3b5a (cited), labour-act-1971/p-ee216fdfa4c29a5937de6588 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8","kind":"exception","title":"Labour Act art. 20ter: flexible hours (glijdend uurrooster) by collective agreement or work rules: core and flexible time, max 9 h a day and 45 h a week, carry-over max 12 h; not for young workers, whose limit is 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"De dagelijkse arbeidsduur kan negen uur niet overschrijden;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"zonder dat dit aantal hoger mag zijn dan twaalf uren."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"kunnen worden verhoogd bij collectieve arbeidsovereenkomst."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-1e130b79a7a83599013f3b5a","quote":"<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;\n3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-c3741880a08baa1469c4a2ee","quote":"Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employer that introduces a flexible-hours schedule by collective agreement or work rules, and its employees, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31).","evidenceIds":["e1","e15","e30"]},"action":{"text":"May exceed the art. 19 limits through a schedule with fixed core periods of mandatory presence and variable periods in which the worker chooses start, end and breaks.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The agreement or work rules state at least the average weekly working time over the reference period, core time, flexible time, the number of hours that may be worked below or above that average, and the number of hours above or below it that may be carried over at the end of the reference period.","evidenceIds":["e3","e10","e4","e11","e5","e6"]},{"text":"Public holidays and periods of suspension of the employment contract count as working time for the reference period, at the average daily working time stated in the work rules (§ 3).","evidenceIds":["e12"]}],"exceptions":[{"text":"The 12-hour carry-over may be raised by collective agreement. If force majeure that prevented the worker from working during part of the reference period leaves more or fewer hours than the average at its end, these hours can be recovered within three months after the reference period.","evidenceIds":["e7","e14","e8"]},{"text":"The limits of 9 hours a day and 45 hours a week may be exceeded where arts. 25, 25bis and 26 apply (§ 4).","evidenceIds":["e13"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20ter is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e15","e23","e24"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e25","e26","e27"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The limits of nine hours a day and 45 hours a week of art. 20ter do not raise that limit.","evidenceIds":["e28","e29","e30","e31","e32"]}],"timing":[{"text":"Reference period three calendar months unless another duration (max one year) is set.","evidenceIds":["e3"]}],"quantities":[{"text":"Max 9 h/day; max 45 h/week; carry-over at most 12 hours; for young workers at most 8 hours a day and 40 hours a week (art. 31).","evidenceIds":["e4","e5","e6","e30"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The time-tracking duty of § 5 is a separate proposition. Arts. 25, 25bis and 26, to which § 4 refers, are not restated here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8626b0ce-f2c7-444a-828d-2202da3b4073

- inputSha256: `d8b85ae2129488171283a2a9ccdd560e66cb35e0d6f34331364eb2828370d1dc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-bc84b747fc77c93d041603fe (context), labour-act-1971/p-b1dbc04f5151f3d565639ef7 (cited), labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8626b0ce-f2c7-444a-828d-2202da3b4073","kind":"exception","title":"Labour Act art. 24: the King may allow the limits to be exceeded for preparatory or finishing work and for transport, loading and unloading, and set higher limits in certain sectors; not for young workers, whose limit is set by art. 31","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"voor de werknemers die voorbereidend werk of nawerk verrichten, dat noodzakelijk buiten de voor bedrijfsarbeid vastgestelde tijd moet worden uitgevoerd; de Koning bepaalt wat onder voorbereidend werk en nawerk wordt verstaan;"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"voor de werknemers tewerkgesteld aan werken van vervoer, laden en lossen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"De Koning kan hogere grenzen dan die bepaald bij"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"de tijd nodig voor het verrichten van de arbeid, wegens de aard van het werk, niet nauwkeurig kan worden bepaald;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"§ 1. (De Koning kan toestaan dat de bij (de artikelen 19 en 20, en de krachtens artikel 20bis) vastgestelde grenzen overschreden worden :"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"vaststellen voor de werknemers die tewerkgesteld zijn in bedrijfstakken waarin :"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-b1dbc04f5151f3d565639ef7","quote":"2° de verwerkte stoffen zeer snel kunnen ontaarden."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"The King, for specified categories of employees.","evidenceIds":["e1","e3"]},"action":{"text":"May authorise exceeding the limits of arts. 19, 20 and those set under art. 20bis for preparatory or finishing work that must be done outside normal operating time (the King defines these terms) and for transport, loading and unloading work; may set higher limits in sectors where the nature of the work prevents the time needed from being determined precisely or where the materials processed deteriorate very quickly.","evidenceIds":["e1","e5","e2","e3","e6","e4","e7"]},"conditions":[{"text":"Only to the extent a royal decree grants the derogation; the Act itself does not.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"The art. 24 derogations do not apply to night workers, that is workers usually employed in a working scheme under art. 38, § 4, when their work involves special risks or considerable physical or mental strain; a generally binding collective agreement or, failing that, the King may declare certain derogations wholly or partly applicable to them (art. 27, § 4).","evidenceIds":["e8","e9","e10"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 24 is in section 2) do not apply to the following groups, who therefore have no section 2 limits to exceed and do not need a derogation under art. 24: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3); a derogation under art. 24 is not needed for them either.","evidenceIds":["e11","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). A derogation or a higher limit under art. 24 does not raise that limit.","evidenceIds":["e24","e25","e26","e27","e28"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Whether a royal decree under art. 24 covers construction loading or preparatory work was not checked; such hours are subject to the quarterly average of art. 26bis and the absolute limits of art. 27.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."]}
```

## lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9

- inputSha256: `83dd897b20215543947998f16b78fbf8fe690ef6d6095005a03d697840d20f52`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-75dc61cd48a8faeac3eb6436 (cited), pc124-cao-2014-06-12-travel-costs/p-1e3e1c4b4a839d5e46623338 (cited), pc124-cao-2014-06-12-travel-costs/p-6d16d0918e065840649fb6f5 (cited), pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (context), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (cited), pc124-cao-2014-06-12-travel-costs/p-f48a2d0387d149e449c02f16 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (context), pc124-cao-2014-06-12-travel-costs/p-c2ddd8d42ba98806af9fdeb3 (cited), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (context), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-cao-2014-06-12-travel-costs/p-dc63660dd74ac4e85b3ad652 (context), pc124-cao-2014-06-12-travel-costs/p-9772399d12572ad1713f5a78 (cited), pc124-cao-2014-06-12-travel-costs/p-be2c307eb6d3483f0ed41c93 (context), pc124-cao-2014-06-12-travel-costs/p-c36141a460258fe6960ebc1a (cited), pc124-cao-2014-06-12-travel-costs/p-cde4f4cd86750c5c4a783438 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9","kind":"financial","title":"PC 124 travel costs 2014-2019: employer reimbursement based on rail tariffs plus mobility allowance (from 10 km actually travelled per day; for the driver of staff from the first kilometre); company vehicle and bicycle variants","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"le lieu de travail par leurs propres moyens sauf si"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"ment, calculé sur la base des tarifs des chemins de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"du remboursement des frais de déplacement tel que"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"que de l'indemnité de mobilité pour la totalité du"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-6d16d0918e065840649fb6f5","quote":"nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle\nper dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e19","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres"},{"id":"e20","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"werkelijk afgelegde kilometers."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c2ddd8d42ba98806af9fdeb3","quote":"gebeurt vanaf de eerste km."},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"},{"id":"e25","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-9772399d12572ad1713f5a78","quote":"1 5,00 0,0516* 0,1316"},{"id":"e26","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c36141a460258fe6960ebc1a","quote":"* niet van toepassing indien de werkelee totale afstand per dag minder dan 10 km bedraagt"},{"id":"e27","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"}],"actor":{"text":"PC 124 employers and blue-collar workers travelling between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): workers travel by their own means unless the employer provides a vehicle; the employer must contribute through a reimbursement calculated on rail tariffs when the worker travels by own means, supplemented by a mobility allowance, which in its ordinary form is due only if the actual total distance travelled per day is at least 10 km (see conditions; for the driver of staff, whose allowance is set from the first kilometre, see the exception) and which also applies when travelling in an employer vehicle; with an employer vehicle the worker receives the reimbursement for the trip from home to the pick-up point agreed at company level and, from that same 10 km, the mobility allowance for the whole trip; a cyclist receives a bicycle allowance instead of both.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e18","e19","e20","e23","e24"]},"conditions":[{"text":"The ordinary mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5). The reimbursement of travel costs has no such threshold: it runs from the first kilometre (art. 4). The corrected mobility allowance of the driver of staff is set from the first kilometre (see exceptions).","evidenceIds":["e18","e19","e20","e21","e23","e24"]}],"exceptions":[{"text":"Driver of staff from 1 July 2014 (art. 5 of the 2014 agreement): a corrected mobility allowance, EUR 0.1316 per kilometre actually travelled from the first kilometre, for the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer (for its end, see lk-37729e04-d652-4635-9d60-c67f5b99ee87). In the annexed scale B only the passenger amounts for 1 to 9 km carry the mark 'not applicable if the actual total daily distance is less than 10 km'. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e12","e13","e27"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17"]}],"quantities":[{"text":"Bicycle allowance EUR 0.22 per kilometre actually travelled (2014 text).","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","The bicycle amount is in Art. 6 (p-f91e917284f34772f988015d), outside the assigned passages, cited as context. The 2014 agreement was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). The amending agreement was made generally binding by the royal decree of 20 January 2017 (Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20). That amendment does not touch art. 2 or art. 6 recorded here; it adapts the rail-tariff reimbursement scales.","The other amounts of the mobility allowance (art. 5) are not recorded here. That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. The opening sentence of art. 5 of the 2014 agreement ties the mobility allowance to that minimum; the text does not settle the relation expressly.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01

- inputSha256: `d9aa066306b2d2bcf0f777bdfb35861073b3827035300351bf78fedbb4296017`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (cited), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (cited), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (cited), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01","kind":"definition","title":"Labour Act art. 35, §§ 1 and 2: night work is work between 20:00 and 06:00; for undertakings in the distribution and related sectors, including e-commerce, work between 23:00 and 06:00; young workers have their own definition (art. 34bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"de ondernemingen die, cumulatief:"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"2° al naargelang het geval, een van de volgende activiteiten uitoefenen:"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"a) bpost."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d2468476d92d8240d8cc36be","quote":"- het paritair subcomité voor de elektriciens: installatie en distributie;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-fdd7b7d5a130a168f1ee3102","quote":"(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-9e1182be0002e35ce54b3fa4","quote":"Jeugdige werknemers mogen geen nachtarbeid verrichten."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-9e1182be0002e35ce54b3fa4","quote":"§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.\nDeze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :\n1° arbeid verrichten die wegens de aard niet mag worden onderbroken;\n2° arbeid in opeenvolgende ploegen verrichten."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-9e1182be0002e35ce54b3fa4","quote":"<Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998>"}],"actor":{"text":"Employers and employees within the scope of chapter III, section 4 of the Labour Act (see exceptions).","evidenceIds":["e1","e8"]},"action":{"text":"Night work means work performed between 20:00 and 06:00.","evidenceIds":["e1"]},"exceptions":[{"text":"For undertakings in the distribution sector and related sectors, including e-commerce, night work means work performed between 23:00 and 06:00 (not for young workers, see below).","evidenceIds":["e2"]},{"text":"The distribution sector and related sectors, including e-commerce, are the undertakings that cumulatively fall under one of the joint committees listed in § 5, 2° and carry on retail, wholesale, third-party logistics or e-commerce as defined there, and bpost.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 35 is in section 4) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e8","e16","e17"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e18","e19","e20"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own definition in chapter III, section 3: night work is work between 20:00 and 06:00, or between 22:00 and 06:00 or 23:00 and 07:00 for those over 16 who do work that by its nature may not be interrupted or work in successive shifts (art. 34bis, § 2, in force since 8 April 1998). The start at 23:00 in the distribution and related sectors derogates only from art. 35, § 1, and does not change that definition. In principle they may not do night work (art. 34bis, § 1; see lk-55411989-0e5f-4cd9-870e-9de7f75af592).","evidenceIds":["e21","e22","e23","e24","e25","e2"]}],"timing":[{"text":"In force from 1 June 2026 (Act of 18 May 2026, art. 12).","evidenceIds":["e7"]}],"quantities":[{"text":"20:00 to 06:00 in general; 23:00 to 06:00 in the distribution and related sectors. Young workers: 20:00 to 06:00, also in those sectors; over 16, 22:00 to 06:00 or 23:00 to 07:00 for uninterruptible work or successive shifts (art. 34bis, § 2).","evidenceIds":["e1","e2","e24"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) is. The committee and activities of the undertaking decide.","The King may change the definition of the distribution sector after an evaluation report of the Central Economic Council and the National Labour Council, due between 1 April and 30 September 2027, or, from 1 October 2027, after asking the advice of both councils (§ 6); no such decree is archived.","Split on 23 December 2026 from lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770; this record states only the definition of night work (art. 35, §§ 1 and 2, first sentence).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770","evidenceIds":["e1"],"note":"Atomic successor: the definition of night work (art. 35, §§ 1 and 2, first sentence)."}]}
```

## lk-97bd6450-8ae7-420f-bd35-e9bff2754e74

- inputSha256: `52d838ce920076ac7e031facd379909ee0657f98eff19127afaa21c1f4d755a4`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-1b64a89200ca7adeb71294a9 (context), pc124-cao-2014-06-12-worker-categories/p-29428bb129ef0b7681e39688 (cited), pc124-cao-2014-06-12-worker-categories/p-d88f10bd1a5b74549c3e4950 (context), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (cited), pc124-cao-2014-06-12-worker-categories/p-2141938c9f7229aa9628aa59 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-cao-2014-06-12-worker-categories/p-4e370e14ed6106bd58227574 (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (context), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-97bd6450-8ae7-420f-bd35-e9bff2754e74","kind":"amendment","title":"PC 124 worker-categories CAO of 12 June 2014 replaced chapters 3, 4 and 9 of the 2011 agreement from 1 July 2014, restating category II A, IV and foreman rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"De bestuurders van motorvoertuigen met een nuttig"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"draagvermogen van 18 ton en meer worden gelijk-"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"stuurders van de andere vrachtwagens worden even-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an\nders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les\nvan burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-"},{"id":"e22","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-2141938c9f7229aa9628aa59","quote":"voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de\nvakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-\nopleiding hebben gevolgd): sionnelle de la Construction):"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van"},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau"},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e28","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."}],"actor":{"text":"Chapters 3, 4 and 9 of the PC 124 CAO of 13 October 2011 on working conditions (worker categories, classification and foremen).","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on worker categories, which restates among others that drivers of commercial vehicles under 18 tonnes payload are category II A (subject to the 3-year experience rule for lorry drivers in art. 8, see exceptions), that operators of listed machines of at least 50 hp with at least two years' practice (one year after successful training in a recognised centre, see exceptions) receive the category IV wage, and that a qualified foreman is entitled to at least 20% above the category IV wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e21","e22"]},"exceptions":[{"text":"The category II A rule for drivers under 18 tonnes (art. 7, third paragraph) is limited by art. 8 (category III), last paragraph, of the same agreement, repeated in the generally binding annex of the royal decree of 10 April 2015: drivers of motor vehicles of 18 tonnes or more payload are assimilated to category III, and drivers of the other lorries ('andere vrachtwagens', that is lorries under 18 tonnes payload) are also assimilated to category III when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and, for the 2011 wording, in lk-e6c17041-c675-454d-a202-c4d5122f36b8. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e15","e16","e17","e18","e19","e20"]},{"text":"The two years' practice for operators of the listed machines of at least 50 hp is reduced to one year for workers who successfully followed vocational courses or accelerated vocational training courses in centres for operators of civil-engineering machines recognised by the construction vocational training fund (Fonds voor Vakopleiding voor het Bouwbedrijf) (art. 9, a), second paragraph, repeated in the generally binding annex of the royal decree of 10 April 2015).","evidenceIds":["e21","e22","e23"]},{"text":"Since 1 June 2026 the index adjustment of basic wages is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied; for hourly wages that is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, about EUR 23.08 an hour). The limit also applies to wage scales and amounts set at sector level, and contrary clauses are treated as non-existent (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). How it affects the foreman's floor of 20% above the category IV wage (art. 13) is not settled by an archived text (see limitations).","evidenceIds":["e7","e24","e25","e26","e27","e28","e29"]}],"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]},{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"18 tonnes; 50 hp; two years' practice, or one year after successful training in a recognised centre (machine operators); at least +20%; 3 years' experience (lorry drivers under 18 tonnes assimilated to category III).","evidenceIds":["e4","e5","e6","e7","e18","e20","e21"]}],"limitations":["Research package rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 3, 4 and 9 of the CAO of 13 October 2011. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","The restated rules match existing propositions lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 and lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 (2011 decree text), which should be read with this replacement; they are not duplicated. Recognition of training centres: the fund named in art. 9 (Fonds voor Vakopleiding) has been absorbed by Constructiv; art. 3, § 1, of the 2016 Constructiv statutes (constructiv-statutes-cao-2016, p-76b3c22be7aa27aa9a3d613d) has references to it in PC 124 agreements read as references to Constructiv. Which centres are recognised is not archived. Passage p-217e707b42c30b48cca0c5cc is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Foreman's floor and wage moderation: art. 13 sets a floor of 20% above the category IV wage and contains no index clause of its own, while the Programme Act of 30 May 2026 limits the effect of index links on wages above EUR 4,000 a month. The amount that FOD WASO lists for a foreman from 1 October 2026 (EUR 27.003) is lower than 1.20 x its category IV amount (22.561 x 1.20 = 27.0732) and corresponds, by calculation, to the 20% amount of 1 April 2026 after this moderation (calculation in lk-9cf39851-dd75-45ad-a20b-92193a11f351 and lk-510c865b-c1e9-480f-b076-0cf8d9f5900f). FOD WASO does not state this. Have the social secretariat confirm the amount.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. The amendment of 30 September 2019 (155214/CO/124, in force 1 September 2019) was made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020), archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (passages p-ba8afcf862e55dadc8dc80f5, p-97e942f67aa2d19acfc56197 and p-0fea81d1ee1ffa7ef86d4108); under art. 32 of the Act of 5 December 1968 it is generally binding from 1 September 2019. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the amendment of 30 September 2019 (155214/CO/124) only adds an indent to art. 5 (category I A, art. 3 of the amendment); like the amendments of 9 January 2020 and 20 January 2022 (art. 5, and art. 6 and new art. 11bis), it leaves arts. 7, 9, 13 and 15 recorded here unchanged. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the restated category II A rule for drivers under 18 tonnes is limited by the counter-rule in art. 8, last paragraph, of the same agreement (drivers of 18 tonnes or more payload, and drivers of other lorries with at least 3 years' experience, are assimilated to category III). An exception quoting the deposited text (p-816e27f930a336af4d77439a, p-7207cce3b408a1f752c3ca3c) and the binding annex of the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b) was added, the action now points to it and the 3-year figure is in the quantities, consistent with the 2011 counterpart lk-e6c17041-c675-454d-a202-c4d5122f36b8. The amendments of 2019, 2020 and 2022 leave art. 8 unchanged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-afca372f-c806-48f4-b32d-699b4b24d3fd

- inputSha256: `f2b5492d4d2601c99c1e8abf17df69f9de4636da89f20593d4ed875715b75f39`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afca372f-c806-48f4-b32d-699b4b24d3fd","kind":"exception","title":"Labour Act art. 20bis: annualised \"small flexibility\" through the work rules or a collective agreement (±2 h a day up to 9 h, ±5 h a week up to 45 h); not for young workers, whose limit is 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Deze overschrijding kan enkel toegestaan worden door een in het paritair comit"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employer whose work rules or collective agreement introduce a variable schedule under art. 20bis, and its employees, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31).","evidenceIds":["e1","e11","e26"]},"action":{"text":"May exceed the limits of art. 19, provided the work rules or agreement state at least the average weekly working time and the hours to be worked over a reference period of a calendar year (or another fixed period of twelve consecutive months), and the permitted deviations from the daily and weekly limits.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily deviation at most two hours, daily working time at most nine hours; weekly deviation at most five hours, weekly working time at most 45 hours.","evidenceIds":["e3","e4"]},{"text":"Public holidays and periods of suspension of the employment contract count as working time for the annual calculation (§ 2). Exceedances of the art. 19 limits that result from art. 26, § 1, 1° (work because of an accident that has happened or threatens) and 2° (urgent work on machines or equipment) are not counted in the annual working time (§ 3).","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"The annual number of hours may be exceeded by up to 65 hours per calendar year when arts. 25 and 26, § 1, 3° apply, only by a collective agreement concluded in the joint committee when additional hiring is not possible.","evidenceIds":["e6","e7"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e11","e19","e20"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e21","e22","e23"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The limits of nine hours a day and 45 hours a week of art. 20bis do not raise that limit.","evidenceIds":["e24","e25","e26","e27","e28"]}],"timing":[{"text":"Reference period: one calendar year or another fixed period of twelve consecutive months; it cannot be departed from.","evidenceIds":["e2"]}],"quantities":[{"text":"±2 h/day, max 9 h/day; ±5 h/week, max 45 h/week; +65 h per calendar year in the § 4 case; for young workers at most 8 hours a day and 40 hours a week (art. 31).","evidenceIds":["e3","e4","e6","e26"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The new schedules must also be adapted in the work rules (art. 6, 1° of the Act of 8 April 1965); that procedure is not analysed here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: Art. 20bis as amended by the Act of 5 March 2017. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b9f52ff1-9433-4230-af34-ef4c5945fe34

- inputSha256: `002d892542437cb9196a38350b5a511df448a305314f342c1ea1af7173695b66`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-1849c5baf5d6db235754f039 (cited), pc124-cao-2005-12-22-working-time/p-54ec1d8e8e9b75c45aece36f (context), pc124-cao-2005-12-22-working-time/p-cf7c66e1a3dbc376f16d5cdb (cited), pc124-cao-2005-12-22-working-time/p-d86577e0f8f7fcf818ce6c9e (context), pc124-cao-2005-12-22-working-time/p-d9f099b91c976447a678d7f0 (context), pc124-cao-2005-12-22-working-time/p-e2db08d34282da7902190d11 (cited), pc124-cao-2005-12-22-working-time/p-d050abf11ea8d4ea91c1eae8 (context), pc124-cao-2005-12-22-working-time/p-3ba15eca58d433cf80044346 (cited), pc124-cao-2005-12-22-working-time/p-54cefeb0979dbce8e3a684c4 (context), pc124-cao-2005-12-22-working-time/p-c9f442b0abdf03a5b4927ceb (cited), pc124-cao-2005-12-22-working-time/p-a1d4109a1c083e9bbf7cac51 (context), pc124-cao-2005-12-22-working-time/p-6b2e66618321392ca760a658 (cited), pc124-cao-2005-12-22-working-time/p-d9c290d7377fcd5f6a5c021c (cited), pc124-cao-2005-12-22-working-time/p-66f7e95f05c931c4d4ca0790 (cited), pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9f52ff1-9433-4230-af34-ef4c5945fe34","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion agreement and act to the 9-hour-day flexible week, including monthly sending of performance statements to the Fund","actor":{"text":"PC 124 undertaking adhering to the sector flexible week (9 hours a day) by collective adhesion agreement or, for small undertakings without union delegation, by adhesion act.","evidenceIds":["e1","e3","e13","e16"]},"action":{"text":"The model forms record the regime (weekly time up to +5 hours; at most one extra hour a day above the normal daily time; 40-hour average kept only through paid rest days; extra hours paid when the rest is granted) and the employer's undertakings not to apply the statutory flexible week of art. 20bis Labour Act, to draw up monthly performance statements and send them every month to the construction workers' Fund (Fonds voor Bestaanszekerheid), and to provide supporting information on the Fund's request so it can check the rest days.","evidenceIds":["e4","e5","e6","e7","e9","e10","e11","e14","e15"]},"conditions":[{"text":"Sent in duplicate (original and certified copy) for approval by the restricted committee; the collective agreement is signed by the representative unions; the act is only for undertakings under 50 workers without delegation.","evidenceIds":["e1","e2","e3","e16"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"12-month reference period stated in the form; validity at least one, possibly two, 12-month application periods.","evidenceIds":["e8","e12"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28","e29"]}],"quantities":[{"text":"+5 hours a week; +1 hour a day.","evidenceIds":["e4","e5","e15"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The monthly sending of performance statements to the Fund matches art. 22 of the CAO (Fund sets deadlines and modalities, not read here; Fund now Constructiv). Not every assigned form passage is quoted: the 9-hour act's rest-day and payment wording repeats the agreement. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf7c66e1a3dbc376f16d5cdb","quote":"Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"ten belope van maximum één bijkomend uur per dag4."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3ba15eca58d433cf80044346","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6b2e66618321392ca760a658","quote":"tweede toepassingsperiode van 12 maanden kan worden toegepast"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"• In toepassing van de sectorale regeling van de flexibele arbeidsweek"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"nageleefd doortoekenning van betaalde rustdagen."},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-66f7e95f05c931c4d4ca0790","quote":"D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e17"],"note":"Art. 58: the agreement is in force from 1 January 2006, and general binding force runs from the same date (see timing). Apart from arts. 5 and 58, the quoted articles are those of the annexed model forms, not of the agreement itself. The archived amending agreements do not change the provisions recorded here (see limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c72c620b-67d4-4732-90b2-9849d7377dd4

- inputSha256: `74fd2edbbe2cf6196fa3c5c1eac6d0755f23be8525afa32aac09ee5c409f7203`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c72c620b-67d4-4732-90b2-9849d7377dd4","kind":"threshold","title":"Labour Act art. 27: maximum of 11 hours a day and 50 hours a week even when derogations combine (12 h / 50 h or 56 h in art. 22, 2° cases); not for art. 26, § 1, 1°-2° and § 2 cases; young workers have a lower limit of 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"bedoelde gevallen mag de arbeidsduur nooit"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, "},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorie"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employers applying one or more working-time derogations, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31).","evidenceIds":["e1","e10","e25"]},"action":{"text":"Working time may never exceed eleven hours a day or fifty hours a week, even when several provisions apply simultaneously.","evidenceIds":["e1"]},"conditions":[{"text":"Applying these derogations does not affect Directive 2003/88/EC on working time.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not for cases under art. 22, 2° and art. 26, § 1, 1° and 2° and § 2; in art. 22, 2° cases the limit is 12 h/day and 50 h/week (56 h if no day exceeds 8 h), and those limits too may be exceeded when art. 26, § 1, 1° and 2° and § 2 apply. The King may allow exceeding the 50-hour limit in sectors, categories or branches of undertakings where it cannot be applied, except for workers in an art. 38, § 4 night regime.","evidenceIds":["e2","e3","e6","e7"]},{"text":"The derogations of arts. 22, 1° and 2°, 23 and 24 do not apply to night workers whose work involves special risks or heavy physical or mental strain; a generally binding collective agreement or, failing one, the King defines those risks and strains and may declare some of these derogations wholly or partly applicable to such night workers.","evidenceIds":["e4","e8"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 27 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e10","e18","e19"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e20","e21","e22"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The higher maxima of art. 27 do not raise that limit.","evidenceIds":["e23","e24","e25","e26","e27"]}],"quantities":[{"text":"11 h/day and 50 h/week; 12 h/day, 50 h/week or 56 h/week in art. 22, 2° cases; for young workers 8 h/day and 40 h/week (art. 31).","evidenceIds":["e1","e2","e25"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Arts. 22 and 26 are not in this package. Directive 2003/88/EC remains applicable (§ 5). Useful as an upper bound for schedule warnings, not as permission.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cac3c222-329a-44f3-9796-ba332ae18595

- inputSha256: `2d95959dd14f299dc3bb0c0252517dc8159beee7f97d8c6c81c14c295457b0fc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), fod-waso-working-time-and-reduction/p-88a64ad87b5aa5b35c3e0337 (context), fod-waso-working-time-and-reduction/p-de9e5a1463245a42a8635da7 (cited), fod-waso-working-time-and-reduction/p-03ae110d663997c6f25dc841 (context), fod-waso-working-time-and-reduction/p-7633838c7183bddd99cde9c5 (context), fod-waso-working-time-and-reduction/p-ffc76f633abdf02364d7023e (cited), fod-waso-working-time-and-reduction/p-45faf50505d414e8c0bd5190 (cited), fod-waso-working-time-and-reduction/p-e0d25d476532a1335b17f056 (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cac3c222-329a-44f3-9796-ba332ae18595","kind":"threshold","title":"Labour Act art. 26bis § 1: exceedances under arts. 22, 1°-2°, 23, 24, 25 and 26, § 1, 3° and § 2 allowed only if the average over a quarter (extendable to one year) does not exceed an average of 40 hours a week (art. 28, § 4 also takes the working time of the collective agreement applicable in the company into account); young workers have a fixed limit of 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"of bij ontstentenis, door het arbeidsreglement"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e11","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-de9e5a1463245a42a8635da7","quote":"De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28)."},{"id":"e12","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"Wekelijkse arbeidsduur\nbepaald in de wet of de CAO\n=\nMaximum aantal arbeidsuren"},{"id":"e13","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-45faf50505d414e8c0bd5190","quote":"De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren)."},{"id":"e14","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);"},{"id":"e15","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."}],"actor":{"text":"Employer whose employees exceed the working-time limits under arts. 22, 1° and 2°, 23, 24, 25 or 26, § 1, 3° and § 2 (art. 22, 3° falls under § 2 of this article; art. 26, § 1, 1° and 2° are not listed).","evidenceIds":["e1"]},"action":{"text":"Such exceedances are only allowed if, over a reference period of a quarter, the average working time does not exceed 40 hours a week.","evidenceIds":["e1"]},"conditions":[{"text":"Rest days fixed by the Public Holidays Act of 4 January 1974 and rest days fixed by or under a collective agreement, suspension periods of the employment contract under the Act of 3 July 1978 and rest days granted under art. 29, § 4 count as working time for the average.","evidenceIds":["e6","e8"]}],"exceptions":[{"text":"For the application of arts. 26bis and 29, account is taken of the working time fixed by the collective agreement applicable in the company, even if not made generally binding by royal decree (art. 28, § 4).","evidenceIds":["e9","e10"]},{"text":"According to the FPS Employment (guidance, not law), a limit set by a sector or company collective agreement takes the place of the statutory limit, and the hours allowed over the reference period are the number of weeks multiplied by the weekly working time fixed by the law or the agreement; the average to respect is then the lower weekly working time of the agreement instead of 40 hours. Where the reduction to an average of 38 hours was made by granting extra rest days, the FPS keeps the weekly working time at 40 hours, and the rest days granted under a collective agreement count as working time.","evidenceIds":["e11","e12","e13","e14"]},{"text":"The reference period may be extended to at most one year by royal decree, collective agreement or, failing that, the work rules; for night workers only by royal decree or a generally binding agreement. Voluntary overtime (art. 25bis) and art. 26, § 1, 1° and 2° are left out of the average.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). That limit applies in each week and is not an average. Young workers may do overtime only in the cases of art. 26 (art. 32, § 1), so not under arts. 22 to 25, and take the catch-up rest at once before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83).","evidenceIds":["e16","e17","e18","e19","e20","e21","e22"]}],"timing":[{"text":"A quarter is the period covered by pay runs whose closing day falls in the same calendar quarter.","evidenceIds":["e7"]},{"text":"According to the FPS Employment (guidance, not law), the Act of 10 August 2001 reduced the maximum weekly working time to 38 hours from 1 January 2003, either as an average over a reference period with compensatory rest days or as an effective weekly duration.","evidenceIds":["e15"]}],"quantities":[{"text":"Average not exceeding 40 hours per week (subject to art. 28, § 4: the working time of the collective agreement applicable in the company is taken into account; per the FPS Employment a lower limit of that agreement replaces the 40 hours). For young workers 40 hours is a limit for each week, not an average (art. 31).","evidenceIds":["e1","e9","e11","e18"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The second paragraph of § 1 (not quoted) applies the same condition to exceedances committed in breach of the Act or other legal provisions; where art. 20bis is applied, the reference period for arts. 25 and 26 is the one set by the agreement or work rules (not quoted). Arts. 22 to 26 (the grounds for overtime) are not in this package; the internal limit and catch-up rest are separate propositions. The PC 124 recovery year (1 April to 31 March) recorded in REG-f8914123 rests on a sector agreement.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The same article qualifies this condition in passages not quoted here: § 1bis caps the running total of hours worked above the permitted average at 143 hours at any moment of the reference period (raisable by a generally binding agreement); § 2bis lets the worker ask that 91 hours a calendar year worked under art. 25 or art. 26, § 1, 3° are left out of the average and of the § 1bis limit (raisable to 130 or 143 hours by royal procedure); § 3 allows the average to be exceeded by 65 hours under arts. 25 and 26, § 2 if catch-up rest is given within three months. Read them before using the 40-hour average.","Art. 28, § 4: the Act says only that account is taken ('wordt rekening gehouden met') of the working time of the collective agreement for arts. 26bis and 29, and does not state in so many words that it replaces the 40-hour figure of art. 26bis, § 1; art. 29, § 2 separately names the lower limits fixed under art. 28 for overtime pay. That the lower limit of the agreement takes the place of the statutory limit is the reading of the FPS Employment (fod-waso-working-time-and-reduction, INSTRUCTION, not law); no case law was read. Do not use 40 hours as the limit for a company whose applicable collective agreement sets a lower working time without checking art. 28, § 4 with the company's advisor. The Act of 10 August 2001 (38-hour week) is not itself archived; its content is known here only from that FPS page, and how it relates to the 40 hours in the text of art. 26bis was not verified from the Act.","Art. 26bis, § 3 (65 hours above the average with catch-up rest within three months) applies only as far as art. 20bis is not used at the same time, and the King may set a higher number of hours or a longer period; read § 3 before relying on it.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked.","That the 40 hours of art. 31 apply to each week is read from its words ('niet meer bedragen dan acht uren per dag en veertig uren per week'), which name no reference period."]}
```

## lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6

- inputSha256: `bc50209e39df1a2bc5e252667d6a3677f7278e052355696dbad2c0064475514e`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (cited), labour-act-1971/p-9489352f5707f2246a382bf7 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6","kind":"threshold","title":"Labour Act art. 19 text: working time may not exceed 8 hours a day or 40 hours a week (weekly limit reported by FOD WASO guidance as reduced to 38 hours since 1 January 2003 by the Act of 10 August 2001, not archived); working time is time at the employer's disposal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e7","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"1° de vervoerondernemingen;\n2° de werknemers tewerkgesteld aan vervoerwerken;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."}],"actor":{"text":"Employers and employees within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e15"]},"action":{"text":"Working time may not exceed eight hours a day or 40 hours a week; working time means the time during which personnel are at the employer's disposal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In mines, quarries and pits, working time includes the time normally needed to go down to the place of work and to come back up.","evidenceIds":["e10"]}],"exceptions":[{"text":"At the request of the competent joint committee the King may define time at the employer's disposal for transport undertakings, transport workers and workers doing mainly intermittent work; other provisions of the Act (arts. 20 et seq.) allow the limits to be exceeded (not for young workers, see below).","evidenceIds":["e3","e8","e4"]},{"text":"For workers of seagoing shipping and inland waterway transport undertakings the King may, on the proposal of the competent joint committee, set how the first paragraph (the daily and weekly limits) applies.","evidenceIds":["e9"]},{"text":"Construction (employers under the construction joint committee and the manual workers they employ, art. 1 of royal decree no. 213 of 26 September 1983): art. 7, § 1 lets the art. 19 limits be exceeded by up to 180 hours a calendar year in the summer period or a period of intense activity, at most 1 h 30 a day (for young workers, see below). The first 130 hours need the prior agreement of the majority of the union delegation (without a delegation, the chair of the joint committee is informed); the other 50 hours follow the procedure of art. 7, § 2, fourth to sixth paragraphs (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e).","evidenceIds":["e6","e11","e12","e13","e14"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 19 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3; see lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba).","evidenceIds":["e15","e23","e5"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e24","e25","e26"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The provisions that let the art. 19 limits be exceeded, such as arts. 20 to 25bis and art. 7, § 1, of royal decree no. 213, do not raise that limit; young workers may do overtime only in the cases of art. 26 (art. 32, § 1).","evidenceIds":["e27","e28","e29","e30","e31","e32"]}],"quantities":[{"text":"8 hours per day; 40 hours per week as written in art. 19. FOD WASO guidance (not law) reports a maximum weekly working time of 38 hours since 1 January 2003, either as an average over a reference period with compensating rest days or as an effective weekly limit; not verified against the Act of 10 August 2001.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The definition of working time (at the employer's disposal) is relevant to whether travel and waiting time are working time; sector rules on travel time are not cited here. Lower limits may follow from collective agreements (art. 28).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; apart from art. 7, § 1 of royal decree no. 213 those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","FOD WASO guidance (INSTRUCTION, not law) states that since 1 January 2003 the maximum weekly working time is 38 hours under the Act of 10 August 2001, either as an average over a reference period through compensating rest days or as an effective weekly limit, and that companies without a 38-hour arrangement on 1 January 2003 were brought to 38 hours effective by law. Art. 19 still reads 40 hours in the archived consolidation. The 2001 Act is not archived and was not read, so the 38-hour figure is unverified here; do not use 40 hours as a weekly limit without it. For PC 124 the 38-hour week on an annual basis through rest days is recorded in lk-68bff9be-2200-4e42-b2a7-06fc1e98d246.","Art. 7, § 1 of royal decree no. 213 (archived) is recorded here only as an exception to art. 19; its pay and catch-up rest rules and the remaining paragraphs of art. 7 are recorded in their own records and not restated here. Negative scenario: a commercial representative (art. 3, § 3, 3°) is outside the art. 19 limits.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Act of 10 August 2001 on reconciling employment and quality of life (reduction of the maximum weekly working time to 38 hours from 1 January 2003)","evidenceIds":["e7"],"note":"Not archived; reported only by FOD WASO guidance. Archive the Act and record its reduction before using 40 hours as a weekly limit."}]}
```

## lk-dc71afc9-dcf8-4124-b83e-682be982db41

- inputSha256: `b658aeb0a4f153261f52b15d523dd84e8a5a3e5218288dabb63e16b8eb70605d`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-b153d12455d58d2ada9e42d9 (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (cited), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (context), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (cited), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc71afc9-dcf8-4124-b83e-682be982db41","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 13 and 16: sector flexible week — weekly time up to 5 hours above 40, at most 1 extra hour a day Monday to Friday","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector flexible-week regime (9 hours a day) under chapter 6 of the CAO.","evidenceIds":["e5","e13"]},"action":{"text":"May adapt the normal weekly working time (40 hours, art. 8) to production needs by increasing it by at most 5 hours; the weekly credit of extra hours is used Monday to Friday, at most 1 hour a day above the daily working time in the work rules. The regime's stated purpose (art. 13) is to reduce temporary-unemployment days and overtime through flexible schedules; this purpose is not a condition of its use.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies only after the employer has joined the sector regime under chapter 6; using it implies giving up the general flexible-week regime of art. 20bis Labour Act for the application period (art. 15).","evidenceIds":["e13","e14"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e15"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"quantities":[{"text":"Normal week 40 hours over Monday to Friday; credit up to +5 hours a week, at most +1 hour a day.","evidenceIds":["e8","e10","e12","e16","e17"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 8, 15 and 20 (e12-e14) are context passages. The extra hours are compensated by rest days (separate proposition) and paid at the normal hourly rate when the rest is granted (art. 49, not in the package). Evidence e16-e17 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the art. 13 objective moved from the conditions to the action, as a statement of purpose rather than a prerequisite.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That royal decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms these dates; the general binding force of the agreement rests on it (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"Artikel 13. De sectorale regeling van de flexibele"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"vermindering van het aantal dagen tijdelijke werk-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"loosheid en de beperking van de overuren, door"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"een flexibele aanpassing van de uurregelingen."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"regeling van de flexibele arbeidsweek mag de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"werkgever de bij artikel 8 bedoelde wekelijkse"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"productie door deze wekelijkse duur met maximum"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"5 uur te verhogen"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"uren wordt gebruikt in de loop van maandag tôt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"vrijdag, ten beloop van maximaal 1 uur per dag ten"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"opzichte van de in het arbeidsreglement voorziene"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"vastgesteld op 40 uren en is verdeeld over de"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"wordt gedaan van de toepassing van de in artikel"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"augmentée à concurrence d'un nombre maximum de 5 heures."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"complémentaire par jour au maximum5."},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Art. 58: the agreement is in force from 1 January 2006, and general binding force runs from the same date (see timing). The quotes on the 5 extra hours a week and 1 extra hour a day in French (e16 and e17) come from the annexed model form, not from art. 10 of the agreement. The archived amending agreements do not change the provisions recorded here (see limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a

- inputSha256: `4bf88eb6c141dd96c1a4bf1b99afa00d8174a15d0bdb53340266fe63eed36320`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-c41018141022578d322ead46 (context), labour-act-1971/p-436105e921b38c5a30d79880 (cited), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a","kind":"exception","title":"Labour Act art. 14, § 1: in retail shops where Sunday work is not already allowed under art. 13, workers may work on Sunday from 08:00 to noon; narrower for young workers (art. 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"Nochtans kan de Koning in bepaalde gemeenten :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag verbieden of de duur ervan beperken;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-436105e921b38c5a30d79880","quote":"Afdeling 1. - Zondagsrust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Employers of retail shops other than those where Sunday work is allowed under art. 13, within the scope of chapter III, section 1 of the Labour Act (see exceptions).","evidenceIds":["e1","e5"]},"action":{"text":"May employ workers on Sunday from 08:00 to noon.","evidenceIds":["e1"]},"exceptions":[{"text":"In certain municipalities the King may prohibit this Sunday work or limit its duration.","evidenceIds":["e2","e3"]},{"text":"In certain municipalities the King may allow it for at most six weeks a year at other hours or for longer when special circumstances require.","evidenceIds":["e2","e4"]},{"text":"Section 1 of chapter III, which holds art. 14, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e13","e10","e11","e12"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e14","e15","e16"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) may work on Sunday only in the cases of art. 12, 3° (work to deal with an accident that happened or threatens) and 4° (urgent work on machines or equipment and work required by an unforeseen necessity), with written notice within three days to the official designated by the King (art. 32, § 1, in this wording since 1 May 1995), or where the King allows it (§ 2). They may in no case work more than one Sunday in two, except with that official's prior authorisation (§ 3; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). The Sunday work of art. 14, § 1, is therefore not open to them unless the King allows it.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"08:00 to 12:00; at most six weeks a year of other or longer hours by royal decree.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Royal decrees made under this paragraph for certain municipalities were not searched. The royal decree of 3 December 1987 repealed two earlier municipal decrees: that of 30 December 1920 (sixteen Brussels municipalities) and that of 9 October 1922 (Ghent, Liège, Antwerp and suburbs).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","The royal decrees that extend or limit these exclusions were not read for this record.","Whether a royal decree allows Sunday work for young workers under art. 32, § 2, was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the Sunday-morning rule for other retail shops (Labour Act art. 14, § 1)."}]}
```

## lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3

- inputSha256: `ba98676c53268a35f53b98d5979621004990d26a79c091065ab65d321461f329`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-1e130b79a7a83599013f3b5a (context), labour-act-1971/p-ee216fdfa4c29a5937de6588 (cited), labour-act-1971/p-8cbac2e29f3698bfaeef673f (cited), labour-act-1971/p-b58b64eeb717814fbde42e44 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3","kind":"exception","title":"Labour Act art. 20quater: alternating week regime (two-week cycle, four weeks in the third quarter) on the full-time worker's written request; max 9 h a day and 45 h a week; not for young workers, whose limit is 8 hours a day and 40 hours a week (art. 31)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-8cbac2e29f3698bfaeef673f","quote":"<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-ee216fdfa4c29a5937de6588","quote":"1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;\n2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;\n3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"}],"actor":{"text":"Full-time employee who requests an alternating week regime, and the employer whose work rules provide for it, within the scope of chapter III, section 2 of the Labour Act (see exceptions; young workers fall under the lower limit of art. 31).","evidenceIds":["e1","e13","e30"]},"action":{"text":"The art. 19 limits may be exceeded in a cycle over two consecutive weeks in which hours in the first week are compensated in the second, so that the normal weekly working time is respected on average.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The work rules provide for it; the worker makes a prior written request and a written agreement fixes the cycle.","evidenceIds":["e1","e26"]},{"text":"Work rules state at least the average weekly time, possible days and daily time window, and minimum and maximum daily (max 9 h) and weekly (max 45 h) working time.","evidenceIds":["e27","e7","e8"]}],"exceptions":[{"text":"In the third quarter a cycle may span four consecutive weeks; an unforeseen event affecting the worker may also justify a four-week cycle by written, reasoned request and annexed agreement.","evidenceIds":["e4","e6"]},{"text":"The 9 h/day and 45 h/week limits may be exceeded when arts. 25, 25bis and 26 apply; voluntary overtime under art. 25bis is only allowed in weeks in which the regime provides for exceeding the normal weekly working time.","evidenceIds":["e9","e11"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 20quater is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e13","e21","e22"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e23","e24","e25"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The limits of nine hours a day and 45 hours a week of art. 20quater do not raise that limit.","evidenceIds":["e28","e29","e30","e31","e32"]}],"timing":[{"text":"Request covers at most six months, renewable; a \"week\" is any seven consecutive days; inserted with effect from 20 November 2022.","evidenceIds":["e2","e5","e10"]}],"quantities":[{"text":"Two-week cycle (four weeks in Q3 or after an unforeseen event); max 9 h/day; max 45 h/week; max six months per request; for young workers at most 8 hours a day and 40 hours a week (art. 31).","evidenceIds":["e2","e3","e4","e6","e7","e8","e30"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","Agreement, retention, refusal and protection duties of the same article are a separate proposition.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 20quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f7267aaa-4d51-433a-84a9-945468ee851d

- inputSha256: `b0611bc2b61b73bd467a6b3d6367befd84cb30fd3b8ae6321c9a61e15417525f`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (cited), pc124-cao-2005-12-22-working-time/p-d874513d79c7468c0ea331da (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7267aaa-4d51-433a-84a9-945468ee851d","kind":"financial","title":"PC 124 sectoral flexible week: extra hours paid at the normal hourly rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"Les heures complémentaires sont rémunérées au taux normal du salaire"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-0a89fd782f07537666431001","quote":"horaire de l'ouvrier concerné. La rémunération de ces heures"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"est payée au moment de l'octroi des jours com-"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"Article 49. Les heures complémentaires du crédit"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"hebdomadaire visé aux articles 16 ou 30 sont"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"plets de repos visés aux articles 17 ou 32, § 2 et 3."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer applying the sectoral flexible-week regime.","evidenceIds":["e1"]},"action":{"text":"Pays the extra hours of the weekly credit at the worker's normal hourly rate, at the time the full compensatory rest days are granted (art. 49; the annexed model form repeats it). Art. 49 covers the weekly credit of art. 16 (flexible week) and of art. 30 (10-hours-a-day regime), with rest days under art. 17 or art. 32 §§ 2-3.","evidenceIds":["e5","e6","e7","e8","e1","e2","e3"]},"conditions":[{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the end of the contract (operative Art. 50, context).","evidenceIds":["e4"]}],"timing":[{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Only the beginning of the payment sentence is in the assigned passage; Art. 49 and Art. 50 are outside this package and cited as context. No overtime premium is stated for these extra hours; this is not a statement about overtime under the Labour Act.","The operative rule is art. 49 of the main 2005 agreement (passage p-c32737637b3f1b2b4519b300), now quoted; the annexed model form (e1-e2) repeats it. Proposition lk-e9907407-788a-417b-97f1-497f36eb6fc8 covers art. 50 (payment at the latest on the first pay day after the contract ends), which is the exception stated here, and should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: art. 49 quoted as the primary evidence (it also covers the 10-hours-a-day credit of art. 30), and the cross-reference to lk-e9907407 corrected to art. 50.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That royal decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms these dates; the general binding force of the agreement rests on it (see timing), not on the posting sheet, which is guidance."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e12"],"note":"Art. 58: the agreement is in force from 1 January 2006, and general binding force runs from the same date (see timing). The first two quotes (e1 and e2) come from the annexed model form, not from art. 10 of the agreement. The archived amending agreements do not change the provisions recorded here (see limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-436105e921b38c5a30d79880 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-c41018141022578d322ead46 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-d2afdf8307b15e75f29204b4 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 65. De besluiten genomen ter uitvoering van de door artikel 64 opgeheven wetten en besluiten blijven van kracht totdat zij uitdrukkelijk worden opgeheven of totdat hun geldigheidsduur verstrijkt.
De besluiten genomen ter uitvoering van de door artikel 64, 1°, opgeheven wetten op de kinderarbeid, gecoördineerd op 28 februari 1919, houden echter in elk geval op uitwerking te hebben een jaar na de laatste dag van de maand waarin deze wet is bekendgemaakt.
```

### labour-act-1971 p-f716fe177b57b6da229669f2 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Art. 66.Zolang de Koning geen besluiten genomen heeft ter uitvoering van artikel 13, mogen de werknemers 's zondags tewerkgesteld worden in de volgende bedrijven en instellingen of voor het uitvoeren van de volgende werkzaamheden:
1° hotels, motels, kampeerterreinen, spijshuizen, restauratiebedrijven, traiteurszaken, verbruikszalen en drankslijterijen;
2° ondernemingen van openbare vertoningen en vermakelijkheden;
3° dagbladondernemingen;
4° agentschappen voor inlichtingen en reisagentschappen;
5° ondernemingen voor scheepsherstelling en -onderhoud;
6° ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;
7° ondernemingen die autoparkeerterreinen exploiteren;
8° ondernemingen voor produktie, verwerking of overbrenging van gas, elektriciteit, stoom of kernenergie en de ondernemingen voor watervoorziening;
9° instellingen en diensten die geneeskundige, profylactische of hygiënische verzorging verlenen;
10° dringende of onontbeerlijke landbouwarbeid;
11° bedrijven waarin de arbeid wegens de aard niet kan worden onderbroken of uitgesteld;
12° ondernemingen van vervoer te land en in de lucht, alsmede van het visserijbedrijf;
13° apotheken, drogisterijen en winkels van genees- of heelkundige toestellen;
14° fotografiebedrijven, alleen wat de filmoperateurs betreft, die de particulieren op de openbare weg fotograferen;
15° filmbedrijven die het filmjournaal verzorgen, wat de werknemers betreft die belast zijn met de werken inherent aan de filmpers;
16° bedrijven waar films vervaardigd worden voor de bioscoop en de televisie, wat het arbeidspersoneel betreft dat belast is met werken aan de verlichting, de machinerie, de bouw en afbraak van decors;
17° bedrijven voor radio- en televisiedistributie;
18° voedingsmiddelenbedrijven waarvan de produkten voor dadelijk verbruik bestemd zijn;
19° bedrijven waarin eetwaren of levensmiddelen in 't klein worden verkocht;
```

### labour-act-1971 p-be9ca3d85e5bfe313c317e59 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
20° tabakswinkels en winkels van natuurlijke bloemen;
21° openbare badinrichtingen;
22° [1 ondernemingen voor het verhuren van vervoermiddelen;]1
23° bureaus voor arbeidsbemiddeling;
24° ondernemingen die zich in de spoorwegstations, in de luchthavens en in de havenstations met wisselverrichtingen bezighouden;
25° depanneren van motorvoertuigen en van distributieautomaten;
26° deelneming aan manifestaties van alle aard, onder meer aan salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, braderijen, optochten en sportmanifestaties;
27° laden, lossen en verhalen in havens, losplaatsen en spoorwegstations;
28° werk van de jacht- en visserijopzieners;
29° [1 ...]1.
----------
(1)<W 2013-07-30/01, art. 21, 034; Inwerkingtreding : 11-08-2013>
```

### labour-act-1971 p-d3a30126a26fcb092d615879 (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1)

```text
Parlementaire werkzaamheden
Zitting 1969-1970. KAMER. Parl. besch. - Wetsontwerp, nr 556-1. - Amendementen nrs 556-2, 556-3, 556-4, 556-5, 556-6 en 556-7. - Verslag, nr 556-8. Parl. Hand. - 24 en 25-6-1970. SENAAT. Parl. besch. - Ontwerp, nr 592. Zitting 1970-1971. SENAAT. Parl. besch. - Verslag, nr 272. Parl. Hand. - 10 en 11-3-1971. |
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1, lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-e2f6b108-a02e-4c99-b57d-175d8ec57e2a)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### pc124-cao-2014-06-12-working-time-organisation p-b504ace78b675cc9a7849805 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2014-06-12-working-time-organisation p-947f30e4948809623f756d17 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Article 1 er. Cette convention collective de travail est conclue entre:
• L'entreprise •
- domicile ou siège social :
- code postal • commune •
- téléphone •
- numéro d'immatriculation à l'O.N.S.S. •
- occupant travailleurs (ouvriers et employés) au 30 juin de.
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes: 2
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
Date de la conclusion de la convention d'adhésion dans l'entreprise.
2 Cette convention doit être signée par un représentant de chacune des organisations syndicales
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
```

### pc124-cao-2014-06-12-working-time-organisation p-f625b53adbfc599f8cf51b9d (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un
représentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de
la construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise.
......... . 4›.-....zemezofflezereeemeeze. Amegemareye-ezeze effleerdevereed.." ....feWeeelea
```

### pc124-cao-2014-06-12-working-time-organisation p-a72fc973e826775bfaeb421e (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Article 2. Cette convention est applicable à l'employeur et aux ouvriers de
l'entreprise visée à l'article 1er.
```

### pc124-cao-2014-06-12-working-time-organisation p-fe7437c7a5d96fc606e52fd4 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Artikel 9. § 1. Voor de ondernemingen bedoeld in Article 9. § ler. Pour les entreprises visées à
```

### pc124-cao-2014-06-12-working-time-organisation p-22bff2fb6029b164e38a19ea (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
artikel 7, paragraaf 3, bezorgt de werkgever een l'article 7, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve délégation syndicale une copie de la convention
toetredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een l'employeur et par un représentant de chacune des
vertegenwoordiger van elk van de vakorganisaties organisations syndicales siégeant au sein de la
die zitting hebben in het Paritair Comité voor het Commission paritaire de la construction et
Bouwbedrijf en die vertegenwoordigd zijn in de représentées au sein de la délégation syndicale de
vakbondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde la convention visée à l'alinéa 1 er est signée par
overeenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins deux
vertegenwoordiger van minstens twee organisations syndicales qui siègent au sein de la
vakorganisaties die zitting hebben in het Paritair Commission paritaire de la construction et qui sont
Comité voor het Bouwbedrijf en die het meest les plus représentatives du personnel ouvrier de
representatief zijn voor het arbeiderspersoneel van l'entreprise.
de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-36d2b6d503811a773a397f8c (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 Commission paritaire de la construction la
ondertekende collectieve toetredingsovereenkomst convention collective d'adhésion signée confor-
naar de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1 er. Cette convention est communiquée
exemplaren opgestuurd, waarbij de kopie door de en double exemplaire, la copie étant certifiée
werkgever voor eensluidend met het origineel is conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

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
Belgisch Staatsblad
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-a036e4cc44a00f6da7e820a4 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Art. 7. § 1. De werkgever gebruikt, afhankelijk van het geval, het toetredingsformulier met als opschrift "toetredingsakte" of "collectieve toetredingsovereenkomst" waarvan de modellen bij deze overeenkomst zijn gevoegd.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ab8615fd4416b25fc96d91dc (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 2. De ondernemingen die geen vakbondsafvaardiging hebben en op 30 juni van het aan de toetreding voorafgaande jaar minder dan 50 aan de R.S.Z. aangegeven werknemers tewerkstellen, gebruiken het ad hoc-toetredingsformulier met het opschrift "toetredingsakte".
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-6442d2d923f0d57f30303013 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 3. De andere ondernemingen gebruiken het ad hoc-toetredingsformulier met het opschrift "collectieve toetredingsovereenkomst".
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-517c42a425be637afa1fc0a3 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Art. 8. In de ondernemingen bedoeld bij artikel 7, paragraaf 2, overhandigt de werkgever elke arbeider een kopie van de behoorlijk ingevulde toetredingsakte.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde overhandiging, houdt de werkgever een register ter beschikking van de arbeiders waarin ze hun opmerkingen kunnen optekenen.
Gedurende deze termijn van 8 dagen kan de arbeider of zijn vertegenwoordiger eveneens zijn opmerkingen meedelen aan het districtshoofd van de Inspectie der Sociale Wetten van de plaats waar de onderneming gevestigd is. De naam van de arbeider mag niet meegedeeld of ruchtbaar gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn van 8 dagen :
- tekent en dagtekent de werkgever de toetredingsakte;
- stuurt de werkgever deze toetredingsakte evenals het bij hetzelfde lid bedoelde register met opmerkingen naar de voorzitter van het Paritair Comité voor het bouwbedrijf.
De bij lid 1 bedoelde documenten worden in twee exemplaren verstuurd waarbij de kopie door de werkgever voor eensluidend met het origineel is verklaard.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-2152f9d41a99f2823e3b345a (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Art. 9. § 1. Voor de ondernemingen bedoeld in artikel 7, paragraaf 3, bezorgt de werkgever een kopie van de behoorlijk ingevulde collectieve toetredingsovereenkomst aan de vakbondsafvaardiging.
De collectieve toetredingsovereenkomst wordt getekend door de werkgever en een vertegenwoordiger van elk van de vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die vertegenwoordigd zijn in de vakbondsafvaardiging van de onderneming.
Bij ontstentenis van een vakbondsafvaardiging in de onderneming, wordt de bij lid 1 bedoelde overeenkomst getekend door de werkgever en een vertegenwoordiger van minstens twee vakorganisaties die zitting hebben in het Paritair Comité voor het bouwbedrijf en die het meest representatief zijn voor het arbeiderspersoneel van de onderneming.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-d55051bbb9ecf633eea8ec85 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 2. De werkgever stuurt de overeenkomstig de bepalingen van lid 1 en 2 van paragraaf 1 ondertekende collectieve toetredingsovereenkomst naar de voorzitter van het Paritair Comité voor het bouwbedrijf. Deze overeenkomst wordt in twee exemplaren opgestuurd, waarbij de kopie door de werkgever voor eensluidend met het origineel is verklaard.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-c72c620b-67d4-4732-90b2-9849d7377dd4)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (cited by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-6540f0df-2a16-4299-956e-722ddb0b395c, lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### pc124-cao-2005-12-22-working-time p-0d2f65d91e5ca0c669ef5122 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 2. De regel, zoals vastgesteld in paragraaf 1, § 2. La règle fixée au paragraphe 1 e r ne porte pas
doet geen afbreuk aan de toepassing van de be- préjudice à l'application du temps de disponibilité
schikbaarheidstijd bedoeld in artikel 4 van deze visé à l'article 4 de cette convention collective.
collectieve overeenkomst.
```

### pc124-cao-2005-12-22-working-time p-50003317ddbf674965c9323d (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 31. Het naleven van de in artikel 8 van Article 31. Le respect de la durée hebdomadaire
deze overeenkomst vastgestelde wekelijkse ar- fixée à l'article 8 de cette convention s'opère:
beidsduur geschiedt:
• door het invoeren van uurregelingen met een • par l'introduction d'horaires de travail d'une
duur die korter is dan de in artikel 8 vastge- durée inférieure à la durée hebdomadaire fixée
stelde wekelijkse duur, à l'article 8,
• en/of door de toekenning van betaalde volledi- et/ou par l'octroi de jours complets de repos
ge rustdagen. rémunérés
```

### pc124-cao-2005-12-22-working-time p-c48c7e928a9dda4ad258b6cb (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 32. § 1. Wanneer de in artikel 8 vastgestel- Article 32. § 1 e r . Lorsque le respect de la durée
de wekelijkse duur wordt nageleefd door het invoe- hebdomadaire fixée à l'article 8 est réalisé par
ren van uurregelingen van kortere duur dan de in l'introduction d'horaires d'une durée inférieure à la
```

### pc124-cao-2005-12-22-working-time p-14791ddea49229c8a78465ae (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
artikel 8 van deze overeenkomst voorgeschreven durée fixée à l'article 8 de la présente convention,
duur, mag de minimale dagelijkse arbeidsduur niet la durée minimale de travail par jour ne peut être
korter zijn dan 6 uur inférieure à 6 heures.
```

### pc124-cao-2005-12-22-working-time p-1f79b9ef684a895991786326 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 2. Wanneer de in artikel 8 vastgestelde wekelijk- § 2. Lorsque le respect de la durée hebdomadaire
se duur wordt nageleefd door het toekennen van fixée à l'article 8 est réalisé par l'octroi de jours de
rustdagen, gebeurt de compensatie naar rato van repos, la compensation s'opère à raison d'un jour
één rustdag per acht gepresteerde bijkomende de repos par tranche de 8 heures complémentaires
uren. Zij moet aan de arbeiders worden toegekend prestées. Elle doit être octroyée aux ouvriers
tijdens de ononderbroken période van 12 maan- durant la période ininterrompue de 12 mois visée à
den, bedoeld in artikel 48, zodra: l'article 48 dès que survient:
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
één of meerdere dagen slecht weer voor- une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben
zich een période van gebrek aan werk une période de manque de travail pour causes
aandient die, indien er geen rustdagen waren économiques qui, à défaut de repos, aurait
geweest, de tijdelijke werkloosheid van deze justifié la mise en chômage temporaire de ces
arbeiders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-cao-2005-12-22-working-time p-0267d4f6bffa953ca58ff160 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 3. De rust mag slechts in volledige rustdagen op § 3. Le repos ne peut être octroyé sous forme de
andere ogenblikken dan bedoeld in paragraaf 2 journées complètes à d'autres moments que ceux
worden toegekend wanneer: visés au paragraphe 2 que dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragrafen 1 en 2 • les journées ou périodes déterminées par les
worden bepaald, onvoldoende zijn om het sal- paragraphes 1 er et 2 sont insuffisantes pour
do van bijkomende uren weg te werken vôôr résorber le solde d'heures complémentaires
het einde van de ononderbroken période van avant la fin de la période ininterrompue de 12
12 maanden, bedoeld in artikel 48. mois visée à l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e8b398d1d3b6873df952c511 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 33. De bij artikel 32, §2 bedoelde inhaalrust Article 33. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 32, § 2 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié conformément aux
bepalingen van dit artikel 32 had genoten. dispositions de cet article 32 du repos
compensatoire.
```

### pc124-cao-2005-12-22-working-time p-7f1539fb58d4fa60da3219b3 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 34. De bepaling van artikel 32, §3 doet Article 34. La disposition de l'article 32, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la règle de la
de interne grens van 130 uren, vastgesteld bij limite interne des 130 heures déterminée par
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-8c96f664e19481dfd2f488cd (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 31. Het naleven van de in artikel 8 van deze overeenkomst Art. 31. Le respect de la durée hebdomadaire fixée à l’article 8 de cette
vastgestelde wekelijkse arbeidsduur geschiedt : convention s’opère :
— door het invoeren van uurregelingen met een duur die korter is — par l’introduction d’horaires de travail d’une durée inférieure à la
dan de in artikel 8 vastgestelde wekelijkse duur; durée hebdomadaire fixée à l’article 8;
— en/of door de toekenning van betaalde volledige rustdagen. — et/ou par l’octroi de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-7b1045b25e7e4a49e57c2cb5 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 32. § 1. Wanneer de in artikel 8 vastgestelde wekelijkse duur Art. 32. § 1er. Lorsque le respect de la durée hebdomadaire fixée à
wordt nageleefd door het invoeren van uurregelingen van kortere duur l’article 8 est réalisé par l’introduction d’horaires d’une durée inférieure
dan de in artikel 8 van deze overeenkomst voorgeschreven duur, mag à la durée fixée à l’article 8 de la présente convention, la durée minimale
de minimale dagelijkse arbeidsduur niet korter zijn dan 6 uur. de travail par jour ne peut être inférieure à 6 heures.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-a8c25ad6736858b4b22f35c4 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
§ 2. Wanneer de in artikel 8 vastgestelde wekelijkse duur wordt § 2. Lorsque le respect de la durée hebdomadaire fixée à l’article 8 est
nageleefd door het toekennen van rustdagen, gebeurt de compensatie réalisé par l’octroi de jours de repos, la compensation s’opère à raison
naar rato van één rustdag per acht gepresteerde bijkomende uren. Zij d’un jour de repos par tranche de 8 heures complémentaires prestées.
moet aan de arbeiders worden toegekend tijdens de ononderbroken Elle doit être octroyée aux ouvriers durant la période ininterrompue de
periode van 12 maanden, bedoeld in artikel 48, zodra : 12 mois visée à l’article 48 dès que survient :
— één of meerdere dagen slecht weer voorkomen die, indien er geen — une ou plusieurs journées d’intempéries qui, à défaut de repos,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- auraient justifié la mise en chômage temporaire de ces ouvriers;
ders zouden gerechtvaardigd hebben;
— zich een periode van gebrek aan werk aandient die, indien er geen — une période de manque de travail pour causes économiques qui,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbeider à défaut de repos, aurait justifié la mise en chômage temporaire de ces
zou gerechtvaardigd hebben. ouvriers.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-85285b7dac88069920fbc1ed (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 4. De bepalingen van deze collectieve arbeidsovereenkomst doen Art. 4. Les dispositions de cette convention collective de travail ne
geen afbreuk aan de beschikbaarheidstijd zoals vastgesteld door het portent pas préjudice au temps de disponibilité tel que défini par
koninklijk besluit van 10 augustus 2005. l’arrêté royal du 10 août 2005.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-f4ba973c8d0872ff68229ba0 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 5. De bepalingen van deze overeenkomst zijn van toepassing op Art. 5. Les dispositions de cette convention s’appliquent aux
de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld. travailleurs visés à l’article 1er qui sont occupés dans un régime de
travail à temps plein.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-728b18771bc62a5ca8288666 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 6. Mits naleving van de toepasselijke procedures kan de Art. 6. Dans le respect des procédures applicables, l’employeur peut
werkgever de productietijd, de werktijd en de in de onderneming adapter le temps de production, la durée du travail et les horaires de
toegepaste uurregelingen aanpassen aan de schommelingen in de travail appliqués dans l’entreprise en fonction des variations dans
activiteit van de onderneming. l’activité de l’entreprise.
```

### pc124-cao-2005-12-22-working-time p-8ead7829c1b19643e692a34b (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
artikel 3 van de collectieve arbeidsovereenkomst l'article 3 de la convention collective de travail du
van 29 september 2005 ter uitvoering van artikel 29 septembre 2005 portant exécution de l'article
26bis van de arbeidswet van 16 maart 1971. 26bis de la loi du 16 mars 1971 sur le travail.
Afdelinq 3. Toeoassingsvooi-waarden Section 3. Conditions d'application
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3f1d7093c0480bd3848b0c40 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 34. De bepaling van artikel 32, § 3, doet geen afbreuk aan de Art. 34. La disposition de l’article 32, § 3, ne porte pas préjudice à
toepassing van de regel van de interne grens van 130 uren, vastgesteld l’application de la règle de la limite interne des 130 heures déterminée
bij artikel 3 van de collectieve arbeidsovereenkomst van 29 septem- par l’article 3 de la convention collective de travail du 29 septem-
ber 2005 ter uitvoering van artikel 26bis van de arbeidswet van bre 2005 portant exécution de l’article 26 bis de la loi du 16 mars 1971
16 maart 1971. sur le travail.
Afdeling 3. — Toepassingsvoorwaarden Section 3. — Conditions d’application
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-d583c7b3219797a36d6aaede (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 35. Het sectoraal stelsel van de 10 uren per dag is van toepassing Art. 35. Le régime sectoriel des 10 heures par jour est applicable dans
in de ondernemingen bedoeld in artikel 1, nadat de werkgever tot de les entreprises visées à l’article 1er, après que l’employeur ait adhéré au
sectorale regeling is toegetreden volgens de procedures en regels van régime sectoriel conformément aux procédures et modalités détermi-
hoofdstuk VI. nées par le chapitre VI.
HOOFDSTUK VI. — Gemeenschappelijke bepalingen CHAPITRE VI. — Dispositions communes
voor de flexibele arbeidsregelingen aux régimes de travail flexibles
Afdeling 1. — Beginselen Section 1re. — Principes
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-beaccf006cc00b489362c379 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Art. 36. De arbeiders die betrokken zijn bij de toepassing van een in Art. 36. Les ouvriers concernés par l’application d’un régime de
hoofdstuk IV, afdeling 2, of hoofdstuk V bedoelde arbeidsregeling, travail visé au chapitre IV, section 2 ou chapitre V doivent être occupés
moeten worden tewerkgesteld met een arbeidsovereenkomst voor dans le cadre d’un contrat de travail à durée indéterminée ou d’un
onbepaalde tijd of een arbeidsovereenkomst voor een duidelijk omschre- contrat de travail pour un travail nettement défini.
ven werk.
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (cited by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-1e130b79a7a83599013f3b5a (cited by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
(1)<Ingevoegd bij W 2017-03-05/03, art. 68, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-ee216fdfa4c29a5937de6588 (cited by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 20quater. [1 § 1. Het arbeidsreglement kan voorzien dat, op voorafgaandelijk schriftelijk verzoek van de voltijdse werknemer en na het sluiten van de overeenkomst, bedoeld in het tweede lid, 2°, volgens de voorschriften bepaald in paragraaf 5, een wisselend week-regime kan worden toegepast waarbij de bij artikel 19 vastgestelde grenzen worden overschreden. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Voor de toepassing van dit artikel wordt verstaan onder:
1° wisselend weekregime: een arbeidsregeling georganiseerd volgens een cyclus die is gespreid over een periode van twee opeenvolgende weken waarbij de prestaties in de eerste week worden gecompenseerd door de prestaties in de tweede week, teneinde de normale wekelijkse arbeidsduur gemiddeld na te leven. In afwijking hierop kan tijdens het 3de trimester een cyclus zich spreiden over een periode van vier opeenvolgende weken tijdens dewelke de normale wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
2° cyclus: de opeenvolging van dagelijkse werkroosters in een vaste volgorde die bepaald wordt in een schriftelijke overeenkomst tussen de werkgever en werknemer en waarvan de prestaties zich situeren binnen het kader dat voor de toepassing van het wisselend weekregime is vastgesteld in het arbeidsreglement;
3° week: een periode van zeven opeenvolgende dagen, die zich niet noodzakelijk uitstrekt van maandag tot en met zondag.
§ 2. In afwijking van paragraaf 1, tweede lid, 1°, en ten gevolge van een onvoorziene gebeurtenis in hoofde van de werknemer, kunnen de partijen overeenkomen dat de cyclus zich uitstrekt over een periode van vier opeenvolgende weken. In dergelijk geval zal de normale wekelijkse arbeidsduur gemiddeld nageleefd moeten worden tijdens deze cyclus van vier weken. Deze afwijking dient het voorwerp uit te maken van een geschreven en gemotiveerd verzoek vanwege de werknemer waarin de onvoorzienbare gebeurtenis in diens hoofde opgenomen is en van een schriftelijke overeenkomst tussen de werkgever en de werknemer die als bijlage gaat bij de overeenkomst bedoeld in paragraaf 1, tweede lid, 2°. Deze overeenkomst vermeldt de overeengekomen cyclus gespreid over een periode van vier opeenvolgende weken, alsook de periode gedurende welke deze van toepassing is en moet uiterlijk worden afgesloten op het ogenblik dat de werknemer begint te werken in het kader van deze afwijking.
§ 3. Het arbeidsreglement vermeldt minstens het volgende:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur, zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
5° de minimale en maximale wekelijkse arbeidsduur, zonder dat de arbeidsduur per week vijfenveertig uren mag overschrijden.
§ 4. De werkgever die weigert in te gaan op het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, moet deze weigering schriftelijk motiveren en binnen de maand aan de werknemer bezorgen.
§ 5. Indien de werkgever ingaat op het verzoek van de werknemer, wordt de schriftelijke overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, uiterlijk gesloten op het tijdstip waarop de werknemer de arbeidsprestaties binnen de in het kader van het wisselend weekregime overeengekomen cyclus aanvangt. Deze overeenkomst vermeldt eveneens de begin- en einddatum van de periode gedurende dewelke het wisselend weekregime wordt toegepast, zonder de maximale duur van zes maanden, bedoeld in paragraaf 1, eerste lid, te overschrijden.
Bij toepassing van een wisselend weekregime moet bovendien op elk tijdstip kunnen worden vastgesteld wanneer de cyclus begint.
De werknemer heeft het recht om het wisselend weekregime vroegtijdig stop te zetten ten einde zijn oorspronkelijke arbeidsregeling te hervatten, mits hij de werkgever hiervan twee weken voor de start van een nieuwe cyclus op de hoogte brengt.
§ 6. Het verzoek van de werknemer, bedoeld in paragraaf 1, eerste lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet het door de werkgever worden bewaard gedurende vijf jaar te rekenen vanaf het einde van de periode waarop het betrekking heeft.
Een afschrift van de overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, wordt overgemaakt aan de werknemer. Wanneer het Comité voor preventie en bescherming op het werk, of, bij ontstentenis daarvan, de vakbondsafvaardiging, hierom verzoekt, wordt hen eveneens een afschrift van deze overeenkomst overgemaakt.
De overeenkomst, bedoeld in paragraaf 1, tweede lid, 2°, of een afschrift ervan, moet zich, gedurende de periode waarop zij betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van voormelde wet van 8 april 1965. Nadien moet ze gedurende vijf jaar worden bewaard, te rekenen vanaf de erin vermelde einddatum.
Indien de partijen overeengekomen zijn om een aangepast weekregime toe te passen als bedoeld in paragraaf 2, moet de overeenkomst bedoeld in paragraaf 2 of een afschrift ervan, zich bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd in uitvoering van artikel 15 van voormelde wet van 8 april 1965 gedurende de hele periode tijdens dewelke deze van toepassing is. Nadien moet zij gedurende een jaar worden bewaard, te rekenen vanaf de dag waarop de erin opgenomen uurroosters niet langer van toepassing zijn.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8, lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-afca372f-c806-48f4-b32d-699b4b24d3fd, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-bc84b747fc77c93d041603fe (context by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 23. <KBN225 07-12-1983, art. 2> De Koning kan toestaan dat de bij (de artikelen 19 en 20 en de krachtens artikel 20bis) vastgestelde grenzen overschreden worden in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waar deze grenzen niet kunnen worden toegepast. <W 1985-01-22/30, art. 78, 002>
```

### labour-act-1971 p-b1dbc04f5151f3d565639ef7 (cited by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 24. § 1. (De Koning kan toestaan dat de bij (de artikelen 19 en 20, en de krachtens artikel 20bis) vastgestelde grenzen overschreden worden : <W 1985-01-22/30, art. 79, 002>
1° voor de werknemers die voorbereidend werk of nawerk verrichten, dat noodzakelijk buiten de voor bedrijfsarbeid vastgestelde tijd moet worden uitgevoerd; de Koning bepaalt wat onder voorbereidend werk en nawerk wordt verstaan;
2° voor de werknemers tewerkgesteld aan werken van vervoer, laden en lossen.) <KBN225 07-12-1983, art. 3>
§ 2. De Koning kan hogere grenzen dan die bepaald bij (de artikelen 19 en 20, en de krachtens artikelen 20bis) vaststellen voor de werknemers die tewerkgesteld zijn in bedrijfstakken waarin : <W 1985-01-22/30,art. 79, 002>
1° de tijd nodig voor het verrichten van de arbeid, wegens de aard van het werk, niet nauwkeurig kan worden bepaald;
2° de verwerkte stoffen zeer snel kunnen ontaarden.
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-8626b0ce-f2c7-444a-828d-2202da3b4073)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-8626b0ce-f2c7-444a-828d-2202da3b4073, lk-c72c620b-67d4-4732-90b2-9849d7377dd4, lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2014-06-12-travel-costs p-75dc61cd48a8faeac3eb6436 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le
.
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social ou
zetel of de plaats van tewerkstelling dienen te le lieu de travail par leurs propres moyens sauf si
gebeuren op eigen kracht uitgezonderd indien de l'employeur met un véhicule à disposition pour ces
werkgever voor deze verplaatsingen een voertuig ter déplacements.
beschikking stelt.
```

### pc124-cao-2014-06-12-travel-costs p-1e3e1c4b4a839d5e46623338 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten berekend forme d'un remboursement des frais de déplace-
op basis van de tarieven van het spoorwegvervoer ment, calculé sur la base des tarifs des chemins de
wanneer de arbeider zich op eigen kracht verplaatst. fer, lorsque l'ouvrier se déplace par ses propres
Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de
die de arbeider eveneens geniet wanneer hij zich mobilité, dont l'ouvrier bénéficie également lorsqu'il
verplaatst met een voertuig dat de werkgever ter be- se déplace avec un véhicule mis à disposition par
schikking stelt. l'employeur.
De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une
een fietsvergoeding in plaats van een terugbetaling indemnité de déplacement à bicyclette au lieu d'un
van de reiskosten en de mobiliteitsvergoeding. remboursement des frais de déplacement et de
l'indemnité de mobilité.
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de arbeiders pour les déplacements, les travailleurs bénéficient
van een terugbetaling van de reiskosten zoals hierna du remboursement des frais de déplacement tel que
bepaald voor de eventuele verplaatsing tussen hun prévu ci-après pour leur déplacement éventuel entre
woonplaats en de opstapplaats en van de leur domicile et l'endroit de prise en charge, ainsi
mobiliteitsvergoeding over het ganse traject. Onder que de l'indemnité de mobilité pour la totalité du
opstapplaats wordt verstaan de op onder- trajet. L'endroit de prise en charge est l'endroit
```

### pc124-cao-2014-06-12-travel-costs p-6d16d0918e065840649fb6f5 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et
tot waar de arbeider gebruik maakt van het voertuig jusqu'où l'ouvrier peut utiliser le véhicule mis à
dat de werkgever ter beschikking stelt. disposition par l'employeur.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 1
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2014-06-12-travel-costs p-f48a2d0387d149e449c02f16 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 7. De patronale tussenkomst wordt, voor wat Article 7. L'intervention patronale est scindée pour
betreft zijn berekeningswijze, in twee delen gesplitst. sa comptabilisation en deux parties. La première
Het eerste deel betreft de normale verplaatsing tus- concerne le déplacement normal courant entre le
sen de woonplaats en de sociale zetel of de opstap- domicile et le siège social ou l'endroit de prise en
plaats. Het tweede deel betreft de ex-sedentaire ver- charge. La deuxième concerne le déplacement
plaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Article 12.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
per dag courue par jour
0 tot 59 km € 0,0516 0 à 59 km € 0,0516
60 tot 77 km € 0,0563 60 à 77 km € 0,0563
78 tot 103 km € 0,0583 78 à 103 km € 0,0583
104 tot 129 km € 0,0603 104 à 129 km € 0,0603
130 tot 155 km € 0,0644 130 à 155 km € 0,0644
156 tot 207 km € 0,0682 156 à 207 km € 0,0682
208 tot 259 km € 0,0703 208 à 259 km € 0,0703
260 km en meer € 0,0723 260 km et plus € 0,0723
De arbeider die personeel naar en van de L'ouvrier qui conduit du personnel jusqu'au et du lieu
werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un
voertuig ter beschikking gesteld door de werkgever, véhicule mis à disposition par l'employeur, a droit, eu
'haeft, gelet op de afstanden die moeten worden égard aux distances à parcourir et aux frais particu-
afgelegd en de bijzondere onkosten eigen aan de liers exposés pour compte de l'employeur, à une in-
werkgever, recht ten titel van forfaitaire compensatie demnité corrigée de mobilité à titre de compensation
op een gecorrigeerde mobiliteitsvergoeding. Deze is forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre
gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les
vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-
onkostenvergoedingen die minstens gelijkwaardig lents, restent d'application.
zijn blijven van kracht.
```

### pc124-cao-2014-06-12-travel-costs p-c2ddd8d42ba98806af9fdeb3 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein verplaatsten Pour les ouvriers qui se déplacent en train, le
is het bedrag van de terugbetaling van de reiskosten montant du remboursement des frais de déplace-
opgenomen in barema A. Dit barema bepaalt het ment est repris dans le barème A. Ce barème déter-
wekelijks verschuldigd bedrag per afstand in mine le montant hebdomadaire dû pour la distance
kilometer, zoals vermeld op de treinkaart of op de en kilomètres mentionnée sur la carte-train ou sur le
website van de NMBS. site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du remboursement
bedrag van de terugbetaling van de reiskosten opge- des frais de déplacement est repris dans le barème
nomen in barema B. Dit barema bepaalt het B. Ce barème détermine le montant hebdomadaire
wekelijks verschuldigd bedrag voor de werkelijke dû pour la distance totale réellement parcourue par
totale afstand die per dag wordt afgelegd. jour.
Bij elke wijziging van de tarieven van het spoorweg- A chaque modification des tarifs des chemins de fer,
,
vervoer wordt het bedrag van de terugbetaling van le montant du remboursement des frais de déplace-
de reiskosten vermeld in de barema's A en B aange- ment mentionné dans les barèmes A et B est
past. De nieuwe barema's maken telkens het voor- adapté. Les nouveaux barèmes feront à chaque fois
werp uit van een document dat, na akkoord van de l'objet d'un document qui, après accord des parties
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
″passager″. vergoeding passagier.
```

### pc124-cao-2014-06-12-travel-costs p-dc63660dd74ac4e85b3ad652 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
105 66,00 9,1350 142 83,00 12,3540
106 68,00 9,2220 143 83,00 12,4410
107 68,00 9,3090 144 83,00 12,5280
108 68,00 9,3960 145 83,00 12,6150
109 68,00 9,4830 146 86,00 12,7020
110 68,00 9,5700 147 86,00 12,7890
111 70,00 9,6570 148 86,00 12,8760
112 70,00 9,7440 149 86,00 12,9630
113 70,00 9,8310 150 86,00 13,0500
Afstand Treinkaart Dagbedrag Afstand Treinkaart Dagbedrag
in km per week in km per week
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 7
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
```

### pc124-cao-2014-06-12-travel-costs p-9772399d12572ad1713f5a78 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
totale réelle Montant par totale réelle Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
1 5,00 0,0516* 0,1316 41 24,10 2,1156 5,3956
2 10,00 0,1032* 0,2632 42 24,50 2,1672 5,5272
3 10,00 0,1548* 0,3948 43 25,25 2,2188 5,6588
4 10,00 0,2064* 0,5264 44 26,00 2,2704 5,7904
5 10,00 0,2580* 0,6580 45 26,25 2,3220 5,9220
6 10,00 0,3096* 0,7896 46 26,50 2,3736 6,0536
7 10,45 0,3612* 0,9212 47 27,00 2,4252 6,1852
8 10,90 0,4128* 1,0528 48 27,50 2,4768 6,3168
9 11,30 0,4644* 1,1844 49 27,75 2,5284 6,4484
10 11,70 0,5160 1,3160 50 28,00 2,5800 6,5800
11 12,10 0,5676 1,4476 51 28,50 2,6316 6,7116
12 12,50 0,6192 1,5792 52 29,00 2,6832 6,8432
13 12,85 0,6708 1,7108 53 29,25 2,7348 6,9748
14 13,20 0,7224 1,8424 54 29,50 2,7864 7,1064
15 13,60 0,7740 1,9740 55 30,00 2,8380 7,2380
16 14,00 0,8256 2,1056 56 30,50 2,8896 7,3696
17 14,75 0,8772 2,2372 57 31,00 2,9412 7,5012
18 15,50 0,9288 2,3688 58 31,50 2,9928 7,6328
```

### pc124-cao-2014-06-12-travel-costs p-be2c307eb6d3483f0ed41c93 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
19 15,85 0,9804 2,5004 59 31,50 3,0444 7,7644
20 16,20 1,0320 2,6320 60 31,50 3,3780 7,8960
21 16,60 1,0836 2,7636 61 32,50 3,4343 8,0276
22 17,00 1,1352 2,8952 62 33,50 3,4906 8,1592
23 17,35 1,1868 3,0268 63 33,50 3,5469 8,2908
24 17,70 1,2384 3,1584 64 33,50 3,6032 8,4224
25 18,10 1,2900 3,2900 65 33,50 3,6595 8,5540
26 18,50 1,3416 3,4216 66 33,50 3,7158 8,6856
27 18,85 1,3932 3,5532 67 33,50 3,7721 8,8172
28 19,20 1,4448 3,6848 68 33,50 3,8284 8,9488
29 19,60 1,4964 3,8164 69 34,50 3,8847 9,0804
. 30 20,00 1,5480 3,9480 70 35,50 3,9410 9,2120
31 20,35 1,5996 4,0796 71 35,50 3,9973 9,3436
32 20,70 1,6512 4,2112 72 35,50 4,0536 9,4752
33 21,10 1,7028 4,3428 73 36,25 4,1099 9,6068
34 21,50 1,7544 4,4744 74 37,00 4,1662 9,7384
35 22,25 1,8060 4,6060 75 37,00 4,2225 9,8700
36 23,00 1,8576 4,7376 76 37,00 4,2788 10,0016
37 23,00 1,9092 4,8692 77 38,00 4,3351 10,1332
38 23,00 1,9608 5,0008 78 39,00 4,5474 10,2648
```

### pc124-cao-2014-06-12-travel-costs p-c36141a460258fe6960ebc1a (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
39 23,35 2,0124 5,1324 79 39,00 4,6057 10,3964
40 23,70 2,0640 5,2640 80 39,00 4,6640 10,5280
Afstand dagelijkse mobiliteitsvergoeding Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsing bedrag per dag in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale totale
afstand per Bedrag per afstand per Bedrag per
dag week Passagier Bestuurder dag week Passagier Bestuurder
* niet van toepassing indien de werkelee totale afstand per dag minder dan 10 km bedraagt
* pas d'application si la distance totale réelle par jour est inférieure à 10 km.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dans les frais de déplacement - 8
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.07.2014)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
totale réelle Montant par totale réelle, Montant par
par jour semaine Passager Chauffeur par jour semaine Passager Chauffeur
81 40,00 4,7223 10,6596 121 52,00 7,2963 15,9236
```

### pc124-cao-2014-06-12-travel-costs p-cde4f4cd86750c5c4a783438 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
82 41,00 4,7806 10,7912 122 53,00 7,3566 16,0552
83 41,00 4,8389 10,9228 123 53,00 7,4169 16,1868
84 41,00 4,8972 11,0544 124 53,00 7,4772 16,3184
85 41,00 4,9555 11,1860 125 53,00 7,5375 16,4500
86 41,00 5,0138 11,3176 126 53,00 7,5978 16,5816
87 42,00 5,0721 11,4492 127 53,00 7,6581 16,7132
88 43,00 5,1304 11,5808 128 53,00 7,7184 16,8448
89 43,00 5,1887 11,7124 129 54,00 7,7787 16,9764
90 43,00 5,2470 11,8440 130 55,00 8,3720 17,1080
91 43,00 5,3053 11,9756 131 56,00 8,4364 17,2396
92 43,00 5,3636 12,1072 132 57,00 8,5008 17,3712
93 43,50 5,4219 12,2388 133 57,00 8,5652 17,5028
94 44,00 5,4802 12,3704 134 57,00 8,6296 17,6344
95 44,00 5,5385 12,5020 135 57,00 8,6940 17,7660
96 44,00 5,5968 12,6336 136 57,00 8,7584 17,8976
97 44,75 5,6551 12,7652 137 57,00 8,8228 18,0292
98 45,50 5,7134 12,8968 138 57,00 8,8872 18,1608
99 45,50 5,7717 13,0284 139 58,00 8,9516 18,2924
100 45,50 5,8300 13,1600 140 59,00 9,0160 18,4240
101 45,50 5,8883 13,2916 141 59,00 9,0804 18,5556
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (context by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (cited by lk-93f9a781-c4fd-4afe-a204-10c0b8a4ce01)

```text
Art. 34bis. <Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998> § 1. Jeugdige werknemers mogen geen nachtarbeid verrichten.
Jeugdige werknemers ouder dan zestien jaar mogen evenwel in de bij artikel 26 bedoelde gevallen tot 23 uur worden tewerkgesteld. De werkgever die in toepassing van deze afwijking nachtarbeid doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
De Koning kan, zo nodig en onder de door Hem vast te stellen voorwaarden, toelaten dat er 's nachts wordt gewerkt in bepaalde bedrijfstakken, bedrijven of beroepen voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
De Koning mag deze bevoegdheid enkel uitoefenen voor de jeugdige werknemers ouder dan 16 jaar, tenzij voor een werkzaamheid bedoeld bij hoofdstuk II, afdeling I, onderafdeling 3.
§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
Deze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :
1° arbeid verrichten die wegens de aard niet mag worden onderbroken;
2° arbeid in opeenvolgende ploegen verrichten.
§ 3. Voor jeugdige werknemers en in geval van toepassing van § 1, derde lid, blijft nachtarbeid verboden tussen middernacht en vier uur.
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-1b64a89200ca7adeb71294a9 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 7. Categorie II A Article 7. Catégorie II A
Tot de categorie II A behoren de arbeiders bedoeld in Appartiennent à la catégorie II A, les ouvriers visés à
```

### pc124-cao-2014-06-12-worker-categories p-29428bb129ef0b7681e39688 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 6 die naar het oordeel van de werkgever blijk l'article 6 qui selon l'appréciation de l'employeur ont
geven van een meer dan gemiddelde bekwaamheid. une aptitude supérieure à la moyenne.
In de ondernemingen van marmerbewerking en in de Dans les entreprises de marbrerie et de taille de pier-
ondernemingen waar witte en blauwe steen wordt re bleue et blanche, les ouvriers tels que visés à l'ar-
gehouwen, worden de arbeiders zoals bedoeld in ar- ticle 6 sont considérés comme des ouvriers de la ca-
tikel 6 beschouwd ais arbeiders van de categorie II A. tégorie Il A.
De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de
Vermogen van minder dan 18 ton worden beschouwd moins de 18 tonnes de charge utile sont considérés
ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A.
```

### pc124-cao-2014-06-12-worker-categories p-d88f10bd1a5b74549c3e4950 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 8. Categorie III Article 8. Catégorie III
Tot de categorie III behoren de arbeiders die hun vak Appartiennent à la catégorie III, les ouvriers qui pos-
grondig kennen, welke kennis slechts verworven sèdent la connaissance approfondie d'un métier qui
wordt dankzij een ernstige leertijd in de werkplaats, ne s'acquiert qu'à la faveur d'un apprentissage sé-
op de bouwplaats of in een vakschool, en dit vak se- rieux, soit à l'atelier ou sur un chantier, soit dans une
dert ten minste drie jaar met een normale vaardig- école professionnelle et exercent celui-ci depuis trois
heid en een normaal rendement uitoefenen. ans au moins avec une habileté et un rendement nor-
mal.
Dit driejarig tijdvak kan naar het oordeel van de Cette période de trois ans peut être réduite, selon
werkgever worden verminderd: l'appréciation de l'employeur:
- voor de arbeiders die in het bezit zijn van een - pour les ouvriers porteurs d'un diplôme de fin
einddiploma, uitgereikt door een vakschool; d'études d'une école professionnelle;
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —3
- voor de afbrekers en verwijderaars van asbest of - pour les ouvriers affectés à la démolition et au re-
van asbesthoudende materialen. trait de l'asbeste ou de matériaux contenant de
l'asbeste.
Voor zover aan bovenvermelde eisen is voldaan, Sont notamment exercés par des ouvriers de la caté-
worden onder meer volgende taken en beroepen gorie III, pour autant que soient remplies les condi-
door arbeiders van de categorie Hl uitgeoefend: tions formulées ci-dessus, les fonctions et métiers
suivants:
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-cao-2014-06-12-worker-categories p-2141938c9f7229aa9628aa59 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de
vakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-
opleiding hebben gevolgd): sionnelle de la Construction):
- asfaltgietmachines met doseerinrichting en silos; - asphalt-plants avec prédoseur et silos;
- drukwalsen op ballast banden, motorisch aange- - compacteurs sur pneus à ballaster, automoteurs
dreven of gesleept; ou à tracter;
- dieseldumpers; - dumpers diesel;
- emmergraafmachines op rupsbanden, diesel of - excavateurs à godets sur chenilles, diesel ou
elektrisch; électriques;
- portaalkranen; - grues-portique;
- torenkranen met een minimumcapaciteit van - grues-tour d'une capacité minimum de 50 ton-
50 ton/m; nes/mètre;
- wegenschaafmachines voor koolwaterstofverhar- - machines racleuses pour revêtement hydrocarbo-
dingen; né;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, - motor-scrapers diesel à 2 ou 3 essieux, autochar-
diesel of elektrisch; geurs, diesel-électriques;
- nivelleermachines met dieselmotor; - niveleuses automotrices diesel;
- lepelexcavatoren, grijpers of draglines, op rups- - pelles mécaniques, excavateurs à grappin ou
banden, elektrisch, diesel of dieselelektrisch; draglines, sur chenilles, électriques, diesel ou die-
sel-électrique;
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-cao-2014-06-12-worker-categories p-4e370e14ed6106bd58227574 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- lepelexcavatoren, grijpers of draglines op vracht- - pelles mécaniques, excavateurs à grappin ou
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —5
Y
wagen gemonteerd; clraglines sur châssis-camion;
- hydraulische bediende lepelexcavatoren en graaf- - pelles mécaniques et excavateurs à commande
machines, op rupsbanden of op vrachtwagen ge- hydraulique sur chenilles ou sur châssis-camion;
monteerd;
- grondverplaatsers en dieselladers, op rupsbanden - pelleteuses et chargeurs diesel, sur chenilles ou
of luchtbanden; sur pneus;
- duwtractoren op luchtbanden; - pushers dozers sur pneus;
- dieselwalsrollen (type "driewieler" of "tandem") - rouleaux compresseurs diesel tricycles ou tandem
met gladde loopvlakken, motorisch aangedreven à bandages lisses, vibrants à bandages lisses au-
trilwalsen met gladde loopvlakken; tomoteurs;
- trekkers op rupsbanden uitgerust met hydraulisch - tracteurs sur chenilles équipés avec angledozer
bediende angledozer of bulldozer, diesel, met ou bulldozer à commande hydraulique, diesel, à
handbediende of automatische overbrenging; transmission mécanique ou power shift;
- trilafwerkmachines met effenaar voor beton- - vibro-finisseuses avec correcteur pour routes en
wegen; béton;
- trilafwerkmachines voor koolwaterstofverhardin- vibro-finisseuses pour revêtements hydrocarbo-
gen, met of zonder toevoerband, met of zonder nés, avec et sans tapis d'alimentation, avec et
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-afca372f-c806-48f4-b32d-699b4b24d3fd)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-afca372f-c806-48f4-b32d-699b4b24d3fd; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door 
[... 1826 characters after]
```

### pc124-cao-2005-12-22-working-time p-38e43ef97449a22d00ab782e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de 10 uren per dag.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
;
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
9
' Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties
werkgeversorç van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 9 UREN PER PAG - FLEXIBELE
ARBEIDSWEEK1
2
Collectieve toetredingsovereenkomst van van
de onderneming
```

### pc124-cao-2005-12-22-working-time p-1849c5baf5d6db235754f039 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-54ec1d8e8e9b75c45aece36f (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondernemina:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan detoetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volgende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
1
C A O . van 22 december 2005 - Arbeidstijdorganisatie.
' Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
```

### pc124-cao-2005-12-22-working-time p-cf7c66e1a3dbc376f16d5cdb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-d86577e0f8f7fcf818ce6c9e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
```

### pc124-cao-2005-12-22-working-time p-d9f099b91c976447a678d7f0 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-e2db08d34282da7902190d11 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 5. In toepassing van de sectorale regeling van de flexibele arbeidsweek:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum één bijkomend uur per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door
toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt
toegekend.
```

### pc124-cao-2005-12-22-working-time p-d050abf11ea8d4ea91c1eae8 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
flexibele arbeidsweek in de onderneming kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de onderneming van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-3ba15eca58d433cf80044346 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-54cefeb0979dbce8e3a684c4 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de onderneming gevoegd.
```

### pc124-cao-2005-12-22-working-time p-c9f442b0abdf03a5b4927ceb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)
niet toe te passen tijdens de geldigheidsduur van deze toetredingsovereenkomst;
2. het tewerkstellingspeil in de onderneming te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds
voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf;
4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
bijkomende inlichtingen en bewijsstukken overte maken waardoor het Fonds de
toekenning van de inhaalrust kan controleren.
4
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
b
Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
jaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-a1d4109a1c083e9bbf7cac51 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememinq:
(naam)
(functie)
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
```

### pc124-cao-2005-12-22-working-time p-6b2e66618321392ca760a658 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
' De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
z>
PARITAIR COMITE VOOR HET BOUWBEDRUF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 9
UREN PER DAG - FLEXIBELE ARBEIDSWEEK2
Toetredingsakte van van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
```

### pc124-cao-2005-12-22-working-time p-d9c290d7377fcd5f6a5c021c (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoerinq van de sectorale regeling van de flexibele arbeidsweek
2.1. Ingevoerde regeling
• In toepassing van de sectorale regeling van de flexibele arbeidsweek
mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5
uur worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
maandag tôt vrijdag, ten belope van maximum één bijkomend uur per
dag 5 .
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd doortoekenning van betaalde rustdagen.
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
```

### pc124-cao-2005-12-22-working-time p-66f7e95f05c931c4d4ca0790 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
l CAO. van 22 december 2005 - arbeidstijdorganisatie
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
2.2. Vaststellinq van de période voor het naleven van de gemiddelde wekeliikse
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenning inhaalrust
De rustdagen worden toegekend zodra één of meerdere dagen of perioden
van slecht weer of gebrek aan werk voorkomen die, indien er geen rustdagen
waren geweest, de tijdelijke werkloosheid van de arbeiders waarop de
regeling van toepassing is, zou hebben gerechtvaardigd.
2.4. Betaling van het loon voor de bijkomende uren
```

### pc124-cao-2005-12-22-working-time p-a232d4e72596bde805b2a7f4 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat de inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
van de flexibele arbeidsweek in de ondememing kunnen worden toegepast,
zijn opgenomen in een document dat aan deze akte wordt toegevoegd en
samen met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklaringen
4.1. De ondergetekende bevestigt:
• dat er in de ondememing geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de ondememing werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22 december2005.
4.2. De onderqetekende verbindt zich ertoe:
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### fod-waso-working-time-and-reduction p-88a64ad87b5aa5b35c3e0337 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Principe
De normale grenzen van de arbeidsduur van 8 uren en 40 uren kunnen worden ingekort via verschillende instrumenten. In het algemeen gebeurt deze inkorting via een collectieve arbeidsovereenkomst, gesloten hetzij op het niveau van de sector, hetzij op het niveau van de onderneming. Ze kan echter ook worden gerealiseerd door andere juridische instrumenten, zoals het arbeidsreglement of de individuele arbeidsovereenkomst.
```

### fod-waso-working-time-and-reduction p-de9e5a1463245a42a8635da7 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Arbeidsduurvermindering via collectieve arbeidsovereenkomst
De arbeidsduur kan worden verminderd door:
een sectorale collectieve arbeidsovereenkomst die bij koninklijk besluit algemeen verbindend is verklaard;
een sectorale collectieve arbeidsovereenkomst die niet bij koninklijk besluit algemeen verbindend is verklaard;
of nog een collectieve arbeidsovereenkomst in de onderneming (ondertekend door ten minste één vakbondssecretaris en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen).
De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28). Bijgevolg moet rekening worden gehouden met deze conventionele arbeidsduurgrenzen:
voor de toepassing van de afwijkingen op de maximumgrenzen van de arbeidsduur;
voor de vaststelling van de inhaalrust en voor de berekening van het overloon.
De verkortingen van de arbeidsduur via bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst mogen geen loonsverlaging tot gevolg hebben (Arbeidswet van 16 maart 1971, art. 28, §3). Bijgevolg moeten de uurlonen van de werknemers die per uur worden betaald, aangepast worden: dit is wat men gewoonlijk aanduidt met de term " perequatie van het loon ".
Wanneer de verkorting van de arbeidsduur gebeurt via een sectorale arbeidsovereenkomst die niet algemeen verbindend wordt verklaard of via een collectieve arbeidsovereenkomst in de onderneming, is het behoud van het loon niet wettelijk voorzien.
```

### fod-waso-working-time-and-reduction p-03ae110d663997c6f25dc841 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Arbeidsduurvermindering via andere juridische instrumenten
De arbeidsduurvermindering die plaatsvindt d.m.v. de individuele arbeidsovereenkomst of het arbeidsreglement, heeft in beginsel geen invloed op de toepassing van de bepalingen van de Arbeidswet van 16 maart 1971.
Wanneer de arbeidsduur in de onderneming van 38 uur (zijnde de wekelijkse arbeidsregeling die is vastgelegd bij algemeen verbindend verklaarde CAO) naar 37 uur wordt gebracht ingevolge een aanpassing van het arbeidsreglement, zal de bovengrens van de arbeidsduur op 38 uur blijven voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
Een uitzondering op dit principe betreft de collectieve arbeidsduurvermindering onder 38 uur per week die wordt doorgevoerd via het arbeidsreglement in het kader van Titel IV, Hoofdstuk 7, Onderafdeling 6 van de Programmawet van 24 december 2002 waarin voorzien is in een RSZ-doelgroepvermindering.
Wanneer de verkorting van de arbeidsduur gebeurt via de individuele arbeidsovereenkomst of via een aanpassing van het arbeidsreglement, is het behoud van het loon niet wettelijk voorzien.
In de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, worden 6 rustdagen per jaar als vermindering van de arbeidsduur vastgesteld via koninklijk besluit genomen in uitvoering van artikel 2, zesde lid van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (naast 6 rustdagen per jaar die via sectorale cao worden vastgelegd).
```

### fod-waso-working-time-and-reduction p-7633838c7183bddd99cde9c5 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Inhalen van de overschrijdingen van de normale grenzen van de arbeidsduur
```

### fod-waso-working-time-and-reduction p-ffc76f633abdf02364d7023e (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Principe van inhalen
Elke werknemer die buiten de normale grenzen van de arbeidsduur werd tewerkgesteld in het kader van één of meerdere van bovenvermelde afwijkingen, mag op het einde van de referteperiode niet meer arbeidsuren (of daarmee gelijkgestelde uren) hebben gepresteerd dan het resultaat van de volgende vergelijking:
Aantal weken
in de referteperiode
X
Wekelijkse arbeidsduur
bepaald in de wet of de CAO
=
Maximum aantal arbeidsuren
(of daarmee gelijkgestelde uren)
zijnde, in de loop van één kwartaal, maximum:
13
X
40 uren
=
520 uren
Voor deze berekening worden met arbeidstijd gelijkgesteld:
de rust als gevolg van de toepassing van de regelgeving op de feestdagen (feestdagen, vervangingsdagen en inhaalrustdagen);
de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);
de periodes van schorsing van de uitvoering van de arbeidsovereenkomst voorzien bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### fod-waso-working-time-and-reduction p-45faf50505d414e8c0bd5190 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren).
De referteperiode is in principe een trimester, maar zij kan op ten hoogste één jaar (annualisering van de arbeidsduur) worden gebracht bij koninklijk besluit (art. 26bis) (PDF, 424.6 KB) of bij collectieve arbeidsovereenkomst, evenals bij eenvoudige wijziging van het arbeidsreglement in de ondernemingen die niet genieten van de bepalingen van een koninklijk besluit of een collectieve arbeidsovereenkomst.
Gaat het om een arbeidsregeling met nachtprestaties, dan kan de referteperiode enkel verlengd worden via een koninklijk besluit of een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst (en dus per definitie gesloten in een paritair orgaan).
De overuren gepresteerd ten gevolge van een geval van overmacht, moeten niet worden ingehaald. Hetzelfde geldt voor de vrijwillige overuren.
```

### fod-waso-working-time-and-reduction p-e0d25d476532a1335b17f056 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Het naleven van een interne grens
De mogelijkheid die wordt geboden om de arbeidsduur te spreiden over een referteperiode is niet onbeperkt.
De wetgever heeft willen vermijden dat de werknemers worden verplicht tot het leveren van veel prestaties gedurende lange periodes.
Om het regelmatig toekennen van inhaalrust te waarborgen, werd bepaald dat het aantal gepresteerde uren boven de gemiddelde arbeidsduur, op geen enkel ogenblik van de referteperiode een interne grens mag overschrijden. Deze grens werd vastgelegd op 143 uren.
Met andere woorden de arbeidsduur mag, op welk ogenblik ook, nooit meer bedragen dan:
(Wekelijkse arbeidsduur (40u of CAO) X Aantal weken verstreken in de referteperiode) + 143 uren
In een onderneming waar de arbeidsduur 40 uren bedraagt, mag de arbeidsduur op het einde van de van de 6de week 383 uren niet overschrijden ((40 X 6) + 143).
Deze interne grens mag tijdens eenzelfde referteperiode meermaals worden bereikt. Zij heeft dus niet voor gevolg het aantal uren waarmee de grens van de normale wekelijkse arbeidsduur wordt overschreden te beperken tot 78 uren per referteperiode.
Indien gedurende de referteperiode de grens bereikt is, zullen nieuwe overschrijdingen maar kunnen plaatsvinden nadat inhaalrust zal toegekend zijn.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
De in de betrokken referteperiode gepresteerde overuren die geen recht doen ontstaan op inhaalrust (bv. vrijwillige overuren) worden niet meegerekend in de interne grens.
```

### fod-waso-working-time-and-reduction p-42a58ec7bd8e655b993ef0c0 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Vermindering van de arbeidsduur door toekenning van bijkomende inhaalrustdagen
De arbeidsduur kan worden verminderd op een gelijkwaardige manier, door bijkomende inhaalrustdagen toe te kennen zonder dat de dagelijkse en wekelijkse arbeidsduur effectief wordt verminderd.
Voorbeeld 1: door b.v. 12 inhaalrustdagen per jaar toe te kennen, wordt de wekelijkse arbeidsduur verminderd tot een gemiddelde van 38 uur op jaarbasis, terwijl de dagelijkse en wekelijkse prestaties 8 uur en 40 uur blijven bedragen.
Voorbeeld 2: de sectorale conventionele arbeidsduur, vastgelegd op 38 uur effectief per week, kan in de onderneming worden verminderd tot 37 uur gemiddeld op jaarbasis, door toekenning van 6 extra rustdagen per jaar.
Deze vorm van arbeidsduurvermindering heeft geen invloed op de maximumgrenzen die in aanmerking worden genomen voor de toepassing van de Arbeidswet. Zo blijft de wekelijkse arbeidsduurgrens behouden op 40 uur (in voorbeeld 1) en op 38 uur (in voorbeeld 2). Bijgevolg moeten deze maximumgrenzen van respectievelijk 40 en 38 uur worden in aanmerking genomen voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
In geval van vermindering van de arbeidsduur door toekenning van inhaalrustdagen, is het aangeraden om in de overeenkomst niet alleen de wijze van vastlegging van de inhaalrustdagen te regelen, maar eveneens de toekenningsmodaliteiten daarvan wanneer b.v. de werknemers worden aangeworven of ontslagen in de loop van het jaar… .
Deze vorm van arbeidsduurvermindering kan worden gecombineerd met een effectieve vermindering van de arbeidsprestaties (b.v.: men kan de wekelijkse arbeidsduur verminderen van 38 uur naar 37 uur, door de wekelijkse prestaties op 37u.30 te brengen en 3 inhaalrustdagen toe te kennen).
```

### fod-waso-working-time-and-reduction p-5096c8720dbebb96c8c05841 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
De wettelijke vermindering van de arbeidsduur tot 38 uur
Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven. Het gaat om:
hetzij een gemiddelde wekelijkse arbeidsduur die over een referteperiode moet worden nageleefd door toekenning van compenserende inhaalrustdagen;
hetzij om een effectieve arbeidsduur die iedere week moet worden nageleefd.
Vóór 1 januari 2003 hadden de ondernemingen de mogelijkheid om op deze vermindering tot 38 uur te anticiperen:
hetzij door een sectorale collectieve arbeidsovereenkomst toe te passen;
hetzij door, op het niveau van de onderneming, een collectieve arbeidsovereenkomst te sluiten of, bij gebrek daaraan, het arbeidsreglement aan te passen.
De ondernemingen konden vrij de modaliteiten van deze vermindering bepalen:
hetzij door de arbeidsduur effectief te verminderen tot 38 uur, via een vermindering van de arbeidstijd gedurende één of meerdere dagen van de week (met een perequatie van de uurlonen);
hetzij door extra inhaalrustdagen toe te kennen en de bestaande arbeidsduur te behouden (b.v.: overstappen op een gemiddelde wekelijkse arbeidsduur van 38 uur, met behoud van de effectieve prestaties op 40 uur, via toekenning van 12 inhaalrustdagen).
Voor de ondernemingen die op 1 januari 2003 geen wekelijkse arbeidsduur van 38 uur toepasten, werd de maximale wekelijkse arbeidsduur van rechtswege op 38 uur effectief gebracht.
```

### fod-waso-working-time-and-reduction p-2d59a4bc3b89a2ae4a972a13 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595, lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Invloed op het loon
De wettelijke arbeidsduurvermindering tot 38 uur, of deze nu gerealiseerd werd vóór 1 januari 2003 via een collectieve arbeidsovereenkomst of via het arbeidsreglement, dan wel vanaf deze datum opgedrongen werd ingevolge de subsidiaire regeling, mag geen loonsverlaging tot gevolg hebben.
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### pc124-cao-2005-12-22-working-time p-b153d12455d58d2ada9e42d9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 12. Deze overeenkomst raakt niet aan het Article 12. Cette convention ne porte pas
recht van de bij artikel 1 van deze overeenkomst préjudice au droit qu'ont les entreprises visées à
bedoelde ondernemingen te kiezen voor de l'article 1 e r d'opter pour une application du régime
toepassing van de algemene regeling van de général de la semaine de travail flexible, tel qu'il
flexibele arbeidsweek, zoals georganiseerd door est organisé par les dispositions de l'article 20bis
de bepalingen van artikel 20bis van de arbeidswet de la loi sur le travail du 16 mars 1971.
van 16 maart 1971.
Afdeling 2. Sectorale regeling Section 2. Régime sectoriel
Onderafdeling 1. Principe Sous-section 1. Principe
```

### pc124-cao-2005-12-22-working-time p-6c388900dec589d2c7826aa3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 13. De sectorale regeling van de flexibele Article 13. Le régime sectoriel de la semaine de
arbeidsweek die door deze collectieve arbeids- travail flexible a pour objectifs de réduire le nombre
overeenkomst wordt geregeld, beoogt de de journées de chômage temporaire et de limiter le
vermindering van het aantal dagen tijdelijke werk- recours aux heures supplémentaires, en
loosheid en de beperking van de overuren, door aménageant les horaires de travail sur une base
een flexibele aanpassing van de uurregelingen. flexible.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins
l'application du régime pendant la période d'application de 12 mois visée à l'article 7 de la présente
convention. La durée de validité de la convention d'adhésion peut être fixée de manière à permettre
l'application du régime pendant une deuxième période d'application de 12 mois
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES 9 HEURES PAR
JOUR - SEMAINE DE TRAVAIL FLEXIBLE2
3
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
```

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Téléphone:
Identité de l'employeur4:
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel de la semaine de travail flexible
2.1. Régime applicable
• En application du régime sectoriel de la semaine de travail flexible, la
durée hebdomadaire normale de travail de 40 heures peut être
augmentée à concurrence d'un nombre maximum de 5 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison d'une heure
complémentaire par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'octroi de jours de repos
1
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
•^ C.C.T du 22 décembre 2005 - organisation du temps de travail.
```

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
' Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire
' C.-à-d. une heure de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
rémunères.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Les jours de repos sont octroyés dès que surviennent une journée ou une
période d'intempéries ou de manque de travail qui, à défaut de repos, auraient
justifié la mise en chômage temporaire des ouvriers concernés par
l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures
```

### labour-act-1971 p-8cbac2e29f3698bfaeef673f (cited by lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
§ 7. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten gelden als arbeidsduur voor de berekening van de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus.
§ 8. De grenzen vastgesteld in paragraaf 3, 4° en 5°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
De toepassing van artikel 25bis is enkel toegelaten in de weken waarin een overschrijding van de normale wekelijkse arbeidsduur is voorzien in toepassing van dit artikel.
§ 9. Het verzoek van de werknemer bedoeld in paragraaf 1, eerste lid, kan geen aanleiding geven tot een nadelige behandeling vanwege de werkgever.
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in paragraaf 1, eerste lid, behalve om redenen die vreemd zijn aan dit verzoek.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 6, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-b58b64eeb717814fbde42e44 (context by lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3)

```text
Art. 21. <W 1989-12-22/31, art. 189, 006; Inwerkingtreding : 09-01-1990> De duur van elke werkperiode mag niet korter zijn dan drie uren. Deze duur kan gewijzigd worden door de Koning of door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Onverminderd de bepalingen van het eerste lid, kan de Koning voorwaarden stellen aan de verdeling van prestaties in verschillende werkperiodes tijdens eenzelfde dag.
```

### pc124-cao-2005-12-22-working-time p-d874513d79c7468c0ea331da (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
complémentaires est payée au moment de l'octroi des jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel de la semaine de travail flexible sont mentionnés dans un
document annexé au présent acte d'adhésion, l'ensemble étant joint au
règlement de travail de l'entreprise.
Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4. Déclarations de l'employeur
4.1. Le soussigné atteste :
• qu'il n'y a pas de délégation syndicale dans l'entreprise;
• que la procédure de consultation des ouvriers de l'entreprise a été
appliquée conformément aux dispositions de l'article 42 de la convention
collective de travail du 22 décembre 2005.
4.2. Le soussigné s'engage:
• à appliquer le régime sectoriel de la semaine de travail flexible
conformément aux dispositions de la convention collective de travail
applicable en la matière 8;
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-f7267aaa-4d51-433a-84a9-945468ee851d)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

