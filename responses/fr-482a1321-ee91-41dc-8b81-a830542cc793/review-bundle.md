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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 153e4afd772a4c1117a753538559f6093e582ea9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 153e4afd772a4c1117a753538559f6093e582ea9"
 }
]
```

## lk-1891e170-3cc5-4cf2-aa63-01e51e556138

- inputSha256: `73213289556cf3fe8e509ff968ff9d6f0e6113613157c2bdd1ead9bc7a2329ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-51a84a939bb93ef0be6dd53e (context), flemish-vlarem-ii-1995/p-e3e2f212336cc5af7e07b22e (cited), flemish-vlarem-ii-1995/p-d19519476fa43ea7b7859d92 (context), flemish-vlarem-ii-1995/p-3242571d3cdc4d56eee8bb10 (cited), flemish-vlarem-ii-1995/p-e69e5ce90cac69c18c5c68d3 (cited), flemish-vlarem-ii-1995/p-6443a96caf29a84e5a5ab3f1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dc8d2cb94192ad6fa5cd1400 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f04d32729cf3b375c9e2131 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-dccb79e114de04d02ebf69f3 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8740f1bba1a8ecca87753a48 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-24292b5f03511cb97089a07d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9b3fbbe5cbf3bdf1f9459557 (context), flemish-vlarem-ii-1995/p-18903fae03549973a4549dcc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-75b742d702744a8bbb7efa57 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1891e170-3cc5-4cf2-aa63-01e51e556138","kind":"exception","title":"VLAREM II, art. 5.2.4.1.9, § 5: a landfill for non-hazardous waste may accept building material containing asbestos and other suitable asbestos waste without tests, under conditions for the waste and for the landfill","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :\n1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;\n2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;\n2° ze moeten voldoen aan de relevante aanvaardingscriteria;\n3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;\n4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;\n5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e3e2f212336cc5af7e07b22e","versionStart":"2019-10-01","quote":"6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;\n7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e69e5ce90cac69c18c5c68d3","versionStart":"2019-10-01","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f04d32729cf3b375c9e2131","versionStart":"2017-02-23","quote":"§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :\n1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f04d32729cf3b375c9e2131","versionStart":"2017-02-23","quote":"2° vloeibare afvalstoffen of afvalstoffen met onvoldoende draagkracht"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f04d32729cf3b375c9e2131","versionStart":"2017-02-23","quote":"3° afvalstoffen die onder de op de stortplaats heersende omstandigheden ontplofbaar, corrosief, oxiderend, licht ontvlambaar of ontvlambaar zijn"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-24292b5f03511cb97089a07d","versionStart":"2019-10-01","quote":"§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3242571d3cdc4d56eee8bb10","versionStart":"2019-10-01","quote":"ART. 5.2.4.1.9. (vanaf 2019-10-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-dc8d2cb94192ad6fa5cd1400","versionStart":"2017-02-23","quote":"ART. 5.2.4.1.2. (vanaf 2017-02-23)"}],"actor":{"text":"The operator of a landfill for non-hazardous waste that receives building material containing asbestos and other suitable asbestos waste.","evidenceIds":["e1","e2"]},"action":{"text":"May have that waste deposited without tests, if both the conditions for the waste and the requirements for the landfill are met.","evidenceIds":["e1","e3","e2"]},"conditions":[{"text":"All three conditions for the waste: it is stable, non-reactive hazardous waste whose leaching behaviour is equivalent to that of the acceptance criteria for landfills for non-hazardous waste; it meets the relevant acceptance criteria; and it is not deposited in cells meant for biodegradable non-hazardous waste.","evidenceIds":["e3"]},{"text":"The waste contains no hazardous substances other than bound asbestos, including asbestos fibres bound by a binding agent or packed in plastic.","evidenceIds":["e2"]},{"text":"The landfill accepts only building material containing asbestos and other suitable asbestos waste. A separate cell of a landfill for non-hazardous waste is also allowed if that cell is sufficiently isolated.","evidenceIds":["e2"]},{"text":"To prevent fibres from spreading, the deposit area is covered with suitable material every day and before each compaction, and is sprinkled regularly if the waste is not packed. The landfill or cell is finally covered completely. No work that can release fibres, such as drilling holes, is done on it.","evidenceIds":["e4"]},{"text":"After closure a plan of the site is kept that shows that asbestos waste was deposited, and suitable measures limit the possible use of the site so that people do not come into contact with the waste.","evidenceIds":["e5"]},{"text":"§ 1 lets a category 2 landfill of subheading 2.3.6, b).6), accept hazardous waste that meets this article only as far as the environmental permit for the operation expressly provides for it, and only without prejudice to art. 5.2.4.1.2, § 1.","evidenceIds":["e6"]}],"exceptions":[{"text":"Waste that art. 5.2.4.1.2, § 1, bars from every landfill stays barred. That list includes waste under a landfill ban of the decree of 23 December 2011 or its implementing decrees, waste with insufficient bearing capacity, and waste that is explosive, corrosive, oxidising or flammable under landfill conditions.","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"The article version applies from 1 October 2019 and is still shown in the archived copy of the Codex of 13 December 2026.","evidenceIds":["e1","e10"]}],"limitations":["Read from the archived Codex text of VLAREM II, version marked as in force from 1 October 2019. The archived copy of 13 December 2026 shows the same article version. The authentic Gazette text was not read.","A rule on what a landfill may accept and how its operator runs it. It gives a contractor no right to have the waste accepted, and it sets no rule on removal, packing or transport by the contractor.","Whether a landfill ban of the decree of 23 December 2011 or its implementing decrees covers a particular asbestos waste was not checked and stays UNKNOWN.","The relevant acceptance criteria themselves are not stated here. § 5 repeats art. 6, c), iii), of Directive 1999/31/EC, which was not read.","Split on 29 December 2026 from lk-19502389-9964-4096-aa79-87a759e5f83c; this record states only the route of § 5, to a landfill for non-hazardous waste without tests.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-19502389-9964-4096-aa79-87a759e5f83c","evidenceIds":["e1"],"note":"Atomic successor: the route of § 5, to a landfill for non-hazardous waste without tests."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e11","e12"],"note":"Start of the version of art. 5.2.4.1.9 of VLAREM II (with §§ 1 and 5) printed in the archived Codex text. Art. 5.2.4.1.2, quoted for the general landfill bans, is older: its version starts on 23 February 2017. An earlier version of art. 5.2.4.1.9 may have applied before 1 October 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date for this article version, and the copy of 13 December 2026 still shows it; later amendments not checked.","evidenceIds":["e10"]},"verifiedOn":"2026-12-31"}}
```

## lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa

- inputSha256: `cd0d6eeb3dca11f54959a7e7ccee5cf37aa2c0b361a84a8deb3de46e9a831952`
- dependencyDigests: `{}`
- passages: unemployment-ministerial-decree-1991/p-79fbb6cae8f41be62f15a669 (context), unemployment-ministerial-decree-1991/p-dae12658753ef3822b16ec9b (cited), unemployment-ministerial-decree-1991/p-3dab4a68efc9e4d5fc654a94 (cited), unemployment-royal-decree-1991/p-9d91d213d99ae2c6d64ed6fe (context), unemployment-royal-decree-1991/p-305e02c08e7859900753da55 (cited), unemployment-royal-decree-1991/p-03dbadce8be447883e897db5 (cited), unemployment-royal-decree-1991/p-a6693f2deeef8759c1b2279f (cited), unemployment-royal-decree-1991/p-ad824186f22202cae0ad4d51 (context), unemployment-royal-decree-1991/p-91ca336f898d1309dc37b3c6 (cited), unemployment-royal-decree-1991/p-145af015f50c2b846f46d071 (cited), programme-act-2025-07-18/p-ebe24ebf3805e4c83facc77c (context), programme-act-2025-07-18/p-e0248fbfe8e85f927a8679e2 (cited), programme-act-2025-07-18/p-13b57b28b333082b4f6a0453 (cited), programme-act-2025-07-18/p-6345d95e8a5b729bbece2fc0 (context), programme-act-2025-07-18/p-bcefec435d2d09b2eda84faa (cited), programme-act-2025-07-18/p-e0ed59383bf658213a657120 (context), unemployment-ministerial-decree-1991/p-524d9f3122d515ed434371a8 (context), unemployment-royal-decree-1991/p-cc1579940108b1871925fa79 (context), unemployment-royal-decree-1991/p-fc3a9502768c8b100693f879 (context), programme-act-2025-07-18/p-30cb69966f4b709c4988641b (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (cited), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa","kind":"definition","title":"Unemployment: frost days compensated by the construction subsistence fund count towards the \"sufficient professional past\" of art. 114, § 2, of the royal decree of 25 November 1991, not towards the monthly extension of art. 114, § 1 (ministerial decree of 26 November 1991, art. 70, § 2, 7°)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"§ 2. Voor de toepassing van artikel 114, § 2, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden:"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-305e02c08e7859900753da55","quote":"2° de werknemer die, op het ogenblik van de uitkeringsaanvraag, waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden bewijst;"},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"7° de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;"},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"De dagen bedoeld in het eerste lid, 3° tot 10° worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-305e02c08e7859900753da55","quote":"§ 2. In afwijking van paragraaf 1, wordt het recht op uitkeringen voor de volgende werknemers niet in de tijd beperkt:"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-305e02c08e7859900753da55","quote":"Voor de toepassing van het eerste lid, 2°, wordt de werknemer geacht een voldoende beroepsverleden te bewijzen wanneer hij minstens 31 jaar beroepsverleden bewijst, berekend overeenkomstig artikel 119, 3°."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"1° voor de werknemer die op het ogenblik van de uitkeringsaanvraag waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, een voldoende beroepsverleden bewijst in de zin van paragraaf 2, tweede en derde lid, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d);"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"Voor de toepassing van artikel 114, § 1, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden als loontrekkende:\n1° de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;\n2° de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-305e02c08e7859900753da55","quote":"Het recht op uitkeringen gedurende twaalf maanden wordt uitgebreid met één maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of, indien het gaat om een toelating in toepassing van artikel 33, 104 halve arbeidsdagen of gelijkgestelde dagen."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"10° de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27, 2°, a), werd toegekend."},{"id":"e11","sourceId":"programme-act-2025-07-18","passageId":"p-e0248fbfe8e85f927a8679e2","quote":"§ 1. De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030."},{"id":"e12","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"§ 2. In afwijking van paragraaf 1, behoudt de werknemer die op 30 juni 2025 de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden heeft, bepaald overeenkomstig artikel 214, het recht op uitkeringen, zonder dat de beperking in de tijd bedoeld in artikel 114, § 1, van het voormelde koninklijk besluit van 25 november 1991 vanaf 1 maart 2026 van toepassing is."},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-13b57b28b333082b4f6a0453","quote":"§ 4. De paragrafen 1 tot 3 zijn niet meer van toepassing indien"},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-bcefec435d2d09b2eda84faa","quote":"Art. 214. Voor de toepassing van de artikelen 212 en 213 wordt het beroepsverleden berekend volgens de bepalingen van dit artikel."},{"id":"e15","sourceId":"programme-act-2025-07-18","passageId":"p-bcefec435d2d09b2eda84faa","quote":"Voor de toepassing van het tweede lid wordt het beroepsverleden berekend overeenkomstig artikel 124, 3°, zoals van toepassing vóór 1 maart 2026"},{"id":"e16","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3dab4a68efc9e4d5fc654a94","quote":"(1)<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-305e02c08e7859900753da55","quote":"Het vereiste aantal jaren beroepsverleden bedoeld in het eerste lid, 2°, en het tweede lid, wordt verhoogd tot:\n1° 32 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2027;\n2° 33 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2028;\n3° 34 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2029;"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-03dbadce8be447883e897db5","quote":"4° 35 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld vanaf 2030."},{"id":"e19","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"1° het bekomen aantal arbeids- en gelijkgestelde dagen in de zin van paragraaf 2, gedeeld door 312, geeft het aantal jaren beroepsverleden als loontrekkende. Indien de rest 156 of meer bedraagt, wordt het aantal jaren beroepsverleden met één eenheid verhoogd. Een rest van minder dan 156 komt niet in aanmerking;"},{"id":"e20","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3dab4a68efc9e4d5fc654a94","quote":"§ 4. Voor de toepassing van dit artikel op de uitkeringsgerechtigde vrijwillig deeltijdse werknemer, worden halve arbeidsdagen als arbeidsdagen aanzien, zonder meer dan 312 arbeidsdagen per jaar in rekening te mogen brengen."},{"id":"e21","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-dae12658753ef3822b16ec9b","quote":"§ 3. De dagen bedoeld in paragrafen 1 en 2, worden met alle rechtsmiddelen bewezen."},{"id":"e22","sourceId":"unemployment-royal-decree-1991","passageId":"p-a6693f2deeef8759c1b2279f","quote":"(1)<W 2025-07-18/06, art. 169, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e23","sourceId":"unemployment-royal-decree-1991","passageId":"p-145af015f50c2b846f46d071","quote":"(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e24","sourceId":"programme-act-2025-07-18","passageId":"p-3c5cee74ff3fcd54e58f86b9","quote":"Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.\nIn afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026."}],"actor":{"text":"The article names no addressee. It defines the professional past that a worker proves in an application for unemployment benefit; it places no duty on an employer.","evidenceIds":["e1","e2"]},"action":{"text":"Counts as professional past, for art. 114, § 2, second paragraph, of the royal decree, the days not worked because of frost that were compensated by the subsistence fund for construction workers (\"Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf\").","evidenceIds":["e1","e3"]},"conditions":[{"text":"The frost days were compensated by that fund. A stoppage because of frost is not enough.","evidenceIds":["e3"]},{"text":"The days count to the same extent, and are calculated in the same way, as the working days that precede them.","evidenceIds":["e4"]},{"text":"The definition matters for the test of a sufficient professional past at the benefit application. A worker who is then 55 or older and passes the test has a right to benefits without a time limit (art. 114, § 2, first paragraph, 2°). Under art. 114, § 4, 1°, the same test, without the age of 55, decides the daily amount in the second benefit period.","evidenceIds":["e5","e2","e6","e7"]}],"exceptions":[{"text":"For the extension of the benefit by one month per 104 days (art. 114, § 1, second paragraph), art. 70, § 1, counts only working days and equated days under arts. 37 and 38 of the royal decree. It does not list the frost days of § 2, 7°. A day for which a temporary unemployment benefit was granted is an equated day under art. 38, § 1, 10°, and can count there on that ground.","evidenceIds":["e8","e9","e10"]},{"text":"Workers admitted to benefits before 1 March 2026 who still qualify fall under the transitional rules of art. 212 of the Programme Act of 18 July 2025, until § 4 ends them. Art. 214 has its own calculation of the professional past for those rules; for the number of years required under art. 212, §§ 2 and 3, it refers to the rules as they applied before 1 March 2026.","evidenceIds":["e11","e12","e13","e14","e15"]}],"timing":[{"text":"Art. 70 was replaced by art. 203 of the Programme Act of 18 July 2025, in force from 1 March 2026.","evidenceIds":["e16"]}],"quantities":[{"text":"Required professional past: at least 31 years; 32 years if admissibility is established in 2027, 33 in 2028, 34 in 2029 and 35 from 2030.","evidenceIds":["e6","e17","e18"]},{"text":"The days of § 2 are divided by 312 to give years. A remainder of 156 or more adds one year; a smaller remainder does not count (art. 70, § 3).","evidenceIds":["e19"]},{"text":"For a voluntary part-time worker entitled to benefits, half working days count as working days, up to 312 per year (art. 70, § 4).","evidenceIds":["e20"]},{"text":"Rule of evidence, not a condition: the days of §§ 1 and 2 may be proven by all legal means (art. 70, § 3).","evidenceIds":["e21"]}],"limitations":["Read from the archived Justel consolidations of the ministerial decree of 26 November 1991 (text updated to 23 October 2026), the royal decree of 25 November 1991 and the Programme Act of 18 July 2025. The authentic Gazette texts were not read.","The archived PC 124 agreements of 5 February 2026 provide for frost allowances paid by Constructiv. Whether those allowances are the compensation meant by art. 70, § 2, 7°, stays UNKNOWN.","The calculation rules that applied before 1 March 2026 were not read, so whether frost days count under art. 214 of the Programme Act stays UNKNOWN.","The Constitutional Court annulled art. 212, § 1, second paragraph, 4° to 6°, of the Programme Act in part (judgment 96/2026 of 10 September 2026, noted in the archived text). The judgment itself was not read.","The benefit authority decides on the professional past. The internal weather-stoppage records of Flie are not official proof and must not be presented as such, and Flie must not calculate benefits.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e16","e22","e23","e24"],"note":"Art. 70 of the ministerial decree of 26 November 1991 was replaced by art. 203 of the Programme Act of 18 July 2025, and arts. 38 and 114 of the royal decree of 25 November 1991 have their present wording from arts. 108 and 169 of that Act, all from 1 March 2026 (art. 207 of the Act). The transitional rules of arts. 212 and 214 already apply from 1 July 2025. Other rules on the professional past applied before 1 March 2026. The required number of years rises from 31 to 32 for admissibility established in 2027, as the record says; that does not change the rule on frost days."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts, which are updated to 23 October 2026 (ministerial decree) and 14 October 2026 (royal decree); later amendments not checked."},"verifiedOn":"2026-12-31"}}
```

## lk-7a540b78-0841-412c-868b-6131b7c4fa19

- inputSha256: `a145ad329fa23bcf06f7289e05ad7d292123677cc7afd9b9ae21b445b1727c98`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (cited), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), rsz-royal-decree-1969/p-c3838846774bf0249ff59135 (context), rsz-royal-decree-1969/p-8995a7bce270b7d6df18d9f5 (cited), rsz-royal-decree-1969/p-aa6341f32d1482045762955d (context), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a540b78-0841-412c-868b-6131b7c4fa19","kind":"obligation","title":"Dimona for occasional workers in the hotel sector: start and end time, or only the start time for a day block; an agency also states the user's enterprise number and joint committee (royal decree of 5 November 2002, art. 5bis, § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;\n2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-8995a7bce270b7d6df18d9f5","quote":"Een werknemer die wordt tewerkgesteld bij een werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het Hotelbedrijf wordt, voor de toepassing van dit artikel, beschouwd als een gelegenheidswerknemer indien de werkgever en de werknemer een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk sluiten van maximaal 2 opeenvolgende dagen."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden."},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"<KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>"},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"Een dagblok stemt overeen met prestaties van 6 uur en meer."},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-8995a7bce270b7d6df18d9f5","quote":"(1)<Hersteld bij KB 2013-11-12/06, art. 4, 162; Inwerkingtreding : 01-10-2013>"}],"actor":{"text":"An employer under the joint committee for the hotel sector, or under the joint committee for agency work if the user is under the joint committee for the hotel sector, for the occasional workers within the meaning of art. 31ter of the royal decree of 28 November 1969 whom it employs.","evidenceIds":["e1"]},"action":{"text":"Declares per day, at the same time as the data of art. 4, either the start time and the end time of the work, or only the start time in the case of a day block.","evidenceIds":["e1"]},"conditions":[{"text":"The worker is an occasional worker only if employer and worker conclude a contract for a fixed term or for clearly defined work of at most two consecutive days (art. 31ter, first paragraph).","evidenceIds":["e2"]},{"text":"An agency that employs occasional workers with a hotel-sector user must also state the enterprise number and the joint committee of the user.","evidenceIds":["e3"]}],"exceptions":[{"text":"For a temporary-work agency with a hotel-sector user, art. 6, § 1, 6°, of the same decree also asks per day for both the start time and the end time of an occasional worker, without mentioning a day block. It dates from 1 July 2006 and the present art. 5bis, § 3, from 1 October 2013. Which of the two prevails for a day block is not stated and stays UNKNOWN, so an agency cannot rely on this record to leave out the end time.","evidenceIds":["e4","e5","e1","e6"]},{"text":"The King may extend or restrict art. 5bis to occasional workers and their employers in sectors that he specifies, only by a decree deliberated in the Council of Ministers (§ 4).","evidenceIds":["e7"]}],"timing":[{"text":"Per day, together with the data of art. 4. Art. 5bis applies from 1 July 2007; the present § 3 applies from 1 October 2013.","evidenceIds":["e1","e8","e6"]}],"quantities":[{"text":"A day block corresponds to work of 6 hours and more.","evidenceIds":["e9"]}],"limitations":["Read from the Justel consolidated text of the royal decree of 5 November 2002 in the archive copy of December 2026. Whether the King used the power of § 4 stays UNKNOWN. The instructions and the technical specifications of the National Social Security Office for Dimona were not read.","Construction (PC 124) is not among the sectors named in the article, so it places no duty on a PC 124 employer for its own construction workers. Never report a Dimona as accepted without the positive confirmation of the institution.","The day block is a form of declaration. How contributions are calculated on it and the limits of 50 and 200 days (art. 31ter) are not stated here. Art. 31ter, fourth paragraph, makes an employer under the joint committee for the hotel sector that does not declare start and end time keep a working-time register that lists the occasional workers.","Art. 6, § 1, is stated in lk-314efe34-7305-40a1-a776-a3e3875e9034. No instruction of the National Social Security Office on how arts. 5bis, § 3, and 6, § 1, 6°, apply together is archived.","Other rules complete this duty: the data are sent at the latest when the worker starts (art. 8, lk-fec6f464-94fa-46a3-8f54-d68ac4831b5a), and arts. 9ter and 9quinquies govern changes to the declared end time (lk-c488298d-5570-48e2-bc30-45b080afd54f and lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f).","Split on 29 December 2026 from lk-1533ed81-cab7-43d6-82eb-049ba1443ba9; this record states only the hotel-sector data under art. 5bis, § 3, with the day block and the data on the user.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1533ed81-cab7-43d6-82eb-049ba1443ba9","evidenceIds":["e1"],"note":"Atomic successor: the hotel-sector data under art. 5bis, § 3, with the day block and the data on the user."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e10","e7","e6","e5","e11"],"note":"Latest start among the parts stated: art. 5bis, § 4, of the royal decree of 5 November 2002 (Dimona), the power of the King to extend or restrict the article, was added from 1 April 2019. For the declaration itself the date is later than strictly necessary: the present art. 5bis, § 3, and the definition in art. 31ter, first paragraph, of the royal decree of 28 November 1969 both apply from 1 October 2013, and art. 6, § 1, 6°, from 1 July 2006."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text of the royal decree, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-31"}}
```

## lk-937c97f3-e841-4a4e-b3d9-45da22573db5

- inputSha256: `38238103d0d5e2c29a780e9c7d6fc177d7291577f9350b765da05d1a10934cc4`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-cdc7f3fe174462c882a20fe2 (context), unemployment-royal-decree-1991/p-d5d20e298a9c061b50dbb221 (cited), unemployment-royal-decree-1991/p-abf31dfe7c79a4653075c4cb (context), unemployment-ministerial-decree-1991/p-bd2499c88bd94b78f54ae8fa (cited), unemployment-ministerial-decree-1991/p-873a4c4b5be6bfdd6850d57d (cited), unemployment-ministerial-decree-1991/p-1137812c133c4985a47ec933 (context), unemployment-ministerial-decree-1991/p-91537b0c9ea4840a3a94b598 (context), unemployment-ministerial-decree-1991/p-eebc9c938a0b9b75f145e49d (cited), unemployment-ministerial-decree-1991/p-50dcfb9b071738ec5421f4fe (context), unemployment-royal-decree-1991/p-44faf1e9410006f5b021f06d (context), unemployment-royal-decree-1991/p-09073563713e41f1113ce950 (cited), unemployment-royal-decree-1991/p-99cb6f76546bb550f447f382 (context), unemployment-ministerial-decree-1991/p-77ad4d0ba566a69524b338fa (context), unemployment-ministerial-decree-1991/p-71afdcd8107556b947b27397 (cited), unemployment-royal-decree-1991/p-88b90f2f5689cc6d2c018766 (context), unemployment-royal-decree-1991/p-c7806dc2c2ce4e8daa6f9909 (cited), unemployment-royal-decree-1991/p-48425f3c91e5634f2631bb8e (cited), unemployment-royal-decree-1991/p-76a8d427dfa981d23dab5dbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-937c97f3-e841-4a4e-b3d9-45da22573db5","kind":"definition","title":"Unemployment benefit basis: for a voluntary part-time worker the average daily wage is the average hourly wage multiplied by S/6 (ministerial decree of 26 November 1991, art. 67, § 2)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-d5d20e298a9c061b50dbb221","quote":"2° de berekeningswijze van het gemiddeld dagloon"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"§ 2. In afwijking van § 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk)."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-eebc9c938a0b9b75f145e49d","quote":"15° de factor \" S \" : de (...) gemiddelde wekelijkse arbeidsduur, zoals bepaald in artikel 99, 2°, van het koninklijk besluit."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"(2° S : de gemiddelde wekelijkse arbeidsduur van de maatpersoon, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur)"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"Art. 65. § 1. Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever)."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"§ 2. (Bij gebrek aan loon in de zin van § 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon.)"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus."},{"id":"e9","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"(Voor de toepassing van deze afdeling wordt onder gemiddeld dagloon begrepen, het gemiddeld dagloon zoals bedoeld in het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip \" gemiddeld dagloon \" wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht. Er wordt enkel rekening gehouden met bedragen of voordelen waarop inhoudingen voor de sociale zekerheid, sector werkloosheid, verschuldigd zijn.)"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"Het gemiddeld dagloon van de werknemer wordt in aanmerking genomen ten belope van één van de navermelde grensbedragen"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"<MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>"},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-48425f3c91e5634f2631bb8e","quote":"(10)<W 2025-07-18/06, art. 167, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"<KB 2001-06-10/60, art. 68, 097; Inwerkingtreding : 01-01-2003>"},{"id":"e15","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>"}],"actor":{"text":"The article names no addressee. It defines a calculation basis for unemployment benefits, set by the minister under art. 119, 2°, of the royal decree of 25 November 1991. It places no duty on an employer.","evidenceIds":["e1"]},"action":{"text":"The average daily wage of a voluntary part-time worker is the average hourly wage multiplied by S/6. The average hourly wage is the wage received for the work cycle, without the wage for overtime under art. 29 of the Labour Act of 16 March 1971, divided by the number of paid hours, without the hours that correspond to that overtime wage.","evidenceIds":["e2","e3"]},"conditions":[{"text":"S is, by reference in art. 1, 15°, of the ministerial decree to art. 99, 2°, of the royal decree, the average weekly working time of the reference person (\"maatpersoon\") plus the paid hours of compensatory rest under a scheme that reduces working time.","evidenceIds":["e4","e5"]},{"text":"This rule derogates from the formulas of § 1.","evidenceIds":["e2"]},{"text":"Which wage counts: for a fully unemployed worker the average daily wage to which the worker was normally entitled at the end of the most recent uninterrupted period of at least four weeks with the same employer (art. 65, § 1), and the reference wage of art. 5 if there is no such wage or it is lower (art. 65, § 2). For a temporarily unemployed worker it is the average daily wage for the current work cycle, except in the cases for which art. 66, second paragraph, takes the wage of art. 65.","evidenceIds":["e6","e7","e8","e9"]},{"text":"The royal decree counts only amounts on which contributions for social security, unemployment sector, are due, and counts the average daily wage only up to the maximum amounts of art. 111.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The exclusion of overtime stands in the text since 1 January 2003 (ministerial decree of 10 January 2003, art. 7).","evidenceIds":["e12"]}],"quantities":[{"text":"Factor S/6.","evidenceIds":["e2"]}],"limitations":["Who counts as a voluntary part-time worker is set elsewhere in the royal decree and is not stated here.","Read from the archived Justel consolidation of the ministerial decree of 26 November 1991 (text updated to 23 October 2026) and of the royal decree of 25 November 1991. The consolidation gives no version dates per article. The authentic Gazette texts were not read.","Art. 111 of the royal decree refers for the average daily wage to the royal decree of 10 June 2001 on the uniform concept of average daily wage. That decree is not archived, so how it relates to art. 67 of the ministerial decree stays UNKNOWN.","The benefit authority determines the benefit. Hourly wage, weekly hours and overtime data from payroll can support it, but Flie must not calculate official benefits.","Split on 30 December 2026 from lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4; this record states only the average daily and hourly wage of a voluntary part-time worker (art. 67, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4","evidenceIds":["e2"],"note":"Atomic successor: the average daily and hourly wage of a voluntary part-time worker (art. 67, § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e13","e11","e12","e14","e15"],"note":"Latest start among the parts stated: the maximum amounts of art. 111 of the royal decree of 25 November 1991, to which the record refers, have their present structure from 1 March 2026 (art. 167 of the Programme Act of 18 July 2025). For the calculation itself the date is later than strictly necessary: art. 67, § 2, of the ministerial decree of 26 November 1991 has its present wording, like the factor S, from 1 January 2003, and art. 66 from 1 July 2013. Before 1 March 2026 the same calculation applied with other maximum amounts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts, which are updated to 23 October 2026 (ministerial decree) and 14 October 2026 (royal decree); later amendments not checked."},"verifiedOn":"2026-12-31"}}
```

