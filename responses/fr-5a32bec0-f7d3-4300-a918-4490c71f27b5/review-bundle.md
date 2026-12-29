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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 71a16d1787ec422f7412a50b85d1ed81b461c33c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 71a16d1787ec422f7412a50b85d1ed81b461c33c"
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

## lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049

- inputSha256: `843db91a7d11e375c1c8bb762f6340e190977629042283f9abb6b8d7a46c6ae4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), incapacity-return-to-work-act-2025-12-19/p-aa72b0b27543fc544775f90e (context), incapacity-return-to-work-act-2025-12-19/p-740af577d98ac8a9bb3a1022 (cited), incapacity-return-to-work-act-2025-12-19/p-a27a89404b0e77b022dfbd42 (context), incapacity-return-to-work-act-2025-12-19/p-f010ae2b81cece2aed969ff9 (cited), incapacity-return-to-work-act-2025-12-19/p-77ef0f9480dc152ee49523b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049","kind":"exception","title":"Blue-collar guaranteed wage not owed again for a relapse within eight weeks, unless days remain or a different illness or accident is certified","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"1° voor het nog te lopen gedeelte van de periode van (veertien) dagen"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-740af577d98ac8a9bb3a1022","quote":"Art. 37. In artikel 52, § 2, eerste lid, van dezelfde wet worden de woorden \"veertien dagen\" vervangen door de woorden \"acht weken\"."},{"id":"e7","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-f010ae2b81cece2aed969ff9","quote":"Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."}],"actor":{"text":"Employer of a manual worker with a new period of non-occupational incapacity.","evidenceIds":["e1"]},"action":{"text":"Does not owe the article 52 guaranteed wage again for a new incapacity starting within the first eight weeks after the end of an incapacity that gave rise to guaranteed wage.","evidenceIds":["e1"]},"exceptions":[{"text":"Still owed for the remaining part of the fourteen-day period if the first incapacity did not use the full fourteen days.","evidenceIds":["e2"]},{"text":"Still owed if the worker proves by medical certificate that the new incapacity is due to another illness or accident.","evidenceIds":["e3"]}],"timing":[{"text":"Relapse window: first eight weeks after the end of the earlier incapacity, for incapacities that occur from 1 January 2026. The Act of 19 December 2025 replaced the earlier window of fourteen days (arts. 37 and 39).","evidenceIds":["e1","e4","e6","e7"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 52, paragraph 2. For incapacities that occurred before 1 January 2026 the window was fourteen days (Act of 19 December 2025, incapacity-return-to-work-act-2025-12-19, arts. 37 and 39).","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage of manual workers on a relapse, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5","e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 52. An earlier wording may have applied before this date. The eight weeks apply to incapacities that occur from 1 January 2026 (art. 39 of the Act of 19 December 2025)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-41b4413e-b2e0-4eb6-988c-dd250bb86702

- inputSha256: `c26cede54601493928130705524cef3aeb6ca0fac7c5c1e74b0c15dc5ce2d3ca`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-46c576217fa5677f118497c6 (context), employment-contracts-act-1978-recopy-2026-12/p-1c972e5af98b8af4c7ce8661 (cited), employment-contracts-act-1978-recopy-2026-12/p-9d3c9032c2c633a8e3b973d3 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41b4413e-b2e0-4eb6-988c-dd250bb86702","kind":"deadline","title":"Homeworker unfit for work: inform the employer immediately and deliver a medical certificate within two working days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"1° onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-1c972e5af98b8af4c7ce8661","quote":"bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk."}],"actor":{"text":"Homeworker unfit for work due to illness or accident.","evidenceIds":["e1"]},"action":{"text":"Informs the employer immediately and sends or hands over a medical certificate within two working days of the start of incapacity.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Force majeure; a collective agreement or work rules may set another term.","evidenceIds":["e3","e5"]},{"text":"Arts. 119.3 to 119.12, including this article, do not apply to employees covered by the National Labour Council collective agreement on telework (art. 119.1, § 2).","evidenceIds":["e6"]},{"text":"The same articles do not apply to employees outside the Act of 5 December 1968 on collective agreements whom the King has placed under a special telework scheme (art. 119.1, § 2, second paragraph).","evidenceIds":["e9"]}],"timing":[{"text":"Certificate within 2 working days from the day of incapacity.","evidenceIds":["e2"]}],"quantities":[{"text":"Certificate after the prescribed time: pay may be refused for the days of incapacity before the day on which the certificate is handed over or sent.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 119.9 derogates from art. 31, § 2, first and second paragraphs. Under that general rule a certificate is due only where a collective agreement, the work rules or the employer asks for it; the homeworker owes it in every case. Do not apply this record to other workers; their rule is in lk-5a9b2e15-d768-4124-95d3-d6ce682831ea.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (force majeure). No claim text changed.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns sickness notice and guaranteed wage of homeworkers, part of the employment and payroll scope of that entry, as for the other propositions on this Act. Added the telework exclusion of art. 119.1, § 2, with its quote, because it limits who this article reaches.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e8"],"note":"Start of the telework exclusion in Art. 119.1, para. 2, the latest part of the wording in this record. The notification rule of Art. 119.9 itself has applied since 1 March 1997."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a

- inputSha256: `c87aeb306143106bc5d0a430d97a8f09e3570938833834e99df0257eb6171f15`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), employment-contracts-act-1978-recopy-2026-12/p-cf00da17e5ab15ff1222d893 (context), employment-contracts-act-1978-recopy-2026-12/p-4929ab6f3cc6f96fe9876bd5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5fb8367692d17969307336fd (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), incapacity-return-to-work-act-2025-12-19/p-f010ae2b81cece2aed969ff9 (context), incapacity-return-to-work-act-2025-12-19/p-77ef0f9480dc152ee49523b6 (cited), incapacity-return-to-work-act-2025-12-19/p-d82f105ea780fdf6e9f32c62 (cited), incapacity-return-to-work-act-2025-12-19/p-8ee9ab378bd83844d113fcc7 (cited), incapacity-return-to-work-act-2025-12-19/p-92c7e7c522d99bf1941b0b62 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a","kind":"exception","title":"No employer guaranteed wage for a new non-occupational incapacity arising during adapted or other work under art. 100 § 2 of the health insurance law","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4929ab6f3cc6f96fe9876bd5","quote":"<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>"},{"id":"e6","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-77ef0f9480dc152ee49523b6","quote":"Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e7","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-d82f105ea780fdf6e9f32c62","quote":"Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden \"tijdens een periode van twintig weken vanaf de aanvang van de uitvoering\" vervangen door de woorden \"tijdens de periode van uitvoering\"."},{"id":"e8","sourceId":"incapacity-return-to-work-act-2025-12-19","passageId":"p-8ee9ab378bd83844d113fcc7","quote":"Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum."}],"actor":{"text":"Employer of a manual worker (art. 52 § 5) or white-collar employee (art. 73/1) performing adapted or other work with the authorisation provided by art. 100 § 2 of the coordinated health insurance law of 14 July 1994.","evidenceIds":["e1","e2"]},"action":{"text":"Owes no guaranteed wage for an incapacity due to non-occupational illness or a non-work accident that arises during the period of adapted or other work.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The new incapacity arises during the period in which the adapted or other work is performed.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The wording 'tijdens de periode van uitvoering' in article 73/1 was introduced by the Act of 19 December 2025, art. 41, in force 1 January 2026.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 52, paragraph 5, and 73/1. Who pays instead (the health insurer) is not stated in this source. Article 100 § 2 of the 1994 law was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Register entry, 10 December 2026: REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns guaranteed wage during adapted work, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5","e6","e7","e8"],"note":"Start of the wording quoted in this record (arts. 52, § 5, and 73/1). It applies to incapacities that occur from 1 January 2026 (Act of 19 December 2025, art. 42). Before that the exclusion covered twenty weeks from the start of the adapted or other work (arts. 40 and 41 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bfd5e17d-99e7-4816-8556-21715c483ad5

- inputSha256: `03ad1cd3e54ee5c56a07ce266b509bff7a7e6d00408c2f58b7445e0631286250`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), unified-status-act-2013-12-26/p-b07e30b8233be9c6a62b4aab (context), unified-status-act-2013-12-26/p-39453a5761f30f3617bcca5e (cited), unified-status-act-2013-12-26/p-ad9551d7c9561edf69b8a703 (context), unified-status-act-2013-12-26/p-955b6564183c728412e0fa48 (context), unified-status-act-2013-12-26/p-d8c8d363a8c0105844ccae22 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-65d9b56f6dc2b2be00d7981b (context), unified-status-act-2013-12-26/p-f5e34955c0e9819572ebb8f1 (cited), unified-status-act-2013-12-26/p-4ef8889d83f31b15ca96d75d (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfd5e17d-99e7-4816-8556-21715c483ad5","kind":"financial","title":"Blue-collar guaranteed wage for non-occupational sickness or accident: normal wage during a period of seven days, then 60% of the capped wage during the next seven days, for the days of ordinary activity (art. 56)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen)"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen"},{"id":"e4","sourceId":"unified-status-act-2013-12-26","passageId":"p-39453a5761f30f3617bcca5e","quote":"worden het tweede, het derde en het vierde lid opgeheven."},{"id":"e5","sourceId":"unified-status-act-2013-12-26","passageId":"p-d8c8d363a8c0105844ccae22","quote":"HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-f5e34955c0e9819572ebb8f1","quote":"Inwerkingtreding : 1 januari 2014"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"voor het nog te lopen gedeelte van de periode van (veertien) dagen","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.","id":"e11"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>","id":"e12"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;","id":"e13"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.","id":"e14"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.","id":"e15"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.","id":"e16"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>","id":"e17"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e26","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b64de2e2abb64cbfdcdd3d87","quote":"1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;\n2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;\n3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen."}],"actor":{"text":"Employer of a manual worker (werkman).","evidenceIds":["e1"]},"action":{"text":"Owes the worker the normal wage during a period of seven days of incapacity for work caused by illness other than an occupational disease or by an accident other than a work or commuting accident, and 60% of the part of that wage under the sickness-insurance wage ceiling during the next seven days, in both cases within the limit of art. 56 (see the conditions).","evidenceIds":["e1"]},"conditions":[{"text":"Incapacity caused by non-occupational illness or by an accident that is not a work accident or commuting accident.","evidenceIds":["e1"]},{"text":"The text as archived makes the right start after at least one month of uninterrupted service with the same undertaking; a worker who reaches that seniority during the guaranteed-wage period is paid for the remaining days. The King may, by a decree on the advice of the joint committee, change the seniority, replace that condition or add conditions (art. 53).","evidenceIds":["e2","e3","e27"]},{"text":"Within these periods the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e23","e22","e24","e25","e26"]}],"exceptions":[{"text":"Relapse: not owed again for a new incapacity that starts within the first eight weeks after the end of an incapacity for which this wage was paid, except for the days left of the fourteen-day period, or where the worker proves by medical certificate that the new incapacity is due to another illness or accident (art. 52, § 2; eight weeks since 1 January 2026; see lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Not owed for an accident during a sports competition or exhibition for which the organiser charges admission and the participants are paid, or for incapacity caused by the worker's own serious fault (art. 52, § 3; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e13","e14"]},{"text":"Not owed for a non-occupational illness or accident that arises while the worker performs adapted or other work under art. 100, § 2, of the health insurance law (art. 52, § 5; see lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a).","evidenceIds":["e15"]},{"text":"Not owed to workers employed under art. 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a generally binding collective agreement provides this wage (art. 52, § 7, in force 1 January 2022; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e16","e17"]},{"text":"Bereavement leave: where the incapacity directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner, the days of that absence granted under art. 2, 5°, of the royal decree of 28 August 1963 count against the guaranteed-wage period from the fourth day, provided that the fourth day directly follows a third day of that absence; the seven days at normal wage and the seven days at 60% are then used up in part by those days. For workers outside that decree the King sets the counting (art. 52, § 6, in force 25 July 2021; see lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac).","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Days 1-7 of the period at normal wage; days 8-14 at 60% of the capped part.","evidenceIds":["e1"]},{"text":"Since 1 January 2014 there is no waiting day: art. 62 of the Act of 26 December 2013, in its chapter 3 on the abolition of the waiting day ('carenzdag'), repealed the second, third and fourth paragraphs of art. 52 § 1; the Act entered into force on 1 January 2014. The seven days at normal wage therefore start on the first day of incapacity.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"100% of the normal wage during a period of 7 days; 60% of the part of that wage up to the sickness and invalidity insurance ceiling during the following 7 days; only for days of ordinary activity (art. 56).","evidenceIds":["e1","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 52, paragraph 1; its paragraphs 2, 3, 5, 6 and 7 are stated only as exceptions; paragraph 4 (the employer's claim against a third party liable for the accident) is not covered. The second to fourth subparagraphs of paragraph 1 are marked repealed (Act of 26 December 2013, in force 1 January 2014). The complementary payment for later days under national collective agreement no. 12bis/13bis is not in this source and was not read; the 60% figure is only the employer's direct share under this article.","The one-month seniority condition is printed as in force in the archived consolidated text, updated to 15 June 2026; later amendments were not checked.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles what the repeal marker in art. 52 § 1 is: art. 62 repeals only the second to fourth paragraphs (the waiting day), from 1 January 2014; a timing entry with quotes was added. The Act does not touch the first paragraph (seven days at normal wage, seven days at 60%) or the one-month seniority condition, so that condition was not removed in 2013 and is printed as in force in the consolidated text updated to 15 June 2026. Related and not described here: art. 61 of the same Act inserted art. 31 § 3/1, under which a worker who fails to notify the employer at once, to hand in the medical certificate in time or to submit to the medical check can be refused the guaranteed wage for the days before the notice, certificate or check. Still open: the complementary payment under national collective agreements nos. 12bis and 13bis was not read.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked.","Whether a royal decree under art. 53 changes the seniority condition or adds conditions for joint committee 124 was not established."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7","e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 62, Art. 60, Art. 110, Art. 52, § 1. The exceptions taken from Art. 52, §§ 2, 5, 6 and 7 have later start dates or wording: § 6 from 25 July 2021 (its second paragraph from 1 March 2023), § 7 from 1 January 2022, the eight weeks of § 2 and the current wording of § 5 from 1 January 2026. Art. 56, stated as a condition, has its quoted rule from 25 July 2004."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798

- inputSha256: `f46ba34a9314fc0b504cefad4b6107ff63b85a248b8f54b40a45f06ee5bc4970`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context), employment-contracts-act-1978-recopy-2026-12/p-5ec1a0b5eefe1f42daa5e418 (cited), employment-contracts-act-1978-recopy-2026-12/p-40b36279f31fd66a70b8f8a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798","kind":"obligation","title":"Training repayment clause: written per worker by start of training, open-ended contracts only, with mandatory contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5."}],"actor":{"text":"Employer and employee agreeing that the employee repays part of employer-paid training if leaving early.","evidenceIds":["e1"]},"action":{"text":"Must set the clause in writing per worker, on pain of nullity, stating the training, its duration and place, its cost, the start date and term of the clause, and the degressive repayment amount.","evidenceIds":["e2","e4","e7","e8","e9"]},"conditions":[{"text":"Only within an open-ended employment contract.","evidenceIds":["e3"]},{"text":"Pay due to the worker under the contract, and travel or accommodation costs, may not be part of the training cost. Where the total cost cannot be determined, the clause states the cost elements from which it can be estimated.","evidenceIds":["e7"]}],"exceptions":[{"text":"A generally binding joint-committee agreement may exclude categories of workers or trainings.","evidenceIds":["e5"]}],"timing":[{"text":"At the latest when the training starts.","evidenceIds":["e2"]},{"text":"Where the training leads to a certificate, the clause starts to run on the day the certificate is delivered.","evidenceIds":["e8"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Limits and cases without effect (§§ 4 to 9) are in lk-ba57cc98-1ef1-48df-97cb-13456a40cb43. § 4 itself states the basic amount of EUR 16 100 for the yearly wage; the notes under it give indexed amounts up to 2016.","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-07","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 22bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7

- inputSha256: `e326c1747c7013fc1aac5fd55b6a0e641930594db4d7ccd6e53259bc57646394`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1928f8a7b93df9225331288e (context), employment-contracts-act-1978-recopy-2026-12/p-9194726d9b15779ed79789d0 (cited), employment-contracts-act-1978-recopy-2026-12/p-a329faed031bf46d068b5af4 (context), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), employment-contracts-act-1978-recopy-2026-12/p-8a96bf77bed45de0f8d00801 (cited), employment-contracts-act-1978-recopy-2026-12/p-b304a561f50ae43f9e369c02 (cited), employment-contracts-act-1978-recopy-2026-12/p-c5682cd5dcc7d72ca353bd0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7","kind":"amendment","title":"1978 Act repealed the earlier employment-contract, employee, representative, domestic-worker and student laws; six-month transitional writing exemption","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"1° met uitzondering van haar artikelen 40 en 41, de wet van 10 maart 1900 op de arbeidsovereenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"4° de wet van 24 april 1970 betreffende de arbeidsovereenkomst voor dienstboden;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8a96bf77bed45de0f8d00801","quote":"Gedurende de zes maanden die volgen op de inwerkingtreding van deze wet is, in afwijking van artikel 9, de schriftelijke vaststelling van de overeenkomst voor bepaalde tijd of voor een duidelijk omschreven werk niet vereist"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b304a561f50ae43f9e369c02","quote":"De bepalingen van deze wet zijn toepasselijk op de lopende overeenkomsten."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"2° de bij koninklijk besluit van 20 juli 1955 geordende wetten betreffende het bediendencontract"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"3° de wet van 30 juli 1963 tot instelling van het statuut der handelsvertegenwoordigers"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"5°, (...), de wet van 9 juni 1970 betreffende de tewerkstelling van studenten."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8a96bf77bed45de0f8d00801","quote":"in de bedrijfstakken en voor de categorieën van werklieden waar die vorm van overeenkomst met het gebruik overeenstemt."}],"actor":{"text":"Legislator (Act of 3 July 1978).","evidenceIds":["e1"]},"action":{"text":"Repealed the Act of 10 March 1900 (except arts. 40-41), the coordinated employee-contract laws of 1955, the 1963 commercial representatives law, the 1970 domestic workers law and the 1970 student employment law.","evidenceIds":["e1","e2","e5","e6","e7"]},"exceptions":[{"text":"For six months after entry into force, written form for contracts for a fixed term or a clearly defined work was not required in the sectors, and for the categories of manual workers, where that was customary (art. 132, now spent).","evidenceIds":["e3","e8"]}],"timing":[{"text":"The Act applies to running contracts (art. 133).","evidenceIds":["e4"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 132, 133 and 137. Historical and transitional; no current operational effect except confirming which older laws no longer apply.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4

- inputSha256: `bc0fbb8cc41260ad7c4c5e2d22e2c57ef650c41ec3b85e572afeb6d2cb0eab39`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4","kind":"financial","title":"Blue-collar guaranteed wage after a work accident, commuting accident or occupational disease: normal wage during a period of seven days from the first day of incapacity, for the days of ordinary activity in it (art. 56)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of a manual worker incapacitated by a work accident, commuting accident or occupational disease.","evidenceIds":["e1"]},"action":{"text":"Pays the normal wage during a period of seven days from the first day of incapacity, within the limit of art. 56 (see the conditions); the work-accident insurer or Fedris pays the daily allowances for that period to the employer.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The interrupted working day, paid under article 27, counts as the first day of the seven-day period.","evidenceIds":["e2"]},{"text":"Within the period of seven days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e8","e7","e9","e10","e11"]}],"exceptions":[{"text":"The employer passes on to the worker the daily allowances for days of ordinary inactivity of the undertaking and days on which the contract is suspended under article 50 (bad weather) or 51 (temporary unemployment).","evidenceIds":["e5"]}],"quantities":[{"text":"Total wage plus daily allowances owed by the employer under this article may not exceed the wage normally due for seven days of work.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 54. Social-security treatment (allowances assimilated to wage; insurer contributions not owed) is in paragraph 2 and was not turned into separate claims. Work-accident and occupational-disease laws were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

### employment-contracts-act-1978-recopy-2026-12 p-cf00da17e5ab15ff1222d893 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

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

### employment-contracts-act-1978-recopy-2026-12 p-4929ab6f3cc6f96fe9876bd5 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 73/1.[1 In afwijking van de voorgaande bepalingen van dit hoofdstuk is [3 tijdens de periode van uitvoering]3 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte die geen beroepsziekte is, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]1
----------
(1)<Ingevoegd bij W 2016-12-20/03, art. 5, 084; Inwerkingtreding : 09-01-2017>
(2)<W 2022-10-30/03, art. 5, 107; Inwerkingtreding : 28-11-2022>
(3)<W 2025-12-19/20, art. 41, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-5fb8367692d17969307336fd (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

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

### incapacity-return-to-work-act-2025-12-19 p-f010ae2b81cece2aed969ff9 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 39. De artikelen 37 en 38 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
Afdeling 5. - Gewaarborgd loon - neutralisatie
```

