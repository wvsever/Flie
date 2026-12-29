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
  "seconds": 15.6,
  "detail": "run by the remote factory executor at 2530c61e410a9ffdeaa777ca3da6852102819c9e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 2530c61e410a9ffdeaa777ca3da6852102819c9e"
 }
]
```

## lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06

- inputSha256: `2b5dfacebe68508bd9439c921197f955090fc332242eba8fb06fc3c7fb99867d`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-f7b77e2e9d11a511ac163ee0 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-2d70678efa83d0571847bd42 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-65ea7773e3b468b5f96c5801 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-1d2956d50ab6bd55ffb2d8b4 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-67cfd423e5685fadb7f67109 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-06778d112c2feeb177550316 (context), fire-safety-amendment-royal-decree-2022-05-20/p-eda65687e299c2f2b50f081b (context), fire-safety-amendment-royal-decree-2022-05-20/p-7d9a951af80c633f57b5dede (cited), fire-safety-amendment-royal-decree-2022-05-20/p-23d00fdaca6441efe0116700 (cited), fire-safety-amendment-royal-decree-2022-05-20/p-6ef05d7abef89f23a60177e0 (cited), fire-safety-amendment-royal-decree-2022-05-20/p-54b87cf05d673039a10205b6 (context), fire-safety-amendment-royal-decree-2022-05-20/p-2df3a487256220e8441d7c61 (context), fire-safety-amendment-royal-decree-2022-05-20/p-5ce081db082614f3d65ec240 (cited), fire-safety-amendment-royal-decree-2022-05-20/p-b7709909050e3b19f9122462 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","kind":"reference","title":"Liquid fuel storage rooms of heating departments: title 5 of Book III of the Codex on well-being at work applies, also in buildings without workplaces (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is niet van toepassing:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"1° op transportvoertuigen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"2° op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"3° op hoeveelheden kleiner dan:"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"b) 500 liter ontvlambare vloeistoffen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"c) 3 000 liter brandbare vloeistoffen;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"4° op voedingshouders van voertuigen en motoren met inwendige verbranding;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"5° op vloeibaar gemaakte ontvlambare gassen;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"6° op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof."},{"id":"e21","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-67cfd423e5685fadb7f67109","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e23","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-7d9a951af80c633f57b5dede","quote":"\"4.1 Stookafdeling : geheel bestaande uit het stooklokaal en de eventuele brandstofopslagruimte(s) die erbij horen.\"."},{"id":"e24","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-6ef05d7abef89f23a60177e0","quote":"\"4.3 Brandstofopslagruimte: lokaal bestemd om een vaste, vloeibare of gasvormige brandstof in op te slaan waarvan de totale brandlast van de opgeslagen brandstof meer dan 15 GJ bedraagt.\"."},{"id":"e25","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-5ce081db082614f3d65ec240","quote":"Art. 54. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e26","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-23d00fdaca6441efe0116700","quote":"\"4.2 Stooklokaal : lokaal waarin één of meerdere verbrandingstoestellen bestemd voor de centrale verwarming of voor de productie van warm water geïnstalleerd zijn.\"."},{"id":"e27","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"4.6.2 Opslagruimtes voor vloeibare brandstof"},{"id":"e28","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."}],"actor":{"text":"The decree names no duty-holder for this reference; the duty-holders are those named in title 5 of Book III of the Codex, which were not analysed for this record.","evidenceIds":["e1"]},"action":{"text":"The requirements of title 5 \"Storage places for flammable liquids\" of Book III of the Codex on well-being at work apply to liquid fuel storage rooms, and also to liquid fuel storage rooms in buildings where there are no workplaces, with modifications (see the exception below and the separate retention record).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Definitions of annex 1, points 4.1 to 4.3 (in force 1 July 2022): a heating department is the boiler room with any fuel storage rooms that belong to it. A fuel storage room is a room intended to store solid, liquid or gaseous fuel with a total fire load of more than 15 GJ. Point 4.6.2 concerns the rooms for liquid fuel; a store at or below 15 GJ is not a fuel storage room in this sense.","evidenceIds":["e23","e26","e24","e27","e25"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7","e28"]},{"text":"Title 5 itself applies to storage places of extremely flammable, highly flammable, flammable and combustible liquids (Codex art. III.5-1, first paragraph).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2 does not apply. Whether title 5 then applies on its own terms (for example where there are workplaces) is outside this record.","evidenceIds":["e5","e6"]},{"text":"In buildings without workplaces, art. III.5-8 and point 2.1 of annex III.5-1, which refer to art. 52 of the General Regulation for Labour Protection (ARAB), do not apply.","evidenceIds":["e2","e3"]},{"text":"Title 5 does not apply (Codex art. III.5-1, second paragraph) to transport vehicles; manufacturing equipment in which products are processed and the pumps and buffer vessels linked to production; quantities below 50 litres of extremely and highly flammable liquids, 500 litres of flammable liquids or 3 000 litres of combustible liquids; fuel tanks of vehicles and internal combustion engines; liquefied flammable gases; and dispensers such as petrol and diesel pumps.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.6.2 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2 first and second sentences and point 4.9 of annex 7 to the royal decree of 7 July 1994. The content of title 5 of Book III of the Codex (wellbeing-at-work-code-2017), of art. III.5-8 and of point 2.1 of annex III.5-1 was not analysed beyond art. III.5-1; art. 52 ARAB was not read. Annex 1 is archived only as an image; its definitions of heating department, boiler room and fuel storage room were read in arts. 12 to 14 of the amending royal decree of 20 May 2022. Point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 stays UNKNOWN.","LR5 improvement 2026-12-16: split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states one of them with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 29 December 2026: the quotations from wellbeing-at-work-code-2017 now cite the fresh official Justel copy archived as wellbeing-at-work-code-2017-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from fire-safety-royal-decree-1994 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e21","e22"],"note":"Start of chapter 4 of annex 7 (points 4.2, 4.6.2 and 4.9), inserted by art. 52 of the royal decree of 20 May 2022. The quoted parts of Art. 1 and of Codex Art. III.5-1 are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1632c950-82b8-460c-a6ee-a6130e87be84

- inputSha256: `4c55fb01c411ac44f1060895952540e3e7004b2595943ce57a2f53f3b06df498`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-901b432773c3a52aa4f4bd95 (context), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (cited), employment-contracts-act-1978-recopy-2026-12/p-4d64550fdfb3334a704e9c32 (context), employment-contracts-act-1978-recopy-2026-12/p-f9e7512ff939c03552af734f (context), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (cited), employment-contracts-act-1978-recopy-2026-12/p-4929ab6f3cc6f96fe9876bd5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5fb8367692d17969307336fd (context), employment-contracts-act-1978-recopy-2026-12/p-2cf9ecffb008376d058bd630 (context), employment-contracts-act-1978-recopy-2026-12/p-fa9c5ab55e537e8e426b61a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-eb5296b83a2b69866f78ab65 (cited), employment-contracts-act-1978-recopy-2026-12/p-766175df14c185591d15bd7b (context), incapacity-return-to-work-act-2025-12-19/p-740af577d98ac8a9bb3a1022 (context), incapacity-return-to-work-act-2025-12-19/p-a27a89404b0e77b022dfbd42 (cited), incapacity-return-to-work-act-2025-12-19/p-f010ae2b81cece2aed969ff9 (cited), incapacity-return-to-work-act-2025-12-19/p-77ef0f9480dc152ee49523b6 (context), incapacity-return-to-work-act-2025-12-19/p-d82f105ea780fdf6e9f32c62 (cited), incapacity-return-to-work-act-2025-12-19/p-8ee9ab378bd83844d113fcc7 (cited), incapacity-return-to-work-act-2025-12-19/p-92c7e7c522d99bf1941b0b62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1632c950-82b8-460c-a6ee-a6130e87be84","kind":"financial","title":"White-collar employee keeps the wage for the first thirty days of incapacity, subject to the exceptions of arts. 70, 73 and 73/1 and the refusal grounds of art. 31 §§ 3/1 and 4","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fa9c5ab55e537e8e426b61a0","quote":"Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf00da17e5ab15ff1222d893","quote":"<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-669c2d6be90903fcda456fca","quote":"<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-eb5296b83a2b69866f78ab65","quote":"<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-a27a89404b0e77b022dfbd42","quote":"Art. 38. In artikel 73, § 1, eerste lid, van dezelfde wet worden de woorden \"veertien dagen\" vervangen door de woorden \"acht weken\"."},{"id":"e25","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-f010ae2b81cece2aed969ff9","quote":"Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."},{"id":"e26","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-d82f105ea780fdf6e9f32c62","quote":"worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e27","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-8ee9ab378bd83844d113fcc7","quote":"Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."}],"actor":{"text":"Employer of a white-collar employee (bediende) hired for an indefinite period, or for at least three months, or for a defined job normally requiring at least three months.","evidenceIds":["e1"]},"action":{"text":"Continues to pay the wage for the first thirty days of incapacity due to illness or accident.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 70, third paragraph: a white-collar employee employed under art. 17 § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, and in compliance with all the conditions laid down in art. 17 of that royal decree, has no right to wage for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, unless a collective agreement declared generally binding by the King provides it.","evidenceIds":["e2","e3"]},{"text":"Art. 73 § 1, first paragraph: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed again when a new incapacity occurs within the first eight weeks after the end of a period of incapacity for which the art. 70 or 71 wage was paid. The words 'eight weeks' were inserted by the Act of 19 December 2025 (W 2025-12-19/20, art. 38), which replaced fourteen days; they apply to incapacities that occur from 1 January 2026 (art. 39 of that Act).","evidenceIds":["e4","e7","e24","e25"]},{"text":"Art. 73 § 1, second paragraph (exception to the relapse rule): the wage is nevertheless owed (1°) for the remaining part of the thirty-day period if the first period of incapacity did not give rise to payment of the wage for the whole thirty days, and (2°) if the employee produces a medical certificate showing that the new incapacity is due to another illness or another accident.","evidenceIds":["e5","e6"]},{"text":"Art. 73 § 2: for incapacity due to an illness other than an occupational disease or an accident other than a work accident or a commuting accident, the art. 70 wage is not owed to the employee (a) who had an accident during physical exercise in a sports competition or exhibition for which the organiser charges admission and the participants receive pay in any form, or (b) whose incapacity results from a serious fault (zware fout) the employee committed.","evidenceIds":["e8","e9","e10"]},{"text":"Art. 73/1: by derogation from the preceding provisions of the chapter, no wage is payable by the employer during the period of performing adapted or other work under art. 100 § 2 of the coordinated Health Insurance Act of 14 July 1994 for incapacity due to an illness other than an occupational disease, or an accident other than a work accident or commuting accident, that arose during that period. The words 'tijdens de periode van uitvoering' were inserted by W 2025-12-19/20, art. 41, and replaced a period of twenty weeks from the start of the work; they apply to incapacities that occur from 1 January 2026 (art. 42 of that Act). This exclusion is also stated in lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a.","evidenceIds":["e11","e12","e26","e27"]},{"text":"Art. 31 § 3/1 (inserted by W 2013-12-26/08, art. 61, in force 1 January 2014 per the archived footnote): the right to the art. 70 wage may be refused (the text uses the passive 'kan ... worden ontzegd', a discretionary refusal, not an automatic loss) for the days of incapacity preceding the day of the notification, submission or control, when the employee, contrary to art. 31 § 2, first paragraph, and save force majeure, fails to inform the employer immediately of the incapacity; or, contrary to art. 31 § 2, third paragraph, fails to submit the medical certificate within the prescribed period; or, contrary to art. 31 § 3, and save legitimate reason, evades the medical control. Any one of the three grounds suffices. The notification and certificate duties themselves are stated in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Art. 31 § 4, third sentence: from the date of the first control examination to which the employee was invited, or of the control doctor's first home visit, the right to the art. 70 wage may be refused, except for the period of incapacity that is not disputed. Art. 31 § 6: without prejudice to § 4, the wage is owed for the period for which the employee was recognised as unfit for work following the settlement of the medical dispute (arbitration under art. 31 § 5).","evidenceIds":["e18","e19"]}],"timing":[{"text":"First 30 days of incapacity.","evidenceIds":["e1"]}],"quantities":[{"text":"Wage for 30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 70. Article 71 (short employee contracts) is outside this record. The counting of bereavement days is in a separate proposition.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept during a white-collar employee's incapacity, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","LR5 improvement 2026-12-11: the limits of arts. 73 and 73/1 on the art. 70 wage were added as exceptions with quotations. The Act of 19 December 2025 (incapacity-return-to-work-act-2025-12-19) was read on 29 December 2026: arts. 38, 39, 41 and 42 give the former wording and the rule of first application. For incapacities that occurred before 1 January 2026 the relapse period was fourteen days and the exclusion during adapted work covered twenty weeks from its start.","LR5 improvement 2026-12-11: art. 31 §§ 3/1, 4 and 6 of the archived consolidated text (p-2400fd446a6de41f5c360b48, p-9f8478b4d71842e23bc0c19b) were read and added as limits on the art. 70 wage with verbatim quotes (e13-e19); the title now names them. Both are refusal powers ('kan ... worden ontzegd'), not automatic exclusions; whether a refusal is justified in a given case (force majeure, legitimate reason, the prescribed certificate period set by collective agreement or work rules) is a fact to be established and stays unknown here. Other limits may exist outside the articles read (for example art. 71 for short contracts, art. 31/2 on incapacity during annual holiday, collective agreements); the listed exceptions are not exhaustive.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20","e21","e22","e23","e25","e27"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of arts. 70, 73, 73/1 and 31. An earlier wording may have applied before this date. The relapse period of eight weeks and the rule on incapacity during adapted work apply to incapacities that occur from 1 January 2026 (Act of 19 December 2025, arts. 39 and 42)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17c166dd-a6bf-4232-8c42-6e737ce5b625

- inputSha256: `65446e70ee6037ef9fadd087c8439b07232577487c6e044659995e218d77d42e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17c166dd-a6bf-4232-8c42-6e737ce5b625","kind":"obligation","title":"Employment Contracts Act art. 51, § 2bis: on the day of the notice of an economic suspension of manual workers the employer gives the economic reasons to the works council or, failing one, the union delegation","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.)"}],"actor":{"text":"Employer that gives notice to manual workers of a full suspension or partial work for economic reasons, under a royal decree based on § 1 or under the default regime of § 2.","evidenceIds":["e1"]},"action":{"text":"Communicates the economic reasons to the works council or, if there is none, to the union delegation.","evidenceIds":["e1"]},"timing":[{"text":"On the same day as the notice to the workers.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","For joint committee 124 the same duty is recorded in lk-9bfcb9be-91ba-4dc7-8a5f-1d635ef0a96e, with the particulars of that sector.","What applies where the undertaking has neither a works council nor a union delegation is not stated in § 2bis.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the information of the works council or union delegation.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"§ 2bis was inserted by royal decree no. 254 of 31 December 1983; the archived marker gives no start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the information of the works council or union delegation."}]}
```

## lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049

- inputSha256: `843db91a7d11e375c1c8bb762f6340e190977629042283f9abb6b8d7a46c6ae4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), incapacity-return-to-work-act-2025-12-19/p-aa72b0b27543fc544775f90e (context), incapacity-return-to-work-act-2025-12-19/p-740af577d98ac8a9bb3a1022 (cited), incapacity-return-to-work-act-2025-12-19/p-a27a89404b0e77b022dfbd42 (context), incapacity-return-to-work-act-2025-12-19/p-f010ae2b81cece2aed969ff9 (cited), incapacity-return-to-work-act-2025-12-19/p-77ef0f9480dc152ee49523b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049","kind":"exception","title":"Blue-collar guaranteed wage not owed again for a relapse within eight weeks, unless days remain or a different illness or accident is certified","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"1° voor het nog te lopen gedeelte van de periode van (veertien) dagen"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-740af577d98ac8a9bb3a1022","quote":"Art. 37. In artikel 52, § 2, eerste lid, van dezelfde wet worden de woorden \"veertien dagen\" vervangen door de woorden \"acht weken\"."},{"id":"e7","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-f010ae2b81cece2aed969ff9","quote":"Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."}],"actor":{"text":"Employer of a manual worker with a new period of non-occupational incapacity.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage again for a new incapacity starting within the first eight weeks after the end of an incapacity that gave rise to guaranteed wage.","evidenceIds":["e1"]},"exceptions":[{"text":"Still owed for the remaining part of the fourteen-day period if the first incapacity did not use the full fourteen days.","evidenceIds":["e2"]},{"text":"Still owed if the worker proves by medical certificate that the new incapacity is due to another illness or accident.","evidenceIds":["e3"]}],"timing":[{"text":"Relapse window: first eight weeks after the end of the earlier incapacity, for incapacities that occur from 1 January 2026. The Act of 19 December 2025 replaced the earlier window of fourteen days (arts. 37 and 39).","evidenceIds":["e1","e4","e6","e7"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 52, paragraph 2. For incapacities that occurred before 1 January 2026 the window was fourteen days (Act of 19 December 2025, incapacity-return-to-work-act-2025-12-19, arts. 37 and 39).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage of manual workers on a relapse, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date. The eight weeks apply to incapacities that occur from 1 January 2026 (art. 39 of the Act of 19 December 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1a8ff38e-abec-443a-af85-2af7d5816c8f

- inputSha256: `49d10166f7d2a858caff5a795f31714a4339d6a35a30acf2955953bf31586c38`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-827086bae4f59c54e076af18 (cited), employment-contracts-act-1978-recopy-2026-12/p-c6be9f3fdc99b1dfdf3f9dd6 (cited), employment-contracts-act-1978-recopy-2026-12/p-7f2844d1873c27e96b83d69e (cited), notice-periods-act-2026-06-03/p-b57cc5ba3d42dee95cfef2d1 (context), notice-periods-act-2026-06-03/p-5924b8ff13a9595089b4c1ac (cited), notice-periods-act-2026-06-03/p-a1c66ca599918dddd4a37320 (context), notice-periods-act-2026-06-03/p-8f6ddfbd2569525680e0a833 (context), notice-periods-act-2026-06-03/p-d3c8f9a36e52ed883cc9a477 (cited), notice-periods-act-2026-06-03/p-6ed6a3e11f7bc9913bb85ce6 (cited), notice-periods-act-2026-06-03/p-5e2f9c5b1f177cf11446d2bf (context), notice-periods-act-2026-06-03/p-ecd43189223350b647dbfd44 (context), notice-periods-act-2026-06-03/p-230115811614637416317aae (cited), notice-periods-act-2026-06-03/p-1da7cae447e3176d6d4514e5 (cited), unified-status-act-2013-12-26/p-cee909f21de8182fbac08cee (context), unified-status-act-2013-12-26/p-127dbfd51e6ad65aef7922ea (cited), unified-status-act-2013-12-26/p-143605cc87fbda2795384171 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), economic-growth-social-cohesion-act-2018-03-26/p-05a8188a9f5958e25e091162 (context), economic-growth-social-cohesion-act-2018-03-26/p-32fa47e567caad6a41a17bc4 (cited), economic-growth-social-cohesion-act-2018-03-26/p-6bee939b0777ada28605c66b (cited), economic-growth-social-cohesion-act-2018-03-26/p-8a3a8d9bc83da0e0a96e7d51 (cited), economic-growth-social-cohesion-act-2018-03-26/p-eb95eb4300233878edb21057 (context), economic-growth-social-cohesion-act-2018-03-26/p-9c1dd34612dd5edbcf79a246 (context), economic-growth-social-cohesion-act-2018-03-26/p-6b5533515547a569f75a1064 (cited), economic-growth-social-cohesion-act-2018-03-26/p-9e0a478e383b35ce0a15cdba (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (cited), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (cited), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (context), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), unified-status-act-2013-12-26/p-e6b33f8f336cd7bb5baa80f7 (context), employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1a8ff38e-abec-443a-af85-2af7d5816c8f","kind":"threshold","title":"Statutory notice periods by seniority (employer and employee notice; not for student contracts, see the exceptions), capped at 52 weeks for contracts starting from 1 June 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e10","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Publicatie: 15 juni 2026"},{"id":"e11","sourceId":"notice-periods-act-2026-06-03","passageId":"p-5924b8ff13a9595089b4c1ac","quote":"Inwerkingtreding : 1 augustus 2026"},{"id":"e12","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden"},{"id":"e13","sourceId":"notice-periods-act-2026-06-03","passageId":"p-d3c8f9a36e52ed883cc9a477","quote":"zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet."},{"id":"e14","sourceId":"notice-periods-act-2026-06-03","passageId":"p-6ed6a3e11f7bc9913bb85ce6","quote":"Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e15","sourceId":"notice-periods-act-2026-06-03","passageId":"p-230115811614637416317aae","quote":"ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:"},{"id":"e16","sourceId":"notice-periods-act-2026-06-03","passageId":"p-1da7cae447e3176d6d4514e5","quote":"ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:"},{"id":"e17","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden"},{"id":"e18","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e19","sourceId":"unified-status-act-2013-12-26","passageId":"p-127dbfd51e6ad65aef7922ea","quote":"- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden"},{"id":"e20","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>"},{"id":"e22","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e23","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Het eerste deel wordt berekend in functie van de ononderbroken dienstanci"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum."},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e26","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :"},{"id":"e27","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e28","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;"},{"id":"e29","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;"},{"id":"e30","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e31","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-32fa47e567caad6a41a17bc4","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;"},{"id":"e32","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6bee939b0777ada28605c66b","quote":"Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden."},{"id":"e33","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-8a3a8d9bc83da0e0a96e7d51","quote":"Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e34","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-6b5533515547a569f75a1064","quote":"Publicatie: 30 maart 2018"},{"id":"e35","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden"},{"id":"e36","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden"},{"id":"e37","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden"},{"id":"e38","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden"},{"id":"e39","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden"},{"id":"e40","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden"},{"id":"e41","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar"},{"id":"e42","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar"},{"id":"e43","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar"},{"id":"e44","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"n week wat de werknemers betreft die minder dan zes maanden"},{"id":"e45","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden"},{"id":"e46","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden"},{"id":"e47","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-827086bae4f59c54e076af18","quote":"- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden"},{"id":"e48","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar"},{"id":"e49","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar"},{"id":"e50","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar"},{"id":"e51","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar"},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- dertien weken wat de werknemers betreft die acht jaar of meer"},{"id":"e54","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat."},{"id":"e55","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1d53243d974bb86b9828ef47","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e56","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"heeft de werknemer het recht de overeenkomst zonder opzegging te"},{"id":"e57","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing"},{"id":"e58","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e59","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt"},{"id":"e60","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden."},{"id":"e61","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"week wat de werknemer betreft die minder dan zes maanden"},{"id":"e62","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar"},{"id":"e63","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"- vier weken wat de werknemer betreft die een jaar of meer"},{"id":"e64","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c6be9f3fdc99b1dfdf3f9dd6","quote":"(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>"},{"id":"e65","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6,"},{"id":"e66","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven anci"},{"id":"e67","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e68","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci"},{"id":"e69","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-21e4c127deca6a76388d5d3a","quote":"voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht."},{"id":"e70","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e71","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd."},{"id":"e72","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zonder opzegging noch vergoeding"},{"id":"e73","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd"},{"id":"e74","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e75","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e76","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e77","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt."},{"id":"e78","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Elke partij kan de overeenkomst zonder opzegging of"},{"id":"e79","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"om een dringende reden die aan het oordeel van de rechter wordt overgelaten"},{"id":"e80","sourceId":"unified-status-act-2013-12-26","passageId":"p-143605cc87fbda2795384171","quote":"- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;\n- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;"},{"id":"e81","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar"},{"id":"e82","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule."},{"id":"e83","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>"},{"id":"e84","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e85","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7f2844d1873c27e96b83d69e","quote":"Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst"},{"id":"e86","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"[2 § 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e87","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:\n1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;\n2° een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.\nVan de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e88","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"Employer or employee giving notice, except under a student contract (see the exceptions).","evidenceIds":["e1","e6","e70"]},"action":{"text":"Subject to the exceptions below, must observe the art. 37/2 notice period based on seniority: employer notice from one week (< 6 months, for contracts starting from 1 August 2026; earlier contracts keep the older rows below 6 months, see timing) rising stepwise to 15 weeks (4-5 years), then +3 weeks per started year, +2 from 20 years, +1 from 21 years, with a 52-week cap for contracts starting from 1 June 2026; employee notice on a shorter separate scale.","evidenceIds":["e1","e2","e3","e6","e70","e4","e5","e7","e12","e13"]},"conditions":[{"text":"Seniority is the period in which the worker stayed in the service of the same undertaking without interruption, taken at the moment the notice period starts. For notice by the employer, earlier work as an agency worker at that employer also counts, up to one year, if the recruitment follows that period and the function is identical; an inactive period of seven days or less counts as agency work (art. 37/4).","evidenceIds":["e66","e67","e68","e69"]},{"text":"A collective agreement concluded in a joint committee or subcommittee cannot derogate from the notice periods of art. 37/2 (art. 37/3).","evidenceIds":["e85"]}],"exceptions":[{"text":"A worker who was dismissed with notice and has found other employment may end the contract with a shorter notice: one week under 6 months of seniority, three weeks from 6 months to under 1 year, four weeks from 1 year (art. 37/2, § 3). The one-week row below 6 months applies only to contracts whose performance starts from 1 August 2026 (art. 5 of the Act of 3 June 2026). For contracts whose performance started earlier, the rows of the Act of 26 December 2013 still apply: one week under 3 months of seniority and two weeks from 3 to under 6 months.","evidenceIds":["e60","e61","e62","e63","e64","e12","e13","e80"]},{"text":"The notice the worker must observe is shortened to seven days within the re-employment programmes referred to in art. 6, § 1, IX, 2° of the Special Act of 8 August 1980 (art. 37/5).","evidenceIds":["e65"]},{"text":"Employer notice is at most 26 weeks when it is given to end a contract of indefinite duration from the first day of the month after the month in which the worker reaches the statutory pension age (art. 37/6, in force 1 January 2014).","evidenceIds":["e54","e55"]},{"text":"The worker may end the contract without notice during the periods of full suspension or partial work under arts. 51 and 77/4, and when a suspension under art. 50 lasts more than one month (art. 37/7, § 1). For a contract for a fixed term or a clearly defined work of less than three months, the employer may end it without compensation when incapacity through illness or accident lasts more than seven days, once the notice period of art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e56","e57","e58","e59"]},{"text":"Workers whose employment contract began before 1 January 2014 (Act of 26 December 2013, arts. 67 to 69, as the text reads since 28 October 2023): on dismissal by the employer the notice period is the sum of two parts. Part one is calculated on the uninterrupted seniority acquired on 31 December 2013 under the statutory, regulatory and collectively agreed rules in force on that date for a notice notified on that date. For white-collar workers whose yearly pay exceeded EUR 32,254 on 31 December 2013, part one is instead one month per started year of seniority, with a minimum of three months, unless a valid clause on the notice period existed on 31 December 2013; then that clause applies (art. 68, third paragraph). Part two is calculated on the seniority acquired from 1 January 2014 under the rules in force when notice is given, that is the art. 37/2 scale.","evidenceIds":["e22","e23","e24","e25","e81","e82","e83"]},{"text":"Student contracts (title VII of the Act) do not follow the art. 37/2 scale. Where the engagement does not exceed one month, the notice is three days for the employer and one day for the student; where it exceeds one month, seven days for the employer and three days for the student (art. 130). During the first three working days, a trial period, either party may end the contract without notice or compensation (art. 127). Where there is no written contract under art. 123, or it lacks the start and end dates or the work schedule, the employer is bound by the conditions of an open-ended contract; this does not apply where the employer proves that the missing work schedule, or the missing reference to the applicable schedule in the work rules, caused the student no harm (art. 126, second and third paragraphs). Details are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","evidenceIds":["e70","e71","e72","e73","e84"]},{"text":"Contracts for a fixed term or a clearly defined work can be ended with art. 37/2 notice only during the first half of the agreed term and for at most six months, and only the first of successive contracts (art. 40, §§ 2 and 3); afterwards ending the contract early without urgent reason costs an indemnity (see lk-2e634006-dfbf-4305-a627-793dff04b422).","evidenceIds":["e74","e75"]},{"text":"Replacement contracts (for a worker whose contract is suspended for a reason other than lack of work for economic reasons, bad weather, strike or lock-out) may set a notice period that departs from the Act, if the reason, the identity of the replaced worker and the conditions are put in writing at the latest when the replacement starts (art. 11ter, § 1; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e76","e77"]},{"text":"Urgent reason: either party may end the contract without notice, or before the notice period has run out, for an urgent reason, which the court assesses (art. 35, with its three-working-day limits).","evidenceIds":["e78","e79"]},{"text":"Open-ended contracts concluded under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article: the contract itself sets the notice period for employer and employee. It is at least 14 days under six months of seniority and at least one month from six months. A collective agreement declared generally binding may depart from this (art. 37, § 3, in force 1 January 2022).","evidenceIds":["e86","e87","e88"]}],"timing":[{"text":"For contracts whose performance starts from 1 June 2026: 52 weeks for 17 or more years of seniority, without further build-up.","evidenceIds":["e4","e5","e7"]},{"text":"The employer scale of § 1 and the employee scale of § 2 as archived carry amendment markers 4 and 5: Act of 3 June 2026, arts. 2 and 3, in force 1 August 2026. § 1/1 (52-week cap) carries marker 3: Act of 18 May 2026, art. 24, in force 1 June 2026.","evidenceIds":["e8","e9","e7"]},{"text":"Transitional rule of the Act of 3 June 2026 (art. 5): the notice periods that its changes introduce for workers with less than six months of seniority apply only to employment contracts whose performance, as agreed by employer and worker, starts from the date the Act enters into force. The Act was published on 15 June 2026 and enters into force on the first day of the second month after publication (art. 6), which Justel records as 1 August 2026. For contracts whose performance started before 1 August 2026, notice with less than six months of seniority therefore still follows the wording that applied before that date, whenever the notice is given: for employer notice the wording of the Act of 26 March 2018 and for employee notice the wording of the Act of 26 December 2013 (both in the next entry).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Earlier wording below six months of seniority: art. 37/2 as inserted by art. 3 of the Act of 26 December 2013 (in force 1 January 2014) set employer notice at two weeks under three months and four weeks from three to under six months, and employee notice at one week under three months and two weeks from three to under six months. The employee scale of § 2 kept that wording until the Act of 3 June 2026 replaced it. The first paragraph of § 1 (employer scale) was replaced in between by art. 2 of the Act of 26 March 2018 on the strengthening of economic growth and social cohesion: one week under three months of seniority, three weeks from three to under four months, four weeks from four to under five months and five weeks from five to under six months; from six months upwards its rows repeat the 2013 rows (six weeks from six to under nine months, up to fifteen weeks from four to under five years). That section of the Act entered into force on the first day of the second month after the month of publication (art. 4; published 30 March 2018, so 1 May 2018, as Justel also records), and notices notified before that date keep all their effects (art. 3): the 2018 employer rows apply by the date of the notice, to notices given from 1 May 2018. They remain the employer rows below six months for contracts whose performance started before 1 August 2026. From six months of seniority upwards the 2013 rows, the 2018 rows and the rows in force from 1 August 2026 are the same.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Employer notice (§ 1): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months, 3 weeks from 3 to under 4 months, 4 from 4 to under 5 and 5 from 5 to under 6); 6 weeks from 6 to under 9 months; 7 from 9 to under 12 months; 8 from 12 to under 15 months; 9 from 15 to under 18 months; 10 from 18 to under 21 months; 11 from 21 to under 24 months; 12 from 2 to under 3 years; 13 from 3 to under 4 years; 15 from 4 to under 5 years; from 5 years 3 more weeks per started year, from 20 years 2 more, from 21 years 1 more. For contracts starting from 1 June 2026 the period stays at 52 weeks from 17 years of seniority. Contracts that began before 2014: see the exceptions.","evidenceIds":["e1","e44","e35","e36","e37","e38","e39","e40","e41","e42","e43","e2","e3","e27","e28","e29","e30","e12","e13","e4","e5","e7"]},{"text":"Employee notice (§ 2): 1 week under 6 months of seniority for contracts starting from 1 August 2026 (for earlier contracts 1 week under 3 months and 2 weeks from 3 to under 6 months); 3 weeks from 6 to under 12 months; 4 from 12 to under 18 months; 5 from 18 to under 24 months; 6 from 2 to under 4 years; 7 from 4 to under 5 years; 9 from 5 to under 6 years; 10 from 6 to under 7 years; 12 from 7 to under 8 years; 13 from 8 years.","evidenceIds":["e6","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e19","e12","e13"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Art. 37/1 (start of the notice on the Monday after the week in which it was notified) does not change the length of the notice period. Arts. 37/6 to 37/9 were read: 37/6, 37/7, § 1, and 37/9 are stated as exceptions; art. 37/7, § 2 (whether notice runs during a suspension) and art. 37/8 (compensation when the employer ends the contract during incapacity that began after notice) do not change the length of the notice period. Art. 37/11 lets notice be shortened to at least 26 weeks for unemployment with company supplement in a recognised undertaking in difficulties or restructuring; its conditions are set by royal decree and are not described here.","No executable rule; the conditions and exceptions stated are not necessarily complete.","The scales rest on four Acts: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel text updated to 23 November 2023), the Act of 26 March 2018 (economic-growth-social-cohesion-act-2018-03-26, Justel text updated to 10 November 2022, arts. 2 to 4 only), the Act of 18 May 2026 (labour-act-2026-05-18, art. 24, passage p-a0babd7ba82737b2e2054fbc) and the Act of 3 June 2026 (notice-periods-act-2026-06-03). The Act of 3 June 2026 changes only the rows below six months of seniority. That its art. 5 also keeps the old rows of the counter-notice of § 3 for older contracts follows from its wording ('the changes provided by this Act'); the parliamentary documents were not read.","The 2018 employer rows applied by the date of the notice, to every employer notice given from 1 May 2018 whatever the start date of the contract; since 1 August 2026 they apply only to contracts whose performance started before that date.","Not worked out here: art. 70 of the Act of 26 December 2013, which set shorter periods for notices given until 31 December 2017 in sectors whose notice periods had been fixed by royal decree, with a § 4 for workers on temporary and mobile work sites that the Constitutional Court annulled (judgment no. 116/2015, effects kept until 31 December 2017, according to Justel's note).","Update 2026-12-10: two PC 124 notice decrees are now archived. The royal decree of 10 December 2012 (pc124-notice-periods-royal-decree-2012-12-10, in force 1 January 2013, based on arts. 61, § 1 and 64 of the Employment Contracts Act) set employer notice for PC 124 manual workers to whom the former art. 65/1 applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more), art. 3, passage p-29227defb532b364e6fda99e. The royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02) only repeals art. 3 of the royal decree of 13 January 1982 for PC 124 from 27 June 2013; the 1982 decree itself is not archived. No claim is added: whether and how these sector periods form part one of the two-part calculation for PC 124 manual workers hired before 2014 (together with art. 70 of the Act of 26 December 2013, not worked out here) is a legal judgement outside this proposition, which states the general art. 37/2 scale. Do not compute a PC 124 part one from this proposition.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from economic-growth-social-cohesion-act-2018-03-26 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the 26-week maximum from the statutory pension age (art. 37/6) and the derogations of arts. 37/7 and 37/9 were added, and all rows of both scales are stated.","Who works under art. 17, § 1, of the royal decree of 28 November 1969 was not described here, nor whether such contracts occur in construction.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-01","evidenceIds":["e8","e9","e64","e11","e14"],"note":"Latest start among the parts: the rows below six months of seniority (art. 37/2, §§ 1 to 3) as replaced by the Act of 3 June 2026, in force on 1 August 2026 and only for contracts whose performance starts from that day (art. 5). The maximum of 52 weeks applies to contracts whose performance starts from 1 June 2026. The other rows are older: employer rows from 1 May 2018 and employee rows from 1 January 2014, with the same periods. For contracts that started earlier, the record states the older rows that still apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2b5fd4dc-729d-41df-b29a-333d9b54798d

- inputSha256: `9611bd89aefab5674b0cf82192180a0c8b858b28ba44b091e72da60683804981`
- dependencyDigests: `{"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219": "c6080623cf2a6dbb9160245fd6c0c64445c1675e56cc331c37685deef1bd1cd8"}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (context), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (cited), employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b5fd4dc-729d-41df-b29a-333d9b54798d","kind":"threshold","title":"Employment Contracts Act art. 51, §§ 2 and 3 (default regime, not joint committee 124): full suspension of manual workers for economic reasons lasts at most four weeks and partial work of fewer than three days a week or less than one week in two at most three months, after which a full working week follows","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"§ 3. De in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van § 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"<W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c7ab48c45bf2c17af9af3d6","quote":"De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren."}],"actor":{"text":"Employer that suspends the contracts of manual workers, or introduces partial work, for lack of work for economic reasons where no royal decree under art. 51, § 1, regulates its sector.","evidenceIds":["e1"]},"action":{"text":"May suspend the contract fully for at most four weeks, or introduce partial work within the limits below. After four weeks of full suspension, or three months of the shorter partial-work regime, it must restore full work for a full working week before a new suspension or partial-work regime can start.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The contract can be suspended only once the worker has been granted all the full days of compensatory rest due (art. 51bis; lk-f7cb768c-bbd0-4c04-a624-bc6afec56219).","evidenceIds":["e8"]},{"text":"The duration counted is the one the employer states in its notice (§ 6).","evidenceIds":["e9"]}],"exceptions":[{"text":"The King may derogate from the three months where exceptional circumstances make a longer partial-work regime unavoidable (§ 3).","evidenceIds":["e6"]},{"text":"Joint committee 124 (construction) has its own regime under § 1, the royal decree of 30 July 2010. Its own maximum durations are in lk-8635ea07-6f3a-409a-822e-9314a02154ac (full suspension) and lk-63abf4b5-78e6-4ec2-a5a9-90cdd85eb771 (partial work).","evidenceIds":["e10"]}],"quantities":[{"text":"Full suspension: at most four weeks.","evidenceIds":["e1"]},{"text":"Partial work with fewer than three working days a week or less than one working week in two: at most three months.","evidenceIds":["e3"]},{"text":"Partial work of less than one working week in two: the week worked must have at least two working days; otherwise the four-week rule for full suspension applies.","evidenceIds":["e4"]},{"text":"Partial work with at least three working days a week or one working week in two: may last longer than three months.","evidenceIds":["e5"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","§ 3bis lets the King define what restoring full work for a full working week means; that decree is described in lk-b03f9c4f-1ac0-4610-bf7a-bb983e8a4191. Whether decrees under § 3 or § 3ter limit these periods further was not checked.","The wage due when the limits are exceeded is in lk-ba24d63a-5242-4074-b806-cb85ac453593.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the maximum durations and the week of full work.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-f7cb768c-bbd0-4c04-a624-bc6afec56219","evidenceIds":["e8"],"note":"Art. 51bis: a suspension under art. 51 is possible only after all full compensatory rest days due have been granted (target record)."},{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the maximum durations and the week of full work."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-07-10","evidenceIds":["e7"],"note":"Latest amendment marker on the quoted parts of §§ 2 and 3. The unmarked parts are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## lk-2e634006-dfbf-4305-a627-793dff04b422

- inputSha256: `86642cf674d0191be9477403ea2d0251646c3cd03e1e5d45e9f67eadb3d120fa`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (context), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (cited), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (context), employment-contracts-act-1978-recopy-2026-12/p-60251dea6eca9b9e343c279f (context), employment-contracts-act-1978-recopy-2026-12/p-012fed62ddf71e1f665977e8 (cited), employment-contracts-act-1978-recopy-2026-12/p-8c9e292b3e7c36c11e5e7fd9 (cited), employment-contracts-act-1978-recopy-2026-12/p-4351803a1ee17ab657459684 (context), employment-contracts-act-1978-recopy-2026-12/p-d0829336c5cb9ed919f6e385 (context), employment-contracts-act-1978-recopy-2026-12/p-629f1c9093320d4be582811d (cited), employment-contracts-act-1978-recopy-2026-12/p-898ee9d36a1d6fc809a54f91 (context), employment-contracts-act-1978-recopy-2026-12/p-4193835a7f64c2751dff64d4 (cited), employment-contracts-act-1978-recopy-2026-12/p-4d3e2d9035b659d357c9bc1a (cited), employment-contracts-act-1978-recopy-2026-12/p-4dd0280a6e1553a5699fcdd1 (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-90c710bf01982876c4d3850a (context), employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-1d53243d974bb86b9828ef47 (context), employment-contracts-act-1978-recopy-2026-12/p-e095f834432d080527937f37 (cited), employment-contracts-act-1978-recopy-2026-12/p-ff344a3bcaea2f28763e27e1 (context), employment-contracts-act-1978-recopy-2026-12/p-0fba22ef30c84a2e4765b228 (cited), employment-contracts-act-1978-recopy-2026-12/p-dffcaf1c169ee4f877187075 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (context), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (cited), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (context), labour-act-1971/p-3a095c551bbc51bfe5690552 (context), labour-act-1971/p-24b8107523ffe4cde0dd8232 (cited), labour-act-1971/p-0465b9ea7747191e34329882 (context), employment-contracts-act-1978-recopy-2026-12/p-ada54242bd381129218c6317 (context), employment-contracts-act-1978-recopy-2026-12/p-a072eff1b1d9ee2f9ca33ec3 (cited), employment-contracts-act-1978-recopy-2026-12/p-ccf359ce17276a7123e1e7a8 (context), employment-contracts-act-1978-recopy-2026-12/p-21e4c127deca6a76388d5d3a (context), employment-contracts-act-1978-recopy-2026-12/p-8442325fe3c77869af4cc4c3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2e634006-dfbf-4305-a627-793dff04b422","kind":"obligation","title":"Early termination of fixed-term contracts: indemnity up to double the notice pay; notice allowed in the first half (max six months) of the first contract, where a party that ends without that notice owes only the pay for the notice period; student contracts have their own short notice (art. 130)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden","id":"e5"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.","id":"e6"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken.","id":"e7"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding.","id":"e8"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-012fed62ddf71e1f665977e8","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8c9e292b3e7c36c11e5e7fd9","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>","id":"e11"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-629f1c9093320d4be582811d","quote":"Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4d3e2d9035b659d357c9bc1a","quote":"Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4193835a7f64c2751dff64d4","quote":"In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-638bf1e82e5e03cc312039c9","quote":"zijn opeenvolgende proefperiodes verboden."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te beëindigen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e095f834432d080527937f37","quote":"Als de in het artikel 50 bedoelde schorsing één maand overschrijdt, heeft de werknemer hetzelfde recht."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-0fba22ef30c84a2e4765b228","quote":"kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd."},{"id":"e23","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"zonder opzegging noch vergoeding."},{"id":"e24","sourceId":"temporary-work-act-1987","passageId":"p-3c05ae97a4d6be648e8c1bcb","quote":"Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden."},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-e0939b533a03a3e41ab1caf9","quote":"Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-24b8107523ffe4cde0dd8232","quote":"een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"§ 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:\n1° 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;\n2° een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.\nVan de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>"},{"id":"e30","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a072eff1b1d9ee2f9ca33ec3","quote":"(§ 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen."},{"id":"e31","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8442325fe3c77869af4cc4c3","quote":"De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's"}],"actor":{"text":"Party ending a fixed-term or specific-work contract early without urgent reason (student contracts follow their own rules, see the exceptions).","evidenceIds":["e1","e12"]},"action":{"text":"Subject to the exceptions below, owes an indemnity equal to the pay until the end of the term, capped at double the pay for the notice period that would apply to an open-ended contract.","evidenceIds":["e1"]},"exceptions":[{"text":"Either party may end it with art. 37/2 notice during the first half of the agreed term, for at most six months; for successive contracts only the first one.","evidenceIds":["e2","e3"]},{"text":"A party that ends the contract without urgent reason in that same period (first half of the agreed term, at most six months; first contract only) without observing the notice does not owe the indemnity up to the end of the term, but only the pay for the notice period or for the part of it still to run (art. 40, § 2, fourth paragraph).","evidenceIds":["e5","e6","e3"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of less than three months (or specific work that normally takes less than three months): the employer may end the contract without indemnity when the incapacity lasts more than seven days and the period in which notice is possible under art. 40, § 2, first paragraph, has passed (art. 37/9).","evidenceIds":["e7","e10"]},{"text":"Incapacity for work through illness or accident, contract for a fixed term of at least three months (or specific work that normally takes at least three months): once the incapacity exceeds six months, the employer may end the contract at any time against an indemnity equal to the pay still due for the agreed term or for the time needed to complete the work, at most three months' pay, less what was paid since the incapacity began (art. 37/10).","evidenceIds":["e8","e9","e11"]},{"text":"Student contracts (title VII of the Act) have their own rules. Either party may end the contract by notice, and art. 130 does not limit this to the first half of the term: three days for the employer and one day for the student where the engagement does not exceed one month, seven and three days where it does. During the first three working days either party may end it without notice or compensation, but successive trial periods in the same function are prohibited (art. 127). When incapacity through illness or accident lasts more than seven days, the employer may end it against an indemnity equal to the pay for the notice period or for the part of it still to run (art. 129, the special rule for students). An employer whose student contract lacks the required writing is bound as under an open-ended contract (art. 126). See lk-d669b23c-e04d-46f2-95a1-aca2c01fd825 and lk-e53ded3a-6476-4e41-b038-181dc63802c4.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"A worker may end the contract without notice during full suspension or partial work for lack of work for economic reasons (arts. 51 and 77/4), and also when suspension for bad weather (art. 50) exceeds one month (art. 37/7, § 1). The text gives this right without distinguishing open-ended from fixed-term contracts.","evidenceIds":["e19","e20"]},{"text":"A replacement contract may contain its own terms on duration and notice (art. 11ter; see lk-4a87503f-a2c6-45c5-a806-049693287cd9).","evidenceIds":["e21"]},{"text":"Contracts for temporary work under the Act of 24 July 1987: unless otherwise agreed, the first three working days are a trial period in which either party may end the contract without notice or compensation (art. 5 of that Act; successive trial periods in the same function are prohibited).","evidenceIds":["e22","e23","e24"]},{"text":"Special dismissal protection is not set aside by these rules. An employer that ends the contract of a pregnant employee in breach of art. 40 of the Labour Act pays six months' gross pay on top (art. 40, § 5; see lk-bcb9134e-2986-48e7-b0f6-4bd3bb337d6e).","evidenceIds":["e25","e26"]},{"text":"Fixed-term contracts concluded under art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, in compliance with all conditions of that article: employer and employee can end the contract by notice. The contract sets the period, at least 14 days where the contract is for less than six months and at least one month where it is for six months or more. A collective agreement declared generally binding may depart from this (art. 37, § 4, in force 1 January 2022).","evidenceIds":["e27","e28","e29"]},{"text":"Fixed-term contracts in a re-employment programme referred to in art. 6, § 1, IX, 2°, of the Special Act of 8 August 1980: the worker may end the contract by notice (art. 37, § 2), of seven days (art. 37/5).","evidenceIds":["e30","e31"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Indemnity computed under art. 39.","No executable rule; empty collections do not imply absence.","Title VII does not say in so many words what is owed when a student contract is ended without the notice of art. 130 and outside art. 129; that is not settled here.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e4","e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 40, Art. 37/9, Art. 37/10. An earlier wording may have applied before this date. The exception of art. 37, § 4, applies from 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3da30e99-69ab-4ba0-8671-9585238db164

- inputSha256: `9199f32b9d5d083c8b0e8ee6cb9948be1ec612feea01ab1219337ff12bef27e5`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4ae8aa2a281314333f6f349f (context), employment-contracts-act-1978-recopy-2026-12/p-a6120d8e02f04f2b12b849f6 (cited), employment-contracts-act-1978-recopy-2026-12/p-638bf1e82e5e03cc312039c9 (context), employment-contracts-act-1978-recopy-2026-12/p-84cb47c1f964c71563711595 (context), employment-contracts-act-1978-recopy-2026-12/p-1479940fe2896f923ad29af6 (cited), employment-contracts-act-1978-recopy-2026-12/p-35846d3fa7b5fd11dd394afa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3da30e99-69ab-4ba0-8671-9585238db164","kind":"obligation","title":"Employment Contracts Act art. 126, second and third paragraphs: without a written student contract, or without its start and end dates or the work schedule or a reference to it in the work rules, the employer is bound as under an open-ended contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a6120d8e02f04f2b12b849f6","quote":"dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1479940fe2896f923ad29af6","quote":"moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt."}],"actor":{"text":"Employer of a student.","evidenceIds":["e1"]},"action":{"text":"Is bound, for that contract, by the same conditions as under an open-ended employment contract.","evidenceIds":["e1"]},"conditions":[{"text":"This applies where there is no writing as art. 123 requires (for each student separately, at the latest when the student starts).","evidenceIds":["e1","e5"]},{"text":"It also applies where the writing lacks the start and end dates of performance, or lacks both the work schedule and a reference to the applicable schedule in the work rules. On this reading of the text, a reference to the schedule in the work rules is enough.","evidenceIds":["e1"]}],"exceptions":[{"text":"It does not apply where the employer proves that the missing work schedule, or the missing reference to the schedule in the work rules, causes the student no harm. The Act gives no such proof for missing dates or a missing writing.","evidenceIds":["e2"]}],"timing":[{"text":"The archived first paragraph of art. 126, in the version of the Act of 21 February 2002, lets the student end the contract at any time without notice or compensation where there is no writing or the data were not declared to social security. Its entry into force is marked as undetermined, so it is not stated as a rule in force.","evidenceIds":["e4"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","Which version of the first paragraph of art. 126 is in force today is UNKNOWN; the archive shows only the version with an undetermined start.","The notice periods of the student contract are in lk-d669b23c-e04d-46f2-95a1-aca2c01fd825.","The duty to send copies is in lk-ac6d166f-d453-41fe-9d81-51298c94f6c1.","Split on 29 December 2026 from lk-de593022-dac8-4286-97ca-44c8d7b64efb; this record states only the consequences of a missing or incomplete student contract.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1995-05-01","evidenceIds":["e3"],"note":"Start of art. 126 as replaced by the Act of 21 March 1995; the second and third paragraphs carry no later marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-de593022-dac8-4286-97ca-44c8d7b64efb","evidenceIds":["e1"],"note":"Atomic successor: the consequences of a missing or incomplete student contract."}]}
```

## lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb

- inputSha256: `9814535cd4f00a17fdcc83732447f319ac50aee772b856e31d672278724cafd2`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), employment-contracts-act-1978-recopy-2026-12/p-3f8f1312406a9590e3564e0a (cited), employment-contracts-act-1978-recopy-2026-12/p-6a6e3656004858526df9ce7c (context), employment-rate-outplacement-act-2001-09-05/p-26d8645c61a151589361c500 (context), employment-rate-outplacement-act-2001-09-05/p-fe8540e0ece8047cbe237769 (cited), employment-rate-outplacement-act-2001-09-05/p-ea64daa6cc8e1070b359d99f (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-3ded8916a024bcddd03c9fd6 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-0b878b415bae24256ef2479b (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-dd6d9f4f925924ef38ada47a (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-866bc7abacc2acd323f1d8af (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-41f78b25fbc12f2017e5e2d7 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-539e1c2df114f347df85d533 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1eb2a3c6dc9aa0f6ae1c7595 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-06db199d5746754c256112d9 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-1c22162b047433d3c85d1c9f (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-009f716ae960c5abc928a8c5 (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-cee405e355afe2724b130933 (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-756ad077f3e3ea466692ed3e (context), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-a270bfe29fb49d05465928cd (cited), pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01/p-fe3f18ff4737f949c64ade3a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-34f784e3a90d957b73674d61 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0501b979864c994a65b40cda (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (context), nlc-cba-82-outplacement-45-plus/p-c27f9292f4d774c3451985ef (context), nlc-cba-82-outplacement-45-plus/p-b50b5852d4424fe372806b71 (cited), nlc-cba-82-outplacement-45-plus/p-c7039adeb67aaa1ea7e4eaec (context), nlc-cba-82-outplacement-45-plus/p-f33a142bc7709f0e26d5b9db (context), nlc-cba-82-outplacement-45-plus/p-435a18bc52b5d36c866a01ab (cited), nlc-cba-82-outplacement-45-plus/p-1b507e636399fa6f160f7556 (cited), nlc-cba-82-outplacement-45-plus/p-fce6e65ca398457bbfa21fcb (context), employment-rate-outplacement-act-2001-09-05/p-4635cb65472e233388b7025b (context), employment-rate-outplacement-act-2001-09-05/p-3768614cc70d51f9428cd71f (cited), employment-rate-outplacement-act-2001-09-05/p-3409c21bd8fff6e0ad5cb059 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb","kind":"obligation","title":"During notice the worker may be absent with pay to seek a new job: one day a week in the last 26 weeks, half a day before; outplacement hours count towards it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"in verhouding tot de duur van zijn arbeidsprestaties."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3f8f1312406a9590e3564e0a","quote":"<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e7","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :"},{"id":"e8","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;"},{"id":"e9","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-fe8540e0ece8047cbe237769","quote":"een outplacementbegeleiding van 60 uren."},{"id":"e10","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"waarop het ontslag is gegeven en die geniet van een opzegtermijn of"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"een compenserende opzegvergoeding van minder dan 30 weken, heeft"},{"id":"e12","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen-"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-0b878b415bae24256ef2479b","quote":"de categorie I en IA."},{"id":"e15","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging-"},{"id":"e16","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"stermijn worden vanaf het begin van de begeleiding de afwezigheids-"},{"id":"e17","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin-"},{"id":"e18","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"derd met de uren van begeleiding ten belope van, naargelang het geval,"},{"id":"e19","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-41f78b25fbc12f2017e5e2d7","quote":"een halve arbeidsdag of een arbeidsdag per week."},{"id":"e20","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-06db199d5746754c256112d9","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e21","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-1c22162b047433d3c85d1c9f","quote":"Gegeven te Brussel, 1 september 2024."},{"id":"e22","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-cee405e355afe2724b130933","quote":"BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677"},{"id":"e23","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"die wordt besteed aan deze outplacementbegeleiding wordt aangere-"},{"id":"e24","sourceId":"pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01","passageId":"p-a270bfe29fb49d05465928cd","quote":"kend op de tijd gedurende dewelke de arbeider met behoud van loon"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b6ca515416c651065e621c86","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-34f784e3a90d957b73674d61","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-b9fb6dfb444d47445cce1e82","quote":"27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard"},{"id":"e28","sourceId":"nlc-cba-82-outplacement-45-plus","passageId":"p-b50b5852d4424fe372806b71","quote":"Wanneer de outplacementbegeleiding plaatsvindt tijdens de opzeggingstermijn, worden de begeleidingsuren aan-\ngerekend op de tijd dat de werknemer op grond van artikel 41 van de arbeidsovereenkomstenwet van 3 juli 1978\nafwezig mag zijn om een nieuwe betrekking te zoeken ten belope van :\n- een arbeidsdag per week in de gevallen waarin door de artikelen 64, 85 en 115 van die wet een afwezigheid\nvan maximum een arbeidsdag per week wordt toegestaan;\n- een halve arbeidsdag per week in de gevallen waarin door genoemde artikelen een afwezigheid van maximum\neen halve arbeidsdag per week wordt toegestaan."},{"id":"e29","sourceId":"nlc-cba-82-outplacement-45-plus","passageId":"p-435a18bc52b5d36c866a01ab","quote":"deze collectieve arbeidsovereenkomst van toepassing op de werknemers die verbonden zijn\nmet een arbeidsovereenkomst en onderworpen zijn aan de bepalingen van de wet van 5 december 1968"},{"id":"e30","sourceId":"nlc-cba-82-outplacement-45-plus","passageId":"p-1b507e636399fa6f160f7556","quote":"2° op het ogenblik van het ontslag is hij minstens vijfenveertig jaar;\n3° op het ogenblik van het ontslag heeft hij ten minste één jaar ononderbroken dienstanciënniteit bij de\nwerkgever."},{"id":"e31","sourceId":"employment-rate-outplacement-act-2001-09-05","passageId":"p-3768614cc70d51f9428cd71f","quote":"Deze afdeling is van toepassing op de werknemers die niet genieten van de bepalingen van afdeling 1"}],"actor":{"text":"Employee serving a notice period.","evidenceIds":["e1"]},"action":{"text":"May be absent with pay to seek a new job within the limits; outplacement hours count towards that absence as stated in the exceptions.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Part-time workers pro rata.","evidenceIds":["e3"]}],"exceptions":[{"text":"Outplacement, notice of at least 30 weeks given by the employer: the 60 hours of guidance are not extra paid absence. The time spent on them is charged against the paid absence of art. 41 (art. 11/6, § 1, 1°, of the Act of 5 September 2001).","evidenceIds":["e7","e8","e9"]},{"text":"PC 124 manual workers with sectoral outplacement through Constructiv: the same charging applies with notice of at least 30 weeks (art. 17 of the PC 124 agreement of 14 September 2023, 183902/CO/124). It also applies with shorter notice, for the workers whom that agreement gives guidance (from age 45, or from age 40 in wage categories I and IA, among others): from the start of the guidance the art. 41 absence is reduced by the guidance hours, by up to half a working day or one working day a week as the case may be (art. 15). The agreement was made generally binding by the royal decree of 1 September 2024 (Belgian Official Gazette of 9 October 2024); the agreement of 5 February 2026, made generally binding by the royal decree of 27 August 2026, sets its end at 31 December 2026.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Workers with outplacement under National Labour Council agreement no. 82 (among other conditions: at least 45 years old and one year of uninterrupted service at dismissal, and not covered by the scheme for notice of at least 30 weeks): guidance hours during the notice period are charged against the art. 41 absence, up to one working day or half a working day a week, depending on which absence art. 41 allows (art. 11 of the agreement).","evidenceIds":["e28","e29","e30","e31"]}],"quantities":[{"text":"Last 26 weeks: once or twice a week, max one working day a week; before that, half a day a week; with outplacement guidance under chapter V of the Act of 5 September 2001, max one working day a week for the whole notice, and the time spent on the guidance is charged against that absence as stated in the exceptions.","evidenceIds":["e2","e4","e5","e8","e17","e18","e19"]}],"limitations":["Research package rq-c40633f1c74f5c00fb08d289bf0d25dd; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Absence type for time records and payroll mapping; not a computed rule.","No executable rule; empty collections do not imply absence.","The quotations e4 and e5 support the half day before the last 26 weeks and the outplacement rule of art. 41, § 3.","Agreement no. 82 is archived in a coordinated text up to agreement no. 82bis of 17 July 2007 (nlc-cba-82-outplacement-45-plus). Its art. 11 still names arts. 64, 85 and 115 of the Employment Contracts Act for the absence limits. The royal decrees that declared the agreement generally binding, and any later amendment, were not read. No PC 124 rule after 31 December 2026 was found in the archive.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa

- inputSha256: `79146c846f0014b69712e8bc19631fe847f100dfee5f8212da968fb868e8e955`
- dependencyDigests: `{"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06": "2b5dfacebe68508bd9439c921197f955090fc332242eba8fb06fc3c7fb99867d"}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-f7b77e2e9d11a511ac163ee0 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-2d70678efa83d0571847bd42 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-65ea7773e3b468b5f96c5801 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-1d2956d50ab6bd55ffb2d8b4 (context), wellbeing-at-work-code-2017-recopy-2026-12/p-67cfd423e5685fadb7f67109 (cited), wellbeing-at-work-code-2017-recopy-2026-12/p-06778d112c2feeb177550316 (context), fire-safety-amendment-royal-decree-2022-05-20/p-eda65687e299c2f2b50f081b (context), fire-safety-amendment-royal-decree-2022-05-20/p-7d9a951af80c633f57b5dede (cited), fire-safety-amendment-royal-decree-2022-05-20/p-23d00fdaca6441efe0116700 (cited), fire-safety-amendment-royal-decree-2022-05-20/p-6ef05d7abef89f23a60177e0 (cited), fire-safety-amendment-royal-decree-2022-05-20/p-54b87cf05d673039a10205b6 (context), fire-safety-amendment-royal-decree-2022-05-20/p-2df3a487256220e8441d7c61 (context), fire-safety-amendment-royal-decree-2022-05-20/p-5ce081db082614f3d65ec240 (cited), fire-safety-amendment-royal-decree-2022-05-20/p-b7709909050e3b19f9122462 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa","kind":"obligation","title":"Building without workplaces: the building manager keeps the test and leak-tightness reports of liquid fuel storage rooms available to inspectors (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-2d70678efa83d0571847bd42","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017-recopy-2026-12","passageId":"p-67cfd423e5685fadb7f67109","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e13","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-7d9a951af80c633f57b5dede","quote":"\"4.1 Stookafdeling : geheel bestaande uit het stooklokaal en de eventuele brandstofopslagruimte(s) die erbij horen.\"."},{"id":"e14","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-6ef05d7abef89f23a60177e0","quote":"\"4.3 Brandstofopslagruimte: lokaal bestemd om een vaste, vloeibare of gasvormige brandstof in op te slaan waarvan de totale brandlast van de opgeslagen brandstof meer dan 15 GJ bedraagt.\"."},{"id":"e15","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-5ce081db082614f3d65ec240","quote":"Art. 54. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e16","sourceId":"fire-safety-amendment-royal-decree-2022-05-20","passageId":"p-23d00fdaca6441efe0116700","quote":"\"4.2 Stooklokaal : lokaal waarin één of meerdere verbrandingstoestellen bestemd voor de centrale verwarming of voor de productie van warm water geïnstalleerd zijn.\"."},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"4.6.2 Opslagruimtes voor vloeibare brandstof"},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."}],"actor":{"text":"The manager of the building (beheerder van het gebouw); the term is not defined in the archived text.","evidenceIds":["e2"]},"action":{"text":"Keeps the reports of the tests and leak-tightness examinations available to the officials charged with supervision.","evidenceIds":["e2"]},"conditions":[{"text":"A liquid fuel storage room in a building where there are no workplaces, to which title 5 of Book III of the Codex applies through point 4.6.2 with modifications; this retention duty is one of those modifications.","evidenceIds":["e1","e3"]},{"text":"Definitions of annex 1, points 4.1 to 4.3 (in force 1 July 2022): a heating department is the boiler room with any fuel storage rooms that belong to it. A fuel storage room is a room intended to store solid, liquid or gaseous fuel with a total fire load of more than 15 GJ. Point 4.6.2 concerns the rooms for liquid fuel; a store at or below 15 GJ is not a fuel storage room in this sense.","evidenceIds":["e13","e16","e14","e17","e15"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7","e18"]},{"text":"Title 5 applies only to storage places of extremely flammable, highly flammable, flammable and combustible liquids, within its own scope and exclusions (Codex art. III.5-1; see the reference record).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2, and with it this duty, does not apply.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022. The text sets no retention period.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2, second sentence, second indent, and point 4.9 of annex 7 to the royal decree of 7 July 1994. Which tests and leak-tightness examinations title 5 requires, by whom and how often was not analysed; which officials supervise is not stated in this point.","Change of 2026-12-16: split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces. This record states the retention duty with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and the scope of title 5 itself (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Evidence repair, 29 December 2026: the quotations from wellbeing-at-work-code-2017 now cite the fresh official Justel copy archived as wellbeing-at-work-code-2017-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."},{"type":"DEPENDS_ON","target":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","evidenceIds":["e1"],"note":"The duty is a modification of the application of title 5 to fuel storage rooms in buildings without workplaces."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1, Art. III.5-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-f7b77e2e9d11a511ac163ee0 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die vóór 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-2d70678efa83d0571847bd42 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1° op transportvoertuigen;
2° op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3° op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4° op voedingshouders van voertuigen en motoren met inwendige verbranding;
5° op vloeibaar gemaakte ontvlambare gassen;
6° op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-65ea7773e3b468b5f96c5801 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-2. § 1. Voor de toepassing van deze titel wordt verstaan onder:
1° opslag: het bewaren van vloeistoffen in recipiënten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2° opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipiënten op te slaan;
3° zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 ° C en het kookpunt gelijk aan of lager dan 35 ° C;
4° licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 ° C;
5° ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 ° C, maar minstens 21 ° C;
6° brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 ° C en hoger is dan 55 ° C;
7° verplaatsbare recipiënten: alle niet vast opgestelde recipiënten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieprocédé;
8° deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9° gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10° open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11° veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3° tot 6° ;
12° ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13° vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, § 1, II, 3° van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14° tanks: vast opgestelde bovengrondse reservoirs.
§ 2. De vlampunten bedoeld in § 1, 3° tot 6°, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-1d2956d50ab6bd55ffb2d8b4 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-67cfd423e5685fadb7f67109 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017-recopy-2026-12 p-06778d112c2feeb177550316 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### fire-safety-amendment-royal-decree-2022-05-20 p-eda65687e299c2f2b50f081b (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 11. In punt 3bis.2 van bijlage 1 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in punt 1° wordt in de Nederlandse tekst het woord "informatiegegevens" vervangen door het woord "informatie";
2° in punt 2° worden de woorden "bij gebrek aan CE-markering" aangevuld met de woorden "of bij gebrek aan informatie over het brandgedrag van de volledige dakopbouw bij de CE-markering";
3° in het punt 2°, a) worden de afkortingen "NBN" telkens opgeheven en wordt de afkorting "ISO/IEC" ingevoegd tussen de afkorting "EN" en het nummer "17000";
4° in het punt 2°, b) worden de woorden "getest werden volgens de beproevingen die beschreven zijn in" vervangen door de woorden "beoordeeld werden volgens".
```

### fire-safety-amendment-royal-decree-2022-05-20 p-7d9a951af80c633f57b5dede (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 12. Punt 4.1 van bijlage 1 van hetzelfde besluit wordt vervangen als volgt:
"4.1 Stookafdeling : geheel bestaande uit het stooklokaal en de eventuele brandstofopslagruimte(s) die erbij horen.".
```

### fire-safety-amendment-royal-decree-2022-05-20 p-23d00fdaca6441efe0116700 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 13. Punt 4.2 van bijlage 1 van hetzelfde besluit wordt vervangen als volgt:
"4.2 Stooklokaal : lokaal waarin één of meerdere verbrandingstoestellen bestemd voor de centrale verwarming of voor de productie van warm water geïnstalleerd zijn.".
```

### fire-safety-amendment-royal-decree-2022-05-20 p-6ef05d7abef89f23a60177e0 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 14. Punt 4.3 van bijlage 1 van hetzelfde besluit wordt vervangen als volgt:
"4.3 Brandstofopslagruimte: lokaal bestemd om een vaste, vloeibare of gasvormige brandstof in op te slaan waarvan de totale brandlast van de opgeslagen brandstof meer dan 15 GJ bedraagt.".
```

### fire-safety-amendment-royal-decree-2022-05-20 p-54b87cf05d673039a10205b6 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 15. In bijlage 1 van hetzelfde besluit wordt een punt 4.11 ingevoegd luidende:
"4.11 Verbrandingsdebiet: hoeveelheid energie die per tijdseenheid naar de verbrandingskamer van het verbrandingstoestel wordt gebracht door de brandstof, uitgedrukt rekening houdend met de onderste verbrandingswaarde Hi. Ook "vermogen bij de brander" of "opgenomen vermogen" genoemd.
Als een verbrandingstoestel meer dan één verbrandingsdebiet heeft, wordt rekening gehouden met het hoogste verbrandingsdebiet.".
```

### fire-safety-amendment-royal-decree-2022-05-20 p-2df3a487256220e8441d7c61 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.
HOOFDSTUK 9. - Slotbepalingen
```

### fire-safety-amendment-royal-decree-2022-05-20 p-5ce081db082614f3d65ec240 (cited by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 54. Dit besluit treedt in werking op 1 juli 2022.
```

### fire-safety-amendment-royal-decree-2022-05-20 p-b7709909050e3b19f9122462 (context by lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 55. De minister bevoegd voor Binnenlandse Zaken is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
```

### employment-contracts-act-1978-recopy-2026-12 p-901b432773c3a52aa4f4bd95 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-4d64550fdfb3334a704e9c32 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, § § 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f9e7512ff939c03552af734f (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, § 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73.§ 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1° voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
§ 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-4929ab6f3cc6f96fe9876bd5 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-5fb8367692d17969307336fd (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 74. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte gelden de bepalingen van artikel 54, § 2, eerste en tweede lid, voor het loon waarop de bediende als bedoeld in artikel 70, recht heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-2cf9ecffb008376d058bd630 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
§ 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-fa9c5ab55e537e8e426b61a0 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84; excerpt; retrieve the complete passage with source.passages)

```text
[... 1856 characters before]
rknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
§ 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in § 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
§ 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in § 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoering van voornoemde wet werd vastgesteld, voorzover over de aanwijzing van de arts-scheidsrechter binnen voornoemde termijn geen akkoord kon worden bereikt. De werkgever kan de controlearts en de werknemer diegene die hem het geneeskundig getuigschrift overhandigd heeft, uitdrukkelijk machtiging geven om de arts-scheidsrechter aan te wijzen.
De arts-scheidsrechter voert het medisch onderzoek uit en beslist in het medisch geschil binnen drie werkdagen na zijn aanwijzing. Alle andere vaststellingen blijven onder het beroepsgeheim.
De kosten van deze procedure, alsmede de eventuele verplaatsingskosten van de werknemer, vallen ten laste van de verliezende partij. De Koning bepaalt de kosten van de procedure.
```

### employment-contracts-act-1978-recopy-2026-12 p-eb5296b83a2b69866f78ab65 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
De arts-scheidsrechter brengt diegene die het geneeskundig getuigschrift heeft afgeleverd en de controlearts op de hoogte van zijn beslissing. De werkgever en de werknemer worden schriftelijk bij een ter post aangetekende brief verwittigd.
§ 6. Onverminderd het bepaalde in § 4, is het recht op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon verschuldigd voor de periode dat de werknemer als arbeidsongeschikt werd erkend naar aanleiding van de beslechting van het geschil.
§ 7. De Koning kan na advies van het bevoegd paritair orgaan een scheidsrechterlijke procedure instellen die afwijkt van het bepaalde in § 5.
§ 8. Voor de werkgevers en hun werknemers die niet vallen onder de bepalingen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kan de Koning een procedure instellen die afwijkt van het bepaalde in § 2.
----------
(1)<W 2013-12-26/08, art. 61, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-30/03, art. 2, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 33, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-766175df14c185591d15bd7b (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 31/1. [1 § 1. De uitvoering van de arbeidsovereenkomst wordt niet geschorst wanneer de werknemer, die als arbeidsongeschikte werknemer is erkend overeenkomstig artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, en die de toelating heeft gekregen om het werk te hervatten overeenkomstig deze bepalingen, tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert.
§ 2. De arbeidsrelatie die bestond vóór de uitvoering van het aangepast of ander werk wordt op weerlegbare wijze vermoed te zijn behouden, ondanks de uitvoering van het aangepast of ander werk of het sluiten of uitvoeren van de bijlage bedoeld in paragraaf 3.
Tijdens de uitvoering van het aangepast of ander werk behoudt de werknemer alle bij de werkgever verworven voordelen verbonden aan de arbeidsrelatie bedoeld in het eerste lid, behoudens andersluidende bepalingen overeengekomen tussen werkgever en werknemer met toepassing van paragraaf 3.
§ 3. Voor de periode van het uitvoeren van het aangepast of ander werk kunnen de werknemer en de werkgever, als daar reden toe is, een bijlage bij de arbeidsovereenkomst afsluiten die de nadere regels bevat die ze hebben overeengekomen met betrekking tot bijvoorbeeld de volgende punten :
- het volume van het aangepast of ander werk;
- de uurroosters van het aangepast of ander werk;
- de aard van het aangepast of ander werk;
- het loon voor het aangepast of ander werk;
- de duur van de geldigheid van de bijlage.
De bijlage eindigt onmiddellijk wanneer de werknemer niet langer voldoet aan de voorwaarden bepaald bij artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994. Van zodra de werknemer niet meer voldoet aan deze voorwaarden informeert hij zijn werkgever over deze toestand.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 2, 084; Inwerkingtreding : 09-01-2017>
```

### incapacity-return-to-work-act-2025-12-19 p-740af577d98ac8a9bb3a1022 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 37. In artikel 52, § 2, eerste lid, van dezelfde wet worden de woorden "veertien dagen" vervangen door de woorden "acht weken".
```

### incapacity-return-to-work-act-2025-12-19 p-a27a89404b0e77b022dfbd42 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 38. In artikel 73, § 1, eerste lid, van dezelfde wet worden de woorden "veertien dagen" vervangen door de woorden "acht weken".
```

### incapacity-return-to-work-act-2025-12-19 p-f010ae2b81cece2aed969ff9 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
Afdeling 5. - Gewaarborgd loon - neutralisatie
```

### incapacity-return-to-work-act-2025-12-19 p-77ef0f9480dc152ee49523b6 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-d82f105ea780fdf6e9f32c62 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-8ee9ab378bd83844d113fcc7 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
HOOFDSTUK 2. - Wijziging van het Sociaal Strafwetboek
```

### incapacity-return-to-work-act-2025-12-19 p-92c7e7c522d99bf1941b0b62 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84)

```text
Art. 43. In artikel 127, eerste lid, van het Sociaal Strafwetboek worden de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126 en 128 tot 133" vervangen door de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126, 127/1 en 128 tot 133".
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (cited by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625, lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625, lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
[6 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [6 , 3° en 4°]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
§ 3. De in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van § 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(§ 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(§ 3ter. Na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(§ 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
§ 4. [5 ...]5
§ 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven.
§ 5bis. [2 ...]2.
§ 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen vóór het verstrijken van de bij of krachtens § 1, § 2, eerste lid en § 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (§ 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van § 1, § 2, eerste lid, en § 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (context by lk-17c166dd-a6bf-4232-8c42-6e737ce5b625, lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### incapacity-return-to-work-act-2025-12-19 p-aa72b0b27543fc544775f90e (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049)

```text
Art. 36. Artikel 35 treedt in werking op 1 januari 2026.
Afdeling 4. - Gewaarborgd loon - hervaltermijn
```

### employment-contracts-act-1978-recopy-2026-12 p-ccf359ce17276a7123e1e7a8 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/1.[1 De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 2, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-827086bae4f59c54e076af18 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/2.[1 § 1. [2 [4 Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.]4]2
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
[3 § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.]3
§ 2. [5 Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
```

### employment-contracts-act-1978-recopy-2026-12 p-c6be9f3fdc99b1dfdf3f9dd6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.]5
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-7f2844d1873c27e96b83d69e (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comité of paritair subcomité.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### notice-periods-act-2026-06-03 p-b57cc5ba3d42dee95cfef2d1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2026060304
Naar boven
Naar boven
```

### notice-periods-act-2026-06-03 p-5924b8ff13a9595089b4c1ac (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2026201577
3 JUNI 2026. - Wet tot wijziging van artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, wat de opzeggingstermijnen betreft wanneer de werknemer niet meer dan zes maanden anciënniteit telt
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 15 juni 2026
Nummer: 2026201577
bladzijde: 31986
Dossiernummer: 2026-06-03/04
Inwerkingtreding : 1 augustus 2026
Deze tekst wijzigt de volgende tekst:
1978070303
```

### notice-periods-act-2026-06-03 p-a1c66ca599918dddd4a37320 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### notice-periods-act-2026-06-03 p-8f6ddfbd2569525680e0a833 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In artikel 37/2, § 3, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt het derde lid vervangen als volgt:
"De opzeggingstermijn wordt vastgesteld op:
- één week wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.".
HOOFDSTUK 3. - Overgangsbepaling
```

### notice-periods-act-2026-06-03 p-d3c8f9a36e52ed883cc9a477 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. De opzeggingstermijnen die ingevolge de door deze wet voorziene wijzigingen gelden wanneer de werknemer minder dan zes maanden anciënniteit telt, zijn slechts van toepassing op de arbeidsovereenkomsten, waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf de datum van inwerkingtreding van deze wet.
HOOFDSTUK 4. - Inwerkingtreding
```

### notice-periods-act-2026-06-03 p-6ed6a3e11f7bc9913bb85ce6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 6. Deze wet treedt in werking op de eerste dag van de tweede maand die volgt op de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### notice-periods-act-2026-06-03 p-5e2f9c5b1f177cf11446d2bf (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be): Stukken: Doc 56 1346/ (2025/2026): 001: Wetsontwerp. 002: Verslag van de eerste lezing. 003: Artikelen aangenomen in eerste lezing. 004: Verslag van de tweede lezing. 005: Tekst aangenomen in tweede lezing. 006: Tekst aangenomen door de plenaire vergadering en aan de Koning ter bekrachtiging voorgelegd. Integraal verslag: 21 mei 2026.
```

### notice-periods-act-2026-06-03 p-ecd43189223350b647dbfd44 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de opzeggingstermijnen
```

### notice-periods-act-2026-06-03 p-230115811614637416317aae (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 26 maart 2018, wordt vervangen als volgt:
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### notice-periods-act-2026-06-03 p-1da7cae447e3176d6d4514e5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. Artikel 37/2, § 2, van dezelfde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt:
" § 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op:
- één week wat de werknemers betreft die minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.".
```

### unified-status-act-2013-12-26 p-cee909f21de8182fbac08cee (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 37/1 ingevoegd, luidende :
"Art. 37/1. De bij artikel 37 bepaalde opzeggingstermijn gaat in de maandag volgend op de week waarin de opzeggingstermijn ter kennis werd gegeven.".
```

### unified-status-act-2013-12-26 p-127dbfd51e6ad65aef7922ea (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. In dezelfde wet wordt een artikel 37/2 ingevoegd, luidende :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.
Vanaf vijf jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met drie weken per begonnen jaar anciënniteit.
Vanaf twintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met twee weken per begonnen jaar anciënniteit.
Vanaf eenentwintig jaar anciënniteit wordt de opzeggingstermijn verder opgebouwd met één week per begonnen jaar anciënniteit.
§ 2. Wanneer de opzegging wordt gegeven door de werknemer, wordt de opzeggingstermijn vastgesteld op :
- één week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen zes maanden en minder dan twaalf maanden anciënniteit tellen;
```

### unified-status-act-2013-12-26 p-143605cc87fbda2795384171 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
- vier weken wat de werknemers betreft die tussen twaalf maanden en minder dan achttien maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen achttien maanden en minder dan vierentwintig maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anciënniteit tellen.
§ 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, § 1, tweede tot derde lid.
De opzeggingstermijn wordt vastgelegd op :
- één week wat de werknemer betreft die minder dan drie maanden anciënniteit telt;
- twee weken wat de werknemer betreft die tussen drie maanden en minder dan zes maanden anciënniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anciënniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anciënniteit telt.
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.".
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### economic-growth-social-cohesion-act-2018-03-26 p-05a8188a9f5958e25e091162 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Competitiviteit en Werk
Afdeling 1. - Wijziging opzeggingstermijnen
```

### economic-growth-social-cohesion-act-2018-03-26 p-32fa47e567caad6a41a17bc4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 2. Artikel 37/2, § 1, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013, wordt vervangen als volgt :
"Art. 37/2. § 1. Wanneer de opzegging wordt gegeven door de werkgever, wordt de opzeggingstermijn vastgesteld op :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen drie maanden en minder dan vier maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen vier maanden en minder dan vijf maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen vijf maanden en minder dan zes maanden anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen zes maanden en minder dan negen maanden anciënniteit tellen;
- zeven weken wat de werknemers betreft die tussen negen maanden en minder dan twaalf maanden anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen twaalf maanden en minder dan vijftien maanden anciënniteit tellen;
- negen weken wat de werknemers betreft die tussen vijftien maanden en minder dan achttien maanden anciënniteit tellen;
- tien weken wat de werknemers betreft die tussen achttien maanden en minder dan eenentwintig maanden anciënniteit tellen;
- elf weken wat de werknemers betreft die tussen eenentwintig maanden en minder dan vierentwintig maanden anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen twee jaar en minder dan drie jaar anciënniteit tellen;
- dertien weken wat de werknemers betreft die tussen drie jaar en minder dan vier jaar anciënniteit tellen;
- vijftien weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anciënniteit tellen.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-6bee939b0777ada28605c66b (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 3. De opzeggingen betekend vóór de inwerkingtreding van deze afdeling blijven al hun gevolgen behouden.
```

### economic-growth-social-cohesion-act-2018-03-26 p-8a3a8d9bc83da0e0a96e7d51 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. Deze afdeling treedt in werking op de eerste dag van de tweede maand die volgt op die waarin deze wet is bekendgemaakt in het Belgisch Staatsblad.
Afdeling 2. - Opheffing van de bestaande sectorale verboden op de inzet van uitzendkrachten
```

### economic-growth-social-cohesion-act-2018-03-26 p-eb95eb4300233878edb21057 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 5. Artikel 23 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers wordt vervangen als volgt :
"Art. 23. Verboden zijn de bepalingen in collectieve arbeidsovereenkomsten die voor bepaalde bedrijfstakken een algemeen verbod op de tewerkstelling van uitzendkrachten instellen.".
Afdeling 3. - Wijziging referteperiode waarborg Sluitingsfonds
```

### economic-growth-social-cohesion-act-2018-03-26 p-9c1dd34612dd5edbcf79a246 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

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
Dossiernummer : 2018032601
Naar boven
Naar boven
```

### economic-growth-social-cohesion-act-2018-03-26 p-6b5533515547a569f75a1064 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Titel
2018011490
26 MAART 2018. - Wet betreffende de versterking van de economische groei en de sociale cohesie(NOTA : Raadpleging van vroegere versies vanaf 30-03-2018 en tekstbijwerking tot 10-11-2022)
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 maart 2018
Nummer: 2018011490
bladzijde: 31620
Dossiernummer: 2018-03-26/01
Inwerkingtreding : 9 april 2018
Deze tekst heeft de volgende teksten gewijzigd:
1999012230 2012003119 1938092952 2017011012 2008003450 2003003146 2002012847 1965112350 2000012029 1936033102 1939113002 2005011238 1987022077 1987012597 1978070303 2006021363 1927030350 1969070305 2014003229
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### economic-growth-social-cohesion-act-2018-03-26 p-9e0a478e383b35ce0a15cdba (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### employment-contracts-act-1978-recopy-2026-12 p-8442325fe3c77869af4cc4c3 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-1d53243d974bb86b9828ef47 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/6. [1 Indien het ontslag gegeven wordt om aan de voor onbepaalde tijd gesloten arbeidsovereenkomst een einde te maken vanaf de eerste dag van de maand volgend op de maand waarin de werknemer de wettelijke pensioenleeftijd bereikt, bedraagt de opzeggingstermijn maximaal zesentwintig weken wanneer het ontslag van de werkgever uitgaat.
Wanneer de opzegging wordt gegeven aan de werknemer bedoeld in het eerste lid, geniet deze het voordeel van het bepaalde in artikel 41.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 7, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-e095f834432d080527937f37 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/7. [1 § 1. Gedurende de bij artikel 51 en 77/4 bedoelde periodes van volledige schorsing van de uitvoering van de overeenkomst of van gedeeltelijke arbeid heeft de werknemer het recht de overeenkomst zonder opzegging te beëindigen.
Als de in het artikel 50 bedoelde schorsing één maand overschrijdt, heeft de werknemer hetzelfde recht.
§ 2. Zowel de werknemer als de werkgever kunnen de overeenkomst opzeggen tijdens de schorsing van de uitvoering van de overeenkomst bij toepassing van artikel 50, 51 of 77/4.
Bij opzegging door de werknemer gegeven vóór of tijdens de schorsing, loopt de opzeggingstermijn tijdens die schorsing.
Bij opzegging door de werkgever gegeven vóór of tijdens de schorsing, houdt de opzeggingstermijn op te lopen tijdens de schorsing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 8, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-60251dea6eca9b9e343c279f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/8. [1 In geval van arbeidsongeschiktheid die het gevolg is van een ziekte die of een ongeval dat zich voordoet na de kennisgeving door de werkgever van een ontslag door middel van een opzeggingstermijn, geeft de verbreking van de arbeidsovereenkomst door de werkgever tijdens deze periode van arbeidsongeschiktheid aanleiding tot de betaling van een vergoeding die overeenstemt met de nog te lopen opzeggingstermijn. Voor de berekening van deze vergoeding, wordt de periode gedekt door het gewaarborgd loon dat op basis van deze wet werd betaald in het begin van deze arbeidsongeschiktheid, afgetrokken van de nog te lopen opzeggingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 9, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-012fed62ddf71e1f665977e8 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/9. [1 Als de overeenkomst is gesloten voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, mag de werkgever, bij arbeidsongeschiktheid wegens ziekte of ongeval die meer dan zeven dagen duurt, de overeenkomst zonder vergoeding beëindigen, indien de periode van opzegging bedoeld in artikel 40, § 2, eerste lid is verstreken.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 10, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-8c9e292b3e7c36c11e5e7fd9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/10. [1 Indien de arbeidsongeschiktheid ten gevolge van ziekte of ongeval van de werknemer aangeworven voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, zes maanden overtreft en indien de bij de overeenkomst vastgestelde tijd niet is verstreken of indien het werk dat het voorwerp van de overeenkomst uitmaakt niet werd verwezenlijkt, dan kan de werkgever te allen tijde aan de overeenkomst een einde maken mits vergoeding. Deze is gelijk aan het loon dat nog moest worden uitbetaald tijdens de overeengekomen tijd of tijdens de termijn die nog nodig is voor de verwezenlijking van het werk waarvoor de werknemer werd aangeworven met een maximum van drie maanden loon en onder aftrek van hetgeen betaald werd sedert het begin van de arbeidsongeschiktheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 11, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-21e4c127deca6a76388d5d3a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anciënniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anciënniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anciënniteit met een maximum van één jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4193835a7f64c2751dff64d4 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 129. In geval van arbeidsongeschiktheid ten gevolge van ziekte of ongeval kan de werkgever een einde maken aan de overeenkomst indien de ongeschiktheid langer duurt dan zeven dagen, mits betaling van een vergoeding gelijk aan het loon overeenkomend hetzij met de duur van de opzeggingstermijn, hetzij met het nog te lopen gedeelte van die termijn.
```

### employment-contracts-act-1978-recopy-2026-12 p-4d3e2d9035b659d357c9bc1a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 130.Ieder van de partijen heeft het recht de overeenkomst te beëindigen door opzegging aan de andere partij.
Wanneer de duur van de verbintenis één maand niet overschrijdt, bedraagt de opzeggingstermijn welke door de werkgever moet in acht genomen worden drie dagen en diegene die moet in acht genomen worden door de student één dag. Deze termijnen zijn respectievelijk zeven en drie dagen wanneer de duur van de verbintenis één maand overschrijdt.
De bepalingen van de artikelen [1 37, 37/1 en 37/4, eerste en tweede lid]1, gelden voor de bij het tweede lid bedoelde opzeggingstermijnen.
[2 ...]2
----------
(1)<W 2013-12-26/08, art. 23, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2013-12-26/08, art. 60, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4dd0280a6e1553a5699fcdd1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 130bis.<W 1983-06-29/31, art. 10, § 2, 004> De Koning bepaalt de voorwaarden en de modaliteiten waaronder minderjarigen van (vijftien jaar en meer [1 ...]1), overeenkomsten voor de tewerkstelling van studenten kunnen sluiten. <W 1995-03-21/32, art. 4, 034; Inwerkingtreding : 01-05-1995>
----------
(1)<W 2025-12-18/06, art. 123, 117; Inwerkingtreding : 09-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-a6120d8e02f04f2b12b849f6 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 126. <W 1995-03-21/32, art. 3, 034; Inwerkingtreding : 01-05-1995> (Wanneer er geen geschrift is overeenkomstig de bepalingen van de artikelen 123 en 124, of geen mededeling van de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, dan kunnen de overeenkomsten voor een tewerkstelling welke bij deze wet is bedoeld, door de studenten te allen tijde worden beëindigd zonder naleving van een opzeggingstermijn en zonder vergoeding.) <W 2002-02-21/39, art. 4, 052; Inwerkingtreding : onbepaald >
Wanneer er geen geschrift is overeenkomstig de bepalingen van artikel 123, of wanneer in het opgestelde geschrift de vermeldingen ontbreken inzake de datum van het begin en van het einde van de uitvoering van de overeenkomst, het werkrooster of inzake de verwijzing naar het toepasselijke werkrooster in het arbeidsreglement, dan gelden voor de werkgever inzake deze overeenkomst dezelfde voorwaarden als voor de arbeidsovereenkomst voor onbepaalde tijd.
Het vorige lid is niet van toepassing wanneer de werkgever kan bewijzen dat het ontbreken van de vermelding van het werkrooster of van de verwijzing naar het toepasselijk werkrooster in het arbeidsreglement de student geen enkele schade berokkent.
```

### employment-contracts-act-1978-recopy-2026-12 p-638bf1e82e5e03cc312039c9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 127.[1 De eerste drie arbeidsdagen worden als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst beëindigen, zonder opzegging noch vergoeding.]1
[2 Wanneer een student via opeenvolgende arbeidsovereenkomsten voor tewerkstelling van studenten in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 22, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 25, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-90c710bf01982876c4d3850a (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 128. De werkgever moet aan de inwonende student die arbeidsongeschikt is, een behoorlijke huisvesting en passende verzorging verstrekken, zolang zulks nodig is.
De kosten van dokter, chirurg, apotheker en ziekenhuisverpleging komen niet ten laste van de werkgever, onverminderd de bepalingen van de wetgeving op de arbeidsongevallen.
Indien de student hierom vraagt, is de werkgever gehouden bij ziekte of ongeval van de student de door deze aangewezen persoon daarvan in kennis te stellen; indien de student een niet-ontvoogde minderjarige is, moet de werkgever de persoon verwittigen die de student gewoonlijk onder zijn hoede heeft.
```

### employment-contracts-act-1978-recopy-2026-12 p-4ae8aa2a281314333f6f349f (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 125. (Een afschrift van de in artikel 123 bedoelde overeenkomst wordt binnen zeven dagen, volgend op het begin van de uitvoering van de overeenkomst, door de werkgever meegedeeld aan de door de Koning aangewezen ambtenaar, samen met het afschrift van het bewijsschrift van ontvangst door de student van het arbeidsreglement bedoeld in artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1995-03-21/32, art. 2, 034; Inwerkingtreding : 01-05-1995>
Na advies van het bevoegde paritair comité kan de Koning bijzondere modaliteiten vaststellen voor de mededeling van het afschrift van de overeenkomst.
(De werkgever die de gegevens zoals door de Koning bepaald krachtens artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, heeft medegedeeld aan de instelling, die belast is met de inning van de sociale zekerheidsbijdragen, overeenkomstig de door de Koning bepaalde nadere regelen, is vrijgesteld van de verplichting tot het meedelen aan de overeenkomstig het eerste lid door de Koning aangewezen ambtenaar van de afschriften bedoeld in hetzelfde lid.) <W 2002-02-21/39, art. 2, 051; Inwerkingtreding : 01-10-2001>
```

### employment-contracts-act-1978-recopy-2026-12 p-f15a9a60a7cea4e37ef7aab0 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 39ter.[1 § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-e0939b533a03a3e41ab1caf9 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 40.[1 § 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst beëindigt zonder dringende reden vóór het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
§ 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan vóór het verstrijken van de termijn zonder dringende reden beëindigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, § 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, vóór het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, beëindigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
§ 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
§ 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
§ 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3f8f1312406a9590e3564e0a (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422, lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 41.[1 § 1. Tijdens de opzeggingstermijn mag de werknemer, binnen de grenzen bepaald in de paragrafen 2 tot 4, met behoud van loon van het werk wegblijven om een nieuwe dienstbetrekking te zoeken.
§ 2. Tijdens de laatste zesentwintig weken van de opzeggingstermijn mag de werknemer van dit recht om van het werk afwezig te zijn een- of tweemaal per week gebruik maken mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt. Tijdens de voorafgaande periode mag hij slechts één halve dag per week afwezig zijn.
§ 3. In afwijking van paragraaf 2, mag de werknemer die geniet van een outplacementbegeleiding bedoeld in hoofdstuk V van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, tijdens de volledige duur van de opzeggingstermijn een- of tweemaal per week van het werk afwezig zijn mits de duur van deze afwezigheid in totaal niet meer dan een arbeidsdag per week bedraagt.
§ 4. De bepalingen van de paragrafen 2 en 3 zijn van toepassing op de deeltijds tewerkgestelde werknemer, evenwel in verhouding tot de duur van zijn arbeidsprestaties.]1
----------
(1)<W 2013-12-26/08, art. 16, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-ff344a3bcaea2f28763e27e1 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, § 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum één trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum één jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorieën of de ondernemingstakken of voor de categorieën van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-0fba22ef30c84a2e4765b228 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 11ter.(§ 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(§ 2. De bepalingen van § 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 § 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-dffcaf1c169ee4f877187075 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 11quater. [1 Onverminderd de artikelen 10, 10bis en 11ter, en onverminderd artikel 104 van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, mag de totale duur van de opeenvolging van één of meerdere arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk en één of meerdere vervangingsovereenkomsten zonder dat er een onderbreking is, toe te schrijven aan de werknemer, niet langer zijn dan twee jaar. Wordt deze duur overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
Voor de toepassing van het eerste lid wordt eenmalig buiten beschouwing gelaten, de vervangingsovereenkomst die volgt op verschillende opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk die gerechtvaardigd zijn wegens de aard van het werk of wegens andere wettige redenen zoals bedoeld in artikel 10, zonder dat evenwel de totale duur van deze opeenvolging van overeenkomsten langer mag zijn dan drie jaar.]1
----------
(1)<Ingevoegd bij W 2023-03-20/08, art. 2, 111; Inwerkingtreding : 08-05-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-3222154e907f934a806f2c01 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f; excerpt; retrieve the complete passage with source.passages)

```text
Art. 34.[1 § 1. De arbeidsongeschiktheid ten gevolge van ziekte of ongeval, waardoor het voor de werknemer definitief onmogelijk wordt om het overeengekomen werk te verrichten, kan slechts een einde maken aan de arbeidsovereenkomst wegens overmacht nadat de procedure bepaald in paragraaf 2 gevolgd werd.
De procedure bepaald in paragraaf 2 kan slechts worden opgestart wanneer de werknemer gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, en voor zover voor de werknemer geen re-integratietraject bedoeld in de codex over het welzijn op het werk lopende is. Deze termijn van [2 zes]2 maanden wordt onderbroken wanneer de werknemer effectief het werk hervat, tenzij de werknemer binnen de eerste veertien dagen van deze werkhervatting opnieuw arbeidsongeschikt wordt, in welk geval deze termijn wordt geacht niet onderbroken te zijn.
§ 2. De werknemer of de werkgever geeft aan de andere partij, evenals aan de preventieadviseur-arbeidsarts van de onderneming, door middel van een aangetekende zending, kennis van de intentie om na te gaan of het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk. De kennisgeving die uitgaat van de werkgever maakt melding van het recht van de werknemer om, overeenkomstig deze bijzondere procedure opgenomen in de codex over het welzijn op het werk, aan de preventieadviseur-arbeidsarts te vragen dat de mogelijkheden voor aangepast of ander werk onderzocht worden, indien wordt vastgesteld dat het voor hem onmogelijk is het overeengekomen werk te verrichten. De kennisgeving die uitgaat van de werkgever maakt tevens melding van het recht van de werknemer om zich tijdens deze procedure te laten bijstaan door de vakbondsafvaardiging van de onderneming, overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
Na ontvangst van de kennisgeving bedoeld in het eerste lid, doorloopt de preventieadviseur-arbeidsarts de bijzondere procedure zoals bepaald in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk.
De arbeidsovereenkomst kan slechts beëindigd worden wegens medische overmacht wanneer uit de vaststelling van de preventieadviseur-arbeidsarts waartegen geen beroep meer mogelijk is, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, en:
1° de werknemer niet gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, hetzij,
2° de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het gemotiveerd verslag waarin hij toelicht waarom het opmaken van een plan voor aangepast of ander werk technisch of objectief onmogelijk is of om gegronde redenen redelijkerwijze niet kan worden geëist, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts, hetzij,
3° de werknemer gevraagd heeft de mogelijkheden voor aangepast of ander werk te onderzoeken en de werkgever, overeenkomstig de bijzondere procedure in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk, het plan voor aangepast of ander werk dat door de werknemer geweigerd is, heeft bezorgd aan de werknemer en aan de preventieadviseur-arbeidsarts.
Indien uit de vaststelling van de preventieadviseur-arbeidsarts, of uit het resultaat van de beroepsprocedure opgenomen in de codex over het welzijn op het werk, niet blijkt dat het voor de werknemer definitief onmogelijk is om het overeengekomen werk te verrichten, eindigt deze procedure zonder gevolg. De meest gerede partij kan de procedure bedoeld in deze paragraaf slechts opnieuw opstarten wanneer de werknemer opnieuw gedurende een termijn van ten minste [2 zes]2 maanden ononderbroken arbeidsongeschikt is, zoals bepaald in het eerste lid, te rekenen vanaf de dag na de ontvangst van de vaststelling van de preventieadviseur-arbeidsarts, hetzij, indien de werknemer beroep heeft ingediend tegen deze vaststelling, vanaf de dag na de ontvangst het resultaat van de beroepsprocedure.
§ 3. De preventieadviseur-arbeidsarts kan de persoonsgegevens, met inbegrip van gegevens betreffende de gezondheid van de werknemer, die noodzakelijk zijn voor de vaststellingen en aanbevelingen bedoeld in het kader van de bijzondere procedure opgenomen in boek I, titel 4, hoofdstuk VI, afdeling 3, van de codex over het welzijn op het werk opvragen en verwerken. Hij kan deze gegevens mits toestemming van de werknemer uitwisselen met andere binnen het kader van deze procedure betrokken artsen en derden, zoals bepaald in artikel I.4-73.- § 3 van de codex over het welzijn op het werk, en met de arts-sociaal inspecteur, met respect voor het medisch beroepsgeheim en de vertrouwelijkheid van de gegevens. De preventieadviseur-arbeidsarts is de verwerkingsverantwoordelijke in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De maximale bewaartermijn van deze persoonsgegevens is vijf jaar na het einde van de arbeidsovereenkomst.
§ 4. Dit artikel doet geen afbreuk aan het recht om de arbeidsovereenkomst te beëindigen mits een opzeggingstermijn wordt nageleefd of een vergoeding wordt betaald overeenkomstig de bepalingen van deze wet.
[... 144 more characters]
```

### employment-contracts-act-1978-recopy-2026-12 p-7143b5e61767c963e7b0c3c5 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 35. Elke partij kan de overeenkomst zonder opzegging of vóór het verstrijken van de termijn beëindigen om een dringende reden die aan het oordeel van de rechter wordt overgelaten en onverminderd alle eventuele schadeloosstellingen.
Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt.
Ontslag om een dringende reden mag niet meer zonder opzegging of vóór het verstrijken van de termijn worden gegeven, wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept.
(Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd ter rechtvaardiging van het ontslag zonder opzegging of vóór het verstrijken van de termijn.
Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot.
Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij.
De handtekening van deze partij op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.
De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid geëerbiedigd heeft.) <W 1985-07-18/33, art. 7, 011>
```

### employment-contracts-act-1978-recopy-2026-12 p-5cbcce2ebe8773570a1f2e73 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### unified-status-act-2013-12-26 p-e6b33f8f336cd7bb5baa80f7 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f)

```text
Art. 4. In dezelfde wet wordt een artikel 37/3 ingevoegd, luidende :
"Art. 37/3. Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comité of paritair subcomité.".
```

### employment-contracts-act-1978-recopy-2026-12 p-ada54242bd381129218c6317 (context by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 36bis. <ingevoegd bij W 1991-06-12/30, art. 112, Inwerkingtreding : onbepaald , uiterlijk op 09-07-1992> Nietig zijn alle bedingen van de arbeidsovereenkomst waarbij de werkgever ertoe wordt gemachtigd de arbeidsovereenkomst zonder opzegging of vóór het verstrijken van de termijn te beëindigen wanneer beslag gelegd is op het loon van de werknemer ten gevolge van een kredietovereenkomst bepaald door de wet van 12 juni 1991 op het consumentenkrediet.
```

### employment-contracts-act-1978-recopy-2026-12 p-a072eff1b1d9ee2f9ca33ec3 (cited by lk-1a8ff38e-abec-443a-af85-2af7d5816c8f, lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37.(§ 1.) Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht om die te beëindigen door opzegging aan de andere.
(Op straffe van nietigheid dient de kennisgeving van de opzegging het begin en de duur van de opzeggingstermijn te vermelden.
Indien de opzegging uitgaat van de werknemer, geschiedt de kennisgeving van de opzegging, op straffe van nietigheid, door afgifte aan de werkgever van een geschrift. De handtekening van de werkgever op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving. De kennisgeving kan ook geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot.
Indien de opzegging uitgaat van de werkgever, kan de kennisgeving van de opzegging, op straffe van nietigheid enkel geschieden hetzij bij een ter post aangetekende brief die uitwerking heeft de derde werkdag na de datum van verzending, hetzij bij gerechtsdeurwaardersexploot, met dien verstande dat de werknemer die nietigheid niet kan dekken en dat ze door de rechter van ambtswege wordt vastgesteld.) <W 1987-11-07/30, art. 73, 015; Inwerkingtreding : 01-01-1988>
[1 In afwijking van het vorige lid kan in de ondernemingen die onder het Paritair Comité voor de binnenscheepvaart ressorteren de kennisgeving van de opzegging door de werkgever evenwel ook geschieden door afgifte aan de werknemer van een geschrift. De handtekening van de werknemer op het duplicaat van dit geschrift geldt enkel als bericht van ontvangst van de kennisgeving.]1
(§ 2. Is de overeenkomst voor bepaalde tijd gesloten in het kader van wedertewerkstellingsprogramma's, bedoeld in artikel 6, § 1, IX, 2°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, dan heeft de werknemer het recht om die op te zeggen. De vermeldingen die in die opzegging moeten voorkomen en de kennisgevingsmodaliteiten ervan, zijn in overeenstemming met § 1.) <W 1991-07-20/31, art. 115, 025; Inwerkingtreding : 1991-09-01>
[2 § 3. Is de overeenkomst voor onbepaalde tijd gesloten in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1° 14 dagen wat de werknemer betreft die minder dan zes maanden anciënniteit telt;
2° een maand wat de werknemer betreft die minstens zes maanden anciënniteit telt.
Van de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 4. Is de overeenkomst voor bepaalde tijd gesloten in toepassing van op artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969 dan wordt de opzeggingstermijn in geval van opzegging door de werkgever of de werknemer bepaald in de overeenkomst en bedraagt deze minstens:
1° 14 dagen indien de overeenkomst is gesloten voor een duur van minder dan zes maanden;
2° een maand indien de overeenkomst is gesloten voor een duur van minstens zes maanden.
Van de opzeggingstermijnen bepaald in het eerste lid, 1° en 2°, kan worden afgeweken door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2013-07-30/01, art. 6, 078; Inwerkingtreding : 11-08-2013>
(2)<W 2022-03-17/11, art. 4, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (cited by lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (context by lk-2b5fd4dc-729d-41df-b29a-333d9b54798d)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### employment-contracts-act-1978-recopy-2026-12 p-4351803a1ee17ab657459684 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 37/11. [1 In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 12, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-d0829336c5cb9ed919f6e385 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 119.12.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 Voor de in de artikelen 70, 71 en 73 bedoelde periodes heeft de huisarbeider die niet forfaitair betaald wordt, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve als de uitvoering van de arbeidsovereenkomst al geschorst is of als de werknemer op een ander loon recht heeft.
Het loon wordt overeenkomstig de wetgeving inzake de feestdagen berekend.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 64, 080; Inwerkingtreding : 01-01-2014>
TITEL VII. _ (Oude TITEL VI) DE OVEREENKOMST VOOR TEWERKSTELLING VAN STUDENTEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-629f1c9093320d4be582811d (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 120. Deze titel regelt de tewerkstelling van studenten die tegen loon arbeid verrichten onder het gezag van een werkgever.
```

### employment-contracts-act-1978-recopy-2026-12 p-898ee9d36a1d6fc809a54f91 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 121. Niettegenstaande elke uitdrukkelijke bepaling, wordt de overeenkomst die tussen een werkgever en een student is gesloten, welke benaming daaraan ook is gegeven, vermoed een arbeidsovereenkomst te zijn, tenzij het tegendeel wordt bewezen. Naargelang van het gevalbetreft het een arbeidsovereenkomst voor werklieden, arbeidsovereenkomst voor bedienden, een arbeidsovereenkomst voor handelsvertegenwoordigers of een arbeidsovereenkomst voor dienstboden, zoals die door deze wet zijn geregeld.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (context by lk-2e634006-dfbf-4305-a627-793dff04b422; excerpt; retrieve the complete passage with source.passages)

```text
Art. 4.(� 1.) Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt. <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen. [2 Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd.]2
Bij ontstentenis van een geschrift overeenkomstig het eerste en tweede lid, gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst.
(� 2. De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend met behulp van de elektronische handtekening die wordt gecre�erd door de elektronische identiteitskaart of door middel van een elektronische handtekening die voldoet aan dezelfde veiligheidswaarborgen als de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd, wordt gelijkgesteld met de papieren arbeidsovereenkomst voor uitvoering van tijdelijke arbeid ondertekend door middel van een handgeschreven handtekening.
De Koning kan bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad bepalen aan welke veiligheidswaarborgen andere systemen van elektronische handtekening dan de elektronische handtekening die door de elektronische identiteitskaart wordt gecre�erd dienen te voldoen.
Alle aanbieders van een systeem voor het gebruik van de elektronische handtekening kunnen door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid laten vaststellen dat hun systeem beantwoordt aan de voorwaarden gesteld door het in het vorige lid genoemd koninklijk besluit. Een lijst van aanbieders van een systeem voor het gebruik van de elektronische handtekening die hun vrijwillige aangifte voor een opname op deze lijst hebben gedaan en wier aangifte aanvaard is wordt door het Beheerscomit� van de Kruispuntbank voor Sociale Zekerheid opgemaakt en ter bekrachtiging doorgestuurd naar de minister die Werk onder zijn bevoegdheid heeft. Indien de minister die Werk onder zijn bevoegdheid heeft, geen opmerkingen formuleert binnen een termijn van vijftien dagen te rekenen vanaf de datum van het versturen van de lijst, wordt ze als bekrachtigd beschouwd. De lijst wordt bekendgemaakt op de website van de Kruispuntbank voor Sociale Zekerheid.
Voor de toepassing van deze paragraaf worden verstaan onder :
1� " aanbieder van een systeem voor het gebruik van een elektronische handtekening " : elke natuurlijke of rechtspersoon die een systeem voor het gebruik van de elektronische handtekening aanbiedt, waarbij het gebruik van de elektronische handtekening een essentieel element vormt van de aangeboden dienst;
2� " systeem voor het gebruik van een elektronische handtekening " : het geheel van middelen, gegevens, processen en technieken aan de hand waarvan een elektronische handtekening kan worden aangemaakt en geverifieerd.
De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren.
De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan.
Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken. De toegang van de werknemer tot het bewaarde exemplaar is te allen tijde gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst aan de werknemer, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid. Wanneer de werknemer dit wenst, maakt de verlener van de elektronische archiveringsdienst dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken en de werkgever niet beschikt over een eigen elektronisch opgeslagen exemplaar van dezelfde arbeidsovereenkomst dat onmiddellijk kan worden voorgelegd, dan moet de werkgever onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan de door de Koning aangewezen ambtenaren kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, � 1, 17�, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Voor de toepassing van deze paragraaf wordt onder " verlener van een elektronische archiveringsdienst " verstaan : elke natuurlijke of rechtspersoon die, op verzoek van de werkgever, een dienst verleent in verband met het bewaren van elektronische gegevens, waarbij het bewaren van die elektronische gegevens een essentieel element uitmaakt van de aangeboden dienst.
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van h
[... 267 more characters]
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-eddad8ff3baf7756a324d0fa (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### labour-act-1971 p-3a095c551bbc51bfe5690552 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 39bis. <ingevoegd bij W 1995-04-03/44, art. 1, 014; Inwerkingtreding : 10-05-1995> De zwangere werkneemster, die de werkgever heeft op de hoogte gebracht van haar toestand heeft het recht om van het werk afwezig te zijn, met behoud van haar normaal loon, gedurende de tijd die nodig is om zwangerschapsonderzoeken te kunnen ondergaan, wanneer deze niet kunnen plaatsvinden buiten de arbeidsuren. Om gerechtigd te zijn op het loon, moet de werkneemster de werkgever vooraf op de hoogte stellen van haar afwezigheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement zulks voorschrijft, of bij ontstentenis van zodanig voorschrift, op verzoek van de werkgever, legt de werkneemster aan deze laatste een geneeskundig getuigschrift voor dat haar afwezigheid rechtvaardigt.
```

### labour-act-1971 p-24b8107523ffe4cde0dd8232 (cited by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 40.(Behalve om redenen die vreemd zijn aan de lichamelijke toestand als gevolg van de zwangerschap of van de bevalling, mag een werkgever die een zwangere werkneemster tewerkstelt, geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking vanaf het ogenblik waarop hij werd ingelicht omtrent de zwangerschap tot een maand na het einde van de postnatale rustperiode, de periode van acht weken gedurende dewelke de werkneemster in voorkomend geval haar verlofdagen van postnatale rust moet opnemen inbegrepen.) <W 2008-12-22/32, art. 130, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. (Op verzoek van de werkneemster stelt de werkgever haar er schriftelijk van in kennis.) <W 1995-04-03/44, art. 2, 014; Inwerkingtreding : 10-05-1995>
(Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst.) <W 1995-04-03/45, art. 1, 013; Inwerkingtreding : 20-05-1995>
[1 Voor de toepassing van dit artikel wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 4, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-0465b9ea7747191e34329882 (context by lk-2e634006-dfbf-4305-a627-793dff04b422)

```text
Art. 40bis. [1 § 1. Wanneer de werkneemster wiens werkgever op de hoogte is van haar zwangerschap of bevalling, haar arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de zwangerschap of bevalling.
Op verzoek van de werkneemster stelt de werkgever haar schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de zwangerschap of de bevalling.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de zwangerschap of de bevalling, of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 2. Wanneer de werknemer die zijn werkgever in kennis heeft gesteld van de omzetting van het moederschapsverlof bedoeld in artikel 39, zesde lid, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of dienstbetrekking voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de opname van het omgezet moederschapsverlof.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking vreemd is aan de opname van het omgezet moederschapsverlof.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst of dienstbetrekking niet vreemd is aan de opname van het omgezet moederschapsverlof, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
§ 3. Voor de toepassing van dit artikel wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]1
----------
(1)<Ingevoegd bij W 2022-10-07/08, art. 5, 046; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-84cb47c1f964c71563711595 (context by lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 122. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van voorstellen van paritaire comités, op voorstel van de Nationale Arbeidsraad, sommige categorieën studenten, hetzij zonder meer, hetzij mits bepaalde regelen uit het toepassingsgebied van deze wet sluiten.
```

### employment-contracts-act-1978-recopy-2026-12 p-1479940fe2896f923ad29af6 (cited by lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 123. De overeenkomst voor een tewerkstelling van studenten welke onder de toepassing van deze titel valt, moet voor ieder student afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop hij in dienst treedt.
```

### employment-contracts-act-1978-recopy-2026-12 p-35846d3fa7b5fd11dd394afa (context by lk-3da30e99-69ab-4ba0-8671-9585238db164)

```text
Art. 124.Het in artikel 123 bedoelde geschrift moet vermelden :
1° de identiteit, de geboortedatum, de woonplaats en eventueel de verblijfplaats van de partijen;
2° de datum van het begin en het einde van de uitvoering van de overeenkomst;
3° de plaats van de uitvoering van de overeenkomst;
(4° een beknopte beschrijving van de uit te oefenen functie of functies;) <W 1995-03-21/32, art. 1, 034; Inwerkingtreding : 01-05-1995>
(5°) de arbeidsduur per dag en per week;
(6°) de toepasselijkheid van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
(7°) het overeengekomen loon, en ingeval dit niet vooraf kan vastgesteld worden, de wijze en de basis van berekening van het loon;
(8°) het tijdstip waarop het loon wordt uitbetaald;
(9°) [2 ...]2
(10°) de plaats van huisvesting wanneer de werkgever er zich toe verbonden heeft de student te huisvesten;
(11°) het bevoegde paritair comité.
(12° de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden, de dagen van regelmatige onderbreking van de arbeid;
13° de plaats waar en de manier waarop de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de Arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
14° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
15° in voorkomend geval, de namen en contactmogelijkheden van de werknemersvertegenwoordigers in de ondernemingsraad;
16° in voorkomend geval, de namen en de contactmogelijkheden van de werknemersvertegenwoordigers in het comité [1 voor preventie en bescherming op het werk]1;
17° in voorkomend geval, de namen en contactmogelijkheden van de leden van de vakbondsafvaardiging;
18° het adres en het telefoonnummer van de bedrijfs- of interbedrijfsgeneeskundige dienst;
19° het adres en het telefoonnummer van de Inspectie van de sociale wetten van het district waarin de student wordt tewerkgesteld;
```

### employment-contracts-act-1978-recopy-2026-12 p-6a6e3656004858526df9ce7c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 42. De kwijting voor saldo van rekening door de werknemer afgegeven op het ogenblik dat de overeenkomst een einde neemt, betekent voor de werknemer niet dat hij van zijn rechten afziet.
HOOFDSTUK V. _ Bijzondere bepalingen betreffende de minderjarige werknemers.
```

### employment-rate-outplacement-act-2001-09-05 p-26d8645c61a151589361c500 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/5.[1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die berekend wordt op het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren ter waarde van één twaalfde van het jaarloon van het kalenderjaar die het ontslag voorafgaat, met een minimumwaarde van 1.800 euro en een maximumwaarde van 5.500 euro. Ingeval de arbeidsregeling van de werknemer deeltijds is, wordt deze minimum- en maximumvork herleid aan de hand van de tewerkstellingsbreuk. De outplacementbegeleiding wordt gewaardeerd op 4 weken loon;
2° een opzeggingsvergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, waarop vier weken worden aangerekend voor de waarde van de outplacementbegeleiding.
§ 2. De bij § 1 bedoelde werknemer heeft recht op een outplacementbegeleiding gedurende een maximumperiode van twaalf maanden onder de navolgende voorwaarden en nadere regels :
1° gedurende een termijn van maximum twee maanden, te rekenen vanaf de aanvangsdatum van het outplacementprogramma, krijgt de werknemer, in totaal, twintig uren begeleiding behalve wanneer hij de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij die begeleiding niet wenst aan te vatten;
2° de begeleiding wordt voortgezet gedurende een daaropvolgende termijn van maximum vier maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft of een beroepsbezigheid als zelfstandige en dat hij de begeleiding niet wenst voort te zetten;
3° de begeleiding wordt nogmaals voortgezet gedurende een daaropvolgende termijn van maximum zes maanden ten belope van, in totaal, twintig uren behalve wanneer de werknemer de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever of een beroepsbezigheid als zelfstandige heeft en dat hij de begeleiding niet wenst voort te zetten;
4° de bij het tweede en derde lid bedoelde verwittiging onderbreekt de outplacementbegeleiding.
§ 3. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt deze aan in de fase waarin het outplacementprogramma werd onderbroken en voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
[2 § 4. In afwijking van paragraaf 1 heeft de werknemer die, aan de hand van geneeskundige getuigschriften van zijn behandelende arts, alsook, indien de werkgever daartoe het initiatief neemt, van een tweede arts die door de werkgever wordt aangesteld, binnen de zeven dagen vanaf de dag waarop hij kennis heeft genomen van zijn ontslag aantoont dat hij medisch ongeschikt is om een outplacementbegeleiding te volgen, geen recht op de in § 1, 1°, bedoelde outplacementbegeleiding. In dat geval mag de werkgever geen vier weken aanrekenen op de in § 1, 2°, bedoelde opzeggingsvergoeding.]2
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 81, 011; Inwerkingtreding : 01-01-2014>
(2)<W 2018-01-15/02, art. 52, 020; Inwerkingtreding : 15-02-2018>
```

### employment-rate-outplacement-act-2001-09-05 p-fe8540e0ece8047cbe237769 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/6. [1 § 1. Wanneer een arbeidsovereenkomst door de werkgever wordt beëindigd met inachtneming van een opzeggingstermijn, berekend overeenkomstig de bepalingen van voormelde wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken, heeft de werknemer recht op een ontslagpakket bestaande uit :
1° een outplacementbegeleiding van 60 uren. De tijd die wordt besteed aan deze outplacementbegeleiding wordt aangerekend op de tijd gedurende dewelke de werknemer met behoud van loon van het werk mag wegblijven om een nieuwe dienstbetrekking te zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978;
2° een opzeggingstermijn, overeenkomstig de bepalingen van de wet van 3 juli 1978 en de artikelen 67 tot 69, van minstens 30 weken.
§ 2. Wanneer de werknemer, die de werkgever verwittigd heeft dat hij een betrekking bij een nieuwe werkgever heeft, deze betrekking verliest binnen drie maanden na de indiensttreding, wordt op zijn verzoek de outplacementbegeleiding aangevat of hervat. In geval van hervatting, vangt het outplacementprogramma aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.
§ 3. De werknemer die, tijdens de opzeggingstermijn, aan de arbeidsovereenkomst een einde maakt met een verkorte opzeggingstermijn wanneer hij een andere betrekking heeft gevonden, behoudt het recht op een outplacementbegeleiding tot drie maanden nadat de arbeidsovereenkomst bij zijn vorige werkgever een einde heeft genomen. Indien de begeleiding reeds was aangevat, vangt de hervatting aan voor de nog overblijvende uren. De begeleiding neemt in elk geval een einde bij het verstrijken van de periode van twaalf maanden nadat zij werd aangevat.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 82, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-ea64daa6cc8e1070b359d99f (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/7. [1 § 1. Wanneer de arbeidsovereenkomst door de werkgever wordt beëindigd met een vergoeding die overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, doet de werkgever binnen een termijn van vijftien dagen nadat de arbeidsovereenkomst een einde heeft genomen, schriftelijk een geldig outplacementaanbod aan de werknemer.
§ 2. Indien de werkgever binnen de voormelde termijn van vijftien dagen geen outplacementbegeleiding aan de werknemer aanbiedt, stelt deze laatste de werkgever binnen 39 weken na het verstrijken van die termijn schriftelijk in gebreke.
§ 3. De werkgever doet binnen een termijn van vier weken na het tijdstip van de ingebrekestelling aan de werknemer schriftelijk een geldig outplacementaanbod.
§ 4. De werknemer beschikt over een termijn van vier weken, te rekenen vanaf het tijdstip van het aanbod door de werkgever, om al dan niet zijn schriftelijke instemming met dit aanbod te geven.
§ 5. De werknemer mag ten vroegste op het ogenblik waarop de opzegging wordt gegeven zijn instemming geven om de outplacementbegeleiding aan te vatten.
Het geschrift, waarbij de werknemer zijn instemming geeft, mag enkel betrekking hebben op outplacement als zodanig.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 83, 011; Inwerkingtreding : 01-01-2014>
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-3ded8916a024bcddd03c9fd6 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
om een einde te stellen aan de arbeidsovereenkomst (afdelingen 1 en 3 force majeure médicale pour mettre fin au contrat de travail (sections
van hoofdstuk V van de voormelde wet van 5 september 2001). 1ère et 3 du chapitre V de la loi du 5 septembre 2001) précitée.
HOOFDSTUK II. — Recht op outplacement CHAPITRE II. — Droit au reclassement professionnel
voor sommige oudere werknemers pour certains travailleurs âgés
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-0b878b415bae24256ef2479b (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 3. De arbeider wiens werkgever de arbeidsovereenkomst heeft Art. 3. L’ouvrier dont l’employeur a mis fin au contrat de travail et
beëindigd en die de leeftijd van 45 jaar heeft bereikt op het moment qui a atteint l’âge de 45 ans au moment où le congé est donné et qui
waarop het ontslag is gegeven en die geniet van een opzegtermijn of bénéficie d’un préavis inférieur ou d’une indemnité compensatoire de
een compenserende opzegvergoeding van minder dan 30 weken, heeft préavis inférieure à 30 semaines, a droit à une procédure de reclasse-
recht op outplacement-begeleiding zoals bepaald door deze collectieve ment professionnel telle qu’elle est fixée par cette convention collective
arbeidsovereenkomst, zonder afbreuk te doen aan de bepalingen van de travail, sans préjudice des dispositions de la convention collective de
collectieve arbeidsovereenkomst nr. 82bis van 17 juli 2007 en van travail no 82bis du 17 juillet 2007 et de la section 2 du chapitre V de la
afdeling 2 van hoofdstuk V van de wet van 5 september 2001 tot de loi du 5 septembre 2001 visant à améliorer le taux d’emploi des
verbetering van de werkgelegenheidsgraad van de werknemers. travailleurs.
Heeft eveneens recht op een outplacementbegeleiding zoals bepaald A également droit à une procédure de reclassement professionnel
in deze collectieve arbeidsovereenkomst, de arbeider die de leeftijd van telle que fixée par cette convention collective de travail, l’ouvrier qui a
40 jaar heeft bereikt, die geniet van een opzegtermijn of een compen- atteint l’âge de 40 ans, qui bénéficie d’un préavis inférieur ou d’une
serende opzegvergoeding van minder dan 30 weken, en die behoort tot indemnité compensatoire de préavis inférieure à 30 semaines, et qui
de categorie I en IA. Deze maatregel wil voorkomen dat de arbeider appartient à la catégorie salariale I et IA. Cette mesure vise à éviter que
voortijdig de arbeidsmarkt verlaat. l’ouvrier quitte prématurément le marché du travail.
Commentaar bij artikel 3, lid 2 Commentaire sur l’article 3, alinéa 2
De sociale partners in de bouwsector vinden het passend en Les partenaires sociaux du secteur de la construction sont d’avis qu’il
noodzakelijk om de bedoelde 40-plussers van een outplacement te laten est approprié et nécessaire d’offrir le reclassement professionnel aux
genieten. Hierdoor wordt ervoor gezorgd dat ze de arbeidsmarkt niet ouvriers concernés âgés de 40 ans ou plus. De cette manière, il est
voortijdig verlaten, dit door de extra ondersteuning in verband met de assuré qu’ils ne quittent pas prématurément le marché du travail, grâce
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-dd6d9f4f925924ef38ada47a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
re-integratie in de bouwarbeidsmarkt, die bovendien sterk gekenmerkt au soutien supplémentaire dans la réintégration dans le marché du
wordt door de knelpuntberoepen. travail construction, qui est en plus caractérisé par des fonctions
critiques.
Een lagere leeftijd dan deze vervat in de collectieve arbeidsovereen- Un âge plus bas que dans la convention collective de travail no 82bis
komst nr. 82bis is gerechtvaardigd omdat de loopbaan in de bouwsector est justifié car la carrière professionnelle est plus courte dans le secteur
korter is. De leeftijd van 40 jaar is gekozen als de gemiddelde leeftijd de la construction. L’âge de 40 ans a été choisi comme un âge moyen à
vanaf wanneer de bedoelde arbeiders moeilijkheden ondervinden om partir duquel les ouvriers concernés éprouvent des difficultés à
een nieuwe job te vinden. Deze situatie doet zich in de regel niet voor retrouver un nouvel emploi. Cette situation ne se présente en général
bij arbeiders onder de 40 jaar. pas pour les ouvriers de moins de 40 ans.
Het recht op outplacement wordt uitgebreid tot arbeiders jonger dan Le droit au reclassement professionnel est étendu à des ouvriers de
45 jaar, die genieten van een opzegtermijn of een compenserende moins de 45 ans, qui bénéficient d’un préavis inférieur ou d’une
opzegvergoeding van minder dan 30 weken, op voorwaarde dat indemnité compensatoire de préavis inférieure à 30 semaines, à la
dergelijke begeleiding (1) het voorwerp uitmaakt van een akkoord op condition (1) qu’un tel accompagnement fasse l’objet d’un accord
ondernemingsvlak in geval van herstructurering of (2) bij bedrijven conclu au niveau de l’entreprise dans le cas d’une restructuration, ou
erkend in moeilijkheden of (3) bij sluiting of faling van de onderne- (2) qu’il s’agisse d’une entreprise reconnue comme étant en difficultés
ming. ou (3) en cas de fermeture ou de faillite de l’entreprise.
Voor de herplaatsing van de arbeiders die werden ontslagen ten Pour le reclassement professionnel d’ouvriers licenciés suite à une
gevolge van een faillissement zal Constructiv een beroep doen op de faillite, Constructiv fera appel aux moyens publics mis à disposition
publieke middelen die daarvoor ter beschikking worden gesteld pour ce type de situation (par exemple le ″Sociaal Interventiefonds″ du
(bijvoorbeeld Sociaal Interventiefonds van de VDAB, de Waalse VDAB, les ″cellules de reconversion″ wallonnes,...).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-866bc7abacc2acd323f1d8af (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 14. Wanneer de arbeider, die Constructiv verwittigd heeft dat Art. 14. Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un
hij een betrekking bij een nieuwe werkgever heeft, deze betrekking emploi auprès d’un nouvel employeur, perd cet emploi dans les trois
verliest binnen drie maanden na de indiensttreding, wordt op zijn mois suivant son entrée en service, la procédure de reclassement
verzoek de outplacementbegeleiding hervat en opnieuw aangevangen professionnel reprend à sa demande. Elle débute alors à la phase
in de fase waarin het outplacementprogramma werd onderbroken en pendant laquelle le programme de reclassement avait été interrompu et
voor de nog overblijvende uren. De arbeider dient zijn verzoek hiertoe pour les heures restantes. L’ouvrier doit adresser à cet effet sa demande
schriftelijk in bij Constructiv binnen een termijn van één maand na het par écrit à Constructiv dans un délai d’un mois suivant la perte de ce
verlies van de nieuwe dienstbetrekking. nouvel emploi.
De arbeider die ontslagen werd en een nieuwe betrekking heeft L’ouvrier qui a été licencié et qui a trouvé un nouvel emploi sans faire
gevonden zonder een beroep te hebben gedaan op het sectorale appel à la procédure sectorielle de reclassement professionnel, conserve
outplacement, behoudt het recht op een volledige outplacementbege- néanmoins le droit au programme complet d’aide au reclassement dans
leiding wanneer hij bij de nieuwe werkgever binnen het jaar ontslagen le cas où il serait licencié dans l’année par son nouvel employeur.
wordt.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-41f78b25fbc12f2017e5e2d7 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 15. Wanneer de begeleiding plaatsvindt tijdens de opzegging- Art. 15. Lorsque l’aide au reclassement s’effectue pendant la presta-
stermijn worden vanaf het begin van de begeleiding de afwezigheids- tion du préavis, les jours d’absence, pris conformément à l’article 41 de
dagen, bepaald door artikel 41 van de wet van 3 juli 1978 betreffende de la loi du 3 juillet 1978 relative aux contrats de travail, prévus pour
arbeidsovereenkomsten, om een nieuwe betrekking te zoeken vermin- rechercher un nouvel emploi, sont diminués, dès le début de l’aide au
derd met de uren van begeleiding ten belope van, naargelang het geval, reclassement, du nombre d’heures consacrées à l’aide au reclassement,
een halve arbeidsdag of een arbeidsdag per week. ce à concurrence, selon le cas, d’une demi-journée de travail ou d’une
journée de travail par semaine.
HOOFDSTUK V. — Specifieke bepalingen over het sectoraal outplacement in CHAPITRE V. — Dispositions spécifiques pour le reclassement professionnel
toepassing van de algemene regeling van outplacement sectoriel en application du régime général de reclassement professionnel
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-539e1c2df114f347df85d533 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 16. Voor de arbeiders die in toepassing van afdeling 1 van Art. 16. Pour les ouvriers qui, en application de la section 1ère du
hoofdstuk V van de voormelde wet van 5 september 2001 recht hebben chapitre V de la loi du 5 septembre 2001 précitée, ont droit à une aide
op een outplacementbegeleiding en waarvan de uitvoering door de au reclassement professionnel et dont la mise en œuvre a été confiée par
werkgever wordt toevertrouwd aan Constructiv, organiseert deze l’employeur à Constructiv, ce dernier organise une aide au reclassement
laatste een outplacementbegeleiding. Tijdens de uitvoering van deze professionnel. Lors de l’exécution de cette mission, Constructiv prendra
opdracht houdt Constructiv rekening met de kwaliteitscriteria die en compte les critères de qualité fixés par ou en vertu de l’article 11/4,
bepaald zijn door of krachtens artikel 11/4, § 2 van bovenvermelde wet § 2 de la loi du 5 septembre 2001 précitée.
van 5 september 2001.
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118681
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1eb2a3c6dc9aa0f6ae1c7595 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-06db199d5746754c256112d9 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 september 2023, du 14 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation d’un
organisatie van een sectoraal outplacement. reclassement professionnel sectoriel.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-1c22162b047433d3c85d1c9f (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 1 september 2024. Donné à Bruxelles, le 1er septembre 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 september 2023 Convention collective de travail du 14 septembre 2023
Organisatie van een sectoraal outplacement (Overeenkomst geregis- Organisation d’un reclassement professionnel sectoriel (Convention
treerd op 20 november 2023 onder het nummer 183902/CO/124) enregistrée le 20 novembre 2023 sous le numéro 183902/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-009f716ae960c5abc928a8c5 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers en arbeiders van de ondernemingen die tot de employeurs et ouvriers des entreprises relevant de la compétence de la
bevoegdheid behoren van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
118678 BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE
In deze collectieve arbeidsovereenkomst verstaat men onder : Dans cette convention collective de travail, on entend par :
- ″arbeiders″ : de arbeiders en arbeidsters; - ″ouvriers″ : les ouvriers et les ouvrières;
- ″Constructiv″ : het fonds voor bestaanszekerheid opgericht voor de - ″Constructiv″ : le fonds de sécurité d’existence institué pour le
sector van het bouwbedrijf (PC 124). secteur de la construction (CP 124).
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-cee405e355afe2724b130933 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
BELGISCH STAATSBLAD — 09.10.2024 — MONITEUR BELGE 118677
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-756ad077f3e3ea466692ed3e (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 4. De aanvullende premie wordt betaald door de werkgever die Art. 4. La prime supplémentaire est payée par l’employeur qui peut
deze kan terugvorderen bij het sociaal fonds, inclusief de verschuldigde la récupérer auprès du fonds social, y compris la cotisation due par
werkgeversbijdrage. l’employeur.
De aanvragen tot terugbetaling kunnen ingediend worden tijdens de Les demandes de remboursement peuvent être introduites au cours
3 kalenderjaren die volgen op het kalenderjaar waarin de premies des 3 années calendriers suivant l’année calendrier au cours de laquelle
werden uitbetaald. les primes ont été payées.
Na afloop van deze periode vervalt het recht op terugbetaling. À l’issue de cette période le droit au remboursement s’éteint.
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-a270bfe29fb49d05465928cd (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 17. Indien de arbeidsovereenkomst door de werkgever wordt Art. 17. Lorsque le contrat de travail est résilié par l’employeur
beëindigd met een opzegtermijn van minstens 30 weken, zijn de moyennant un préavis d’au moins 30 semaines, les dispositions
volgende bepalingen van toepassing : suivantes sont d’application :
- De outplacementbegeleiding heeft een duurtijd van 60 uren. De tijd - L’aide au reclassement professionnel a une durée de 60 heures. Le
die wordt besteed aan deze outplacementbegeleiding wordt aangere- temps qui est consacré à cette aide au reclassement professionnel est
kend op de tijd gedurende dewelke de arbeider met behoud van loon imputé sur la durée pendant laquelle le travailleur peut s’absenter du
van het werk mag wegblijven om een nieuwe dienstbetrekking te travail, avec maintien du salaire, afin de chercher un nouvel emploi en
zoeken krachtens artikel 41 van voormelde wet van 3 juli 1978. vertu de l’article 41 de la loi du 3 juillet 1978 précitée.
- Binnen de 4 weken na de aanvang van de opzeggingstermijn doet - Dans un délai de 4 semaines après le début du délai de préavis,
de werkgever een outplacementaanbod door schriftelijk de concrete l’employeur fait par écrit une offre de reclassement reprenant les
gegevens mede te delen over de outplacementbegeleiding bij Constructiv. données concrètes relatives à l’accompagnement proposé par Cons-
tructiv.
- De arbeider beschikt over een termijn van 4 weken, te rekenen vanaf - A compter du moment où l’offre lui a été faite par l’employeur,
het tijdstip van het aanbod door de werkgever, om al dan niet zijn l’ouvrier dispose d’un délai de 4 semaines pour donner ou non son
schriftelijke instemming met dit aanbod te geven. De outplacementbe- consentement par écrit à cette offre. Le programme d’aide au reclasse-
geleiding mag slechts aangevat worden nadat de betrokken arbeider ment ne peut débuter qu’après que l’ouvrier concerné ait donné son
zijn instemming heeft gegeven. accord.
- In geval van instemming stelt de werkgever Constructiv in kennis - En cas d’accord, l’employeur transmet toutes les informations utiles
van alle nuttige gegevens over de ontslagen arbeider. Desgevallend concernant l’ouvrier licencié à Constructiv. Le cas échéant, l’employeur
meldt de werkgever de concrete en nuttige gegevens van de ontslagen transmet les informations concrètes et utiles concernant l’ouvrier
```

### pc124-cao-2023-09-14-sector-outplacement-binding-royal-decree-2024-09-01 p-fe3f18ff4737f949c64ade3a (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
arbeider aan de plaatselijke werkgeversorganisatie, vertegenwoordigd licencié à l’organisation patronale locale, représentée au sein de la
in het Paritair Comité voor het bouwbedrijf, welke op haar beurt Commission paritaire de la construction, qui à son tour les fait parvenir
Constructiv in kennis stelt. à Constructiv.
- Wanneer de arbeider, die Constructiv verwittigd heeft dat hij een - Lorsque l’ouvrier qui a averti Constructiv qu’il a trouvé un emploi
betrekking bij een nieuwe werkgever heeft, deze betrekking verliest auprès d’un nouvel employeur perd cet emploi dans les trois mois
binnen drie maanden na de indiensttreding, wordt op zijn verzoek de suivant son entrée en service, l’aide au reclassement professionnel
outplacementbegeleiding aangevat of hervat. De arbeider dient zijn débute ou reprend à sa demande. L’ouvrier doit adresser à cet effet sa
verzoek hiertoe schriftelijk in bij Constructiv binnen een termijn van demande par écrit à Constructiv dans un délai d’un mois suivant la
één maand na het verlies van de nieuwe dienstbetrekking. In geval van perte de ce nouvel emploi. En cas de reprise, celle-ci débute à la phase
hervatting, vangt het outplacementprogramma aan voor de nog pendant laquelle le programme de reclassement professionnel avait été
overblijvende uren. De begeleiding neemt in elk geval een einde bij het interrompu et pour les heures encore restantes. L’aide au reclassement
verstrijken van de periode van twaalf maanden nadat zij werd prend en tout cas fin à l’expiration de la période de douze mois après
aangevat. qu’elle a débuté.
- De arbeider die, tijdens de opzeggingstermijn, aan de arbeidsover- - L’ouvrier qui, pendant le délai de préavis, met fin au contrat de
eenkomst een einde maakt met een verkorte opzeggingstermijn travail moyennant un préavis réduit lorsqu’il a trouvé un autre emploi,
wanneer hij een andere betrekking heeft gevonden, behoudt het recht conserve le droit de bénéficier d’une aide au reclassement professionnel
op een outplacementbegeleiding tot drie maanden nadat de arbeids- jusqu’à trois mois après que le contrat de travail chez son employeur
overeenkomst bij zijn vorige werkgever een einde heeft genomen. De précédent a pris fin. L’ouvrier doit adresser par écrit sa demande à cet
arbeider dient zijn verzoek hiertoe schriftelijk in bij Constructiv binnen effet à Constructiv dans un délai d’un mois suivant la perte de ce
een termijn van één maand na het verlies van de nieuwe dienstbetrek- nouvel emploi. Si l’aide au reclassement avait déjà débuté, la reprise
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-17033e0032462715d4293e1c (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124), zoals gewijzigd en verlengd bij de collectieve arbeidsovereenkomsten van 26 juni 2023, van 3 juli 2025 en 11 december 2025 (registratienummers : 181721/CO/124, 194542/CO/124 en 197114/CO/124), wordt artikel 8 vervangen door de volgende bepaling :
"Art. 8. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 november 2022 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende de organisatie van het sectoraal outplacement
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b6ca515416c651065e621c86 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 24 vervangen door de volgende bepalingen :
"Art. 24. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026.
In afwijking op het vorige lid hebben de specifieke bepalingen over het sectoraal outplacement in toepassing van de bijzondere regeling wanneer de werkgever zich beroept op medische overmacht om een einde te stellen aan de arbeidsovereenkomst, alsook de terugbetaling van de kosten in het kader van deze regeling, een einde genomen op 31 maart 2024, gelet op de inwerkingtreding op 1 april 2024 van artikel 165 van de programmawet van 26 december 2022 (opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers).
Het paritair comité zal jaarlijks een evaluatie maken over de resultaten van de outplacementbegeleiding. Hiertoe zal Constructiv de nodige gegevens ter beschikking stellen.".
HOOFDSTUK IV. - Geldigheidsduur
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0ebf6cebaec868fc0a59dfe9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 10. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 27 augustus 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b9fb6dfb444d47445cce1e82 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-34f784e3a90d957b73674d61 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0501b979864c994a65b40cda (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 27 augustus 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198497/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c7eab7fa81c14d1aa65787b9 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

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
Inhoudstafel van 21 september 2026
Numac : 2026201855
2026201855
```

### nlc-cba-82-outplacement-45-plus p-c27f9292f4d774c3451985ef (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 10
[…]15
HOOFDSTUK IX - AFWEZIGHEID TIJDENS DE OPZEGGINGSTERMIJN
```

### nlc-cba-82-outplacement-45-plus p-b50b5852d4424fe372806b71 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 11
Wanneer de outplacementbegeleiding plaatsvindt tijdens de opzeggingstermijn, worden de begeleidingsuren aan-
gerekend op de tijd dat de werknemer op grond van artikel 41 van de arbeidsovereenkomstenwet van 3 juli 1978
afwezig mag zijn om een nieuwe betrekking te zoeken ten belope van :
- een arbeidsdag per week in de gevallen waarin door de artikelen 64, 85 en 115 van die wet een afwezigheid
van maximum een arbeidsdag per week wordt toegestaan;
- een halve arbeidsdag per week in de gevallen waarin door genoemde artikelen een afwezigheid van maximum
een halve arbeidsdag per week wordt toegestaan.
HOOFDSTUK X - BIJDRAGE VAN DE WERKGEVER
```

### nlc-cba-82-outplacement-45-plus p-c7039adeb67aaa1ea7e4eaec (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 12
[…]16
15
Opgeheven bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 7).
16
Ingetrokken bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 8).
c.a.o. 82/11. 01.12.2007
HOOFDSTUK XI - SLOTBEPALING
```

### nlc-cba-82-outplacement-45-plus p-f33a142bc7709f0e26d5b9db (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 1
Deze collectieve arbeidsovereenkomst strekt ertoe uitvoering te geven aan de bepalingen van hoofdstuk V, Out-
placement, van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers.
Commentaar
In uitvoering van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werkne-
mers wordt in onderhavige collectieve arbeidsovereenkomst een algemeen arbeidsrechtelijk kader vastgesteld
betreffende sommige aspecten van de outplacementbegeleiding.
1
Opschrift aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 1).
c.a.o. 82/1. 01.12.2007
HOOFDSTUK II - TOEPASSINGSGEBIED
```

### nlc-cba-82-outplacement-45-plus p-435a18bc52b5d36c866a01ab (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Artikel 2
Overeenkomstig artikel 12 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van
de werknemers is deze collectieve arbeidsovereenkomst van toepassing op de werknemers die verbonden zijn
met een arbeidsovereenkomst en onderworpen zijn aan de bepalingen van de wet van 5 december 1968 betref-
fende de collectieve arbeidsovereenkomsten en de paritaire comités alsook op hun werkgevers.
[Artikel 3
```

### nlc-cba-82-outplacement-45-plus p-1b507e636399fa6f160f7556 (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
§1. Conform artikel 13 van de voornoemde wet van 5 september 2001 heeft de bij artikel 2 bedoelde werkne-
mer, wiens arbeidsovereenkomst door de werkgever beëindigd is, recht op een outplacementbegeleiding,
zoals bepaald in deze collectieve arbeidsovereenkomst.
Dit recht wordt evenwel slechts toegekend wanneer de werknemer gelijktijdig aan de volgende voorwaar-
den voldoet :
1° hij is niet ontslagen om dringende redenen;
2° op het ogenblik van het ontslag is hij minstens vijfenveertig jaar;
3° op het ogenblik van het ontslag heeft hij ten minste één jaar ononderbroken dienstanciënniteit bij de
werkgever.
Het recht wordt hem niet langer toegekend vanaf het tijdstip waarop hij het rustpensioen kan vragen.
```

### nlc-cba-82-outplacement-45-plus p-fce6e65ca398457bbfa21fcb (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
§2. Overeenkomstig ditzelfde artikel 13 van de wet van 5 september 2001 moet de werkgever, nadat het ont-
slag werd gegeven, de in §1, eerste en tweede lid bedoelde werknemer een outplacementbegeleiding aan-
bieden waarvan de voorwaarden en termijnen bepaald worden door deze collectieve arbeidsovereenkomst.
De werkgever is er evenwel niet toe gehouden een outplacementbegeleiding aan te bieden aan de hierna
opgesomde categorieën werknemers behalve wanneer zij hem uitdrukkelijk daartoe verzoeken :
1° de werknemers die verbonden zijn door een arbeidsovereenkomst met een normaal gemiddelde weke-
lijkse arbeidsduur die niet de helft bedraagt van de arbeidsduur van een voltijdse werknemer in een
vergelijkbare situatie in de zin van artikel 2 van de wet van 5 maart 2002 betreffende het beginsel van
non-discriminatie ten gunste van deeltijdwerkers;
2° de werknemers die, indien zij volledig uitkeringsgerechtigde werkloze zouden worden na het einde van
de opzeggingstermijn of de periode gedekt door een opzeggingsvergoeding, niet beschikbaar zouden
moeten zijn voor de algemene arbeidsmarkt en die als dusdanig worden bepaald bij een koninklijk be-
sluit, dat krachtens § 3, 2° van het voornoemd artikel 13 wordt genomen.]2
[Commentaar
Dit artikel herneemt de inhoud van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgele-
genheidsgraad van de werknemers, zoals vervangen door de wet van 17 mei 2007 houdende uitvoering van het
interprofessioneel akkoord voor de periode 2007-2008.
2
Aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 82 bis van 17 juli 2007 (artikel 2).
c.a.o. 82/2. 01.12.2007
```

### employment-rate-outplacement-act-2001-09-05 p-4635cb65472e233388b7025b (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 11/12. [1 Tot en met 31 december 2015, heeft de werknemer wiens arbeidsovereenkomst is verbroken mits betaling van een opzeggingsvergoeding, recht op een opzeggingsvergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn, hetzij met het resterende gedeelte van die termijn, verkregen overeenkomstig de bepalingen van de voornoemde wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de artikelen 67 tot 69, behalve als hij een outplacementaanbod, in overeenstemming met de voorwaarden en nadere regels bepaald bij of krachtens deze afdeling, aanvaardt dat daadwerkelijk wordt uitgevoerd door de werkgever. In dat geval zijn de bepalingen van artikel 11/5 op hem van toepassing.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 88, 011; Inwerkingtreding : 01-01-2014>
Afdeling 2. [1 - Bijzondere regeling van outplacement voor de werknemers van minstens 45 jaar]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 76, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-3768614cc70d51f9428cd71f (cited by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 12.[1 Deze afdeling is van toepassing op de werknemers die niet genieten van de bepalingen van afdeling 1 en die tewerkgesteld zijn door een werkgever die onderworpen is aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
----------
(1)<W 2013-12-26/08, art. 89 en 90, 011; Inwerkingtreding : 01-01-2014>
```

### employment-rate-outplacement-act-2001-09-05 p-3409c21bd8fff6e0ad5cb059 (context by lk-3dfbee39-2b7e-4685-9df5-34ecc66199cb)

```text
Art. 13.<W 2007-05-17/48, art. 7, 008; Inwerkingtreding : 01-12-2007> § 1 Een werknemer wiens arbeidsovereenkomst door de werkgever is beëindigd, heeft recht op een outplacementbegeleiding, zoals bepaald in een collectieve arbeidsovereenkomst, gesloten in de Nationale Arbeidsraad en algemeen verbindend verklaard bij koninklijk besluit of vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, bij ontstentenis van een collectieve arbeidsovereenkomst gesloten binnen de twee maanden na de aanhangigmaking van de Nationale Arbeidsraad.
Dit recht wordt evenwel slechts toegekend wanneer de werknemer gelijktijdig aan de volgende voorwaarden voldoet :
1° hij is niet ontslagen om dringende redenen;
2° op het ogenblik van het ontslag is hij minstens 45 jaar;
3° op het ogenblik van het ontslag heeft hij ten minste één jaar ononderbroken dienstanciënniteit bij de werkgever.
Het recht wordt hem niet langer toegekend vanaf het moment waarop hij het rustpensioen kan vragen.
§ 2. De werkgever moet, nadat het ontslag werd gegeven, de in § 1, eerste en tweede lid, bedoelde werknemer een outplacementbegeleiding aanbieden waarvan de voorwaarden en termijnen bepaald worden door het juridisch instrument voorzien in § 1, eerste lid.
§ 3. In afwijking van § 2, is de werkgever er niet toe gehouden een outplacementbegeleiding aan te bieden aan :
1° de werknemer die verbonden is door een arbeidsovereenkomst met een normaal gemiddelde wekelijkse arbeidsduur die niet de helft bedraagt van de arbeidsduur van een voltijdse werknemer in een vergelijkbare situatie in de zin van artikel 2 van de wet van 5 maart 2002 betreffende het beginsel van non-discriminatie ten gunste van deeltijdwerkers;
2° de werknemer die, indien hij volledig uitkeringsgerechtigde werkloze zou worden na het einde van de opzeggingstermijn of de periode gedekt door een opzeggingsvergoeding, niet beschikbaar zou moeten zijn voor de algemene arbeidsmarkt; de Koning bepaalt, na advies van de Nationale Arbeidsraad, de categorieën die niet beschikbaar moeten zijn voor de algemene arbeidsmarkt voor de toepassing van deze bepaling.
§ 4. [1 In afwijking van § 3, 1°, is de werkgever gehouden een outplacementbegeleiding aan te bieden aan de in § 3, 1°, bedoelde werknemers wanneer zij er hem uitdrukkelijk om verzoeken, behalve wanneer deze werknemers zich ook in de in § 3, 2°, bedoelde situatie bevinden.]1
----------
(1)<W 2018-12-14/02, art. 6, 022; Inwerkingtreding : 31-12-2018>
```