## lk-b6d9ee0b-f63f-439e-898a-57c7c49076de

- inputSha256: `45ba799864a2618fccf1ac1956f3bb18e7de249aaace42f88b8cd7f6ddbbf7b2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-3d4d6f00f2d4af3a781604aa (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1812ee0b3d57ba8b038de841 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7375897aaff8b15b7cebdf39 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a2765a1fd09c38d6c50130b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e07083c122ce08a951e49c8b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f5d8e3da607c1b7aa02d0740 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b3baec7ac5ac4e19fad4614 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-859acd5d98c8f3ac85f9f1be (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3bc22f2cd183e292fcbf83b3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bc55cf5c65e2b0c59be4cedf (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c1df3e74eae1355ec5fdc61 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fd93bcee6c371474c714f946 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-dffde2ef1225cdc00b7a3de4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3bb15fa879f5f8c67804c15e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-17cf42dd3bf93ad30592b222 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-74a27d9d46563458b224dda1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6dbc0735765cb904efd3772a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6a4b54a66d9e265033677127 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d61bf950d32e1e584cb2b8be (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b941a2d4822eb027685c83ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-91ed91276f3e9445e55e6270 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6d9ee0b-f63f-439e-898a-57c7c49076de","kind":"threshold","title":"VLAREM II, annex 2.5.1 with arts. 2.5.1.1 and 2.5.1.2: ambient-air quality standards for asbestos fibres (limit value 1,000 fibres/m3 as an annual average outside protection zones, 500 fibres/m3 inside them)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1812ee0b3d57ba8b038de841","quote":"§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-7375897aaff8b15b7cebdf39","quote":"§ 2. De in dit deel opgenomen beleidstaken hebben betrekking op een aantal van de taken die de overheid moet waarnemen om de gestelde kwaliteitsnormen te handhaven of te realiseren"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f5d8e3da607c1b7aa02d0740","versionStart":"2026-12-11","quote":"§ 1. Als milieukwaliteitsnormen voor de lucht gelden de normen, opgenomen in bijlage 2.5.1 en 2.5.3."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3bc22f2cd183e292fcbf83b3","versionStart":"2019-10-01","quote":"BIJLAGE 2.5.1. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3bc22f2cd183e292fcbf83b3","versionStart":"2019-10-01","quote":"parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3bc22f2cd183e292fcbf83b3","versionStart":"2019-10-01","quote":"Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-fd93bcee6c371474c714f946","versionStart":"2026-12-11","quote":"§ 4. De in bijlage 2.5.1. en 2.5.2. vermelde grens- en richtwaarden zijn van toepassing in alle gebieden, andere dan beschermingszones."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3bc22f2cd183e292fcbf83b3","versionStart":"2019-10-01","quote":"De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3bc22f2cd183e292fcbf83b3","versionStart":"2019-10-01","quote":"De vermelde richt- en grenswaarden dienen in voorkomend geval omgerekend voor toepassing van de aangewende meet- en analysemethode."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-17cf42dd3bf93ad30592b222","versionStart":"2014-10-04","quote":"§ 2. In de beschermingszones gelden als grenswaarden de richtwaarden vermeld in de bijlagen 2.5.1. en 2.5.2. Voor de parameters waarvoor in deze bijlagen geen richtwaarden zijn vastgesteld gelden als grenswaarden 80 % van de grenswaarden vermeld in deze bijlagen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6a4b54a66d9e265033677127","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:\na) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;\nb) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;\nc) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3bc22f2cd183e292fcbf83b3","versionStart":"2019-10-01","quote":"In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6a4b54a66d9e265033677127","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:"},{"id":"e14","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b941a2d4822eb027685c83ba","versionStart":"2026-12-11","quote":"wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”."},{"id":"e15","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The standards address no company. They set the quality that the environment in the Flemish Region must meet, unless expressly stated otherwise; the policy tasks to maintain or reach them are tasks of the government.","evidenceIds":["e1","e2"]},"action":{"text":"Sets the values for asbestos fibres in ambient air: a guide value and limit values that apply as environmental quality standards for air.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Outside protection zones the guide and limit values of annex 2.5.1 apply as they stand (art. 2.5.1.1, § 4).","evidenceIds":["e7"]},{"text":"Fibres longer than 5 µm with a diameter under 3 µm, measured by transmission electron microscopy; the volume is reduced to 293 K and 101.3 kPa.","evidenceIds":["e6","e8"]},{"text":"Where appropriate, the guide and limit values must be converted for the measuring and analysis method that is used.","evidenceIds":["e9"]}],"exceptions":[{"text":"In protection zones the guide values of annex 2.5.1 apply as limit values, so the limit value for asbestos there is 500 fibres/m3 as an annual average (art. 2.5.1.2, § 2). For parameters without a guide value the limit there is 80 % of the limit value. How this affects the 24-hour maximum of 5,000 fibres/m3 is not stated and stays UNKNOWN.","evidenceIds":["e10","e6"]},{"text":"Protection zones are, for these air rules, certain nature areas of scientific value or nature reserves on the regional plans, forest reserves, and the nature reserves and nature parks of the Act of 12 July 1973 (art. 1.1.2).","evidenceIds":["e11"]},{"text":"Any other measuring method that is equivalent under a code of good practice is allowed.","evidenceIds":["e12"]}],"timing":[{"text":"Annex 2.5.1 is shown in a version valid from 1 October 2019, art. 2.5.1.2, § 2, from 4 October 2014, and art. 2.5.1.1, §§ 1 and 4, from 11 December 2026, all without an end date in the archived Codex copy of 13 December 2026.","evidenceIds":["e4","e10","e3","e7"]}],"quantities":[{"text":"Guide value: 500 fibres/m3 as an annual average, measured on a 24-hour or 48-hour basis.","evidenceIds":["e6"]},{"text":"Limit value outside protection zones: 1,000 fibres/m3 as an annual average, measured on a 24-hour or 48-hour basis.","evidenceIds":["e6","e7"]},{"text":"Limit value outside protection zones: 5,000 fibres/m3 as the highest average over 24 hours.","evidenceIds":["e6","e7"]},{"text":"Limit value inside protection zones: 500 fibres/m3 as an annual average.","evidenceIds":["e10","e6"]}],"limitations":["Read from the archived copy of the Codex text of VLAREM II of 13 December 2026. The archive index places annex 2.5.1 in the passage labelled art. 5.32.7bis (clay-pigeon shooting); the quoted heading shows that the table belongs to annex 2.5.1. The authentic Gazette text was not read.","These are standards for ambient air. They are not an occupational exposure limit and not a clearance value after asbestos removal, and Flie must not present them as proof that demolition or removal work is safe or compliant.","The decree of 1 October 2026 changed art. 2.5.1.1, § 1, from 11 December 2026 so that the standards are those of annexes 2.5.1 and 2.5.3 (lk-2865ad83-b079-4dd2-a617-bdb2add1c791).","How authorities use the values in permits or investigations was not researched.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e13","e3","e7","e4","e10","e14","e15"],"note":"Latest start among the quoted parts: the definition of a protection zone in art. 1.1.2 of VLAREM II is quoted from the version from 12 December 2026. Art. 2.5.1.1 stands in its version from 11 December 2026 (decree of 1 October 2026, arts. 2 and 42), which only shortened the list of annexes in § 1. For the asbestos values the date is later than strictly necessary: annex 2.5.1 stands in its version from 1 October 2019 and art. 2.5.1.2 in that from 4 October 2014, and the earlier version of art. 2.5.1.1 also referred to annex 2.5.1."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text of 13 December 2026 shows no end date for the quoted articles or for annex 2.5.1; later amendments not checked."},"verifiedOn":"2026-12-31"}}
```