### incapacity-return-to-work-act-2025-12-19 p-77ef0f9480dc152ee49523b6 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 40. In artikel 52, § 5, van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-d82f105ea780fdf6e9f32c62 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 41. In artikel 73/1 van dezelfde wet, ingevoegd bij de wet van 20 december 2016 en gewijzigd bij de wet van 30 oktober 2022, worden de woorden "tijdens een periode van twintig weken vanaf de aanvang van de uitvoering" vervangen door de woorden "tijdens de periode van uitvoering".
```

### incapacity-return-to-work-act-2025-12-19 p-8ee9ab378bd83844d113fcc7 (cited by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 42. De artikelen 40 et 41 treden in werking op 1 januari 2026 en zijn van toepassing op de arbeidsongeschiktheden die zich voordoen vanaf deze datum.
HOOFDSTUK 2. - Wijziging van het Sociaal Strafwetboek
```

### incapacity-return-to-work-act-2025-12-19 p-92c7e7c522d99bf1941b0b62 (context by lk-1632c950-82b8-460c-a6ee-a6130e87be84, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a)

```text
Art. 43. In artikel 127, eerste lid, van het Sociaal Strafwetboek worden de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126 en 128 tot 133" vervangen door de woorden "Onverminderd de bepalingen van de artikelen 119 tot 126, 127/1 en 128 tot 133".
```

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (cited by lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049, lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a, lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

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

### employment-contracts-act-1978-recopy-2026-12 p-46c576217fa5677f118497c6 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.8. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 27, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de arbeidsgeschikte werknemer, die forfaitair wordt betaald, die de arbeid niet kan beginnen of de arbeid, waaraan hij bezig was, niet kan voortzetten, om een reden die onafhankelijk is van zijn wil.
```

### employment-contracts-act-1978-recopy-2026-12 p-1c972e5af98b8af4c7ce8661 (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.9. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 31, § 2, eerste en tweede lid, moet de huisarbeider, bij arbeidsongeschiktheid ingevolge ziekte of ongeval en behoudens geval van overmacht :
1° onmiddellijk zijn werkgever op de hoogte brengen van zijn arbeidsongeschiktheid :
2° binnen 2 werkdagen vanaf de dag van de ongeschiktheid aan de werkgever een geneeskundig getuigschrift sturen of overhandigen. Van deze termijn kan bij collectieve arbeidsovereenkomst of in het arbeidsreglement worden afgeweken. Wordt het getuigschrift na de voorgeschreven termijn overgelegd, dan kan aan de werknemer het recht worden ontzegd op de in de artikelen 52, 54, 55, 70, 71, 73, 119.10 en 119.12 bedoeld loon voor de dagen van ongeschiktheid die de dag van het overhandigen of het sturen van het getuigschrift voorafgaan.
```

### employment-contracts-act-1978-recopy-2026-12 p-9d3c9032c2c633a8e3b973d3 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.10.<Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> [1 ...]1 [1 ...]1
[1 ...]1 In afwijking van artikel 56, heeft de huisarbeider die niet forfaitair betaald wordt, gedurende de periodes en de verloven die in de bepalingen van de artikelen 51, 52, 54 en 55 vastgesteld zijn, recht op een dagelijks forfaitair loon gelijk aan 1/7e van zijn normaal wekelijks loon behalve indien de uitvoering van de arbeidsovereenkomst al geschorst is of indien de werknemer op een ander loon recht heeft.
Het loon wordt berekend overeenkomstig de wetgeving inzake de feestdagen.
Na advies van het bevoegd paritair orgaan kan de Koning een andere berekeningswijze van het normaal loon bepalen.
----------
(1)<W 2013-12-26/08, art. 63, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (context by lk-41b4413e-b2e0-4eb6-988c-dd250bb86702)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

### unified-status-act-2013-12-26 p-b07e30b8233be9c6a62b4aab (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 61. In artikel 31 van dezelfde wet, gewijzigd bij de wet van 13 juni 1999, worden de volgende wijzigingen aangebracht :
1° de tweede zin van het derde lid van paragraaf 2 wordt opgeheven;
2° tussen de paragrafen 3 en 4 wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.";
3° in paragraaf 3 wordt tussen het eerste en het tweede lid een lid ingevoegd, luidende :
"Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.".
```

### unified-status-act-2013-12-26 p-39453a5761f30f3617bcca5e (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 62. In artikel 52, § 1, van dezelfde wet, gewijzigd bij de wet van 23 juni 1981 en het koninklijk besluit nr. 465 van 1 oktober 1986, worden het tweede, het derde en het vierde lid opgeheven.
```

### unified-status-act-2013-12-26 p-ad9551d7c9561edf69b8a703 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 63. In artikel 119.10 van dezelfde wet, ingevoegd bij de wet van 6 december 1996, worden de volgende wijzigingen aangebracht :
1° paragraaf 1 wordt opgeheven;
2° in paragraaf 2 worden de woorden " § 2." opgeheven.
```

### unified-status-act-2013-12-26 p-955b6564183c728412e0fa48 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 59. In artikel 124 van dezelfde wet, gewijzigd bij de wet van 21 maart 1995, wordt de bepaling onder 9° opgeheven.
```

### unified-status-act-2013-12-26 p-d8c8d363a8c0105844ccae22 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 60. In artikel 130 van dezelfde wet wordt het vierde lid opgeheven.
HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag
Afdeling 1. - Wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-65d9b56f6dc2b2be00d7981b (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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
Dossiernummer : 2013122608
Naar boven
Naar boven
```

### unified-status-act-2013-12-26 p-f5e34955c0e9819572ebb8f1 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Titel
2013012289
26 DECEMBER 2013. - Wet betreffende de invoering van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen(NOTA : Raadpleging van vroegere versies vanaf 31-12-2013 en tekstbijwerking tot 23-11-2023)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 december 2013
Nummer: 2013012289
bladzijde: 104147
Dossiernummer: 2013-12-26/08
Inwerkingtreding : 1 januari 2014
Erratum :Publicatie van 4 april 2014, nummer 2014201788, bladzijde 29283 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2011012030 2009021138 2001012802 2005021175 1971062850 1985021108 1981001048 1987012264 1987012597 1996012650 1944122850 1978070303 1969062710
3 gearchiveerde versies
2 uitvoeringbesluiten
```

### unified-status-act-2013-12-26 p-4ef8889d83f31b15ca96d75d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf9fc511be76eb0ee0e5b67f (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 56.Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55) heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>
(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.) <W 1993-06-10/32, art. 14, 029; Inwerkingtreding : 10-07-1993>
Het normale loon wordt berekend volgens de wetgeving op de feestdagen.
De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen.
----------
(1)<W 2018-09-06/12, art. 3/1, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-3019e10605dd5c7789217332 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 57.In de bedrijfstakken waar een fonds voor bestaanszekerheid bestaat, is de werkgever geheel of gedeeltelijk ontslagen van de verplichtingen betreffende het behoud van het loon, (zoals bepaald bij [2 of krachtens]2 de artikelen 27, [1 ...]1 30, [2 30ter, 30sexies]2, 49 tot 52, 54 en 55), voor zover bij een collectieve arbeidsovereenkomst, door de Koning algemeen verbindend verklaard, het Fonds voor bestaanszekerheid met die verplichting wordt belast. <W 2004-07-09/30, art. 295, 058; Inwerkingtreding : 25-07-2004>
----------
(1)<W 2013-12-26/08, art. 31, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 11, 104; Inwerkingtreding : 10-11-2022>
HOOFDSTUK III. - Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 32, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4a18524815897c8c2593e09a (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 54.§ 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
§ 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de gecoördineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde gecoördineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde gecoördineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
§ 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in § 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978-recopy-2026-12 p-5ec1a0b5eefe1f42daa5e418 (cited by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> § 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comité en algemeen verbindend verklaard door de Koning kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
§ 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
§ 3. Het geschrift moet het volgende bevatten :
1° een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4° het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
§ 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978-recopy-2026-12 p-40b36279f31fd66a70b8f8a0 (context by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
§ 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
§ 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
§ 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 § 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-1928f8a7b93df9225331288e (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 136. <Wijzigingsbepaling>
```

### employment-contracts-act-1978-recopy-2026-12 p-9194726d9b15779ed79789d0 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 137. Opgeheven worden :
1° met uitzondering van haar artikelen 40 en 41, de wet van 10 maart 1900 op de arbeidsovereenkomst, gewijzigd bij de wetten van 4 maart 1954, 30 april 1958, 20 juli 1960, 20 juli 1961, 10 december 1962, 24 december 1963, 15 april 1964, 8 en 12 april 1965, 10 oktober 1967, 5 december 1968, 21 november 1969 en de koninklijke besluiten van 1 maart 1971 en 17 juli 1972;
2° de bij koninklijk besluit van 20 juli 1955 geordende wetten betreffende het bediendencontract, gewijzigd bij de wetten van 20 juli 1961, 10 december 1962, 30 juli en 24 december 1963, 15 april 1964, 12 april 1965, 10 oktober 1967, 5 december 1968, 21 november 1969, de koninklijke besluiten van 1 maart 1971 en 17 juli 1972 en bij de wet van 11 juli 1973;
3° de wet van 30 juli 1963 tot instelling van het statuut der handelsvertegenwoordigers, gewijzigd bij de wet van 21 november 1969;
4° de wet van 24 april 1970 betreffende de arbeidsovereenkomst voor dienstboden;
5°, (...), de wet van 9 juni 1970 betreffende de tewerkstelling van studenten. <W 1985-07-17/41, art. 20, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-a329faed031bf46d068b5af4 (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 138.[1 De inbreuken op de bepalingen van [2 de artikelen 30, § 2, 30bis, § 2, 30ter, 30quater en 30sexies]2 van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de voormelde bepalingen en de uitvoeringsbesluiten ervan.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3/3, 092; Inwerkingtreding : 01-01-2019>
(2)<W 2022-10-07/08, art. 12, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### employment-contracts-act-1978-recopy-2026-12 p-8a96bf77bed45de0f8d00801 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 132. Gedurende de zes maanden die volgen op de inwerkingtreding van deze wet is, in afwijking van artikel 9, de schriftelijke vaststelling van de overeenkomst voor bepaalde tijd of voor een duidelijk omschreven werk niet vereist in de bedrijfstakken en voor de categorieën van werklieden waar die vorm van overeenkomst met het gebruik overeenstemt.
```

### employment-contracts-act-1978-recopy-2026-12 p-b304a561f50ae43f9e369c02 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 133. De bepalingen van deze wet zijn toepasselijk op de lopende overeenkomsten.
```

### employment-contracts-act-1978-recopy-2026-12 p-c5682cd5dcc7d72ca353bd0a (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 134. De Koning kan de bestaande wetsbepalingen wijzigen om de tekst ervan in overeenstemming te brengen met de bepalingen van deze wet.
```