## lk-b866936d-26aa-483b-8ea6-ac63317874f1

- inputSha256: `85d15139bc1644530e3ea8e74cb39eb10679740bb63899ce184d8fc10683bc6b`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-cdc7f3fe174462c882a20fe2 (context), unemployment-royal-decree-1991/p-d5d20e298a9c061b50dbb221 (cited), unemployment-royal-decree-1991/p-abf31dfe7c79a4653075c4cb (context), unemployment-ministerial-decree-1991/p-bd2499c88bd94b78f54ae8fa (cited), unemployment-ministerial-decree-1991/p-873a4c4b5be6bfdd6850d57d (cited), unemployment-ministerial-decree-1991/p-1137812c133c4985a47ec933 (cited), unemployment-ministerial-decree-1991/p-91537b0c9ea4840a3a94b598 (context), unemployment-ministerial-decree-1991/p-eebc9c938a0b9b75f145e49d (cited), unemployment-ministerial-decree-1991/p-50dcfb9b071738ec5421f4fe (context), unemployment-royal-decree-1991/p-44faf1e9410006f5b021f06d (context), unemployment-royal-decree-1991/p-09073563713e41f1113ce950 (cited), unemployment-royal-decree-1991/p-99cb6f76546bb550f447f382 (context), unemployment-ministerial-decree-1991/p-77ad4d0ba566a69524b338fa (context), unemployment-ministerial-decree-1991/p-71afdcd8107556b947b27397 (cited), unemployment-royal-decree-1991/p-88b90f2f5689cc6d2c018766 (context), unemployment-royal-decree-1991/p-c7806dc2c2ce4e8daa6f9909 (cited), unemployment-royal-decree-1991/p-48425f3c91e5634f2631bb8e (cited), unemployment-ministerial-decree-1991/p-6c2483c3629f53c9deb89c41 (context), unemployment-royal-decree-1991/p-76a8d427dfa981d23dab5dbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b866936d-26aa-483b-8ea6-ac63317874f1","kind":"definition","title":"Unemployment benefit basis: without a fixed wage, the average daily wage is the wage of the work cycle divided by the paid hours, both without overtime, and multiplied by Q/6 (ministerial decree of 26 November 1991, art. 67, § 1, third paragraph)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-d5d20e298a9c061b50dbb221","quote":"2° de berekeningswijze van het gemiddeld dagloon"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-eebc9c938a0b9b75f145e49d","quote":"14° de factor \" Q \" : (de contractueel gemiddelde wekelijkse arbeidsduur) of de normale gemiddelde wekelijkse duurtijd van de opleiding, zoals bepaald in artikel 99, 1°, van het koninklijk besluit;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"1° Q : [1 de contractueel gemiddelde wekelijkse arbeidsduur, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur of het gemiddeld aantal uren dat dient voor de berekening van de vergoeding, indien het een leerling betreft bedoeld in artikel 27, 14°;"},{"id":"e5","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"Art. 65. § 1. Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever)."},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"§ 2. (Bij gebrek aan loon in de zin van § 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon.)"},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus."},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"(Voor de toepassing van deze afdeling wordt onder gemiddeld dagloon begrepen, het gemiddeld dagloon zoals bedoeld in het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip \" gemiddeld dagloon \" wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht. Er wordt enkel rekening gehouden met bedragen of voordelen waarop inhoudingen voor de sociale zekerheid, sector werkloosheid, verschuldigd zijn.)"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"Het gemiddeld dagloon van de werknemer wordt in aanmerking genomen ten belope van één van de navermelde grensbedragen"},{"id":"e11","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"§ 2. In afwijking van § 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6."},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel."},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-1137812c133c4985a47ec933","quote":"Voor de houthakker die per taak wordt bezoldigd, de huisarbeider die een stuk- of een taakloon ontvangt en elke andere werknemer die per taak wordt bezoldigd wordt de werkloosheidsuitkering berekend op het referteloon bedoeld in artikel 5 indien de werknemer voor het kwartaal voorafgaand aan het kwartaal van de uitkeringsaanvraag, zoals bedoeld in artikel 3, § 1, eerste lid, van het koninklijk besluit van 10 juni 2001 betreffende het gemiddeld dagloon, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, geen loon ontvangen heeft of een loon ontvangen heeft dat minder dan driemaal het referteloon bedraagt."},{"id":"e15","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"<MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-48425f3c91e5634f2631bb8e","quote":"(10)<W 2025-07-18/06, art. 167, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e17","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"(1)<KB 2014-07-01/09, art. 12, 237; Inwerkingtreding : 01-07-2015>"}],"actor":{"text":"The article names no addressee. It defines a calculation basis for unemployment benefits, set by the minister under art. 119, 2°, of the royal decree of 25 November 1991. It places no duty on an employer.","evidenceIds":["e1"]},"action":{"text":"The average daily wage of a worker who is not entitled to a fixed wage is the wage received for the work cycle, without the wage for overtime under art. 29 of the Labour Act of 16 March 1971, divided by the number of paid hours, without the hours that correspond to that overtime wage, and multiplied by Q/6.","evidenceIds":["e2"]},"conditions":[{"text":"Q is, by reference in art. 1, 14°, of the ministerial decree to art. 99, 1°, of the royal decree, the contractual average weekly working time plus the paid hours of compensatory rest under a scheme that reduces working time. For an apprentice under art. 27, 14°, of the royal decree it is the average number of hours used to calculate the pay.","evidenceIds":["e3","e4"]},{"text":"Which wage counts: for a fully unemployed worker the average daily wage to which the worker was normally entitled at the end of the most recent uninterrupted period of at least four weeks with the same employer (art. 65, § 1), and the reference wage of art. 5 if there is no such wage or it is lower (art. 65, § 2). For a temporarily unemployed worker it is the average daily wage for the current work cycle, except in the cases for which art. 66, second paragraph, takes the wage of art. 65.","evidenceIds":["e5","e6","e7","e8"]},{"text":"The royal decree counts only amounts on which contributions for social security, unemployment sector, are due, and counts the average daily wage only up to the maximum amounts of art. 111.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Voluntary part-time worker: by derogation from § 1, the average hourly wage multiplied by S/6 (§ 2).","evidenceIds":["e11"]},{"text":"Temporary teacher: 1/312 of the full-time annual wage, multiplied by Q/S.","evidenceIds":["e12"]},{"text":"Worker whose social security contributions were withheld on a flat-rate daily wage: that flat-rate daily wage as laid down for employment in the six-day system.","evidenceIds":["e13"]},{"text":"Woodcutters and other workers paid by the task, and home workers paid by the piece or task: the benefit is calculated on the reference wage of art. 5 if they received no wage, or less than three times the reference wage, for the quarter before the quarter of the application (art. 68, first paragraph).","evidenceIds":["e14"]}],"timing":[{"text":"The exclusion of overtime stands in the text since 1 January 2003 (ministerial decree of 10 January 2003, art. 7).","evidenceIds":["e15"]}],"quantities":[{"text":"Factor Q/6.","evidenceIds":["e2"]}],"limitations":["Read from the archived Justel consolidation of the ministerial decree of 26 November 1991 (text updated to 23 October 2026) and of the royal decree of 25 November 1991. The consolidation gives no version dates per article. The authentic Gazette texts were not read.","Art. 111 of the royal decree refers for the average daily wage to the royal decree of 10 June 2001 on the uniform concept of average daily wage. That decree is not archived, so how it relates to art. 67 of the ministerial decree stays UNKNOWN.","The benefit authority determines the benefit. Hourly wage, weekly hours and overtime data from payroll can support it, but Flie must not calculate official benefits.","Split on 30 December 2026 from lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4; this record states only the average daily wage of a worker without a fixed wage (art. 67, § 1, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4","evidenceIds":["e2"],"note":"Atomic successor: the average daily wage of a worker without a fixed wage (art. 67, § 1, third paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e16","e10","e15","e17","e18"],"note":"Latest start among the parts stated: the maximum amounts of art. 111 of the royal decree of 25 November 1991, to which the record refers, have their present structure from 1 March 2026 (art. 167 of the Programme Act of 18 July 2025). For the calculation itself the date is later than strictly necessary: art. 67, § 1, third paragraph, of the ministerial decree of 26 November 1991 has its present wording from 1 January 2003, art. 66 from 1 July 2013 and the factor Q in art. 99, 1°, of the royal decree from 1 July 2015. Before 1 March 2026 the same calculation applied with other maximum amounts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts, which are updated to 23 October 2026 (ministerial decree) and 14 October 2026 (royal decree); later amendments not checked."},"verifiedOn":"2026-12-31"}}
```

## lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be

- inputSha256: `2a35362ac0ae373233a3877e1a64674b388b1ee92e747e7216aa4345bc27264d`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-cdc7f3fe174462c882a20fe2 (context), unemployment-royal-decree-1991/p-d5d20e298a9c061b50dbb221 (cited), unemployment-royal-decree-1991/p-abf31dfe7c79a4653075c4cb (context), unemployment-ministerial-decree-1991/p-bd2499c88bd94b78f54ae8fa (cited), unemployment-ministerial-decree-1991/p-873a4c4b5be6bfdd6850d57d (cited), unemployment-ministerial-decree-1991/p-1137812c133c4985a47ec933 (context), unemployment-ministerial-decree-1991/p-91537b0c9ea4840a3a94b598 (context), unemployment-ministerial-decree-1991/p-eebc9c938a0b9b75f145e49d (cited), unemployment-ministerial-decree-1991/p-50dcfb9b071738ec5421f4fe (context), unemployment-royal-decree-1991/p-44faf1e9410006f5b021f06d (context), unemployment-royal-decree-1991/p-09073563713e41f1113ce950 (cited), unemployment-royal-decree-1991/p-99cb6f76546bb550f447f382 (context), unemployment-ministerial-decree-1991/p-77ad4d0ba566a69524b338fa (context), unemployment-ministerial-decree-1991/p-71afdcd8107556b947b27397 (cited), unemployment-royal-decree-1991/p-88b90f2f5689cc6d2c018766 (context), unemployment-royal-decree-1991/p-c7806dc2c2ce4e8daa6f9909 (cited), unemployment-royal-decree-1991/p-48425f3c91e5634f2631bb8e (cited), unemployment-royal-decree-1991/p-76a8d427dfa981d23dab5dbe (context), unemployment-ministerial-decree-1991/p-2026e42cf88c86bac22427c0 (context), unemployment-ministerial-decree-1991/p-f5c84a8c611c0207e234f48a (cited), unemployment-ministerial-decree-1991/p-c64b81adb270394ad3566d5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be","kind":"definition","title":"Unemployment benefit basis: the average daily wage is 1/26 of a fixed monthly wage, or a fixed hourly wage multiplied by Q/6 (ministerial decree of 26 November 1991, art. 67, § 1, first and second paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-d5d20e298a9c061b50dbb221","quote":"2° de berekeningswijze van het gemiddeld dagloon"},{"id":"e2","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon."},{"id":"e3","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6."},{"id":"e4","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-eebc9c938a0b9b75f145e49d","quote":"14° de factor \" Q \" : (de contractueel gemiddelde wekelijkse arbeidsduur) of de normale gemiddelde wekelijkse duurtijd van de opleiding, zoals bepaald in artikel 99, 1°, van het koninklijk besluit;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"1° Q : [1 de contractueel gemiddelde wekelijkse arbeidsduur, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur of het gemiddeld aantal uren dat dient voor de berekening van de vergoeding, indien het een leerling betreft bedoeld in artikel 27, 14°;"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"Art. 65. § 1. Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever)."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-71afdcd8107556b947b27397","quote":"§ 2. (Bij gebrek aan loon in de zin van § 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon.)"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus."},{"id":"e9","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"(Voor de toepassing van deze afdeling wordt onder gemiddeld dagloon begrepen, het gemiddeld dagloon zoals bedoeld in het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip \" gemiddeld dagloon \" wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht. Er wordt enkel rekening gehouden met bedragen of voordelen waarop inhoudingen voor de sociale zekerheid, sector werkloosheid, verschuldigd zijn.)"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-c7806dc2c2ce4e8daa6f9909","quote":"Het gemiddeld dagloon van de werknemer wordt in aanmerking genomen ten belope van één van de navermelde grensbedragen"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"§ 2. In afwijking van § 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S."},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-873a4c4b5be6bfdd6850d57d","quote":"Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-48425f3c91e5634f2631bb8e","quote":"(10)<W 2025-07-18/06, art. 167, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e16","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-f5c84a8c611c0207e234f48a","quote":"Inwerkingtreding : 1 juni 1992"},{"id":"e17","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-bd2499c88bd94b78f54ae8fa","quote":"(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>"},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-09073563713e41f1113ce950","quote":"(1)<KB 2014-07-01/09, art. 12, 237; Inwerkingtreding : 01-07-2015>"}],"actor":{"text":"The article names no addressee. It defines a calculation basis for unemployment benefits, set by the minister under art. 119, 2°, of the royal decree of 25 November 1991. It places no duty on an employer.","evidenceIds":["e1"]},"action":{"text":"The average daily wage of a worker entitled to a fixed monthly wage is 1/26 of that monthly wage. That of a worker entitled to a fixed hourly wage is the hourly wage multiplied by Q/6.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Q is, by reference in art. 1, 14°, of the ministerial decree to art. 99, 1°, of the royal decree, the contractual average weekly working time plus the paid hours of compensatory rest under a scheme that reduces working time. For an apprentice under art. 27, 14°, of the royal decree it is the average number of hours used to calculate the pay.","evidenceIds":["e4","e5"]},{"text":"Which wage counts: for a fully unemployed worker the average daily wage to which the worker was normally entitled at the end of the most recent uninterrupted period of at least four weeks with the same employer (art. 65, § 1), and the reference wage of art. 5 if there is no such wage or it is lower (art. 65, § 2). For a temporarily unemployed worker it is the average daily wage for the current work cycle, except in the cases for which art. 66, second paragraph, takes the wage of art. 65.","evidenceIds":["e6","e7","e8","e9"]},{"text":"The royal decree counts only amounts on which contributions for social security, unemployment sector, are due, and counts the average daily wage only up to the maximum amounts of art. 111.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Voluntary part-time worker: by derogation from § 1, the average hourly wage multiplied by S/6 (§ 2).","evidenceIds":["e12"]},{"text":"Temporary teacher: 1/312 of the full-time annual wage, multiplied by Q/S.","evidenceIds":["e13"]},{"text":"Worker whose social security contributions were withheld on a flat-rate daily wage: that flat-rate daily wage as laid down for employment in the six-day system.","evidenceIds":["e14"]}],"quantities":[{"text":"1/26 of the monthly wage; factor Q/6 for the hourly wage.","evidenceIds":["e2","e3"]}],"limitations":["Read from the archived Justel consolidation of the ministerial decree of 26 November 1991 (text updated to 23 October 2026) and of the royal decree of 25 November 1991. The consolidation gives no version dates per article. The authentic Gazette texts were not read.","Art. 111 of the royal decree refers for the average daily wage to the royal decree of 10 June 2001 on the uniform concept of average daily wage. That decree is not archived, so how it relates to art. 67 of the ministerial decree stays UNKNOWN.","The benefit authority determines the benefit. Hourly wage, weekly hours and overtime data from payroll can support it, but Flie must not calculate official benefits.","Split on 30 December 2026 from lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4; this record states only the average daily wage of a worker with a fixed monthly or hourly wage (art. 67, § 1, first and second paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7ba3676a-9d2d-48b5-8a26-a6a8544eb2b4","evidenceIds":["e2"],"note":"Atomic successor: the average daily wage of a worker with a fixed monthly or hourly wage (art. 67, § 1, first and second paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e15","e11","e16","e17","e18"],"note":"Latest start among the parts stated: the maximum amounts of art. 111 of the royal decree of 25 November 1991, to which the record refers, have their present structure from 1 March 2026 (art. 167 of the Programme Act of 18 July 2025). For the calculation itself the date is later than strictly necessary: the quoted first and second paragraphs of art. 67, § 1, of the ministerial decree of 26 November 1991 show no amendment marker (the decree is in force from 1 June 1992), art. 66 has its present wording from 1 July 2013 and the factor Q in art. 99, 1°, of the royal decree from 1 July 2015. Before 1 March 2026 the same calculation applied with other maximum amounts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts, which are updated to 23 October 2026 (ministerial decree) and 14 October 2026 (royal decree); later amendments not checked."},"verifiedOn":"2026-12-31"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-51a84a939bb93ef0be6dd53e (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-e3e2f212336cc5af7e07b22e (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-d19519476fa43ea7b7859d92 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-3242571d3cdc4d56eee8bb10 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
ART. 5.2.4.1.9. (vanaf 2019-10-01)
Criteria voor gevaarlijke afvalstoffen die aanvaardbaar zijn op stortplaatsen voor niet gevaarlijke afvalstoffen
```

### flemish-vlarem-ii-1995 p-e69e5ce90cac69c18c5c68d3 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1, kunnen, voorzover uitdrukkelijk bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, op een stortplaats van categorie 2, bedoeld in subrubriek 2.3.6, b).6), van de indelingslijst, ook gevaarlijke afvalstoffen worden gestort die beantwoorden aan de voorwaarden bepaald in dit artikel.
```

### flemish-vlarem-ii-1995 p-6443a96caf29a84e5a5ab3f1 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 2. Stabiel, niet-reactief betekent dat het uitlooggedrag van het afval op lange termijn onder de ontwerpomstandigheden van de stortplaats of bij voorzienbare calamiteiten niet in ongunstige zin verandert :
1° in het afval zelf (bijvoorbeeld door biologische afbraak);
2° onder invloed van omgevingsomstandigheden op lange termijn (bijvoorbeeld water, lucht, temperatuur, mechanische invloeden);
3° onder invloed van andere afvalstoffen (met inbegrip van afvalproducten zoals percolaat en gas).
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dc8d2cb94192ad6fa5cd1400 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
ART. 5.2.4.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f04d32729cf3b375c9e2131 (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 1. De volgende afvalstoffen mogen niet op een stortplaats worden aanvaard :
1° afvalstoffen waarvoor krachtens het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten een stortverbod geldt;
2° vloeibare afvalstoffen of afvalstoffen met onvoldoende draagkracht, uitgezonderd :
a) hydraulisch getransporteerde afvalstoffen die gestort worden in functie van de ontwatering ervan, in een daartoe ingericht en vergund ontwateringsbekken al dan niet deel uitmakend van de stortplaats;
b) afvalstoffen in brij- of pasteuze vorm afkomstig van de fysico-chemische immobilisatiebehandeling van afvalstoffen met het oog op de uitharding voor zover die afvalstoffen uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten en mits naleving van de daartoe in de vergunning gestelde bijzondere voorwaarden;
3° afvalstoffen die onder de op de stortplaats heersende omstandigheden ontplofbaar, corrosief, oxiderend, licht ontvlambaar of ontvlambaar zijn, zoals omschreven in [het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
4° afvalstoffen die meer dan 0,1% acuut toxische organische stoffen van gevarencategorie 1 en 2 volgens de CLP-verordening bevatten, uitgedrukt op de watervrije afvalstof;
5° ...;
6° afvalstoffen waarvan het percolaat, rekeninghoudend met mogelijke interacties met het percolaat van andere gestorte afvalstoffen, de afsluitlaag of de percolaatdrainage zou kunnen aantasten of de goede werking ervan zou kunnen schaden;
7° ziekenhuisafval en andere klinische afvalstoffen, afkomstig van medische of diergeneeskundige instellingen, die infectueus zijn zoals omschreven in Richtlijn 91/689/EEG (eigenschap H9 van bijlage III), en afvalstoffen behorende tot categorie 14 (bijlage I, deel A) van die Richtlijn;
8° gebruikte banden; deze verbodsbepaling geldt niet voor fietsbanden en banden met een buitendiameter van meer dan 1.400 mm;
9° alle andere soorten afvalstoffen die niet voldoen aan de geldende aanvaardingscriteria; het is verboden afvalstoffen te verdunnen of te vermengen uitsluitend om aan de aanvaardingscriteria te voldoen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dccb79e114de04d02ebf69f3 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§2. Met behoud van toepassing van de bepalingen van de verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en - mengsels en de veilige opslag van metallisch kwik kunnen afvalstoffen die, uitgedrukt op de watervrije afvalstof:
1° ...
2° giftige anorganische stoffen bevatten in concentraties groter dan de drempelwaarde waarbij aan mengsels ervan de gevarenklassen en categorieën acute toxiciteit, categorie 1, 2 of 3, specifieke doelorgaantoxiciteit na eenmalige blootstelling categorie 1 of specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 op basis van de toxicologische eigenschappen van de stoffen (met gevaarsaanduiding H300, H301, H310, H311, H330, H331, H370, of H372) wordt gegeven (verordening 1272/2008 van 16 december 2008), slechts gestort worden met naleving van de volgende voorwaarden:
a) om de risico’s voor mens en milieu tot een strikt minimum te beperken en om aan de geldende aanvaardingscriteria te voldoen, kan het noodzakelijk zijn om de afvalstoffen voor te behandelen zodat de aanwezige giftige verbindingen zo goed mogelijk worden omgelegd naar minder giftige verbindingen, waarbij evenwel de verkregen chemische vorm van het giftig metaal minder uitloogbaar moet zijn;
b) de afvalstoffen worden in zoutcelcondities op een categorie 1-stortplaats gestort, zodat in alle opzichten een nulemissie wordt bereikt. Daaronder wordt verstaan dat de afvalstoffen fysisch worden ingekapseld. Er mag meer bepaald geen enkele emissie optreden door manipulatie van de afvalstoffen, door percolaat of door verspreiding van stof of dergelijke.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-8740f1bba1a8ecca87753a48 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 4.Als overige criteria gelden :
1° behalve aan de onder § 3, 1° vermelde grenswaarden voor uitloging dient korrelvormig afval aan de volgende aanvullende criteria te voldoen :
Parameter | Waarde
TOC (totaal organisch koolstof) | 5 % (*)
pH | Minimaal 6
ZBV (zuurbindend vermogen) | Moet worden gecontroleerd (**)
(*) Als deze waarde wordt overschreden kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit een hogere grenswaarde worden toegelaten, mits voor de DOC een waarde van 800 mg/kg niet wordt overschreden bij L/S = 10 l/kg en de pH-waarde van het materiaal zelf dan wel een pH tussen 7,5 en 8.
(**) het zuurbindend vermogen van de afvalstof moet worden gecontroleerd. Meer bepaald moet het bufferend vermogen van de afvalstof voldoende zijn opdat ook in contact met het infiltrerend neerslagwater het voldoen aan de grenswaarden voor uitloging verzekerd blijft.
2° behalve aan de onder § 3, 2° vermelde grenswaarden voor uitloging, dient monolitisch afval aan het volgende aanvullende criterium te voldoen : de exploitant waakt er over dat gevaarlijke monolitische afvalstoffen stabiel en niet-reactief zijn voordat ze op stortplaatsen voor niet gevaarlijke afvalstoffen worden aanvaard; ter zake kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit nadere criteria worden vastgesteld;
3° het afval moet een voldoende fysieke stabiliteit en draagvermogen hebben; in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen ter zake nadere criteria worden vastgesteld.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-24292b5f03511cb97089a07d (cited by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 5. Bouwmateriaal dat asbest bevat en ander geschikt asbestafval mogen zonder tests op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort wanneer ze in overeenstemming zijn met de bepalingen van artikel 6, c),i ii) van de EG-richtlijn 1999/31/EG die luiden als volgt :
1° het betreft stabiele, niet-reactieve gevaarlijke afvalstoffen met een uitlooggedrag dat gelijkwaardig is aan dat van de aanvaardingscriteria op stortplaatsen voor niet gevaarlijk afval;
2° ze moeten voldoen aan de relevante aanvaardingscriteria;
3° deze gevaarlijke afvalstoffen worden niet gestort in cellen die zijn bestemd voor biologisch afbreekbare niet gevaarlijke afvalstoffen.
Voor stortplaatsen die asbest bevattend bouwmateriaal en ander geschikt asbestafval ontvangen, moet aan de volgende eisen zijn voldaan :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, met inbegrip van door een bindmiddel gebonden of in kunststof verpakte asbestvezels;
2° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal en ander geschikt asbestafval; dat afval mag ook in een afzonderlijke cel van een stortplaats voor niet gevaarlijke afvalstoffen worden gestort, als die cel voldoende geïsoleerd is;
3° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld;
4° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
5° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben (bv - het boren van gaten);
6° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard, waarop is aangegeven dat er asbestafval is gestort;
7° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken teneinde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9b3fbbe5cbf3bdf1f9459557 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 6. Afvalstoffen bestaande uit asbesthoudende bouwmaterialen waarbij asbestvezels in gebonden vorm aanwezig zijn, kunnen worden gestort op stortplaatsen of delen van stortplaatsen die beantwoorden aan de bepalingen voor categorie 1-stortplaatsen, behalve voor wat betreft de voorwaarden inzake inrichting en afwerking met inbegrip van de financiële zekerheid, meer bepaald zoals bedoeld in artikel 5.2.4.3.3, artikel 5.2.4.5.2 en artikel 5.2.4.7.1, waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mits naleving van de hierna vermelde voorwaarden inzake inrichting en afwerking die gelden voor categorie 1-stortplaatsen, kunnen worden afgezwakt. Aan de voorwaarden die gelden voor de inrichting en afwerking van categorie 3-stortplaatsen moet in ieder geval worden voldaan.
Voorwaarden waaronder voor de inrichting en afwerking van stortplaatsen die asbest bevattend bouwmateriaal ontvangen, de voorwaarden die gelden voor categorie 1-stortplaatsen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen worden afgezwakt :
1° het afval bevat geen andere gevaarlijke stoffen dan gebonden asbest, meer bepaald asbestcement in de vorm van dakleien, golfplaten, buizen, ..., of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is;
2° de afvalstoffen dienen te voldoen aan de criteria voor het storten van afvalstoffen op categorie 3-stortplaatsen zoals bedoeld in artikel 5.2.4.1.7, § 4; in het geval van afvalstoffen bestaande uit asbestcement zijn de afvalstoffen aanvaardbaar zonder tests zoals bedoeld in artikel 5.2.4.1.7, § 3; andere asbesthoudende materialen moeten worden onderworpen aan de procedure bepaald in punt A van deze subafdeling om te bepalen of ze voldoen aan de criteria voor afvalstoffen die aanvaardbaar zijn op categorie 3-stortplaatsen zoals bepaald onder artikel 5.2.4.1.7, § 4; als uitzondering op het verbod om plastiek en andere kunststoffen gebruikt in de bouwsector te storten op een stortplaats voor inert afval, mag het afval zowel in geval van afvalstoffen bestaande uit asbestcement, als in geval van andere asbesthoudende bouwmaterialen, worden aanvaard in een verpakking bestaande uit kunststof; de verpakking moet een vlotte controle van de inhoud ervan toelaten;
3° de stortplaats aanvaardt uitsluitend asbest bevattend bouwmateriaal; dit afval mag ook in een afzonderlijke cel van een stortplaats worden gestort, als deze cel voldoende geïsoleerd is;
4° om verspreiding van vezels te voorkomen, wordt het stortgebied dagelijks en voorafgaand aan elke verdichtingsbewerking met daartoe geëigend materiaal afgedekt en wordt het, als het afval niet is verpakt, regelmatig besprenkeld; voor de dagelijkse afdek wordt bij voorkeur gebruik gemaakt van daartoe geschikte inerte afvalstoffen; indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend; het gebruik van afvalstoffen als afdek wordt in het werkplan bepaald;
5° uiteindelijk wordt de stortplaats/cel geheel afgedekt om verspreiding van vezels te voorkomen;
6° op de stortplaats/cel worden geen werkzaamheden uitgevoerd die het vrijkomen van vezels tot gevolg kunnen hebben; (bvb het boren van gaten);
7° na sluiting van de stortplaats/cel wordt een plattegrond van de locatie bewaard waarop is aangegeven waar er asbestafval is gestort;
8° er worden passende maatregelen genomen om de mogelijkheden tot gebruik van de locatie na sluiting van de stortplaats te beperken ten einde te voorkomen dat mensen in contact met het afval komen.
```

### flemish-vlarem-ii-1995 p-18903fae03549973a4549dcc (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
ART. 5.2.3bis.4.3. (vanaf 2019-10-01)
In een verbrandings- of meeverbrandingsinstallatie voor biomassa-afval kunnen alleen die afvalstoffen worden verbrand of meeverbrand die uitdrukkelijk vermeld zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-75b742d702744a8bbb7efa57 (context by lk-1891e170-3cc5-4cf2-aa63-01e51e556138)

```text
§ 5. Bij verbranding of meeverbranding van niet-verontreinigd behandeld houtafval geldt bovendien :
1°...;
2° de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen; indien voor kleine en middelgrote stookinstallaties de meting niet kan uitgevoerd worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder hiervan uiterlijk 24 uren op voorhand op de hoogte;
3° ...;
4° alle meet- en analyseresultaten worden ter inzage gehouden van de toezichthouder. De exploitant registreert, verwerkt en presenteert die resultaten daarbij op zodanige wijze dat de toezichthouder kan nagaan of de vastgestelde voorwaarden en emissiegrenswaarden worden nageleefd;
5° de installatie voldoet aan de emissiegrenswaarden, vermeld in paragraaf 2, als de resultaten van alle meetcycli, na verrekening van de nauwkeurigheid vermeld in artikel 4.4.4.2, § 5, de emissiegrenswaarden niet overschrijden.
```

### unemployment-ministerial-decree-1991 p-79fbb6cae8f41be62f15a669 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
----------
(1)<MB 2011-03-23/05, art. 1, 092; Inwerkingtreding : 01-03-2011. Overgangsbepalingen : art. 2>
(2)<MB 2015-07-20/05, art. 2, 105; Inwerkingtreding : 01-07-2015>
Afdeling III. - Het begrip beroepsverleden als loontrekkende.
```

### unemployment-ministerial-decree-1991 p-dae12658753ef3822b16ec9b (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 70.[1 § 1. Voor de toepassing van artikel 114, § 1, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden als loontrekkende:
1° de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;
2° de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit.
§ 2. Voor de toepassing van artikel 114, § 2, tweede lid, van het koninklijk besluit, wordt verstaan onder beroepsverleden:
1° de arbeidsdagen bedoeld in artikel 37 van het koninklijk besluit;
2° arbeidsprestaties, onderworpen aan de regeling voorzien in de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid wanneer zij verricht werden in een dienstbetrekking die in België aanleiding zou geven tot inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid en slechts indien de werknemer, na de in het buitenland verrichte arbeid, tenminste een periode als loontrekkende heeft gewerkt krachtens de Belgische regeling, ongeacht de duur;
3° de gelijkgestelde dagen bedoeld in artikel 38 van het koninklijk besluit;
4° de dagen die aanleiding hebben gegeven tot betaling van een uitkering bij toepassing van de wetgeving op de verplichte verzekering voor geneeskundige verzorging en uitkeringen, de schadeloosstelling voor arbeidsongevallen, ongevallen op de weg naar en van het werk en beroepsziekten;
5° de dagen gedekt door een invaliditeitspensioen voor mijnwerkers;
6° de carenzdag;
7° de dagen waarop niet werd gewerkt wegens vorst, die door het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf werden vergoed;
8° andere dagen afwezigheid op het werk zonder behoud van loon ten belope van ten hoogste tien dagen per kalenderjaar;
9° de dagen waarop effectief een beroepsopleiding in de zin van artikel 27, 6°, van het koninklijk besluit waarvan het aantal uur per cyclus gemiddeld minstens 18 uur per week bedraagt, werd gevolgd of waarop de werknemer actief was in het kader van een stage bedoeld in artikel 36quater van het koninklijk besluit, ten belope van ten hoogste 96 dagen;
10° de dagen van volledige werkloosheid indien de werkloze op deze dagen een beroepsopleiding heeft gevolgd waarvan het aantal uur per cyclus gemiddeld minstens 18 uur per week bedraagt, tewerkgesteld is geweest in een beschermde werkplaats in de hoedanigheid van moeilijk te plaatsen mindervalide werkloze of tewerkgesteld is geweest in toepassing van artikel 161 van het koninklijk besluit van 20 december 1963 betreffende arbeidsvoorziening en werkloosheid;
11° de dagen van aanwezigheid onder de wapens wegens oproeping of wederoproeping alsmede de dagen van dienst als gewetensbezwaarde of de dagen van prestaties als dienstplichtige die krachtens de betrokken wetgeving met legerdienst gelijkgesteld worden.
De dagen bedoeld in het eerste lid, 3° tot 10° worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.
§ 3. De dagen bedoeld in paragrafen 1 en 2, worden met alle rechtsmiddelen bewezen.
Voor de toepassing van artikel 114, § 1, tweede lid, van het koninklijk besluit, wordt het beroepsverleden bekomen door het aantal arbeids- en gelijkgestelde dagen te delen door 104. Indien de rest 52 of meer bedraagt, wordt het beroepsverleden met één eenheid verhoogd. Een rest van minder dan 52 komt niet in aanmerking.
Voor de toepassing van artikel 114, § 2, tweede lid, van het koninklijk besluit:
1° het bekomen aantal arbeids- en gelijkgestelde dagen in de zin van paragraaf 2, gedeeld door 312, geeft het aantal jaren beroepsverleden als loontrekkende. Indien de rest 156 of meer bedraagt, wordt het aantal jaren beroepsverleden met één eenheid verhoogd. Een rest van minder dan 156 komt niet in aanmerking;
```

### unemployment-ministerial-decree-1991 p-3dab4a68efc9e4d5fc654a94 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
2° het beroepsverleden als loontrekkende wordt verhoogd met twee jaar indien de werknemer voor de maximale periode voorzien door de pensioenregelgeving een overgangsuitkering heeft ontvangen.
§ 4. Voor de toepassing van dit artikel op de uitkeringsgerechtigde vrijwillig deeltijdse werknemer, worden halve arbeidsdagen als arbeidsdagen aanzien, zonder meer dan 312 arbeidsdagen per jaar in rekening te mogen brengen.]1
----------
(1)<W 2025-07-18/06, art. 203, 134; Inwerkingtreding : 01-03-2026>
Afdeling IV. [1 - Het begrip opleiding in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige]1
----------
(1)<MB 2026-10-20/01, art. 2, 136; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-9d91d213d99ae2c6d64ed6fe (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 113.(§ 1. [1 De bedragen van de uitkeringen vermeld in de onderhavige afdeling en de bedragen bedoeld in [3 de artikelen 131bis, § 2bis, 131ter en 131septies/1 en in hoofdstuk XII]3 zijn gekoppeld aan de spilindex 103,14 geldend op 1 juni 1999 (basis 1996 = 100).]1 Deze bedragen worden verhoogd of verminderd overeenkomstig artikel 4 van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen,aan het indexcijfer van de consumptieprijzen worden gekoppeld. De verhoging of de vermindering wordt toegepast vanaf de dag bepaald in artikel 6, 3°, van voornoemde wet.
Het nieuwe bedrag wordt bekomen door het basisbedrag te vermenigvuldigen met een multiplicator gelijk aan 1,0200n, waarbij n overeenstemt met de rang van de bereikte spilindex, zonder dat een intermediaire afronding geschiedt. De spilindex volgend op deze vermeld in het eerste lid wordt als rang 1 beschouwd. De multiplicator wordt uitgerukt in eenheden, gevolgd door 4 cijfers. Het vijfde cijfer na de komma wordt weggelaten en leidt tot een verhoging met één eenheid van het vorige cijfer indien het minstens 5 bereikt.
§ 2. Wanneer het overeenkomstig § 1 berekende dagbedrag van de uitkering of halve uitkering, een gedeelte van een cent bevat, wordt het tot de hogere of lagere cent afgerond naargelang het gedeelte al dan niet 0,5 bereikt.) <KB 2000-07-20/65, art. 13, 094; Inwerkingtreding : 01-01-2002>
----------
(1)<KB 2010-04-19/04, art. 1, 190; Inwerkingtreding : 01-05-2010>
(2)<KB 2022-07-30/10, art. 8, 305; Inwerkingtreding : 01-10-2022>
(3)<W 2025-07-18/06, art. 168, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 2. - Bedrag van de werkloosheidsuitkering.
```

### unemployment-royal-decree-1991 p-305e02c08e7859900753da55 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 114.[1 § 1. De volledig werkloze die in toepassing van artikel 30 of 33 wordt toegelaten tot het recht op uitkeringen, verwerft dit recht voor een periode van twaalf maanden, te rekenen van datum tot datum, vanaf de datum van de uitkeringsaanvraag. Deze periode van twaalf maanden wordt de eerste vergoedingsperiode genoemd.
Het recht op uitkeringen gedurende twaalf maanden wordt uitgebreid met één maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of, indien het gaat om een toelating in toepassing van artikel 33, 104 halve arbeidsdagen of gelijkgestelde dagen. Er wordt enkel rekening gehouden met het beroepsverleden dat verworven is op het ogenblik dat de werkloze wordt toegelaten tot het recht op uitkeringen in toepassing van artikel 30 of 33. De uitbreiding wordt bovendien beperkt tot maximaal twaalf maanden. De periode waarin het recht op uitkeringen met maximaal twaalf maanden wordt uitgebreid, wordt de tweede vergoedingsperiode genoemd.
Voor de uitbreiding van het recht op uitkeringen zoals bedoeld in het tweede lid, wordt bij het bepalen van het beroepsverleden geen rekening gehouden met de arbeidsdagen of gelijkgestelde dagen:
1° die in aanmerking werden genomen als de vereiste 312 arbeidsdagen of gelijkgestelde dagen voor een toelating tot het recht op uitkeringen in toepassing van artikel 30 of 33;
2° die bij een eerdere toelating tot het recht op uitkeringen in toepassing van de artikelen 30 of 33 al in aanmerking werden genomen voor een uitbreiding van de periode van twaalf maanden. Er wordt meer bepaald geen rekening meer gehouden met een schijf van 104 volle of halve dagen beroepsverleden van zodra de werkloze tijdens de maand waarin het recht op uitbreiding op basis van die schijf van 104 dagen werd toegekend, minstens voor één dag uitkeringen heeft genoten of er tijdens die maand een gebeurtenis plaatsvond die niet in aanmerking kan worden genomen voor de toepassing van artikel 116, § 1;
3° die voor de toepassing van paragraaf 2 zoals van toepassing vóór de inwerkingtreding van deze bepaling, in aanmerking werden genomen als beroepsverleden dat aanleiding heeft gegeven tot een verlenging van de tweede vergoedingsperiode die effectief heeft geleid tot de toekenning van een voordeel;
4° die in aanmerking werden genomen als beroepsverleden dat werd gebruikt om de duur van de periode te bepalen bedoeld in artikel 212, § 1, tweede lid, van de programmawet van 18 juli 2025, die effectief heeft geleid tot de toekenning van een voordeel.
§ 2. In afwijking van paragraaf 1, wordt het recht op uitkeringen voor de volgende werknemers niet in de tijd beperkt:
1° de werknemer bedoeld in artikel 28, § 3;
2° de werknemer die, op het ogenblik van de uitkeringsaanvraag, waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden bewijst;
3° de werknemer die uitkeringen geniet in toepassing van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag;
4° de werknemer die in toepassing van artikel 4, tweede lid, van het koninklijk besluit van 21 september 2004 tot wijziging van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector en houdende diverse bepalingen, de uitkering geniet bedoeld in artikel 78, zoals van toepassing tot 30 juni 2004;
5° de werknemer aan wie het recht op de beschermingsuitkering als bedoeld in artikel 27, 20°, werd toegekend, binnen de voorwaarden voor het behoud van deze uitkering;
6° de werknemer die werd toegelaten tot het recht op de kunstwerkuitkering als bedoeld in artikel 27, 24°, binnen de voorwaarden voor het behoud van deze uitkering;
7° de werknemer van wie het recht op de kunstwerkuitkering als bedoeld in artikel 27, 24°, is afgelopen en die in toepassing van artikel 114bis aanspraak kan maken op een forfaitaire uitkering.
Voor de toepassing van het eerste lid, 2°, wordt de werknemer geacht een voldoende beroepsverleden te bewijzen wanneer hij minstens 31 jaar beroepsverleden bewijst, berekend overeenkomstig artikel 119, 3°.
Het vereiste aantal jaren beroepsverleden bedoeld in het eerste lid, 2°, en het tweede lid, wordt verhoogd tot:
1° 32 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2027;
2° 33 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2028;
3° 34 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld in 2029;
```

### unemployment-royal-decree-1991 p-03dbadce8be447883e897db5 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
4° 35 jaar, wanneer de toelaatbaarheid tot het recht op uitkeringen wordt vastgesteld vanaf 2030.
Eens vastgesteld dat het recht van de werknemer in toepassing van het eerste lid, 2°, niet in de tijd werd beperkt, blijft dat recht onbeperkt in de tijd toegekend, wanneer zijn toelaatbaarheid op een later tijdstip opnieuw zou worden vastgesteld, zelfs indien hij op dat latere tijdstip, in toepassing van het derde lid, niet meer aan de voorwaarden inzake het vereiste beroepsverleden zou voldoen.
§ 2/1. De werknemer die bij het verstrijken van de periode waarvoor het recht in toepassing van paragraaf 1, eventueel verlengd in toepassing van artikel 116, §§ 1, 2 en 3, werd toegekend, een opleiding volgt in voorbereiding op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, waarvoor door de gewestelijke dienst voor arbeidsbemiddeling een vrijstelling wordt toegekend, behoudt het recht op uitkeringen voor de ononderbroken duur van deze opleiding, beperkt tot een periode die eindigt een jaar na afloop van de normale totale minimale duur van de opleiding en in ieder geval tot uiterlijk vijf jaar te rekenen vanaf het ogenblik waarop de opleiding werd aangevat. Dit voordeel kan slechts eenmalig worden toegekend gedurende de volledige beroepsloopbaan.
De vakantieperiodes vormen geen onderbreking voor de toepassing van het eerste lid.
De in het eerste lid bedoelde opleidingen worden vastgesteld door de minister, op voorstel van de bevoegde gewestelijke diensten voor arbeidsbemiddeling.
De maatregel ingevoerd door deze paragraaf zal worden geëvalueerd vóór 1 januari 2028.
§ 3. Gedurende de eerste vergoedingsperiode bedoeld in paragraaf 1, eerste lid, wordt het dagbedrag van de werkloosheidsuitkering van de volledig werkloze vastgesteld in functie van een percentage van het gemiddeld dagloon, de gezinscategorie waartoe de werkloze behoort, bedoeld in artikel 110, het toepasselijke grensbedrag, bedoeld in artikel 111, en de werkloosheidsduur.
Gedurende de eerste drie maanden van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 65 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens A1.
Gedurende de maanden vier tot zes van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 60 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens A2.
Gedurende de maanden zeven tot twaalf van de eerste vergoedingsperiode, is de werknemer gerechtigd op een uitkeringsbedrag van 60 % van het gemiddeld dagloon dat bij de aanvang van de werkloosheid in aanmerking werd genomen als berekeningsbasis voor de werkloosheidsuitkering, begrensd tot de in artikel 111 bepaalde loongrens B.
§ 4. Gedurende de tweede vergoedingsperiode, bedoeld in paragraaf 1, tweede lid, wordt het dagbedrag van de uitkering bepaald:
1° voor de werknemer die op het ogenblik van de uitkeringsaanvraag waarbij het recht op uitkeringen in toepassing van artikel 30 of 33 wordt vastgesteld, een voldoende beroepsverleden bewijst in de zin van paragraaf 2, tweede en derde lid, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d);
2° voor de werknemer niet bedoeld in de bepaling onder 1°, op het minimum dagbedrag van de werkloosheidsuitkering voor de gezinscategorie waartoe de werkloze behoort, zoals voorzien in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, e).
§ 5. In afwijking van de voorgaande paragrafen, bedraagt het dagbedrag van de werkloosheidsuitkering van de werknemer die geniet van de vrijstelling voorzien in artikel 90 [2 16,48 euro ]2.
§ 6. Het dagbedrag van de werkloosheidsuitkering van de tijdelijk werkloze wordt vastgesteld op:
1° 65 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van overmacht in de zin van artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
2° 60 % van het gemiddeld dagloon indien de arbeidsovereenkomst van de werknemer wordt geschorst omwille van een andere reden.
De in deze paragraaf bedoelde uitkering wordt vastgesteld rekening houdend met het in artikel 111 bedoelde grensbedrag C.
Voor de werknemer die de inkomensgarantie-uitkering geniet en tijdelijk werkloos wordt gesteld, is het dagbedrag van de werkloosheidsuitkering gelijk aan het bedrag van de referte-uitkering vastgesteld krachtens artikel 131bis, § 2bis, vijfde lid, gedeeld door 26.
§ 7. In afwijking van de vorige paragrafen, stemt het dagbedrag van de werkloosheidsuitkering voor de leerling overeen met het bedrag bepaald in artikel 124, eerste lid, voor de werknemer die jonger is dan 18 jaar, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst. Artikel 115 is niet van toepassing op deze bedragen.
```

### unemployment-royal-decree-1991 p-a6693f2deeef8759c1b2279f (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
§ 8. In afwijking van de paragrafen 3 en 4 wordt het dagbedrag van de werkloosheidsuitkering van de werknemer bedoeld in artikel 28, § 3, ongeacht de duur van de werkloosheid of de gezinscategorie waartoe de werknemer behoort, vastgesteld op 60 % van het gemiddeld dagloon, begrensd tot de in artikel 111 bepaalde loongrens C.
§ 9. De beslissing waarbij, in toepassing van paragraaf 1, het recht op werkloosheidsuitkeringen voor een in de tijd beperkte periode wordt toegekend, wordt voor de toepassing van artikel 146, vierde lid, 1°, niet beschouwd als een beslissing tot ontzegging, uitsluiting of schorsing van het recht op uitkeringen.]1
----------
(1)<W 2025-07-18/06, art. 169, 329; Inwerkingtreding : 01-03-2026>
(2)<W 2026-03-22/02, art. 9, 332; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-ad824186f22202cae0ad4d51 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
(4)<KB 2016-09-11/03, art. 2, 255; Inwerkingtreding : 01-10-2016>
(5)<KB 2018-12-12/04, art. 1, 282; Inwerkingtreding : 01-01-2019>
(6)<KB 2022-07-30/10, art. 2, 305; Inwerkingtreding : 01-10-2022>
(7)<W 2025-07-18/06, art. 107, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-91ca336f898d1309dc37b3c6 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 38.§ 1. [7 Voor de toepassing van dit besluit worden met arbeidsdagen gelijkgesteld:
1° de dagen wettelijke vakantie en de dagen vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, indien ze aanleiding hebben gegeven tot betaling van vakantiegeld, alsook de dagen gedekt door vakantiegeld gelegen in een periode van volledige werkloosheid;
2° de feest- of vervangingsdagen waarvoor door de werkgever een loon werd betaald;
3° de dagen van arbeidsongeschiktheid met gewaarborgd loon tweede week en de dagen van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomsten nr. 12bis of nr. 13bis;
4° de dagen inhaalrust;
5° de niet gepresteerde dagen gelegen in een arbeidsovereenkomst en waarvoor een loon werd uitbetaald dat in toepassing van artikel 37, § 1, ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik en waarop de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht;
6° de dagen waarvoor de werknemer een moederschapsuitkering geniet, de periode van arbeidsverbod bedoeld in artikel 39, tweede lid, van de arbeidswet van 16 maart 1971 of de dagen in het kader van het vaderschaps- of het adoptieverlof bedoeld in artikel 30, § 2, of 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
7° de dagen staking, de dagen lock-out en de dagen tijdelijke werkloosheid ingevolge staking of lock-out;
8° de dagen van uitoefening van de functie van rechter in sociale zaken;
9° de dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen;
10° de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27, 2°, a), werd toegekend.
De met arbeidsdagen gelijkgestelde dagen worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.]7
§ 2. [4 De dagen waarop de werknemer niet in staat is geweest zijn arbeid in het buitenland te verrichten ten gevolge van een situatie bedoeld in § 1, komen slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[6 § 2/1. [7 ...]7]6
[3 § 3. [7 ...]7]3
----------
(1)<KB 2010-08-18/17, art. 1, 193; Inwerkingtreding : 08-05-2007>
(2)<KB 2012-10-24/03, art. 1, 208; Inwerkingtreding : 01-11-2012>
(3)<KB 2014-07-08/13, art. 2, 233; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-09-11/03, art. 3, 255; Inwerkingtreding : 01-10-2016>
```

### unemployment-royal-decree-1991 p-145af015f50c2b846f46d071 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
(5)<KB 2017-10-08/07, art. 3, 270; Inwerkingtreding : 16-11-2017>
(6)<KB 2018-12-12/04, art. 2, 282; Inwerkingtreding : 01-01-2019>
(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>
```

### programme-act-2025-07-18 p-ebe24ebf3805e4c83facc77c (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 211. De werknemer die vrijgesteld is in toepassing van artikel 89, 89/1 of 94bis van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, behoudt deze vrijstelling, binnen de perken van de artikelen 209, 210 en 212.
```

### programme-act-2025-07-18 p-e0248fbfe8e85f927a8679e2 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa; excerpt; retrieve the complete passage with source.passages)

```text
Art. 212.§ 1. De werknemer die, in toepassing van artikel 30, 32 of 33 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, vóór 1 maart 2026 tot het recht op uitkeringen werd toegelaten en die nog toelaatbaar is op basis van artikel 42 van het voormelde koninklijk besluit, zoals van toepassing tot 28 februari 2026, behoudt dit recht op uitkeringen onder de hierna vermelde voorwaarden, ten laatste tot 30 juni 2030.
De duur van het recht op uitkeringen voor de werknemers bedoeld in het eerste lid, wordt in functie van de vergoedingsperiode bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, beperkt tot:
1° 24 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de eerste vergoedingsperiode en bovendien minstens vijf jaar beroepsverleden heeft;
2° 12 maanden, verhoogd met een maand per periode van beroepsverleden van 104 arbeidsdagen of gelijkgestelde dagen, of 104 halve arbeidsdagen of gelijkgestelde dagen indien het gaat om een toelating in toepassing van artikel 33 van het voormelde koninklijk besluit van 25 november 1991, met een maximum van in totaal 24 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de eerste vergoedingsperiode, maar geen vijf jaar beroepsverleden heeft;
3° 12 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de tweede vergoedingsperiode;
4° 9 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de derde vergoedingsperiode en op de datum van 31 december 2024 in totaal minder dan 2.496 volle of halve uitkeringen heeft ontvangen in toepassing van artikel 100 of 103 van het voormelde koninklijk besluit van 25 november 1991;
5° 8 maanden, indien de werknemer op 30 juni 2025 wordt vergoed volgens de derde vergoedingsperiode en op de datum van 31 december 2024 in totaal minstens 2.496, maar minder dan 6.240 volle of halve uitkeringen he
[... 4075 characters after]
```

### programme-act-2025-07-18 p-13b57b28b333082b4f6a0453 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
§ 2. In afwijking van paragraaf 1, behoudt de werknemer die op 30 juni 2025 de leeftijd van 55 jaar heeft bereikt en een voldoende beroepsverleden heeft, bepaald overeenkomstig artikel 214, het recht op uitkeringen, zonder dat de beperking in de tijd bedoeld in artikel 114, § 1, van het voormelde koninklijk besluit van 25 november 1991 vanaf 1 maart 2026 van toepassing is.
Voor de toepassing van het eerste lid op de werknemer die op 30 juni 2025 niet effectief werkloosheidsuitkeringen geniet, ofwel omdat hij voor het eerst uitkeringen vraagt na deze datum, ofwel omdat er op die datum een onderbreking loopt in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991 die het gevolg is van een tewerkstelling als loontrekkende of een vestiging als zelfstandige in hoofdberoep, wordt er rekening gehouden met de datum van de eerste nieuwe uitkeringsaanvraag bedoeld in artikel 133, § 1, 1° of 2°, van het voormelde koninklijk besluit.
De werknemer bedoeld in deze paragraaf heeft recht op het volgende dagbedrag:
1° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de eerste vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) gedurende de rest van die periode, zoals bepaald op basis van de artikelen 114 en 116, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, het bedrag in functie van de fase van de eerste vergoedingsperiode waarin de werknemer zich bevindt;
b) daarna, gedurende een periode gelijk aan het verschil tussen 24 maanden en het gedeelte van de eerste vergoedingsperiode dat gelegen is na 30 juni 2025 of, indien van toepassing, na de datum bedoeld in het tweede lid, het bedrag dat overeenstemt met de eerste fase van de tweede vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026;
c) daarna het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026;
2° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de tweede vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) gedurende 12 maanden, het bedrag dat overeenstemt met de fase van de tweede vergoedingsperiode waarin de werknemer zich bevindt op 30 juni 2025;
b) daarna het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b), of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026;
3° in het geval de werknemer op 30 juni 2025 vergoed wordt overeenkomstig de derde vergoedingsperiode, bedoeld in artikel 114 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026:
a) tot 28 februari 2026: het bedrag bedoeld in artikel 114, § 3, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026;
b) vanaf 1 maart 2026: het bedrag bedoeld in artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, d), van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026.
Voor de toepassing van het derde lid op de werknemer die op 30 juni 2025 niet effectief werkloosheidsuitkeringen geniet, ofwel omdat hij voor het eerst uitkeringen vraagt na deze datum, ofwel omdat er op die datum een onderbreking loopt in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991 die het gevolg is van een tewerkstelling als loontrekkende of een vestiging als zelfstandige in hoofdberoep, wordt er rekening gehouden met de datum van de eerste nieuwe uitkeringsaanvraag bedoeld in artikel 133, § 1, 1° of 2°, van het voormelde koninklijk besluit van 25 november 1991.
Tijdens de periode waarvoor de werknemer bedoeld in deze paragraaf het recht op uitkeringen behouden, wordt het bedrag van de uitkering verder bepaald in toepassing van artikel 114, §§ 1, 2, 3, 4, 5, 5bis en 7, artikel 116, §§ 2 en 4, en artikel 118, §§ 1 en 2, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026.
§ 3. De bepalingen van paragraaf 2 zijn van toepassing op de werknemer die een voldoende beroepsverleden bewijst, zonder de leeftijd van 55 jaar te hebben bereikt.
Zijn recht op uitkeringen wordt evenwel beperkt in toepassing van paragraaf 1.
§ 4. De paragrafen 1 tot 3 zijn niet meer van toepassing indien de werknemer, wanneer hij na een onderbreking bedoeld in artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991, vanaf 1 maart 2026 een uitkeringsaanvraag indient als volledig werkloze voor alle dagen van de week, de toelaatbaarheidsvoorwaarden van artikel 30 of 33, van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing vanaf 1 maart 2026, vervult.
(NOTA : bij arrest nr. 96/2026 van 10-09-2026 (2026-09-10/16, B.St. 13-11-2026, p. 60378), heeft het Grondwettelijk Hof artikel 212, § 1, tweede lid, 4° tot 6°, van de programmawet van 18 juli 2025, in zoverre die bepaling voor de erin bedoelde werknemers in een kortere duur van het recht op werkloosheidsuitkeringen voorziet dan de duur van twaalf maanden die in de regel voortvloeit uit de nieuwe algemene regeling waarin artikel 169 van dezelfde wet voorziet vernietigd)
```

### programme-act-2025-07-18 p-6345d95e8a5b729bbece2fc0 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 213. De werknemer die de anciënniteitstoeslag geniet bedoeld in artikel 126 het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026, behoudt deze toeslag nog tot uiterlijk 30 juni 2026, doch in ieder geval beperkt tot de periode bedoeld in artikel 212.
In afwijking van het eerste lid, behoudt de werknemer de toeslag zonder beperking indien hij een beroepsverleden van 30 jaar bewijst, berekend volgens de regels voorzien in artikel 214.
```

### programme-act-2025-07-18 p-bcefec435d2d09b2eda84faa (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 214. Voor de toepassing van de artikelen 212 en 213 wordt het beroepsverleden berekend volgens de bepalingen van dit artikel.
Voor de toepassing van de artikelen 212, §§ 2 en 3, en 213, tweede lid, moet de werkloze het volgende aantal jaren beroepsverleden bewijzen:
1° 30 jaar, indien:
a) ofwel de werkloze op 30 juni 2025 effectief uitkeringen geniet;
b) ofwel de werkloze op 30 juni 2025 niet effectief uitkeringen geniet, maar er geen onderbreking is in de zin van artikel 138, eerste lid, 3°, van het voormelde koninklijk besluit van 25 november 1991;
c) ofwel de eerste uitkeringsaanvraag bedoeld in artikel 133, § 1, 1°, 2° of 7°, van het voormelde koninklijk besluit van 25 november 1991, na 30 juni 2025, gelegen is vóór 1 januari 2026;
d) ofwel de werkloze de anciënniteitstoeslag genoot vóór 1 januari 2026;
2° 31 jaar indien de eerste uitkeringsaanvraag bedoeld in artikel 133, § 1, 1°, 2° of 7°, van het voormelde koninklijk besluit van 25 november 1991, na 30 juni 2025, gelegen is in 2026;
3° 32 jaar indien de eerste uitkeringsaanvraag bedoeld in artikel 133, § 1, 1°, 2° of 7°, van het voormelde koninklijk besluit van 25 november 1991, na 30 juni 2025, gelegen is in 2027;
4° 33 jaar indien de eerste uitkeringsaanvraag bedoeld in artikel 133, § 1, 1°, 2° of 7°, van het voormelde koninklijk besluit van 25 november 1991, na 30 juni 2025, gelegen is in 2028;
5° 34 jaar indien de eerste uitkeringsaanvraag bedoeld in artikel 133, § 1, 1°, 2° of 7°, van het voormelde koninklijk besluit van 25 november 1991, na 30 juni 2025, gelegen is in 2029;
6° 35 jaar indien de eerste uitkeringsaanvraag bedoeld in artikel 133, § 1, 1°, 2° of 7°, van het voormelde koninklijk besluit van 25 november 1991, na 30 juni 2025, gelegen is na 2029.
Voor de toepassing van het tweede lid wordt het beroepsverleden berekend overeenkomstig artikel 124, 3°, zoals van toepassing vóór 1 maart 2026 en wordt het verhoogd met de dagen van aanwezigheid onder de wapens wegens oproeping of wederoproeping en de dagen van dienst als gewetensbezwaarde of de dagen van prestaties als dienstplichtige die krachtens de betrokken wetgeving met legerdienst gelijkgesteld worden.
Voor de toepassing van artikel 212, § 1, tweede lid, 1° en 2°, wordt verstaan onder beroepsverleden als loontrekkende:
1° de arbeidsdagen bedoeld in artikel 37, §§ 1 en 2, van het koninklijk besluit;
2° de volgende gelijkgestelde dagen:
a) de dagen wettelijke vakantie en de dagen vakantie krachtens algemeen verbindend verklaarde collectieve arbeidsovereenkomst, indien ze aanleiding hebben gegeven tot betaling van vakantiegeld, alsook de dagen gedekt door vakantiegeld gelegen in een periode van volledige werkloosheid;
b) de feest- of vervangingsdagen waarvoor door de werkgever een loon werd betaald;
c) de dagen van arbeidsongeschiktheid met gewaarborgd loon tweede week en de dagen van arbeidsongeschiktheid met aanvulling-voorschot overeenkomstig de collectieve arbeidsovereenkomsten nr. 12bis of nr. 13bis;
d) de dagen inhaalrust;
```

### programme-act-2025-07-18 p-e0ed59383bf658213a657120 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
e) de niet gepresteerde dagen gelegen in een arbeidsovereenkomst en waarvoor een loon werd uitbetaald dat in toepassing van artikel 37, § 1, van het koninklijk besluit van 25 november 1991 ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik, en waarop de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht;
f) de dagen waarvoor de werknemer een moederschapsuitkering geniet, de periode van arbeidsverbod bedoeld in artikel 39, tweede lid, van de wet van 16 maart 1971 of de dagen in het kader van het vaderschaps- of het adoptieverlof bedoeld in artikel 30, § 2, of 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
g) de dagen staking, de dagen lock-out en de dagen tijdelijke werkloosheid ingevolge staking of lock-out;
h) de dagen van uitoefening van de functie van rechter in sociale zaken;
i) de dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen;
j) de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27, 2°, a), van het koninklijk besluit van 25 november 1991 werd toegekend;
De met arbeidsdagen gelijkgestelde dagen worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.
```

### unemployment-ministerial-decree-1991 p-524d9f3122d515ed434371a8 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 71.[1 De opleidingen die voorbereiden op een tewerkstelling in de kritische zorgfuncties als verpleegkundige of zorgkundige, bedoeld in artikel 114, § 2/1, van het koninklijk besluit, worden opgenomen in een lijst als bijlage bij dit besluit.]1
----------
(1)<MB 2026-10-20/01, art. 3, 136; Inwerkingtreding : 01-03-2026>
Afdeling V. - Het begrip gemiddeld dagloon voor de minder-valide werknemer. (opgeheven) <MB 2003-04-08/48, art. 2, 064; Inwerkingtreding : 01-04-2003>
```

### unemployment-royal-decree-1991 p-cc1579940108b1871925fa79 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 114bis.[1 De werknemer van wie het recht op de toepassing van hoofdstuk XII afgelopen is op grond van artikel 184, § 1, eerste lid, 1° tot 3°, heeft recht op een forfaitaire werkloosheidsuitkering als hij voldoet aan de volgende, cumulatieve voorwaarden:
1° hij heeft ten minste één kunstwerkuitkering ontvangen in de laatste toepassingsperiode;
2° hij dient bij een uitbetalingsinstelling een uitkeringsaanvraag conform artikel 133 in waarin hij uitdrukkelijk vraagt om die forfaitaire werkloosheidsuitkering te ontvangen;
3° de aanvraag bedoeld in 2° moet aankomen bij het werkloosheidsbureau binnen een termijn van 12 maanden die ingaat op de dag volgend op de dag waarop het recht op de toepassing van hoofdstuk XII is afgelopen op grond van artikel 184, § 1, eerste lid, 1° tot 3°.
De voormelde termijn van 12 maanden wordt verlengd met het aantal dagen dat begrepen is in de periode van:
1° arbeidsongeschiktheid die aanleiding heeft gegeven tot de betaling van een vergoeding in toepassing van de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, of van een vergoeding van de schade die voortvloeit uit arbeidsongevallen, ongevallen op de weg van en naar het werk en beroepsziekten, als de ononderbroken duur ervan ten minste drie maanden bedraagt;
2° dekking door moederschapsuitkeringen en uitkeringen toegekend in het kader van het adoptie- en vaderschapsverlof.
Het bedrag van de forfaitaire uitkering bedoeld in het eerste lid stemt overeen met dat van de uitkering bedoeld in [2 artikel 115, § 1, eerste lid, 1°, b), 2°, b) of 3°, e)]2.
De forfaitaire uitkering bedoeld in het eerste lid wordt voor de toepassing van [2 artikel]2 97 niet gelijkgesteld met werkloosheidsuitkeringen.".
```

### unemployment-royal-decree-1991 p-fc3a9502768c8b100693f879 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 38bis.
<Opgeheven bij W 2025-07-18/06, art. 109, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Overgang naar een andere uitkering.
```

### programme-act-2025-07-18 p-30cb69966f4b709c4988641b (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 206. In artikel 92, § 2, van hetzelfde ministerieel besluit, laatstelijk gewijzigd bij ministerieel besluit van 20 juni 2024, wordt het vierde lid opgeheven.
Afdeling 4. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2025-07-18 p-3c5cee74ff3fcd54e58f86b9 (cited by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026.
In afwijking van de vorige leden, treedt artikel 151 in werking vanaf 1 januari 2026.
```

### programme-act-2025-07-18 p-8349ff01b7b8f63703482921 (context by lk-6d378e8f-7fb8-4239-a9cd-3f4535d8adfa)

```text
Art. 208. Artikel 118, 1°, is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (cited by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 5bis.[1 § 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° het tijdstip van het begin van de prestatie;
2° het tijdstip van het einde van de prestatie.
§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comité voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comité van de gebruiker vermelden.]2 ]1
[3 § 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 6.[1 § 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comité voor de uitzendarbeid de volgende gegevens mee :
1° de datum van aanvang van tewerkstelling bij de gebruiker;
2° de datum van het einde van de tewerkstelling bij de gebruiker;
3° het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4° het nummer van het Paritair Comité voor de uitzendarbeid;
5° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1° het tijdstip van het begin van de prestaties;
2° het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 § 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comité voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in § 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

### rsz-royal-decree-1969 p-c3838846774bf0249ff59135 (context by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
(5)<KB 2020-04-09/08, art. 3, 208; Inwerkingtreding : 01-03-2020>
(6)<KB 2020-12-28/04, art. 2, 217; Inwerkingtreding : 01-01-2021; Opheffing : 31-12-2021>
(7)<KB 2023-11-08/03, art. 2, 242; Inwerkingtreding : 01-07-2023>
(8)<KB 2023-12-17/13, art. 2, 244; Inwerkingtreding : 01-01-2024>
(9)<KB 2024-03-21/18, art. 2, 248; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-04-14/05, art. 2, 259; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-8995a7bce270b7d6df18d9f5 (cited by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 31ter.[1 Een werknemer die wordt tewerkgesteld bij een werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het Hotelbedrijf wordt, voor de toepassing van dit artikel, beschouwd als een gelegenheidswerknemer indien de werkgever en de werknemer een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk sluiten van maximaal 2 opeenvolgende dagen.
Voor de werknemer die in bovenvermeld statuut zijn eerste 50 dagen per jaar presteert en voor de werkgever of, indien de werkgever ressorteert onder het paritair comité voor de uitzendarbeid, de gebruiker die dat jaar zijn eerste [3 200 dagen]3 gebruik maakt van gelegenheidswerknemers in deze sector, worden de bijdragen verschuldigd voor deze gelegenheidswerknemers ten aanzien van wie de werkgever gebruik maakt van artikel 5bis, § 3, 1° of 2°, van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, hierna gelegenheidswerknemers genoemd, berekend op een forfait van [2 ...]2 7,5 euro per begonnen uur [2 zonder meer te kunnen bedragen dan zes maal dit uurforfait of zes maal dit uurforfait per dagblok]2.
[4 Het bedrag in het vorige lid wordt aangepast overeenkomstig de bepalingen van artikel 32bis, §§ 1 en 2.]4
De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf dient, uitgezonderd indien hij een aangifte doet bedoeld in artikel 5bis, § 3, 1° van het voornoemde koninklijk besluit van 5 november 2002, een register voor werktijdregeling, bedoeld in artikel 4, § 3 van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, bij te houden waarin de gelegenheidswerknemers worden vermeld.
Onverminderd de bepalingen van het tweede lid van dit artikel, wanneer de onmiddellijke aangifte van tewerkstelling gedaan is voor een dagblok, overeenkomstig artikel 5bis, § 3, 2° van het voornoemde koninklijk besluit van 5 november 2002, terwijl het register voor werktijdregeling, bedoeld in artikel 4, § 3, van voornoemd koninklijk besluit nr. 5 van 23 oktober 1978, aangeeft, dat de werknemer meer uren heeft gepresteerd alsook wanneer de effectieve prestaties het aantal aangegeven uren overschrijden, worden de bijdragen verschuldigd voor de gelegenheidswerknemers berekend op het forfaitair dagblok van 45 euro, [4 ...]4 aangepast overeenkomstig de bepalingen van [4 artikel 32bis, §§ 1 en 2]4.
De voor de gelegenheidswerknemers verschuldigde bijdragen worden berekend op de werkelijke lonen, zonder dat deze lager kunnen zijn dan de forfaitaire daglonen bedoeld in artikel 25 voor de functie die de werknemer bekleedt, wanneer het bovengenoemde artikel op hem van toepassing zou zijn geweest :
1° wanneer de werkgever die er niet van vrijgesteld is, bij toepassing van het vierde lid, niet in het bezit is van het register voor werktijdregeling bedoeld in artikel 4, § 3, van het voornoemde koninklijk besluit nr. 5 van 23 oktober 1978 of het niet dagelijks bijhoudt;
2° wanneer de werkgever nalaat dagelijks de onmiddellijke aangifte van tewerkstelling te doen overeenkomstig artikel 5bis, § 3, van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling. "
De voor de gelegenheidswerknemer verschuldigde bijdragen worden berekend op het loon waarop de gelegenheidswerknemer recht zou hebben gehad indien hij was aangegeven conform artikel 25, onder de functie "Oberkelner(in) restaurant", met referentienummer 211B, zoals voorzien in artikel 2 van het ministerieel besluit van 30 april 2007 houdende uitvoering van artikel 25, § 1, eerste en tweede lid van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, indien het aan de werknemer toegekende contingent van 50 dagen, of het aan de werkgever toegekende contingent van [3 200 dagen]3 wordt overschreden.]1
----------
(1)<Hersteld bij KB 2013-11-12/06, art. 4, 162; Inwerkingtreding : 01-10-2013>
(2)<KB 2014-05-27/13, art. 1, 171; Inwerkingtreding : 01-04-2014>
(3)<KB 2015-10-23/08, art. 1, 179; Inwerkingtreding : 01-07-2015>
(4)<KB 2018-03-18/08, art. 3, 199; Inwerkingtreding : 01-01-2018>
```

### rsz-royal-decree-1969 p-aa6341f32d1482045762955d (context by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 32.<KB 2007-04-21/44, art. 3, 133; Inwerkingtreding : 01-01-2007> § 1. De forfaitaire daglonen bedoeld [1 in artikel 26, § 1]1, worden gekoppeld aan de schommelingen van het prijsindexcijfer bedoeld in artikel 2 van het koninklijk besluit van 24 december 1993 tot uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen. Deze koppeling zal gebeuren overeenkomstig het bepaalde in artikel 16 van de wet met dien verstande dat voor de toepassing van dit artikel 16, door indexcijfer der consumptieprijzen moet verstaan worden, het prijsindexcijfer zoals hiervoor omschreven.
De eurogedeelten worden afgerond naar de hogere cent wanneer de derde decimaal gelijk is aan of hoger is dan vijf en naar de lagere cent wanneer de derde decimaal lager is dan vijf.
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
----------
(1)<KB 2016-07-15/03, art. 4, 184; Inwerkingtreding : 01-01-2017>
(2)<KB 2018-03-18/08, art. 4, 199; Inwerkingtreding : 01-01-2018>
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (context by lk-7a540b78-0841-412c-868b-6131b7c4fa19)

```text
Art. 7.Samen met de gegevens opgesomd in de artikelen 4 tot en met 6, deelt de werkgever voor de personen, bedoeld in artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de volgende gegevens mee :
1° een aanduiding van de hoedanigheid van student;
2° het adres van de plaats van de uitvoering van de overeenkomst, indien dit adres verschilt van (het adres van de maatschappelijke zetel van de werkgever dat in de Kruispuntbank van Ondernemingen wordt ingeschreven); <KB 2005-10-14/38, art. 4, 007; Inwerkingtreding : 01-07-2006>
3° de datum van het einde van de uitvoering van de overeenkomst.
[2 4° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17bis van voormeld koninklijk besluit van 28 november 1969, waarop de student zal worden tewerkgesteld.]2
----------
(1)<W 2011-07-28/07, art. 3, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,1°, 016; Inwerkingtreding : 01-12-2016>
```

### unemployment-royal-decree-1991 p-cdc7f3fe174462c882a20fe2 (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
(2)<KB 2017-06-14/11, art. 1, 263; Inwerkingtreding : 01-01-2018>
(3)<W 2025-07-18/06, art. 174, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-d5d20e298a9c061b50dbb221 (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 119.De Minister bepaalt na advies van het beheerscomité:
(1° de voorwaarden die moeten vervuld zijn om een loon in aanmerking te nemen als berekeningsbasis voor de werkloosheidsuitkering en het loon dat geldt als berekeningsbasis bij ontstentenis van een loon;) <KB 2001-06-10/62, art. 2, 099; Inwerkingtreding : onbepaald >
2° de berekeningswijze van het gemiddeld dagloon en loonschijven waarop de werkloosheidsuitkeringen worden berekend;
3° wat verstaan wordt onder beroepsverleden als loontrekkende, evenals de voorwaarden en de modaliteiten volgens dewelke het beroepsverleden wordt berekend;
4° [2 ...]2
----------
(1)<KB 2012-07-23/01, art. 23, 206; Inwerkingtreding : 01-11-2012>
(2)<W 2025-07-18/06, art. 175, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 3. - Bedrag van de bijzondere werkloosheidsuitkering voor de minder-valide. (opgeheven) <KB 2003-04-08/47, art. 6, 128; Inwerkingtreding : 01-04-2003>
```

### unemployment-royal-decree-1991 p-abf31dfe7c79a4653075c4cb (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 120. (opgeheven) <KB 2003-04-08/47, art. 6, 128; Inwerkingtreding : 01-04-2003>
```

### unemployment-ministerial-decree-1991 p-bd2499c88bd94b78f54ae8fa (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 66.Voor de tijdelijk werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt, het (gemiddeld dagloon) waarop de werknemer recht zou hebben voor de lopende arbeidscyclus. <MB 2003-01-10/34, art. 6, 061; Inwerkingtreding : 01-01-2003>
[1 In afwijking van het eerste lid geldt het loon, dat in toepassing van artikel 65 in aanmerking wordt genomen, als berekeningsbasis voor de werkloosheidsuitkering van de tijdelijk werkloze, indien het :]1
1° (werknemer betreft die het werk hervat heeft na 30 juni 2000 en ten minste 45 jaar was op het tijdstip van de werkhervatting, behalve indien het loon bedoeld in het eerste lid hoger is dan het loon dat voorheen als berekeningsbasis gold;) <MB 2000-07-09/33, art. 1, 050; Inwerkingtreding : 01-07-2000>
2° [1 een deeltijdse werknemer betreft die overeenkomstig artikel 104, § 1bis, van het koninklijk besluit een inkomensgarantie-uitkering geniet;]1
(3° deeltijdse werknemer met behoud van rechten betreft.) <MB 1993-05-27/30, art. 6, 013; Inwerkingtreding : 01-06-1993>
----------
(1)<MB 2013-06-07/04, art. 2, 099; Inwerkingtreding : 01-07-2013>
```

### unemployment-ministerial-decree-1991 p-873a4c4b5be6bfdd6850d57d (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 67. § 1. Het gemiddeld dagloon van de werknemer die recht heeft op een vast maandloon is gelijk aan 1/26e van dit maandloon.
Het gemiddeld dagloon van de werknemer die recht heeft op een vast uurloon wordt bekomen door dit uurloon te vermenigvuldigen met Q/6.
Het gemiddeld dagloon van de werknemer die geen recht heeft op een vast loon is gelijk aan het loon dat de werknemer ontvangen heeft voor de arbeidscyclus, (met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) gedeeld door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk,) en vermenigvuldigd met Q/6. <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
Het gemiddeld dagloon van de tijdelijke leerkracht is gelijk aan 1/312e van het voltijdse jaarloon vermenigvuldigd met Q/S.
Het gemiddeld dagloon van de werknemer waarvoor de bijdragen voor de sociale zekerheid ingehouden werden op een forfaitair dagloon is gelijk aan dit forfaitair dagloon voorzien in geval van tewerkstelling in het zesdaagse stelsel.
§ 2. In afwijking van § 1 is het gemiddeld dagloon van de vrijwillig deeltijdse werknemer gelijk aan het gemiddeld uurloon vermenigvuldigd met S/6.
Het gemiddeld uurloon wordt bekomen door het loon dat de werknemer ontvangen heeft voor de arbeidscyclus (, met uitsluiting van het loon dat betrekking heeft op overwerk zoals bepaald in artikel 29 van de arbeidswet van 16 maart 1971,) te delen door het aantal betaalde uren, met uitsluiting van het aantal uren (dat overeenstemt met bedoeld loon voor overwerk). <MB 2003-01-10/34, art. 7, 061; Inwerkingtreding : 01-01-2003>
```

### unemployment-ministerial-decree-1991 p-1137812c133c4985a47ec933 (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 68. <MB 2003-01-10/34, art. 8, 061; Inwerkingtreding : 01-01-2003> Voor de houthakker die per taak wordt bezoldigd, de huisarbeider die een stuk- of een taakloon ontvangt en elke andere werknemer die per taak wordt bezoldigd wordt de werkloosheidsuitkering berekend op het referteloon bedoeld in artikel 5 indien de werknemer voor het kwartaal voorafgaand aan het kwartaal van de uitkeringsaanvraag, zoals bedoeld in artikel 3, § 1, eerste lid, van het koninklijk besluit van 10 juni 2001 betreffende het gemiddeld dagloon, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, geen loon ontvangen heeft of een loon ontvangen heeft dat minder dan driemaal het referteloon bedraagt.
Wanneer de uitkeringsaanvraag uitgesteld werd ten gevolge van overmacht, wordt het kwartaal bedoeld in het eerste lid vervangen door het kwartaal voorafgaand aan het kwartaal waarin de eerste dag van de overmacht gesitueerd wordt.
```

### unemployment-ministerial-decree-1991 p-91537b0c9ea4840a3a94b598 (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Artikel 1.Voor de toepassing van dit besluit wordt verstaan onder :
1° het koninklijk besluit : het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° de Minister : de Minister tot wiens bevoegdheid de werkloosheidsreglementering behoort;
3° de Rijksdienst : de Rijksdienst voor arbeidsvoorziening opgericht bij artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
4° het beheerscomité : het beheerscomité voor de Rijksdienst;
5° het advies van het beheerscomité : het advies waarvan sprake is in artikel 15 van de wet van 25 april 1963 betreffende het beheer van de instellingen van openbaar nut voor sociale zekerheid en sociale voorzorg;
6° de directeur : de directeur van het werkloosheidsbureau of de ambtenaren die door de administrateur-generaal van de Rijksdienst zijn aangegeven;
7° volledig werkloze :
a) de werkloze die niet verbonden is door een arbeidsovereenkomst;
b) de deeltijdse werknemer bedoeld in artikel 29 van het koninklijk besluit, voor de uren waarop hij gewoonlijk niet werkt;
[5 c) de kunstwerker die de toepassing van hoofdstuk XII van het koninklijk besluit van 25 november 1991 geniet en die niet verbonden is door een arbeidsovereenkomst;]5
8° tijdelijk werkloze :
a) de werkloze die door een arbeidsovereenkomst verbonden is waarvan de uitvoering tijdelijk, geheel of gedeeltelijk, geschorst is;
b) de werknemer die aan een staking deelneemt, die getroffen wordt door een lock-out of wiens werkloosheid het rechtstreeks of onrechtstreeks gevolg is van een staking of een lock-out;
c) [7 de leerling, wanneer de uitvoering van de leerovereenkomst tijdelijk geheel of gedeeltelijk wordt geschorst overeenkomstig een bepaling voorzien door of krachtens een decreet of een ordonnantie]7;
9° (opgeheven) <MB 1995-11-30/32, art. 1, 028; Inwerkingtreding : 01-01-1996>
10° (vrijwillig deeltijdse werknemer : de werknemer bedoeld in artikel 29, § 4, van het koninklijk besluit;) <MB 1993-07-15/32, art. 1, 014; Inwerkingtreding : 01-06-1993>
11° [1 uitkering : de werkloosheidsuitkering, de inschakelingsuitkering, de overbruggingsuitkering, de PWA-inkomensgarantie-uitkering [5 de kunstwerkuitkering]5 en de andere uitkeringen bedoeld in titel II, hoofdstuk IV, afdeling III van het koninklijk besluit;]1
12° inschrijving als werkzoekende : de inschrijving als werkzoekende bij de bevoegde gewestelijke dienst voor arbeidsbemiddeling;
(13° beroepsopleiding : de beroepsopleiding georganiseerd of gesubsidieerd door de gewestelijke dienst voor arbeidsbemiddeling en beroepsopleiding, alsmede de individuele beroepsopleiding in een onderneming of in een onderwijsinstelling, erkend door deze gewestelijke dienst [4 ...]4); <MB 1992-12-22/32, art. 1, 007; Inwerkingtreding : 01-06-1992>
```

### unemployment-ministerial-decree-1991 p-eebc9c938a0b9b75f145e49d (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
14° de factor " Q " : (de contractueel gemiddelde wekelijkse arbeidsduur) of de normale gemiddelde wekelijkse duurtijd van de opleiding, zoals bepaald in artikel 99, 1°, van het koninklijk besluit; <MB 2002-12-12/37, art. 1, 060; Inwerkingtreding : 01-01-2003>
15° de factor " S " : de (...) gemiddelde wekelijkse arbeidsduur, zoals bepaald in artikel 99, 2°, van het koninklijk besluit. <MB 2002-12-12/37, art. 1, 060; Inwerkingtreding : 01-01-2003>
(16° deeltijdse werknemer met behoud van rechten : de werknemer bedoeld in artikel 29, § 2 van het koninklijk besluit.) <MB 1993-05-27/30, art. 1, 013; Inwerkingtreding : 01-06-1993>
(17° het Handvest : de wet van 11 april 1995 tot invoering van het " handvest " van de sociaal verzekerde.) <MB 1999-04-30/35, art. 1, 047; Inwerkingtreding : 01-06-1999>
18° [5 ...]5
[3 19° onderbrekingsuitkeringen : de uitkeringen die door de Rijksdienst worden toegekend in toepassing van artikel 7, § 1, derde lid, l, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsmede de uitkeringen die door de bevoegde gewest- of gemeenschapsinstellingen worden toegekend in het kader van een regeling die ingevolge artikel 65 van de bijzondere wet van 6 januari 2014 met betrekking tot de Zesde Staatshervorming in de plaats treedt van de regeling bedoeld in het voormelde artikel 7, § 1, derde lid, l;]3
[5 20° kunstwerker: werknemer die door de kunstwerkcommissie als dusdanig is erkend en die beschikt over een geldig kunstwerkattest;]5
[5 21° Kunstwerkcommissie: de commissie bedoeld in de wet [6 van 16 december 2022]6 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers;]5
[5 22° individueel kunstwerkattest: het kunstwerkattest "plus" en het kunstwerkattest "starter" die door de kunstwerkcommissie afgeleverd worden;]5
[5 23° kunstwerkuitkering: de uitkering die wordt toegekend aan de werknemer bedoeld in 20° en die voldoet aan de voorwaarden bedoeld in hoofdstuk XII van het koninklijk besluit.]5
----------
(1)<MB 2011-12-28/30, art. 1, 094; Inwerkingtreding : 01-01-2012>
(2)<MB 2014-02-07/09, art. 1, 101; Inwerkingtreding : 01-04-2014>
(3)<MB 2015-07-17/07, art. 1, 106; Inwerkingtreding : 01-08-2015. Zie ook art. 5>
(4)<MB 2017-10-08/08, art. 1, 114; Inwerkingtreding : 16-11-2017>
(5)<KB 2022-07-30/10, art. 30, 125; Inwerkingtreding : 01-10-2022>
(6)<MB 2023-06-02/01, art. 1, 126; Inwerkingtreding : 18-06-2023>
(7)<W 2025-07-18/06, art. 192, 134; Inwerkingtreding : 01-03-2026>
HOOFDSTUK II. [1 - Bepalingen ter uitvoering van artikel 18 van het koninklijk besluit, betreffende het aantal van de uitbetalingsbureaus van de Hulpkas voor werkloosheidsuitkeringen.]1
----------
```

### unemployment-ministerial-decree-1991 p-50dcfb9b071738ec5421f4fe (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
(1)<MB 2024-05-15/07, art. 1, 130; Inwerkingtreding : 30-05-2024>
```

### unemployment-royal-decree-1991 p-44faf1e9410006f5b021f06d (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 98ter.[1 Voor de toepassing van [2 artikel 97]2 moet de vrijwillig deeltijdse werknemer evenveel halve uitkeringen bewijzen als het aantal uitkeringen dat vereist is voor de voltijdse werknemer. Het ontvangen aantal halve uitkeringen mag evenwel slechts in rekening worden gebracht ten belope van ten hoogste 26 halve uitkeringen per maand.
Het beheerscomité bepaalt de inhoud en het model van de documenten die gelden als aanvraag om vrijstelling bedoeld in [2 de artikelen 90 en 94ter tot 97]2.
De directeur kan in de navermelde gevallen de werkloze die bewijst dat hij te goeder trouw heeft gehandeld, gelijkstellen met een werkloze die voldeed aan de reglementaire bepalingen :
1° het dossier van de werkloze werd ingediend bij een ander werkloosheidsbureau dan datgene bedoeld in de artikelen 138, eerste lid, 4° en 142;
2° de werkloze die verhuist heeft nagelaten een nieuw dossier in te dienen in toepassing van artikel 133, § 1, 6°, of van artikel 134, § 1, 1°.
De personen die, ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus1980 tot hervorming der instellingen, door de bevoegde gewestelijke overheden zijn aangesteld voor de controle van de passieve beschikbaarheid van werklozen en voor het nemen van de beslissingen die hiermee verband houden, kunnen de werkloze die bewijst dat hij zich te goeder trouw heeft ingeschreven als werkzoekende bij een andere gewestelijke dienst voor arbeidsbemiddeling dan de bevoegde dienst bedoeld in artikel 58, gelijkstellen met een werkloze die voldeed aan de reglementaire bepalingen.]1
----------
(1)<Ingevoegd bij KB 2015-07-17/06, art. 7, 242; Inwerkingtreding : 01-08-2015>
(2)<W 2025-07-18/06, art. 163, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK IV. - Berekening van de uitkeringen.
Afdeling 1. - Aantal daguitkeringen.
Onderafdeling 1. - Algemene bepalingen.
```

### unemployment-royal-decree-1991 p-09073563713e41f1113ce950 (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 99.Voor de toepassing van dit hoofdstuk moet verstaan worden onder:
1° Q : [1 de contractueel gemiddelde wekelijkse arbeidsduur, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur of het gemiddeld aantal uren dat dient voor de berekening van de vergoeding, indien het een leerling betreft bedoeld in artikel 27, 14°;]1
(2° S : de gemiddelde wekelijkse arbeidsduur van de maatpersoon, verhoogd met de betaalde uren inhaalrust ingevolge een regeling tot vermindering van de arbeidsduur) <KB 2001-06-10/60, art. 68, 097; Inwerkingtreding : 01-01-2003>
3° P: het aantal uren waarop de werknemer tijdelijk werkloos werd gesteld in de beschouwde maand en waarvoor geen loon verschuldigd is; voor de berekening van dit aantal uren wordt, voor zover geen afwijking voorzien werd krachtens artikel 74, § 1, slechts rekening gehouden met het verlies van een volledige arbeidsdag, zoals bepaald door het (normaal werkrooster van de betrokken werknemer); <KB 2001-06-10/60, art. 68, 097; Inwerkingtreding : 01-01-2003>
4° (opgeheven) <KB 1995-12-22/54, art. 4, 052; Inwerkingtreding : 01-01-1996>
5° (opgeheven) <KB 1995-12-22/54, art. 4, 052; Inwerkingtreding : 01-01-1996>
----------
(1)<KB 2014-07-01/09, art. 12, 237; Inwerkingtreding : 01-07-2015>
Onderafdeling 2. - Uitkeringsstelsel in geval van volledige werkloosheid.
```

### unemployment-royal-decree-1991 p-99cb6f76546bb550f447f382 (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 100.[1 De voltijdse werknemer en de jonge werknemer bedoeld in artikel 36 kunnen, in geval van volledige werkloosheid, uitkeringen genieten voor alle dagen van de week, behalve de zondagen.]1
----------
(1)<W 2025-07-18/06, art. 164, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-ministerial-decree-1991 p-77ad4d0ba566a69524b338fa (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 64. <MB 2001-11-30/31, art. 4, 055; Inwerkingtreding : 01-01-2002> De bedragen vermeld in deze afdeling worden gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113 van het koninklijk besluit.
Afdeling II. - Het begrip gemiddeld dagloon.
```

### unemployment-ministerial-decree-1991 p-71afdcd8107556b947b27397 (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 65. § 1. Voor de volledig werkloze is het loon dat als berekeningsbasis voor de werkloosheidsuitkering geldt het (gemiddeld dagloon, waarop hij normaal recht had op het einde van de recentste ononderbroken periode van tenminste vier weken tijdens dewelke hij in dienst was bij dezelfde werkgever). <MB 2003-01-10/34, art. 5, 061; Inwerkingtreding : 01-01-2003>
(Tweede en derde lid opgeheven). <MB 2008-01-15/31, art. 1, 085; Inwerkingtreding : 01-02-2008>
§ 2. (Bij gebrek aan loon in de zin van § 1, of ingeval het loon lager is dan het referteloon bedoeld in artikel 5, wordt de werkloosheidsuitkering berekend op basis van dat referteloon.) <MB 1995-11-30/32, art. 8, 028; Inwerkingtreding : 01-01-1996>
Voor de werknemer die, op het tijdstip waarop hij volledig werkloos wordt gesteld, onderbrekingsuitkeringen geniet ten gevolge van de onderbreking van zijn beroepsloopbaan of de vermindering van de arbeidsprestaties, wordt voor de toepassing van § 1 rekening gehouden met het loon dat hij zou verdiend hebben, indien hij zijn beroepsloopbaan niet onderbroken had of zijn arbeidsprestaties niet verminderd had.
```

### unemployment-royal-decree-1991 p-88b90f2f5689cc6d2c018766 (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
(§ 5. De Minister bepaalt, na advies van het beheerscomité, wat verstaan wordt onder samenwonen, beroepsinkomen, vervangingsinkomen en pleegouders, en welke voorwaarden vervuld moeten zijn om als financieel ten laste te worden beschouwd.) <KB 1996-08-04/58, art. 4, 054; Inwerkingtreding : 01-09-1996>
De Minister kan, na advies van het beheerscomité, onder de voorwaarden en de modaliteiten die hij vaststelt, de bepaling van § 1, eerste lid, 6°, toepasselijk verklaren op de werknemer die recht heeft op een aanvullende vergoeding op grond van een collectieve arbeidsovereenkomst die, met betrekking tot de procedure en de aanvullende vergoeding, gelijkwaardige bepalingen voorziet als deze opgenomen in de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990.
[1 De Minister bepaalt na advies van het beheerscomité, hoe het dagbedrag van de werkloosheidsuitkering van de werknemer met gezinslast bedoeld in § 1, eerste lid, 1°, die niet langer vergoed wordt overeenkomstig de eerste vergoedingsperiode, wordt bepaald, indien de partner waarmee de werkloze samenwoont een inkomen geniet uit arbeid in loondienst en slechts na verloop van elke maand kan worden vastgesteld of het bedrag van dit inkomen het door de Minister vastgestelde grensbedrag al of niet overschrijdt.]1
----------
(1)<KB 2012-07-23/01, art. 17, 206; Inwerkingtreding : 01-11-2012>
```

### unemployment-royal-decree-1991 p-c7806dc2c2ce4e8daa6f9909 (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 111.(Voor de toepassing van deze afdeling wordt onder gemiddeld dagloon begrepen, het gemiddeld dagloon zoals bedoeld in het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip " gemiddeld dagloon " wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht. Er wordt enkel rekening gehouden met bedragen of voordelen waarop inhoudingen voor de sociale zekerheid, sector werkloosheid, verschuldigd zijn.) <KB 2001-06-10/62, art. 1, 099; Inwerkingtreding : 01-01-2003>
[5 Het gemiddeld dagloon van de werknemer wordt in aanmerking genomen ten belope van één van de navermelde grensbedragen :
1° [10 grensbedrag A1, gelijk aan 92,3956 euro per dag;]10
[10 1° /1 grensbedrag A2, gelijk aan 86,8727 euro per dag;]10
2° grensbedrag B, gelijk aan [9 70,6721 euro]9 per dag;
3° grensbedrag C, gelijk aan [9 75,8270 euro]9 per dag;
4° grensbedrag AX, gelijk aan [9 65,2262 euro]9 per dag; dit grensbedrag geldt voor de berekening van de uitkering van de werknemer die jeugd- of seniorvakantie geniet;
5° [10 ...]10
6° grensbedrag AZ, gelijk aan [9 63,5679 euro]9 per dag; dit grensbedrag geldt voor de berekening van de uitkering van de werkloze die het stelsel van werkloosheid met bedrijfstoeslag of de aanvullende vergoeding van ontslagen bejaarde grensarbeiders geniet.]5
[2 De in het tweede lid vermelde bedragen worden gekoppeld aan de spilindex 103,14 geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113. Het vijfde cijfer na de komma wordt weggelaten en leidt tot een verhoging met één eenheid van het vorige cijfer indien het minstens 5 bereikt.]2
[3 ...]3
[1 Vijfde lid opgeheven.]1
----------
(1)<KB 2011-03-23/04, art. 1, 199; Inwerkingtreding : 01-03-2011. Overgangsbepaling : art. 7>
(2)<KB 2012-07-23/01, art. 18, 206; Inwerkingtreding : 01-11-2012>
(3)<KB 2013-01-22/02, art. 3, 212; Inwerkingtreding : 01-11-2012>
(4)<KB 2015-07-20/04, art. 1, 241; Inwerkingtreding : 01-07-2015>
(5)<KB 2017-09-03/06, art. 1, 265; Inwerkingtreding : 01-09-2017>
(6)<KB 2019-06-02/03, art. 1,1°-1,3°; 1,5°-1,6°, 290; Inwerkingtreding : 01-09-2019>
(7)<KB 2019-06-02/03, art. 1,4°, 290; Inwerkingtreding : 01-01-2020>
```

### unemployment-royal-decree-1991 p-48425f3c91e5634f2631bb8e (cited by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
(8)<KB 2021-07-14/11, art. 1, 299; Inwerkingtreding : 01-07-2021>
(9)<KB 2023-01-29/02, art. 1, 313; Inwerkingtreding : 01-07-2023>
(10)<W 2025-07-18/06, art. 167, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-76a8d427dfa981d23dab5dbe (context by lk-937c97f3-e841-4a4e-b3d9-45da22573db5, lk-b866936d-26aa-483b-8ea6-ac63317874f1, lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Art. 112. Voor de toepassing van deze afdeling worden de maanden van datum tot datum berekend.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3d4d6f00f2d4af3a781604aa (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART. 2.1.1. (vanaf )
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1812ee0b3d57ba8b038de841 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7375897aaff8b15b7cebdf39 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 2. De in dit deel opgenomen beleidstaken hebben betrekking op een aantal van de taken die de overheid moet waarnemen om de gestelde kwaliteitsnormen te handhaven of te realiseren (zoals op het vlak van het vergunningen-beleid), op gegevensinventarisatie, op informatieverstrekking en op communicatie aan de EU-commissie of aan andere lid-staten.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2a2765a1fd09c38d6c50130b (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 3. De beleidstaken met betrekking tot de gegevensinventarisatie, de informatieverstrekking en de communicatie aan de EU-commissie of aan andere lid-staten worden waargenomen door de minister, mits voorbereiding door de vermelde administraties.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e07083c122ce08a951e49c8b (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART. 2.5.1.1. (vanaf 2026-12-11)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f5d8e3da607c1b7aa02d0740 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 1. Als milieukwaliteitsnormen voor de lucht gelden de normen, opgenomen in bijlage 2.5.1 en 2.5.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1b3baec7ac5ac4e19fad4614 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 2. Als milieukwaliteitsnormen voor stofneerslag gelden de normen, opgenomen in bijlage 2.5.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-859acd5d98c8f3ac85f9f1be (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 5.32.7bis.2.2. (vanaf 2019-10-01)
De wapens en munitie
De gebruikte wapens zijn hagelwapens met een gladde loop met maximumkaliber 12. De schouderriem is verwijderd.
De patronen mogen niet langer zijn dan 70 mm, en de vulling ervan bedraagt ten hoogste 28 g. De diameter van de staalkorrels is ten hoogste 3 mm.
De verplichtingen, vermeld in het eerste en tweede lid, zijn niet van toepassing op hagelwapens met historische, folkloristische of decoratieve waarde als vermeld in het koninklijk besluit van 20 september 1991 betreffende de vuurwapens met historische, folkloristische of decoratieve waarde en de vuurwapens die voor het schieten onbruikbaar zijn gemaakt.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3bc22f2cd183e292fcbf83b3 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 5.32.7bis.2.3. (vanaf 2019-10-01)
Geluid
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op kleischietstanden in openlucht. De schietactiviteiten zijn evenwel alleen toegelaten gedurende de periode van 10 uur tot 19 uur op zon- en feestdagen en van 10 uur tot 21 uur op de andere dagen.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die maatregelen in een register. Ook de controle en de wijze van controle op de maatregelen worden in het register vermeld. De exploitant houdt het register altijd ter beschikking van de toezichthouder. Naargelang de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van een oordeelkundige (her)schikking van de geluidsbronnen, geluidsarme installaties en toestellen, geluidsisolatie of -absorptie of -afscherming. Het maximale emissieniveau wordt per discipline en per categorie bepaald. Daarbij wordt rekening gehouden met de best beschikbare verantwoorde technieken. Dit maximale emissieniveau wordt ingeschreven in het register.
BIJLAGE 2.5.1. (vanaf 2019-10-01)
De volgende milieukwaliteitsnormen, waarbij het volume moet herleid worden tot op een temperatuur van 293 K en een druk van 101,3 kPa, gelden:
parameter referentiemethode | eenheid | richtwaarde | grenswaarde | evenwaardige methode
cadmium | µg/Cdm3 | - | 0,04 als jaarlijkse gemiddelde concentratie te meten op dagbasis | atoomabsoptiespectrofotometrie NBN EN 14902 X - stralen fluorescentie (B.S. dd. 09.10.1981)
chloor | µg/m3 | - | 300 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden | methyloranje (spectrofotometrische methode) VDI 2458
chloorwaterstof | µg/Clm3 | - | 300 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden | ionchromatografie (terugberekening uit totaal chloridengehalte)
monovinylchloride VDI 3494 (gaschromatografie gecombineerd met adsorptie op actief kool) | µg/m3 | - | 10 als 98-percentiel van alle tijdens het kalenderjaar gemeten halfuurswaarden of als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden
fluorwaterstof spec - ion elektrode NBN T94-501 | µg/m3 | - | 3 als 98-percentiel van alle tijdens het kalenderjaar gemeten 24-uurswaarden
Asbest TEM (transmissie elektronenmicroscopie) | asbestvezels/m3 (l>5 µm, d < 3 µm) | 500 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis | 1.000 als jaarlijkse gemiddelde concentratie, te meten op 24-uurs of 48-uursbasis 5.000 als maximaal gemiddelde concentratie over 24 uur
In afwijking van de bepalingen van het eerste lid is elke andere meetmethode die volgens een code van goede praktijk evenwaardig is, toegelaten. In kolom 5 van de tabel worden een reeks van dergelijke methoden opgesomd.
De vermelde richt- en grenswaarden dienen in voorkomend geval omgerekend voor toepassing van de aangewende meet- en analysemethode.
BIJLAGE 4.1.12. (vanaf 2019-10-01)
klik hier
* In bijlage 4.1.12. worden met ingang van 1 oktober 2019 de volgende wijzigingen aangebracht:
1° de bepaling
"departement Leefmilieu, Natuur en Energie
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bc55cf5c65e2b0c59be4cedf (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
Afdeling Milieu-inspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.lne.be"
wordt vervangen door de bepaling
"departement Omgeving
Afdeling Handhaving - Omgevingsinspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.omgevingvlaanderen.be";
2° de woorden "de buitendienst van de afdeling Milieu-inspectie" worden telkens vervangen door "de omgevingsinspectie van de afdeling Handhaving";
3° de woorden "uw buitendienst" worden vervangen door "de omgevingsinspectie van uw provincie";
4° aan punt 2 wordt de volgende bepaling toegevoegd:
" exploitatieadres:";
5° punt 22 wordt vervangen door wat volgt:
Bezorg deze melding aan de omgevingsinspectie van de afdeling Handhaving van de provincie waarin de inrichting gelegen is. U vindt de adressen hieronder.
Afdeling Handhaving Antwerpen Lange Kievitstraat 111-113 bus 62 2018 Antwerpen Tel.: 03 224 64 25 E-mail: omgevingsinspectie.ant@vlaanderen.be | Afdeling Handhaving Vlaams-Brabant Diestsepoort 6 bus 71 3000 Leuven Tel.: 016 66 60 70 E-mail: omgevingsinspectie.vbr@vlaanderen.be
Afdeling Handhaving Limburg Koningin Astridlaan 50 bus 5 3500 Hasselt Tel.: 011 74 26 00 E-mail: omgevingsinspectie.lim@vlaanderen.be | Afdeling Handhaving West-Vlaanderen Koning Albert I-laan 1/2 bus 73 8200 Brugge Tel.: 050 24 79 60 E-mail: omgevingsinspectie.wvl@vlaanderen.be
Afdeling Handhaving Oost-Vlaanderen Koningin Maria Hendrikaplein 70 bus 71 9000 Gent Tel.: 09 276 22 00 E-mail: omgevingsinspectie.ovl@vlaanderen.be
(zie BVR 3 mei 2019, art. 193, I: 1 oktober 2019)".
BIJLAGE 4.2.5.1. (vanaf 2019-10-01)
(artikel 4.2.5.1.1. van titel II van het VLAREM)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c1df3e74eae1355ec5fdc61 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fd93bcee6c371474c714f946 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 4. De in bijlage 2.5.1. en 2.5.2. vermelde grens- en richtwaarden zijn van toepassing in alle gebieden, andere dan beschermingszones.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dffde2ef1225cdc00b7a3de4 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3bb15fa879f5f8c67804c15e (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 1....
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-17cf42dd3bf93ad30592b222 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
§ 2. In de beschermingszones gelden als grenswaarden de richtwaarden vermeld in de bijlagen 2.5.1. en 2.5.2. Voor de parameters waarvoor in deze bijlagen geen richtwaarden zijn vastgesteld gelden als grenswaarden 80 % van de grenswaarden vermeld in deze bijlagen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-74a27d9d46563458b224dda1 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6dbc0735765cb904efd3772a (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6a4b54a66d9e265033677127 (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
- "lichthinder": hinder tengevolge van kunstlicht;
- "klemtoonverlichting": verlichting, bedoeld om de aandacht te trekken of om het verlichte onderwerp te accentueren;
- "lichtreclame": door middel van lichtgevende boodschappen de aandacht vestigen op een produkt, een merknaam of de naam van een inrichting.
DEFINITIES LUCHTVERONTREINIGING (deel 2, 3, 4, 5 en 6)
ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d61bf950d32e1e584cb2b8be (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m³).uur, tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b941a2d4822eb027685c83ba (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 2. (vanaf 2026-12-11)
In artikel 2.5.1.1, §1, van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, gewijzigd bij de besluiten van de Vlaamse Regering van 18 januari 2002 en 14 januari 2011, wordt de zinsnede “bijlage 2.5.1, 2.5.3 en 2.5.8” vervangen door de zinsnede “bijlage 2.5.1 en 2.5.3”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-91ed91276f3e9445e55e6270 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 3. (vanaf 2026-12-11)
In artikel 2.5.2.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door wat volgt:
“Deze afdeling voorziet in de gedeeltelijke omzetting van Richtlijn 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa.
Deze afdeling bevat bepalingen inzake luchtkwaliteit die bijdragen tot het terugbrengen van de luchtverontreiniging tot nul, zodat de luchtkwaliteit in Vlaanderen geleidelijk wordt verbeterd tot zij niveaus bereikt die niet langer als schadelijk voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit worden beschouwd, zoals bepaald door de beste beschikbare en meest recente wetenschappelijke inzichten, en om zo te helpen uiterlijk in 2050 een gifvrij milieu te verwezenlijken.”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-b6d9ee0b-f63f-439e-898a-57c7c49076de)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### unemployment-ministerial-decree-1991 p-6c2483c3629f53c9deb89c41 (context by lk-b866936d-26aa-483b-8ea6-ac63317874f1)

```text
Art. 69.[1 Voor de berekening van de uitkering op basis van het gemiddeld dagloon wordt dit loon ingeschaald in de hierna vermelde reeks loonschijven en wordt de uitkering berekend op het bedrag dat vermeld is in de laatste kolom, evenwel beperkt tot het in artikel 111 van het koninklijk besluit vermelde grensbedrag.
Het gemiddeld dagloon en de loonschijven vermeld in de hiernavolgende schaal worden gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113 van het koninklijk besluit. Het vijfde cijfer na de komma wordt weggelaten en leidt tot een verhoging met één eenheid van het vorige cijfer indien het minstens 5 bereikt.
[2
nummer van de loonschijf ondergrens bovengrens berekenings-
basis
53 - n 55,6726 56,5356 56,1042
- 0,8631 n - 0,8631 n - 0,8631 n
53 55,6726 56,5356 56,1042
54 56,5357 56,9672 56,5357
55 56,9673 57,3987 56,9673
56 57,3988 58,2618 57,8304
57 58,2619 59,1249 58,6935
58 59,125 58,988 59,5566
59 59,9881 60,8511 60,6334
60 60,8512 61,7142 61,3913
61 61,7143 62,5773 62,1459
62 62,5774 63,4404 63,009
63 63,4405 64,3035 63,8721
64 64,3036 65,1666 64,8848
65 65,1667 66,0297 65,6959
```

### unemployment-ministerial-decree-1991 p-2026e42cf88c86bac22427c0 (context by lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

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
Dossiernummer : 1991112630
Naar boven
Naar boven
```

### unemployment-ministerial-decree-1991 p-f5c84a8c611c0207e234f48a (cited by lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Titel
1992013272
26 NOVEMBER 1991. - Ministerieel besluit houdende toepassingsregelen van de werkloosheidsreglementering. (NOTA : Raadpleging van vroegere versies vanaf 11-06-1992 en tekstbijwerking tot 23-10-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 25 januari 1992
Nummer: 1992013272
bladzijde: 1593
Dossiernummer: 1991-11-26/30
Inwerkingtreding : 1 juni 1992
Erratum :Publicatie van 11 juni 1992, nummer 1992012581, bladzijde 13379
Deze tekst heeft de volgende teksten gewijzigd:
1987012460 1987012786 1989012073 1989012184 1989012209 1964060401
135 gearchiveerde versies
112 uitvoeringbesluiten
```

### unemployment-ministerial-decree-1991 p-c64b81adb270394ad3566d5b (context by lk-efb707ef-1d99-4b3e-b7c9-6467ea5cc0be)

```text
Inhoudstafel
HOOFDSTUK I. - Begripsomschrijvingen.
```

