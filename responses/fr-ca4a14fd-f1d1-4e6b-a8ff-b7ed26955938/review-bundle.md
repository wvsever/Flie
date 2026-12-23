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
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-00e2a702-07c1-4a56-97b1-0bf607a01729

- inputSha256: `bb9354374d3f84bdbd5c6cb8a33e20249adab6499b50f30a9bb249641552b003`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-3b8f94cb458b2d0b28989772 (context), brussels-waste-ordinance-2012/p-2df0c30a37aee0ecbe453c45 (cited), brussels-waste-ordinance-2012/p-7fdf012002002446f5afb84d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00e2a702-07c1-4a56-97b1-0bf607a01729","kind":"prohibition","title":"Brussels waste ordinance art. 29: mixing hazardous waste with other categories of hazardous waste or with other waste, substances or materials, including dilution, is prohibited; unlawfully mixed hazardous waste must be separated where technically feasible and necessary, otherwise treated in a facility permitted for the mixture; mixing may be allowed only under permit or declaration conditions with the listed safeguards","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"Het is verboden om gevaarlijke afvalstoffen te mengen met andere categorieën gevaarlijke afvalstoffen alsook met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"Indien gevaarlijke afvalstoffen in strijd met dit artikel op onrechtmatige wijze gemengd zijn, moet er een scheiding uitgevoerd worden, onverminderd artikel 50, wanneer dat technisch haalbaar is en noodzakelijk om te voldoen aan artikel 17."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"Wanneer er geen scheiding vereist is op grond van het tweede lid, moet het gemengd afval verwerkt worden in een faciliteit die beschikt over een vergunning overeenkomstig artikel 37 om dat mengsel te verwerken."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-2df0c30a37aee0ecbe453c45","quote":"kan toegestaan worden dat er wordt gemengd, op voorwaarde dat :\n1° het mengen in overeenstemming met de in de milieuvergunning of aangifte bepaalde voorwaarden gebeurt;\n2° de bepalingen van artikel 17 worden nageleefd en de negatieve gevolgen van het afvalbeheer op de menselijke gezondheid en het milieu niet worden vergroot;\n3° de handeling in kwestie in overeenstemming is met de beste beschikbare technieken; en\n4° het mengen tot doel heeft om de veiligheid van de nuttige toepassing of verwijdering te verbeteren."}],"actor":{"text":"Anyone holding hazardous waste, including on a construction or demolition site.","evidenceIds":["e1"]},"action":{"text":"Must not mix hazardous waste with other categories of hazardous waste or with other waste, substances or materials; dilution of hazardous substances counts as mixing.","evidenceIds":["e1"]},"conditions":[{"text":"If hazardous waste was mixed unlawfully, it must be separated where technically feasible and necessary to meet art. 17; where separation is not required, the mixture must be treated in a facility permitted under art. 37 to treat it.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Mixing may be allowed if it follows the conditions of the environmental permit or declaration, respects art. 17 without increasing adverse effects, follows best available techniques and aims to improve the safety of recovery or disposal.","evidenceIds":["e4"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Which demolition materials are hazardous follows the waste list (art. 10) and annex 3, not this article; asbestos rules are separate (REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740). The exception in § 2 is in practice for permitted installations; whether a site could ever rely on it was not verified. The second and third paragraphs of § 1 were inserted with effect from 22 May 2021.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a

- inputSha256: `0ec79c4ed504fee7a5b78ba3d742ffe07b05df9db782a3ec6871b7db8ecaa854`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9456c4936951d8bfa76902fd (context), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a","kind":"prohibition","title":"Social Penal Code art. 233 §§ 2-3: intentionally failing to declare that one is no longer (fully) entitled to a social benefit is a level 3 offence, unless the institution already excluded the person","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e15","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e24","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e27","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"}],"actor":{"text":"Anyone receiving a social benefit, for example a worker receiving unemployment benefits.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a social benefit, in order to keep it wrongly.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e18","e19","e20","e21","e22","e33","e34","e35","e36","e37"]}],"exceptions":[{"text":"§§ 1 and 2 do not apply to a social insured person whom the granting institution has already excluded from the benefit for those reasons and also excluded from entitlement for a set period.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"§ 3 was inserted with effect from 1 July 2024. Until 31 August 2026 the § 2 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e6","e7","e10","e11","e12","e23","e24"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 3 was criminal EUR 200-2,000 or administrative EUR 100-1,000, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e13","e14"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e25","e26","e22","e31","e32"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000 (probation, community service or benefit-based fines are alternatives).","evidenceIds":["e8","e9"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e15","e16","e17","e27","e28","e29","e30"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-e88ae434c4427dac8975636b). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-684a2e0a-a34e-43bc-96f9-35140f02993c

- inputSha256: `950ced9a2b45e9217d775a8bcf599d20c186438fbe0eb9ffdac60bf8e8f37e7b`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-664e6f1c5e1c55e1c0fab0b9 (context), cao-deposit-notice-2026-04-23/p-9320b1da518dc0c7b8915b98 (cited), cao-deposit-notice-2026-04-23/p-a231cf63d9211762fbeb98bd (cited), cao-deposit-notice-2026-04-23/p-3814198bbd8a916ea18cc203 (context), pc124-time-credit-cao-binding-2026-09-15/p-03278e7473ef1a459dc11485 (cited), pc124-time-credit-cao-binding-2026-09-15/p-856723367ca35130e24da9d4 (context), pc124-time-credit-cao-binding-2026-09-15/p-f2f7df8c9a4c79654a8dfd7b (cited), pc124-time-credit-cao-binding-2026-09-15/p-6765519db709e65265f43f35 (context), pc124-time-credit-cao-binding-2026-09-15/p-fa9530e0ee3298dba839e8dc (cited), pc124-time-credit-cao-binding-2026-09-15/p-329a9af00daf696d667f1e18 (context), pc124-time-credit-cao-binding-2026-09-15/p-6ace070b8041b840114a18cf (cited), pc124-time-credit-cao-binding-2026-09-15/p-811f4d6e6ac2efc2cc081080 (cited), pc124-time-credit-cao-binding-2026-09-15/p-4867c8ee7756d3530dc4f0ba (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-684a2e0a-a34e-43bc-96f9-35140f02993c","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199119 on time credit with motive, 1 July 2025 to 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9320b1da518dc0c7b8915b98","quote":"- onderwerp : Tijdskrediet met motief"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-a231cf63d9211762fbeb98bd","quote":"- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- wijziging van overeenkomst nummer 181695 van 26/06/2023\n- geldigheidsduur : van 01/07/2025 tot 31/12/2026\n- registratienummer : 199119/CO/1240000."},{"id":"e3","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-03278e7473ef1a459dc11485","quote":"Inhoudstafel van 7 oktober 2026\nNumac : 2026202182"},{"id":"e4","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-f2f7df8c9a4c79654a8dfd7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief."},{"id":"e5","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-fa9530e0ee3298dba839e8dc","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf."},{"id":"e6","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-6ace070b8041b840114a18cf","quote":"Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :\n- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;\n- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.\nHOOFDSTUK III. - Geldigheidsduur"},{"id":"e7","sourceId":"pc124-time-credit-cao-binding-2026-09-15","passageId":"p-811f4d6e6ac2efc2cc081080","quote":"Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.\nDeze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199119 of 5 February 2026 on time credit with motive, implementing NAR agreement 110211 and amending 181695 of 26 June 2023. The royal decree of 15 September 2026 (Gazette of 7 October 2026, numac 2026202182) makes the agreement generally binding; under art. 4, § 4 of NLC agreement no. 103 it gives the manual workers of PC 124 undertakings a right to full-time time credit or half-time career reduction with motive.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Valid 1 July 2025 to 31 December 2026 (notice and art. 4 of the agreement). From 1 July 2025 it repeals agreement 181695 of 26 June 2023 except its chapters I and III, which amend the time-credit agreement of 10 December 2015 (132264/CO/124) and stay in force with that agreement's term and notice rules.","evidenceIds":["e2","e7"]},{"text":"General binding effect: the royal decree of 15 September 2026 was published in the Official Gazette of 7 October 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the agreement, valid from 1 July 2025, is generally binding from 7 October 2025. From 1 July to 6 October 2025 it bound the signatory organisations and their member employers (art. 19); whether it bound other PC 124 employers for that period (for example under art. 26 of the Act) is not established.","evidenceIds":["e3","e8","e9","e10","e7"]}],"quantities":[{"text":"Up to 51 months for the motives of art. 4, § 1, a), b) and c) of NLC agreement no. 103; up to 36 months for training under art. 4, § 2 of that agreement (art. 3).","evidenceIds":["e6"]}],"limitations":["Research package rq-8cc5dd3e200b6facd4a75d2139e8c229; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Later amendments, a successor agreement from 1 January 2027 and current applicability are unverified. The agreement is generally binding by royal decree of 15 September 2026 (see the update below). NLC agreement no. 103 itself (the motives of art. 4, § 1 and the other conditions of time credit) is not summarised here.","The entry continues in passage p-a231cf63d9211762fbeb98bd, outside this package; it was read only to complete this entry. Textile, chemical, coachwork, non-ferrous and other committee entries in this package are outside scope.","Update 2026-12-10: the royal decree of 15 September 2026 making agreement 199119 generally binding, with the agreement annexed (pc124-time-credit-cao-binding-2026-09-15, Gazette of 7 October 2026), is now archived; evidence e3-e7 quote it. It settles the binding status and the content that the notice did not give (51 and 36 months). The notice calls the effect on 181695 an amendment; the agreement text repeals 181695 except chapters I and III. The agreement ends on 31 December 2026; nothing later is archived.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-11: added the start of the general binding effect (7 October 2025, art. 32 of the Act of 5 December 1968, one year before the Gazette of 7 October 2026), quoted in e8, e9, e10; the agreement itself is valid from 1 July 2025.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-time-credit-cao-binding-2026-09-15 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-7cf34716-000a-41f7-89d3-638e066372a6

- inputSha256: `2db1d0e58810c24e7dafc40951e3e00f39b8b7df9dbbda143602da90d2a58f65`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a16320018968adeabedc8c48 (context), social-penal-code-2010/p-9456c4936951d8bfa76902fd (cited), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cf34716-000a-41f7-89d3-638e066372a6","kind":"prohibition","title":"Social Penal Code art. 233 § 1: intentionally false, incomplete or withheld declarations to obtain or keep a social benefit are a level 4 offence; fine multiplied per worker when the employer acts for its workers","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"die vallen onder de bevoegdheid van de arbeidsgerechten;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e18","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e27","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e30","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e31","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e39","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e40","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"}],"actor":{"text":"Anyone, including an employer, its appointees or agents acting so that a worker obtains or keeps a social benefit to which the worker has no right.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, to wrongly obtain or keep a social benefit, or by obtaining a benefit not (fully) due as a result.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Social benefit' (art. 230, 1°) means a subsidy, allowance, benefit or other financial support granted under the laws and decrees on one of the matters within the competence of the labour courts; which benefits that covers (for example unemployment benefits such as temporary unemployment) depends on that competence, which was not read.","evidenceIds":["e8","e9"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e21","e22","e23","e24","e25","e36","e37","e38","e39","e40"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e10","e13","e14","e26","e27"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e15","e16","e17"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e28","e29","e25","e34","e35"]}],"quantities":[{"text":"When the employer, its appointee or agent commits the offence so that a worker obtains or keeps an undue benefit, the fine is multiplied by the number of workers concerned.","evidenceIds":["e5","e6","e7"]},{"text":"Level 4 fines: criminal EUR 4,800-56,000 or administrative EUR 2,400-28,000 (other level 4 penalties exist).","evidenceIds":["e11","e12"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e18","e19","e20","e30","e31","e32","e33"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-9456c4936951d8bfa76902fd, p-4c3bdc6889985bcf36129f53, p-e88ae434c4427dac8975636b). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","Whether a particular employer statement (for example temporary-unemployment communications or forms) is a 'declaration' under art. 233 was not analysed. For Flie, records feeding such declarations should match actual attendance.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a4126cc8-1428-492d-b00c-1b809be83e19

- inputSha256: `5516cf31f03757f78df95ccfc930a7ed44518898791a21aadbf756b6f902c9f6`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-c358db3611002261480a0313 (cited), brussels-waste-ordinance-2012/p-fd271a235cb26e82f58a86a8 (cited), brussels-waste-ordinance-2012/p-aca1393f2d7c7b10b479c5bb (context), brussels-waste-ordinance-2012/p-5c1a46ecb80cbec6a735a44f (context), brussels-waste-ordinance-2012/p-cb346d00e59f519d6c0ea120 (context), brussels-waste-ordinance-2012/p-fd0784c097c61df916454ce6 (cited), brussels-waste-ordinance-2012/p-d371caaf54272236c597901f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a4126cc8-1428-492d-b00c-1b809be83e19","kind":"prohibition","title":"Brussels waste ordinance art. 18: abandoning waste in a public or private place outside places provided by the competent administrative authority, or without complying with the waste-management provisions, is prohibited; the Agency manages abandoned waste ex officio","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd271a235cb26e82f58a86a8","quote":"Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd271a235cb26e82f58a86a8","quote":"zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-c358db3611002261480a0313","quote":"Er moet voor gezorgd worden dat het afvalstoffenbeheer geen gevaar oplevert voor de gezondheid van de mens en geen nadelige gevolgen heeft voor het milieu"},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-fd0784c097c61df916454ce6","quote":"Art. 48.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die afvalstoffen achterlaat, in overtreding van artikel 18, § 1."}],"actor":{"text":"Anyone who leaves waste behind, including a contractor leaving site waste.","evidenceIds":["e1"]},"action":{"text":"Must not abandon waste in a public or private place outside the places provided for it by the competent administrative authority, or without complying with the waste-management provisions.","evidenceIds":["e1"]},"conditions":[{"text":"Waste management in general must not endanger human health or harm the environment (art. 17).","evidenceIds":["e3"]},{"text":"Art. 48 punishes whoever abandons waste in breach of art. 18, § 1 with the penalty of art. 31, § 1 of the Code of inspection, prevention, finding and punishment of environmental offences; the amount of that penalty is not in this ordinance.","evidenceIds":["e4"]}],"exceptions":[{"text":"Without prejudice to the ordinance of 25 March 1999, the regional Agency manages abandoned waste ex officio or has it managed.","evidenceIds":["e2"]}],"limitations":["Research package rq-928bceffd63ccb9ba072d955b83e045e (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","The criminal sanction is art. 48 (chapter 9), which refers to art. 31, § 1 of the Code of inspection, prevention, finding and punishment of environmental offences; that Code and the ordinance of 25 March 1999 were not read. Art. 25 (not quoted) charges the Agency's costs to whoever abandoned the waste unlawfully, otherwise to the occupier or owner of the place. Whether skips or containers on the public road need a municipal permit is a separate question not covered here.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-waste-ordinance-2012 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c04b75c5-817c-4236-9627-4ad593b13db5

- inputSha256: `e054573923816d7880755c9a10dd1d9b0dcc452ecb2b93a10588d98b724c7773`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-cf0392686f3f69cf4a84a08d (context), fps-employment-posting-sheet-pc124-fr/p-32a0d5a30f5087becd450d16 (cited), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (context), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (cited), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (cited), fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-df281f6ba77501ca2b2c453b (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-7dc921eff98d1273d6002fc6 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4b47f5b037d39ffd79706ea4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4d730d0e1f06e8184c319173 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-5fcc4da260a6cd6853dee24f (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-74bd948084b565bc505d5fc7 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-62b69b07b8d14c2f459bd7fd (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-acd2d8cfc34886f554f16d85 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-b86bbe7b0ce133f95547b41a (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-7992372b030b85a5940e165f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6b426d513abefead95579bc7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), cao-deposit-notice-2026-04-23/p-4bb5229775520e720cd4d5be (cited), cao-deposit-notice-2026-04-23/p-aba2670475c88fdb75e3ad84 (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (context), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c04b75c5-817c-4236-9627-4ad593b13db5","kind":"financial","title":"PC 124 ready-mixed concrete: wage supplement 10% before 7 a.m./after 7 p.m., 25% after 10 p.m./before 6 a.m. (not cumulative); meal allowance EUR 6.00 above 9 hours and EUR 3.25 more above 11 hours (amounts of the 19 March 2026 amendment 199091, from 1 April 2026; not generally binding: binds signatories' members, and other ready-mix employers by default under art. 26 of the 1968 Act unless the written individual contract contains a contrary clause)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period"},{"id":"e9","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Artikel 10. Een loontoeslag van 10 % berekend op"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Een loontoeslag van 25 % wordt toegekend voor"},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-4b47f5b037d39ffd79706ea4","quote":"Artikel 11. Een maaltijdvergoeding van Eur 5,5"},{"id":"e12","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-4b47f5b037d39ffd79706ea4","quote":"Een bijkomende maaltijdvergoeding van Eur 2,75"},{"id":"e13","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-74bd948084b565bc505d5fc7","quote":"in werking op 1 juli 2006."},{"id":"e14","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-acd2d8cfc34886f554f16d85","quote":"CAO van 22juni2006 CCT du 22 juin 2006"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"Artlkel 3. Vanaf 1 april 2026 worden de"},{"id":"e16","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 6,00 € est accordée lorsque le"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 3,25 € est accordée lorsque le"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"Artikel 4. Vanaf 1 april 2027 worden de"},{"id":"e19","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 6,50 € est accordée lorsque le"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 3,75 € est accordée lorsque le"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"entre en vigueur le 1er avril 2026. Elle a une"},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6780e0cfdd15b51e9c38671c","quote":"Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6780e0cfdd15b51e9c38671c","quote":"Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald,"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e37","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;"},{"id":"e38","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e39","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-4bb5229775520e720cd4d5be","quote":"Inhoudstafel van 23 april 2026"},{"id":"e40","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- Ondernemingen die stortklaar beton produceren en/of leveren"},{"id":"e41","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- wijziging van overeenkomst nummer 080435 van 22/06/2006"},{"id":"e42","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen"},{"id":"e43","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- registratienummer : 199091/CO/1240000."}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e3"]},"action":{"text":"Must pay a supplement of 10% of the scale hourly wage for work before 7 a.m. and after 7 p.m., and 25% for work after 10 p.m. and before 6 a.m., not combined with the 10%; and a meal allowance of EUR 6.00 each time working time plus availability time exceeds 9 hours (rest excluded), plus EUR 3.25 above 11 hours. EUR 6.00 and 3.25 are the amounts of art. 11 as replaced from 1 April 2026 by agreement 199091; the 2006 text of art. 11, made generally binding, says EUR 5.5 and EUR 2.75. Which employers the amended amounts bind is set out in the third timing entry and the exception (arts. 19 and 26 of the Act of 5 December 1968).","evidenceIds":["e1","e2","e3","e4","e5","e9","e10","e16","e17","e11","e12"]},"exceptions":[{"text":"Amended meal allowance (agreement 199091) for an employer not bound under art. 19 of the Act of 5 December 1968: it does not bind the employer towards a worker whose individual employment contract contains, in writing, a clause contrary to the agreement (art. 26). For that worker the generally binding art. 11 of agreement 80435 (EUR 5.5 and EUR 2.75) remains the minimum. Whether a given contract contains such a clause is a company fact.","evidenceIds":["e34","e38","e37","e27","e28"]}],"timing":[{"text":"Agreement 80435 (dated 22 June 2006 in its own text) is in force from 1 July 2006 for an indefinite period. Agreement 199091 of 19 March 2026, in force from 1 April 2026, raises the two amounts of art. 11 by EUR 0.50 from 1 April 2026 (art. 3: EUR 6.00 and 3.25) and again from 1 April 2027 (art. 4: EUR 6.50 and 3.75). The sheet says binding force has been requested for 199091.","evidenceIds":["e6","e7","e8","e13","e14","e15","e18","e21"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition), which dates the agreement 26 June 2006 and reproduces it as annex, with art. 11 at EUR 5.5 and EUR 2.75. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2006, more than a year before 3 July 2008, so it binds generally from 3 July 2007 at the earliest. The royal decree of 13 June 2010 that binds the amending agreement 96323 dates the same agreement 22 June 2006.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30","e31"]},{"text":"Binding force of agreement 199091: no royal decree declaring it generally binding is archived (the posting sheet says binding force has been requested; FOD WASO showed no decree on 9 December 2026). Under art. 19 of the Act of 5 December 1968 it binds, from its entry into force on 1 April 2026, the signatory organisations, the employers that are members of them, and all workers of a bound employer. Under art. 26, its clauses on individual relations between employer and worker (the art. 11 meal allowance is read here as such a clause) also bind all other employers and workers within the joint committee's jurisdiction and the agreement's scope (undertakings producing and/or supplying ready-mixed concrete), unless the individual employment contract contains a contrary written clause; this applies fifteen days after the Gazette notice of art. 25. The notice listing agreement 199091 is in the Gazette of 23 April 2026, so this effect starts fifteen days after that publication (8 May 2026 on this reader's count). This supplementary effect is not general binding force: in the hierarchy of art. 51 such an agreement ranks after the written individual agreement. The 2027 amounts (EUR 6.50 and 3.75, art. 4) follow the same rules from 1 April 2027. A later binding royal decree could take effect up to one year before its publication (art. 32).","evidenceIds":["e6","e7","e21","e32","e33","e36","e34","e35","e39","e40","e41","e42","e43","e37","e38","e30","e31"]}],"quantities":[{"text":"10% / 25%. Meal allowance: EUR 5.5 and 2.75 in the 2006 text; EUR 6.00 and 3.25 from 1 April 2026; EUR 6.50 and 3.75 from 1 April 2027.","evidenceIds":["e1","e2","e4","e5","e11","e12","e16","e17","e19","e20"]}],"limitations":["Research packages rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-5888d9675434a7b370962362.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006' in both languages; the agreement itself and the 2026 amendment say 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: the deposited texts of agreement 80435/CO/124 (pc124-cao-2006-06-22-ready-mixed-work-regimes) and of the amending agreement 199091/CO/124 of 19 March 2026 (pc124-cao-2026-03-19-ready-mixed-amendment) are now archived. They settle that EUR 6.00 and 3.25 on the sheet are the amended amounts, applying from 1 April 2026, that the 2006 amounts were EUR 5.5 and 2.75, and that EUR 6.50 and 3.75 follow on 1 April 2027; art. 10 confirms the 10% and 25% supplements. Still open: no royal decree declaring 199091 binding was found in the FOD WASO search on 8 December 2026, so whether the 2026 and 2027 amounts bind employers that are not bound through a signatory organisation is not settled here, and for them the 2006 amounts may still be the binding ones [corrected 2026-12-11: art. 26 of the Act of 5 December 1968 settles this; see the LR5 improvement below]; the royal decree of 18 May 2008 binding 80435 is not in the copy; for the amending agreement 96323 of 8 October 2009 see the second text update.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It does not touch the subject of this proposition: it replaces arts. 3 and 4 of 80435 (start time and working time), inserts arts. 4bis and 4ter (compensatory rest) and adds § 5 to art. 7, from 1 October 2009. Arts. 10 and 11 are not changed by it, so the meal allowance stayed at EUR 5.5 and 2.75 under the archived texts until agreement 199091; no claim changed. Still open: as before, no binding royal decree for 199091; the binding royal decrees for 80435 and 96323 are not in the copies; other amendments between 2009 and 2026 were not searched for.","Update 2026-12-09: the royal decree of 18 May 2008 binding agreement 80435 is now archived as pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 (Gazette of 3 July 2008, Dutch and French in two columns) and was read; the royal decree of 13 June 2010 binding agreement 96323 is archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13. They settle the point left open on 8 December ('the binding royal decrees for 80435 and 96323 are not in the copies'): 80435 is generally binding, from 3 July 2007 at the earliest, and its binding art. 11 has EUR 5.5 and EUR 2.75; art. 10 (10% and 25%) is in the annex too. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. Still open: FOD WASO showed no royal decree for agreement 199091 on 9 December 2026 (docs/texts-to-download.md), so the amounts of EUR 6.00 and 3.25 from 1 April 2026 and EUR 6.50 and 3.75 from 1 April 2027 bind only employers bound through a signatory organisation; for other employers the generally binding amounts remain EUR 5.5 and 2.75 under the archived texts [corrected 2026-12-11: incomplete, since it left out art. 26 of the Act of 5 December 1968; see the LR5 improvement below]. Other amendments between 2009 and 2026 were not searched for.","LR5 improvement 2026-12-11: binding scope of agreement 199091 corrected. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) and the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23, passages p-4bb5229775520e720cd4d5be and p-6d2c84fc3e7501fffe8a074b) are now cited: without a binding royal decree, the amended meal allowance binds signatories' members and their workers from 1 April 2026 (art. 19) and, by default, the other ready-mixed concrete employers of PC 124 from fifteen days after the notice, unless the worker's written individual contract contains a contrary clause (art. 26); a third timing entry and an exception record this, and the earlier statements that the new amounts bind 'only' members are marked corrected. Reading the meal allowance as a clause on individual relations, and the date of 8 May 2026, are this reader's application of arts. 25 and 26, for the reviewer to confirm. Flie must not treat either amount as validated compliance: whether a contrary written contract clause exists, and whether the employer is a member of a signatory organisation, are company facts the administrator records.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c1d6b229-c603-43d4-9e7a-64babc6a332c

- inputSha256: `8cb15ed72469d0520111d1dbcc59f148822f05d760686df5858d64621480a1e0`
- dependencyDigests: `{}`
- passages: programme-act-2006-limosa/p-2159f3f146b0c28f2c04c647 (context), programme-act-2006-limosa/p-f9b218d85d3bef356956d4aa (cited), programme-act-2006-limosa/p-b29e4661e4f48b2036c5797f (context), chamber-doc-51-2773-031/p-00b745dbc5849859972bcd88 (context), chamber-doc-51-2773-031/p-fa638ff53bf450cf03c10c1a (cited), chamber-doc-51-2773-031/p-0b8418d82daa905ef8687b7c (context), chamber-doc-51-2773-001/p-48dd3434da539d5818f83ad1 (context), chamber-doc-51-2773-001/p-3a4f9dcadc0db56e3383d5cd (cited), chamber-doc-51-2773-001/p-80ca61235d00936aebe71486 (context), programme-act-2006-12-27/p-5cd2c7ed933a83293abf43f9 (context), programme-act-2006-12-27/p-ca518fe6d3fe75bc20083a8f (cited), programme-act-2006-12-27/p-1d6f824867549719ff8a485a (context), programme-act-2006-12-27/p-2abb0c90b0716c1e7bff40cc (context), programme-act-2006-12-27/p-e2aa1f2b9222527f22a4189e (cited), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27-fr/p-66040b870d2528b9e7f3a96c (cited), programme-act-2006-12-27-fr/p-1eba9e25b0d7492a5e48327f (cited), programme-act-2006-12-27-fr/p-30f0acd0e796f2dc578587f8 (context), programme-act-2006-12-27-fr/p-27086c3e6593362fe491d485 (context), programme-act-2006-errata-2007-01-24/p-bdc375151c6f638f92b8fbf7 (cited), programme-act-2006-errata-2007-01-24/p-575126d7f544f5e1a28e9512 (cited), programme-act-2006-errata-2007-01-24/p-300fda9a03ec02fdad424af4 (context), programme-act-2006-errata-2007-02-23/p-ae1fa2e3880cc7a01efff1a3 (cited), programme-act-2006-errata-2007-02-23/p-d71b81a2ff823b8119252b89 (cited), programme-act-2006-errata-2007-02-23/p-40432dd12f3580946e6182c2 (context), programme-act-2006-12-27-gazette/p-30f0cbaf29de39f2755181a6 (cited), programme-act-2006-12-27-gazette/p-def3153e633d38b2c8109f1b (cited), programme-act-2006-12-27-gazette/p-efa66e8ced311b1489cb337c (context), programme-act-2006-12-27-gazette-fr/p-b2be164e692999709275516a (context), programme-act-2006-12-27-gazette-fr/p-494875a935f9e4ee1752cd9a (cited), programme-act-2006-12-27-gazette-fr/p-4f2a55aa76faedee84cf11b2 (context), programme-act-2006-12-27-gazette/p-53f05e9de7ef6ee19d55861d (context), programme-act-2006-12-27-gazette/p-f85c0de38f11cc3d92ae44fc (context), programme-act-2006-12-27-gazette/p-51d68d6da8bb27531cc90ade (cited), programme-act-2006-12-27-gazette/p-068eb0a675d19d80505adb24 (context), programme-act-2006-12-27-gazette/p-3ee6d05e88ee4137e0b069e9 (cited), programme-act-2006-12-27-gazette/p-89253eb9b608b809d754831f (context), programme-act-2006-12-27-gazette-fr/p-bdf22525f564b1ff1b4f9cd7 (cited), programme-act-2006-12-27-gazette-fr/p-feb0c3a6c1ff0aae8c980371 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c1d6b229-c603-43d4-9e7a-64babc6a332c","kind":"reference","title":"Programme Act (I) 2006 art. 154 (original text): the King sets the data groups of the self-employed Limosa declaration; RSVZ defines their content (Dutch text cross-refers to art. 150, French to art. 153)","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"Art. 154. De Koning bepaalt de groepen gegevens die in de vooraf"},{"id":"e2","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"gaande melding zoals bedoeld in artikel 150 moeten worden opgeno"},{"id":"e3","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"la déclaration préalable visée à l’article 153."},{"id":"e4","sourceId":"programme-act-2006-limosa","passageId":"p-f9b218d85d3bef356956d4aa","quote":"bepaalt de inhoud van deze groepen gegevens."},{"id":"e5","sourceId":"chamber-doc-51-2773-031","passageId":"p-fa638ff53bf450cf03c10c1a","quote":"figurer dans la déclaration préalable visée à l’article 153. voorafgaande melding zoals bedoeld in artikel 150 moe-"},{"id":"e6","sourceId":"chamber-doc-51-2773-001","passageId":"p-3a4f9dcadc0db56e3383d5cd","quote":"rer dans la déclaration préalable visée à l’article 152. gaande melding zoals bedoeld in artikel 152 moeten worden"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-ca518fe6d3fe75bc20083a8f","quote":"van de wet van 30 juni 1971 betreffende de administratieve geldboeten"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-e2aa1f2b9222527f22a4189e","quote":"De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."},{"id":"e9","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1eba9e25b0d7492a5e48327f","quote":"Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."},{"id":"e10","sourceId":"programme-act-2006-12-27-fr","passageId":"p-66040b870d2528b9e7f3a96c","quote":"celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154"},{"id":"e11","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-bdc375151c6f638f92b8fbf7","quote":"Inhoudstafel van 24 januari 2007"},{"id":"e12","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-575126d7f544f5e1a28e9512","quote":"bladzijde 75180 : in de tekst van artikel 13"},{"id":"e13","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-575126d7f544f5e1a28e9512","quote":"bladzijde 75183 : in de tekst van artikel 29"},{"id":"e14","sourceId":"programme-act-2006-errata-2007-01-24","passageId":"p-575126d7f544f5e1a28e9512","quote":"bladzijde 75184 : in de Nederlandse tekst van artikel 38"},{"id":"e15","sourceId":"programme-act-2006-errata-2007-02-23","passageId":"p-ae1fa2e3880cc7a01efff1a3","quote":"Inhoudstafel van 23 februari 2007"},{"id":"e16","sourceId":"programme-act-2006-errata-2007-02-23","passageId":"p-d71b81a2ff823b8119252b89","quote":"bladzijde 75204 : in de tekst van artikel 150"},{"id":"e17","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-def3153e633d38b2c8109f1b","quote":"Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."},{"id":"e18","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-494875a935f9e4ee1752cd9a","quote":"Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."},{"id":"e19","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-30f0cbaf29de39f2755181a6","quote":"een elektronische melding doen, opgemaakt overeenkomstig artikel 154"},{"id":"e20","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-51d68d6da8bb27531cc90ade","quote":"van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten"},{"id":"e21","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-3ee6d05e88ee4137e0b069e9","quote":"Inhoudstafel van 28 december 2006"},{"id":"e22","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-bdf22525f564b1ff1b4f9cd7","quote":"Sommaire du 28 décembre 2006"}],"actor":{"text":"The King (data groups) and RSVZ (content of the groups).","evidenceIds":["e1","e4"]},"action":{"text":"The King determines the data groups of the prior declaration of posted self-employed persons; RSVZ defines their content.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The Dutch text refers to the prior declaration 'referred to in article 150' while the French text refers to article 153, which contains that declaration. The Dutch reference is a renumbering slip: it already appears in the text adopted by the Chamber, the bill read article 152 in both languages, and art. 150 of the Act amends the Act of 30 June 1971 on administrative fines.","evidenceIds":["e2","e3","e5","e6","e7","e8","e9","e10"]},{"text":"Never corrected: the errata to the Act of 24 January 2007 (arts. 13, 29, 30 and 38, a place name and the list of Senate documents) and 23 February 2007 (art. 150 only) do not touch art. 154, and the Justel consolidations still read 'artikel 150' in Dutch and 'l'article 153' in French.","evidenceIds":["e8","e9","e11","e12","e13","e14","e15","e16"]},{"text":"Original Gazette text (28 December 2006, numac 2006021362), checked in both full language versions: the Dutch art. 154 already reads 'zoals bedoeld in artikel 150' and the French 'visée à l'article 153'. In the same Dutch text, art. 153 is the article that creates the declaration 'opgemaakt overeenkomstig artikel 154', and art. 150 amends the Act of 30 June 1971 on administrative fines, so the slip was published as adopted.","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"limitations":["The Dutch text refers to art. 150 and the French to art. 153. The slip is in the original Gazette text of 28 December 2006 in both full language versions (programme-act-2006-12-27-gazette, p-def3153e633d38b2c8109f1b: 'artikel 150'; programme-act-2006-12-27-gazette-fr, p-494875a935f9e4ee1752cd9a: 'l'article 153'; checked 9 December 2026) and already in the text the Chamber adopted (Chamber doc 51 2773/031, archived as chamber-doc-51-2773-031). The bill (Chamber doc 51 2773/001, where the provision is art. 153) read art. 152 in both languages, so it is a Dutch renumbering slip. Art. 150 of the Act amends the Act of 30 June 1971 on administrative fines and is unrelated. The two language versions are equally authentic; both point at the same delegation to the King and no Flie behaviour depends on the discrepancy (documentation only). It was never corrected: the Justel Dutch consolidation (programme-act-2006-12-27, text to 4 June 2024) still reads 'artikel 150', the French consolidation (programme-act-2006-12-27-fr) reads 'l'article 153', and neither erratum (Gazette 24 January 2007: arts. 13, 29, 30, 38, a place name and the Senate documents list; Gazette 23 February 2007: art. 150, 'artikel 141' for 'artikel 138') concerns art. 154. The Justel title block lists only the January erratum; the February one is annotated at art. 150.","Delegation only: the data groups are in the implementing royal decree and RSVZ instructions, not read here.","Research proposition only, not legal advice and not an executable rule; review is pending.","Follow-up 2026-12-09: The suspected Gazette error is settled: the Dutch text published on 28 December 2006 reads art. 150 and the French text art. 153, exactly as the two consolidations do, so the slip is in the original publication and was never corrected; art. 153 is meant, and no Flie behaviour depends on it (documentation only). Current rule (Justel consolidation to 4 June 2024): lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc (arts. 153-154, risk sectors since 1 January 2019).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2006-12-27-fr, programme-act-2006-12-27-gazette-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c20d2f0c-a3dc-4076-8657-4621c6776516

- inputSha256: `3be081ad783cd46d24eec9ab9eb118e6970d39020e6d52e617ba1e4969142cd1`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-904828c5f2299f8b4c74bf22 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-27861bf59b3c5ef04e7b34d0 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-3e17c64507281680d494abe5 (context), cash-wage-payment-royal-decree-2015-12-26/p-034f54f9117333a529829fbf (context), cash-wage-payment-royal-decree-2015-12-26/p-c9377d0c3df0ab2ba98e7426 (cited), cash-wage-payment-royal-decree-2015-12-26/p-b293c82364029c9befa72259 (cited), cash-wage-payment-royal-decree-2015-12-26/p-71e84d16370dda74282c0e05 (cited), cash-wage-payment-royal-decree-2015-12-26/p-e99ab5c9a81a95298db07760 (cited), cash-wage-payment-royal-decree-2015-12-26/p-8495c8a99acb297e84839ffd (cited), cash-wage-payment-royal-decree-2015-12-26/p-b68f46e658f13d2b70ebc568 (context), cash-wage-payment-royal-decree-2015-12-26/p-abe1e10fe9a8f102dd41c3a6 (context), cash-wage-payment-royal-decree-2015-12-26/p-0d7fe93b1330172fe6517217 (cited), cash-wage-payment-royal-decree-2015-12-26/p-9762e98d70dd671202b612a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","kind":"obligation","title":"Wage Protection Act art. 5: wages are paid in scriptural money; cash payment only by sector CAO, implicit agreement or custom, against a signed receipt; no bank charges deducted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1"},{"id":"e8","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"2° een circulaire check of"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"een overschrijving op een bank- of postcheckrekening."},{"id":"e10","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening."},{"id":"e11","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>"},{"id":"e12","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check."},{"id":"e13","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :"},{"id":"e14","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-c9377d0c3df0ab2ba98e7426","quote":"Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit."},{"id":"e15","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-b293c82364029c9befa72259","quote":"Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015"},{"id":"e16","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen"},{"id":"e17","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-71e84d16370dda74282c0e05","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e18","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-e99ab5c9a81a95298db07760","quote":"Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e19","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen."},{"id":"e20","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-8495c8a99acb297e84839ffd","quote":"De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking."},{"id":"e21","sourceId":"cash-wage-payment-royal-decree-2015-12-26","passageId":"p-0d7fe93b1330172fe6517217","quote":"Inwerkingtreding : 29 januari 2016"},{"id":"e22","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;"},{"id":"e23","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"2) in geval van beslag, een afschrift van de aanzegging van het beslag."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in scriptural (bank) money.","evidenceIds":["e1"]},"conditions":[{"text":"Hand-to-hand cash payment is allowed only where a joint-body collective agreement, an implicit agreement or a sector custom provides for it; the employer then has the worker sign a receipt.","evidenceIds":["e2","e3"]},{"text":"Postal or bank charges may not be deducted from the wage.","evidenceIds":["e4"]},{"text":"Royal decree of 5 March 1986, art. 1: payment in scriptural money is made only by circular cheque or by transfer to a bank or postal cheque account (item 1° of the list was deleted with effect from 26 November 2026 and its former content is not in the saved text); the worker may in any case choose the circular cheque rather than the transfer.","evidenceIds":["e8","e9","e10","e11"]},{"text":"Royal decree of 26 December 2015: a sectoral implicit agreement or custom on cash payment counts only if it was established and published under that decree. An organisation represented in the joint body had twelve months after publication of the Act of 23 August 2015 to notify it, with a description, to the chair by registered letter; the other organisations then have six months to contest or reject it with a reasoned reaction; without such a reaction the joint body takes note of it in its minutes and it is published, with its description, on the website of the FOD WASO. A contestation or rejection, or a later reasoned termination by a represented organisation, is published there as well, and cash payment is no longer allowed two months after the day of that publication.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"exceptions":[{"text":"Where the wage or the account it is transferred to is garnished or assigned, the non-seizable part is paid, at the worker's request, by hand, circular cheque or another method set by the King (Act, art. 5). Royal decree of 5 March 1986, art. 3: the employer then pays, at the worker's choice, by hand or by circular cheque; where the account balance is assigned or attached, the worker informs the employer by registered letter at the latest on the fourth working day before the normal pay day, enclosing, for an assignment, either a copy of the notification of the assignment to the assigned debtor (handed to the worker at his request by that debtor) or a document handed to the worker at his request by the assigned debtor showing that the account balance is the subject of an assignment, and, for an attachment, a copy of the notice of the attachment.","evidenceIds":["e5","e12","e13","e22","e23"]},{"text":"For an illegally staying third-country national whose address and account are unknown, unpaid wages are transferred to the Deposit and Consignment Office.","evidenceIds":["e7"]}],"timing":[{"text":"The scriptural-money rule in this wording applies from 1 October 2016 (Act of 23 August 2015; the Justel footnote points to transitional rules in its art. 4, and that Act itself is not in the archive). The royal decree of 26 December 2015 that organises the notification and publication of sectoral implicit agreements and customs entered into force on 29 January 2016 according to its Justel header.","evidenceIds":["e6","e21"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-1c4839a7bdee55a6279a9b36 (Act art. 5) and, since the update of 9 December 2026, the passages of the royal decrees of 5 March 1986 and 26 December 2015 cited in the evidence.","9 December 2026, archived texts: the royal decrees of 5 March 1986 (scriptural-wage-payment-royal-decree-1986-03-05) and 26 December 2015 (cash-wage-payment-royal-decree-2015-12-26) were read and added. Whether an implicit agreement or custom on cash payment was notified and published for PC 124 is shown only on the FOD WASO website; those notices are not in the archive, and no PC 124 collective agreement on cash payment was checked, so whether a construction company may pay in cash stays open. The Act of 23 August 2015 is not in the archive.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Not covered: art. 5 para. 5 of the Act and art. 2 of the royal decree of 5 March 1986 (the moment at which a scriptural payment counts as made, which bears on pay-day evidence). This record holds several independently amendable rules that share the employer as paying actor (scriptural payment and cash exception, payment methods, payment on attachment or assignment, the transfer to the Deposit and Consignment Office) plus the procedure of the royal decree of 26 December 2015, whose steps fall to the organisations represented in the joint body, its chair and the FOD WASO. It was not split because the rule sets do not each have a different actor in the text; the attachment or assignment route and the royal decree of 2015 procedure are the first candidates if a later reader wants to split. The two reviewers disagreed on this point (one asked for a split, the other passed the record).","Some quotes were cut short where an earlier extraction had decoded characters wrongly.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from scriptural-wage-payment-royal-decree-1986-03-05 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4

- inputSha256: `774b900dd11b157c5983b356a53043e9d4ae355c45d07515df7a3c3063ee4908`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-0ec784a5b120977c33a5740b (context), brussels-road-works-implementing-decree-2019-04-04/p-1f93f5f984e8e53e403abd40 (cited), brussels-road-works-implementing-decree-2019-04-04/p-e7f773d022229985e093024b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (context), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (cited), brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (context), brussels-roadworks-decree-2019-gazette-annexes/p-ea182ef7feb53ac1c6b58435 (context), brussels-roadworks-decree-2019-gazette-annexes/p-cdbf6df867df7c58decc16e0 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-106c812036e82ff6d54f4aa7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 20: a site needs no opinion of the site coordination Commission if its footprint is entirely outside the carriageway and at most 50 m², it meets the active-user requirements of art. 38, it does not affect public transport stops and it lasts at most 60 working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"Sont dispensés de l'avis de la Commission les chantiers qui répondent aux conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"a) Entièrement située en dehors de la chaussée;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"b) De 50 m2 maximum;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"3° Ne pas affecter les arrêts des lignes de transports en commun;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1f93f5f984e8e53e403abd40","quote":"4° Durer 60 jours ouvrables maximum."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté."},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c3c60b9aabb1c152eaa64e1c","quote":"§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers."},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-cdbf6df867df7c58decc16e0","quote":"Bouwplaatsen die aan de volgende voorwaarden voldoen zijn"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-cdbf6df867df7c58decc16e0","quote":"vrijgesteld van het advies van de Commissie:"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-cdbf6df867df7c58decc16e0","quote":"4° Max. 60 werkdagen duren."}],"actor":{"text":"The impétrant who applies for a site-execution authorisation; the Commission is the site coordination Commission.","evidenceIds":["e1"]},"action":{"text":"A site that meets all conditions is exempt from the Commission's opinion on its authorisation application.","evidenceIds":["e1","e9","e10"]},"conditions":[{"text":"Footprint entirely outside the carriageway and of at most 50 m².","evidenceIds":["e2","e3"]},{"text":"The requirements of art. 38, § 1, first paragraph, and § 2 are met: a bypass corridor meeting annex 4, title III, where the site interrupts a route for active users, and flaggers on either side of every dangerous point where site machinery or load handling interferes with road users.","evidenceIds":["e4","e7","e8"]},{"text":"Public transport stops are not affected.","evidenceIds":["e5"]}],"timing":[{"text":"Duration at most 60 working days.","evidenceIds":["e6","e11"]}],"quantities":[{"text":"50 m²; 60 working days.","evidenceIds":["e3","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 17 to 21 neighbourhood and art. 20 (p-1f93f5f984e8e53e403abd40).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","When the Commission's opinion is otherwise required is set by the ordinance of 3 May 2018, art. 32 (archived, Dutch text, read for this second opinion): sites wholly or partly on a regional road, on a listed municipal road or in a hyper-coordination zone, unless the Government exempts them; proposition lk-2517d7ce records it. The exemption concerns the opinion, not the authorisation itself. Art. 20 refers only to the first paragraph of art. 38, § 1 (the bypass corridor), not to its third paragraph on diverting traffic.","For Flie: No feature is proposed; the footprint and duration on a site record would let the office see which threshold applies. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-322465fe-a1fd-45b6-9d26-5694cfed15fc (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The municipal roads on which the Commission's opinion is required are listed in annex 2 of the decree (Gazette excerpt pages 20 to 47), which has no readable text layer and was not read; the effect of the opinion on the decision deadlines was not examined.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-e31b338b-abb6-40dc-9500-8c5e75017ef4

- inputSha256: `2c5ed1195011476f28c0d455eb71dd749dc5bc3c220e6d85418143b706ba3c54`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-8d2c1ee0dd387a23467869be (context), brussels-road-works-implementing-decree-2019-04-04/p-1977135873f09a92ec9c79a1 (cited), brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-roadworks-decree-2019-gazette-annexes/p-2d42965c9446107466a07bd7 (context), brussels-roadworks-decree-2019-gazette-annexes/p-6bb9998fec128aa6f4a6cb8a (cited), brussels-roadworks-decree-2019-gazette-annexes/p-88496abff0d920ab7642a225 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e31b338b-abb6-40dc-9500-8c5e75017ef4","kind":"threshold","title":"Brussels road-works decree of 4 April 2019, art. 35: a lane kept permanently free for fire and emergency medical vehicles between the site footprint and the opposite pavement is at least 3 m wide if the footprint is at most 20 m long, 3.5 m up to 50 m and 4 m beyond (except on roads 4 m wide or less); a turning zone of 11 m inner and 15 m outer radius is kept free where emergency vehicles may manoeuvre; the lane edge is at most 10 m from the façades; otherwise the SIAMU's opinion is attached to the authorisation application or start notice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-1977135873f09a92ec9c79a1","quote":"Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation."},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"Er wordt voortdurend een verkeerszone vrijgehouden van ieder"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"of de leidende verzoeker het advies van de DBDMH bij een gecoördi-"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-6bb9998fec128aa6f4a6cb8a","quote":"l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du"}],"actor":{"text":"The impétrant, or the lead impétrant of a coordinated site.","evidenceIds":["e7","e10"]},"action":{"text":"A traffic zone free of any obstacle is permanently kept between the site footprint and the opposite pavement for fire and emergency medical vehicles.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Where the footprint is on or near a place where emergency vehicles may manoeuvre, a turning zone with an inner radius of 11 m and outer radius of 15 m is permanently kept free.","evidenceIds":["e5"]},{"text":"The edge of the traffic zone may not be more than 10 m from the plane of the façades.","evidenceIds":["e6"]}],"exceptions":[{"text":"The minimum widths do not apply on roads 4 m wide or less.","evidenceIds":["e1"]},{"text":"If these requirements cannot be met, the impétrant asks the opinion of the SIAMU (Brussels fire and emergency medical service) and attaches it to its site-execution authorisation application, or to its start notice if the site needs no authorisation.","evidenceIds":["e7","e9","e10"]}],"quantities":[{"text":"Minimum width 3 m (footprint up to 20 m long), 3.5 m (over 20 m up to 50 m), 4 m (over 50 m); turning zone 11 m / 15 m radius; at most 10 m from the façades.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 31 to 38 neighbourhood and art. 35 (p-1977135873f09a92ec9c79a1).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Whether the widths are measured from the fence or from the footprint edge is not stated beyond 'entre l'emprise du chantier et le trottoir opposé'.","For Flie: A site set-up checklist could show these widths for the office or site manager to confirm on site, as the company's own check. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-821864c7-e843-4bc3-9d3b-88acdb845367 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. SIAMU is the Brussels fire and emergency medical service, DBDMH in the Dutch column. The text says the impétrant asks for ('requiert') the SIAMU opinion; obtaining a favourable one is not required by the wording. Flie can only remind the office of these widths; it cannot measure the street and must not present a result as compliance.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-waste-ordinance-2012 p-3b8f94cb458b2d0b28989772 (context by lk-00e2a702-07c1-4a56-97b1-0bf607a01729)

```text
Art. 28. De productie, de inzameling en het vervoer van gevaarlijk afval, alsmede de opslag en verwerking ervan, moet plaatsvinden onder omstandigheden waarbij bescherming van het milieu en de menselijke gezondheid wordt geboden met inachtneming van de bepalingen van artikel 17, met inbegrip van maatregelen ter waarborging van de traceerbaarheid vanaf de productie tot aan de eindbestemming en toezicht op gevaarlijke afvalstoffen ter voldoening aan de vereisten van hoofdstuk 9.
```

### brussels-waste-ordinance-2012 p-2df0c30a37aee0ecbe453c45 (cited by lk-00e2a702-07c1-4a56-97b1-0bf607a01729)

```text
Art. 29.§ 1. Het is verboden om gevaarlijke afvalstoffen te mengen met andere categorieën gevaarlijke afvalstoffen alsook met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
[1 Indien gevaarlijke afvalstoffen in strijd met dit artikel op onrechtmatige wijze gemengd zijn, moet er een scheiding uitgevoerd worden, onverminderd artikel 50, wanneer dat technisch haalbaar is en noodzakelijk om te voldoen aan artikel 17.
Wanneer er geen scheiding vereist is op grond van het tweede lid, moet het gemengd afval verwerkt worden in een faciliteit die beschikt over een vergunning overeenkomstig artikel 37 om dat mengsel te verwerken.]1
§ 2. In afwijking van paragraaf 1, eerste lid, kan toegestaan worden dat er wordt gemengd, op voorwaarde dat :
1° het mengen in overeenstemming met de in de milieuvergunning of aangifte bepaalde voorwaarden gebeurt;
2° de bepalingen van artikel 17 worden nageleefd en de negatieve gevolgen van het afvalbeheer op de menselijke gezondheid en het milieu niet worden vergroot;
3° de handeling in kwestie in overeenstemming is met de beste beschikbare technieken; en
4° het mengen tot doel heeft om de veiligheid van de nuttige toepassing of verwijdering te verbeteren.
----------
(1)<ORD 2021-05-06/01, art. 18, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-7fdf012002002446f5afb84d (context by lk-00e2a702-07c1-4a56-97b1-0bf607a01729)

```text
Art. 30. Bij inzameling, vervoer en tijdelijke opslag worden gevaarlijke afvalstoffen verpakt en voorzien van een etiket in overeenstemming met de geldende gewestelijke, nationale, van de Europese Unie en internationale normen.
```

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te
doen bekomen, te behouden of te doen behouden;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om ten onrechte een sociaal voordeel te bekomen of te doen bekomen, te
behouden of te doen behouden;
3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een
verklaring bedoeld bij het eerste lid, 1°, het nalaten of het weigeren van het afleggen van een verklaring of van
het verstrekken van inlichtingen bedoeld bij het eerste lid, 2°, of met een akte bedoeld bij de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen
behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
Pagina 127 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij
niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal
voordeel te behouden.
[1 § 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken
werden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel
toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd
uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1
----------
(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a, lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### cao-deposit-notice-2026-04-23 p-664e6f1c5e1c55e1c0fab0b9 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide bedienden en bedienden met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199113/CO/2140000.
PARITAIR COMITE VOOR DE TEXTIELNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 25/02/2026, neergelegd op 18/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- PSC voor de textielnijverheid uit het administratief arrondissement Verviers (PSC 120.01)
- PSC voor het vervaardigen van en de handel in zakken in jute of in vervangingsmaterialen (PSC 120.03)
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide arbeiders en arbeiders met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199114/CO/1200000.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- arbeiders van wie de arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een vergoeding, arbeiders aan wiens arbeidsovereenkomst een einde komt door overmacht, arbeiders die ontslagen worden om dringende reden
- onderwerp : Outplacement
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- geldigheidsduur : van 01/01/2026 tot 30/06/2026
- registratienummer : 199115/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
```

### cao-deposit-notice-2026-04-23 p-9320b1da518dc0c7b8915b98 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 195305 van 30/06/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199116/CO/1490200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sociale vrede
- opheffing van overeenkomst nummer 181684 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199117/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding
- opheffing van overeenkomst nummer 181716 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199118/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Tijdskrediet met motief
```

### cao-deposit-notice-2026-04-23 p-a231cf63d9211762fbeb98bd (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- wijziging van overeenkomst nummer 181695 van 26/06/2023
- geldigheidsduur : van 01/07/2025 tot 31/12/2026
- registratienummer : 199119/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding
- opheffing van overeenkomst nummer 181715 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199120/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders die, op het ogenblik waarop de arbeidsonderbreking die voorafging aan hun toestand van invaliditeit een aanvraag nam, werden tewerkgesteld door een werkgever die onder het PC ressorteert
- onderwerp : Toekenning van een vakantiegeld aan sommige invalide arbeiders
- opheffing van overeenkomst nummer 181719 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199121/CO/1240000.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 31/03/2026 en geregistreerd op 15/04/2026.
```

### cao-deposit-notice-2026-04-23 p-3814198bbd8a916ea18cc203 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
- toepassingsgebied :
- Arbeiders en arbeidsters aangegeven in de RSZ-categorie 083 behorende tot het rijdend en niet-rijdend personeel
- onderwerp : Handleiding en minimale voorschriften waaraan een alcohol- en drugsbeleid in de onderneming moet voldoen
- uitvoering van overeenkomst nummer 091788 van 01/04/2009
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199167/CO/1400300.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 30/06/2025, neergelegd op 28/07/2025 en geregistreerd op 15/04/2026.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 196776 van 22/05/2025
- geldigheidsduur : m.i.v. 01/07/2025, voor onbepaalde duur
- registratienummer : 199168/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 01/10/2025, neergelegd op 02/10/2025 en geregistreerd op 15/04/2026.
- onderwerp : Syndicale premie 2025
- uitvoering van overeenkomst nummer 199168 van 30/06/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2025
- registratienummer : 199169/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 02/04/2026 en geregistreerd op 15/04/2026.
```

### pc124-time-credit-cao-binding-2026-09-15 p-03278e7473ef1a459dc11485 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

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
Inhoudstafel van 7 oktober 2026
Numac : 2026202182
2026202182
```

### pc124-time-credit-cao-binding-2026-09-15 p-856723367ca35130e24da9d4 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-time-credit-cao-binding-2026-09-15 p-f2f7df8c9a4c79654a8dfd7b (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief.
```

### pc124-time-credit-cao-binding-2026-09-15 p-6765519db709e65265f43f35 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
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
Tijdskrediet met motief (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199119/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-time-credit-cao-binding-2026-09-15 p-fa9530e0ee3298dba839e8dc (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
```

### pc124-time-credit-cao-binding-2026-09-15 p-329a9af00daf696d667f1e18 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in uitvoering van de collectieve arbeidsovereenkomst nr. 103 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen, gesloten in de Nationale Arbeidsraad op 27 juni 2012.
HOOFDSTUK II. - Recht op voltijds tijdskrediet of halftijdse loopbaanvermindering met motief
```

### pc124-time-credit-cao-binding-2026-09-15 p-6ace070b8041b840114a18cf (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :
- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;
- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-time-credit-cao-binding-2026-09-15 p-811f4d6e6ac2efc2cc081080 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.
Deze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-time-credit-cao-binding-2026-09-15 p-4867c8ee7756d3530dc4f0ba (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-10-07&lg_txt=n&numac_search=2026202182 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-684a2e0a-a34e-43bc-96f9-35140f02993c, lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### social-penal-code-2010 p-a16320018968adeabedc8c48 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 233. Onjuiste of onvolledige verklaringen betreffende de sociale voordelen
```

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### brussels-waste-ordinance-2012 p-c358db3611002261480a0313 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 17. Er moet voor gezorgd worden dat het afvalstoffenbeheer geen gevaar oplevert voor de gezondheid van de mens en geen nadelige gevolgen heeft voor het milieu, met name :
1° zonder risico voor water, lucht, bodem, fauna en flora;
2° zonder geluids- of geurhinder te veroorzaken; en tevens
3° zonder schade te berokkenen aan natuur- en landschapsschoon.
```

### brussels-waste-ordinance-2012 p-fd271a235cb26e82f58a86a8 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 18. § 1. Het is verboden om afvalstoffen achter te laten op een openbare of privéplaats buiten de plaatsen die hiertoe door de bevoegde administratieve overheid voorzien zijn of zonder de bepalingen betreffende het beheer van afvalstoffen na te leven.
§ 2. Onverminderd de toepassing van de ordonnantie van 25 maart 1999, zorgt het Agentschap ambtshalve voor het beheer van achtergelaten afvalstoffen of laat daarvoor zorgen.
```

### brussels-waste-ordinance-2012 p-aca1393f2d7c7b10b479c5bb (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 19. § 1. [2 Overeenkomstig de artikelen 6 en 17 maken de afvalstoffen het voorwerp uit van een voorbereiding voor hergebruik, hoogwaardige recycling of andere behandelingen voor nuttige toepassing.]2
§ 2. Elke producent of houder van afvalstoffen is verplicht zijn afval te sorteren in overeenstemming met de vigerende reglementering.
§ 3. [2 De afvalstoffen worden gescheiden ingezameld indien dit noodzakelijk is om het afvalbeheer conform te stellen met artikelen 6, 17, 21 of 22 en indien het de voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing vergemakkelijkt of verbetert.
Ze worden niet gemengd met andere afvalstoffen of materialen die andere eigenschappen hebben.]2
§ 4. [2 Onder voorbehoud van paragraaf 3 is de gescheiden inzameling verplicht voor :
1° papier ;
2° karton ;
3° metaal ;
4° plastic ;
5° glas ;
6° gevaarlijke huishoudelijke afvalstoffen ;]2
[3 7° bioafval ;]3
[4 8° textiel.]4
§ 5. De Regering bepaalt de regels voor het afvalbeheer en kan de verplichting inzake gescheiden inzameling uitbreiden naar andere categorieën van afvalstoffen.
[1 § 6. [2 ...]2 onverminderd de paragrafen 3 en 4, kunnen de gemeenten, in voorkomend geval, op hun hele grondgebied of op een deel ervan, de producenten of houders van afvalstoffen verplichten om op het terrein waarvan ze eigenaar zijn, of op de weg, gebruik te maken van individuele harde vuilnisbakken waarin de vuilniszakken bestemd voor de ophaling van [2 bioafval]2 en restafval worden geplaatst rekening houdend met de stedenbouwkundige kenmerken van het grondgebied in kwestie en de mogelijkheden van de producenten of houders van afvalstoffen om die harde vuilnisbakken binnen te zetten.
Het Gewestelijk Agentschap voor Netheid bezorgt de bovenvermelde gemeenten een eensluidend advies over hun reglement ter zake. Indien het Gewestelijk Agentschap voor Netheid geen advies uitbrengt binnen dertig dagen, wordt het advies geacht positief te zijn.
Het Gewestelijk Agentschap voor Netheid stelt een standaardmodel van individuele harde vuilnisbak vast.]1
[2 § 7. De Minister tot wiens bevoegdheid het leefmilieu behoort mag afwijkingen van paragraaf 3 toestaan, mits aan ten minste een van de volgende voorwaarden wordt voldaan :
a) het inzamelen van bepaalde soorten afval is niet van invloed op het potentieel ervan om overeenkomstig artikel 6 voorbereiding voor hergebruik, recycling of andere behandelingen voor nuttige toepassing te ondergaan en levert een output van die handelingen op waarvan de kwaliteit vergelijkbaar is met die welke door middel van gescheiden inzameling wordt bereikt ;
b) gescheiden inzameling levert niet de beste milieuresultaten op als de algehele milieueffecten van het beheer van de desbetreffende afvalstromen in aanmerking worden genomen ;
```

### brussels-waste-ordinance-2012 p-5c1a46ecb80cbec6a735a44f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
3° de producten in kaart te brengen die kritieke grondstoffen bevatten om te voorkomen dat die materialen afval worden ;
4° in voorkomend geval en onverminderd de intellectuele-eigendomsrechten, de beschikbaarheid aan te moedigen van losse onderdelen, handleidingen, technische informatie of andere instrumenten, apparatuur of software die de reparatie en het hergebruik van producten mogelijk maken, zonder afbreuk te doen aan de kwaliteit en veiligheid ervan ;
5° de afvalproductie te verminderen in processen in verband met de industriële productie, de winning van mineralen, de verwerkende industrie en bouw- en sloopwerkzaamheden, rekening houdend met de beste beschikbare technieken ;
6° de productie van levensmiddelenafval in de primaire productie, de verwerking en de industrie, in de detailhandel en de overige distributie van levensmiddelen, in restaurants, catering en huishoudens te verminderen als bijdrage aan de doelstelling van de Verenigde Naties inzake duurzame ontwikkeling om tegen 2030 de hoeveelheid levensmiddelenafval per hoofd van de bevolking wereldwijd op het niveau van de detailhandel en de consument te halveren en het levensmiddelenverlies in de gehele productie- en toeleveringsketen terug te dringen ;
7° voedselschenkingen en andere herverdeling voor menselijke consumptie aan te moedigen, waarbij het menselijk gebruik voorrang heeft op diervoeding en herverwerking tot niet voor de voeding bestemde producten ;
8° de productie van afvalstoffen te verminderen, met name afvalstoffen die niet geschikt zijn voor voorbereiding voor hergebruik of recycling ;
9° vast te stellen welke producten de belangrijkste bronnen van zwerfafval vormen, met name in het natuurlijke en mariene milieu, en nemen passende maatregelen om zwerfafval van die producten te voorkomen en te verminderen. Wanneer deze verplichting uitgevoerd wordt door middel van marktbeperkingen, moeten deze beperkingen evenredig en niet-discriminerend zijn ;
10° ernaar te streven de productie van zwerfvuil in zee een halt toe te roepen als bijdrage aan de doelstelling van de Verenigde Naties inzake duurzame ontwikkeling om mariene verontreiniging van elke soort te voorkomen en aanzienlijk te verminderen ;
11° voorlichtingscampagnes te ontwikkelen en te steunen om de bewustwording inzake afvalpreventie en zwerfafval te bevorderen ;
12° de uitvoering van de afvalpreventiemaatregelen te monitoren en te evalueren door gebruik te maken van passende kwalitatieve en kwantitatieve indicatoren en doelstellingen, met name voor de hoeveelheid afval die wordt geproduceerd ;
13° de uitvoering van de maatregelen ter preventie van levensmiddelenafval te monitoren en te evalueren door de hoeveelheden levensmiddelenafval te meten.]1
----------
(1)<ORD 2021-05-06/01, art. 10, 008; Inwerkingtreding : 22-05-2021>
Afdeling 2. - Bepalingen betreffende het beheer
Onderafdeling 1. - Algemene bepalingen betreffende het beheer
```

### brussels-waste-ordinance-2012 p-cb346d00e59f519d6c0ea120 (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 47. § 1. In overeenstemming met de bepalingen van hoofdstuk II van de ordonnantie van 25 maart 1999, worden aan passende periodieke inspecties onderworpen :
1° de producenten van gevaarlijke afvalstoffen en hun inrichtingen;
2° de personen die afvalverwerkingsactiviteiten verrichten en hun inrichtingen;
3° de inzamelaars en hun inrichtingen;
4° de vervoerders en hun inrichtingen;
5° de handelaars en hun inrichtingen;
6° de makelaars en hun inrichtingen;
7° de inrichtingen of de personen die de Regering aanduidt.
§ 2. - De inspecties betreffende inzamelings- en vervoershandelingen hebben met name betrekking op de oorsprong, de aard, de samenstelling, de hoeveelheid en de bestemming van de ingezamelde en vervoerde afvalstoffen.
Afdeling 3. - Strafrechtelijke sancties
```

### brussels-waste-ordinance-2012 p-fd0784c097c61df916454ce6 (cited by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 48.Wordt gestraft [1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die afvalstoffen achterlaat, in overtreding van artikel 18, § 1.
----------
(1)<ORD 2014-05-08/54, art. 142, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
```

### brussels-waste-ordinance-2012 p-d371caaf54272236c597901f (context by lk-a4126cc8-1428-492d-b00c-1b809be83e19)

```text
Art. 49.Wordt gestraft[1 met de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
1° de afvalstoffen niet beheert in overeenstemming met de artikelen 17, 19 en 20 en hun uitvoeringsmaatregelen;
2° niet zelf overgaat tot de verwerking van de afvalstoffen of niet laat overgaan tot de verwerking van de afvalstoffen door een handelaar, een installatie of een onderneming die afvalverwerkingshandelingen verricht of door een persoon die afvalstoffen inzamelt, in overeenstemming met artikel 23, § 1;
3° de ingezamelde en vervoerde afvalstoffen niet aflevert in overeenstemming met artikel 23, § 2;
4° afgewerkte olie inzamelt, laat inzamelen, verwerkt of laat verwerken op een manier die indruist tegen artikel 33 en zijn uitvoeringsmaatregelen;
5° overgaat tot een illegale overbrenging van afvalstoffen in de zin van artikel 2, § 35, van Verordening (EG) nr. 1013/2006, buiten de hypothese zoals bedoeld in artikel 51, 2° ;
6° [2 de bepalingen van de door de Regering in uitvoering van de artikelen [3 9/1,]3 16, § 1 en § 3, 21, § 2 en § 4, 22, 26, 26/1, 27, 32, 34, 35 en 56, § 1, tweede lid goedgekeurde besluiten overtreedt ;]2
7° [1 ...]1
8° [1 ...]1
[2 9° niet voldoet aan de vereisten van het artikel 9, § 5.]2
[1 Het minimumbedrag van de geldboete wordt verdubbeld ingeval de afvalstoffen gevaarlijke afvalstoffen zijn.]1
----------
(1)<ORD 2014-05-08/54, art. 143, 003; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2021-05-06/01, art. 26, 008; Inwerkingtreding : 22-05-2021>
(3)<ORD 2025-02-13/04, art. 43, 011; Inwerkingtreding : 18-02-2025>
```

### fps-employment-posting-sheet-pc124-fr p-cf0392686f3f69cf4a84a08d (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 5. Le supplément de salaire pour heures supplémentaires est dû lorsque le temps de travail
dépasse soit 10 heures par jour soit 1 752 heures sur la période définie à l'article 4, § 2.
2.2.8.3 Supplément de salaire
```

### fps-employment-posting-sheet-pc124-fr p-32a0d5a30f5087becd450d16 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les
prestations effectuées avant 7 heures le matin et après 19 heures le soir.
Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le
soir et avant 6 heures le matin. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l'alinéa précédent.
2.2.8.4 Indemnité de repas
Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)
```

### fps-employment-posting-sheet-pc124-fr p-35fa68168764e509ddb298c8 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 11. Une indemnité de repas d'un montant de 6,00 EUR est accordée lorsque le temps de travail
cumulé au temps de disponibilité dépasse 9 heures par jour, non compris les temps de repos.
Une indemnité complémentaire de repas d'un montant de 3,25 EUR est accordée lorsque le temps de
travail cumulé au temps de disponibilité dépasse 11 heures par jour
2.2.8.4.1 Dispositions finales
```

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### fps-employment-posting-sheet-pc124-en p-fa9b2c03d4f202f9baf36b5f (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the
availability time exceeds 9 hours, rest periods not included.
An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the
availability time exceeds 11 hours.
2.2.8.5 Final dispositions
Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period
JC 124 22
Latest modification: 13/10/2026
2.2.9 Supplement for work within the confines of petrochemical companies in
operation
CLA of 10 May 1990 (25432) (R.D.04/12/1990 – B.OG.29/01/1991)
amended by the CLA of 25 October 2001 (59961) (R.D.22/03/2006 - B.O.G.25/04/2006)
```

### fps-employment-posting-sheet-pc124-en p-e2eec1abb943ba98d0b5dc51 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 2. Is amended by CLA 59961
indexed wage supplement 0.8060 EUR ( 10/ 2026)
2.2.9.1 Working conditions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-df281f6ba77501ca2b2c453b (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 9. De werkgever moet, elke maand, een Article 9. L'employeur est, chaque mois, tenu de
prestatiestaat aan elke werknemer afleveren die, délivrer un état des prestations à chaque travailleur
voor elke dag van deze maand en in totaal voor reprenant, pour chaque jour de ce mois et au total
aile dagen van deze maand, de volgende pour l'ensemble des jours de ce mois, les éléments
elementen bevat: suivants:
het aantal effectieve gepresteerde uren; le nombre d'heures effectivement prestées;
het aantal uren beschikbaarheidtijd; le nombre d'heures de disponibilité;
het aantal uren die recht geven op een toeslag; le nombre d'heures donnant droit à sursalaire;
het aantal uren in te halen. le nombre d'heures à récupérer.
Hoofdstuk 5 - Loontoeslag Chapitre 5 - Supplément de salaire
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-7dc921eff98d1273d6002fc6 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 10. Een loontoeslag van 10 % berekend op Article 10. Un supplément de salaire égal à 10 %
het baremieke uurloon wordt toegekend voor de du taux horaire barémique est accordé pour les
arbeidsprestaties verricht voor 7 uur 's morgens en prestations effectuées avant 7 heures le matin et
na 19 uur's avonds. après 19 heures le soir.
Een loontoeslag van 25 % wordt toegekend voor Un supplément de salaire égal à 25 % est accordé
de prestaties verricht na 22 uur 's avonds en voor pour les prestations effectuées après 22 heures le
6 uur 's morgens. Deze toeslag is niet soir et avant 6 heures le matin. Ce supplément ne
cumuleerbaar met de loonstoeslag zoals voorzien peut être cumulé avec le supplément de salaire
in de vorige lid. visé à l'alinéa précédant.
Hoofdstuk 6 - Maaltijdvergoeding Chapitre 6 - Indemnité de repas
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4b47f5b037d39ffd79706ea4 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 11. Een maaltijdvergoeding van Eur 5,5 Article 11. Une indemnité de repas d'un montant
wordt uitbetaald telkens de arbeidstijd de Eur 5,5 est accordée lorsque le temps de travail
gecumuleerd met de beschikbaarheidtijd de 9 uur cumulé au temps de disponibilité dépasse 9
overschrijdt, rusttijden niet inbegrepen. heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van Eur 2,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd gecumuleerd montant de Eur 2,75 est accordée lorsque le temps
met de beschikbaarheidtijd de 11 uren overschrijdt. de travail cumulé au temps de disponibilité
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
dépasse 11 heures par jour.
Hoofdstuk 7 - Maatregelen inzake Chapitre 7 - Mesures en matière de
opleiding en veiligheid formation et sécurité
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4d730d0e1f06e8184c319173 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 12. In het Fonds voor Vakopleiding wordt in Article 12. Un groupe de travail est institué au sein
de schoot van de sectie "algemene aanneming" du Fonds de Formation professionnelle de la
een werkgroep opgericht. Construction au sein de la section "entreprise
générale".
Deze werkgroep, waarvan de samenstelling en de
Ce groupe de travail, dont la composition et les
werkingsmodaliteiten vastgesteld worden door de
modalités de fonctionnement sont définies par le
Raad van Bestuur van het Fonds voor
Conseil d'administration du Fonds de Formation
vakopleiding, heeft in het bijzonder volgende
professionnelle de la Construction, a notamment
opdrachten:
pour tâches :
opstelling van een opleidingsprogramma;
l'établissement d'un programme de formation ;
opstelling van een specifieke
l'établissement d'une formation spécifique à la
veiligheidsopleiding (NAVB);
sécurité (avec le concours du CNAC) ;
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-5fcc4da260a6cd6853dee24f (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 16. Bestaande akkoorden gesloten op net Article 16. Les accords d'entreprise existants qui
niveau van de ondernemingen die globaal ten comportent au moins globalement des dispositions
minste gelijkwaardige bepalingen bevatten als équivalentes à celles de la présente convention
deze geregeld door deze overeenkomst, worden collective de travail ne sont pas modifiés par la
door deze overeenkomst niet gewijzigd. De présente convention. La durée de validité de ces
geldigheidsduur van deze overeenkomsten kan accords d'entreprise peut être prolongée pendant
verlengd worden tijdens de geldigheidsduur zoals la période de validité définie à l'article 17.
bepaald in artikel 17.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-74bd948084b565bc505d5fc7 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 17. Deze collectieve arbeidsovereenkomst Article 17. La présente convention est conclue
wordt gesloten voor een onbepaalde tijd. Zij treedt pour une durée indéterminée. Elle entre en vigueur
in werking op 1 juli 2006. Zij kan worden opgezegd le 1 e r juillet 2006. Elle peut être dénoncée par
door één der partijen met een opzegtermijn van chacune des parties moyennant un préavis de six
zes maanden betekend bij een ter post mois notifié par lettre recommandée à la poste
aangetekende brief gericht aan de Voorzitter van adressée au Président de la Commission paritaire
het Paritair Comité voor het Bouwbedrijf. de la construction.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-62b69b07b8d14c2f459bd7fd (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 18. Het Paritair comité voor het bouwbedrijf Article. 18. La Commission paritaire de la
zal de toepassing van deze collectieve construction effectuera une évaluation de
arbeidsovereenkomst evalueren op aanvraag van l'application de cette convention collective de
de meeste gerede partij. travail à la demande de la partie la plus diligente.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-acd2d8cfc34886f554f16d85 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22juni2006 CCT du 22 juin 2006
uitwerking van nieuwe mise en œuvre de nouveaux
arbeidsregelingen voor bepaalde régimes de travail dans certaines
ondernemingen die ressorteren entreprises ressortissant à la
onder het paritair comité voor het commission paritaire de la
bouwbedrijf construction
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-b86bbe7b0ce133f95547b41a (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, Article 1 e r . La présente convention collective de
is van toepassing op: travail est applicable :
1° de arbeiders en arbeidsters tewerkgesteld door 1° aux ouvriers et ouvrières occupés dans les
de ondernemingen die stortklaar béton produceren entreprises qui produisent et/ou fournissent du
en/of leveren; béton prêt à l'emploi;
2° de werkgevers die de arbeiders en arbeidsters 2° aux employeurs qui occupent des ouvriers et
bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-7992372b030b85a5940e165f (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une
dezelfde geldigheidsduur en dezelfde durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve identiques à la convention collective de travail
arbeidsovereenl<omst die zij wijzigt. qu'elle modifie.
ln afwijl<ing op het vorige lid treedt artil<el4 van Par dérogation à l'alinéa précédent, l'article 4
deze collectieve arbeidsovereenl<omst in de cette convention collective de travail entre
werl<ing op 1 april2027. en vigueur le 1er avril 2027.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 CCT - Nouveaux régimes de travail centrales à béton - 2
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-cccc1acf11550cebf4167fb7 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke Art. 10. Un supplément de salaire égal à 10 p.c. du taux horaire
uurloon wordt toegekend voor de arbeidsprestaties verricht voor 7 uur barémique est accordé pour les prestations effectuées avant 7 heures le
’s morgens en na 19 uur ’s avonds. matin et après 19 heures le soir.
Een loontoeslag van 25 pct. wordt toegekend voor de prestaties Un supplément de salaire égal à 25 p.c. est accordé pour les
verricht na 22 uur ’s avonds en voor 6 uur ’s morgens. Deze toeslag is prestations effectuées après 22 heures le soir et avant 6 heures le matin.
niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l’alinéa précédant.
HOOFDSTUK VI. — Maaltijdvergoeding CHAPITRE VI. — Indemnité de repas
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6780e0cfdd15b51e9c38671c (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald Art. 11. Une indemnité de repas d’un montant de 5,5 EUR est
telkens de arbeidstijd gecumuleerd met de beschikbaarheidstijd de 9 accordée lorsque le temps de travail cumulé au temps de disponibilité
uur overschrijdt, rusttijden niet inbegrepen. dépasse 9 heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald, Une indemnité complémentaire de repas d’un montant de 2,75 EUR
indien de arbeidstijd gecumuleerd met de beschikbaarheidtijd de est accordée lorsque le temps de travail cumulé au temps de
11 uren overschrijdt. disponibilité dépasse 11 heures par jour.
HOOFDSTUK VII. — Maatregelen inzake opleiding en veiligheid CHAPITRE VII. — Mesures en matière de formation et sécurité
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6b426d513abefead95579bc7 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 12. In het ″Fonds voor vakopleiding″ wordt in de schoot van de Art. 12. Un groupe de travail est institué au sein du ″Fonds de
sectie ″algemene aanneming″ een werkgroep opgericht. formation professionnelle de la construction″ au sein de la section
″entreprise générale″.
Deze werkgroep, waarvan de samenstelling en de werkingsmodali- Ce groupe de travail, dont la composition et les modalités de
teiten vastgesteld worden door de raad van bestuur van het ″Fonds fonctionnement sont définies par le conseil d’administration du ″Fonds
voor vakopleiding″, heeft in het bijzonder volgende opdrachten : de formation professionnelle de la construction″, a notamment pour
tâches :
- opstelling van een opleidingsprogramma; - l’établissement d’un programme de formation;
- opstelling van een specifieke veiligheidsopleiding (NAVB); - l’établissement d’une formation spécifique à la sécurité (avec le
concours du CNAC);
- instelling van een bekwaamheidsattest. - l’instauration d’une attestation de compétence.
BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE 35499
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### cao-deposit-notice-2026-04-23 p-4bb5229775520e720cd4d5be (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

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
Inhoudstafel van 23 april 2026
Numac : 2026201144
2026201144
```

### cao-deposit-notice-2026-04-23 p-aba2670475c88fdb75e3ad84 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR COMITE VOOR DE TEXTIELVERZORGING
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 02/03/2026 en geregistreerd op 19/03/2026.
- onderwerp : Akkoord van sociale vrede 2025-2026
- verlenging van overeenkomst nummer 193068 van 12/03/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198672/CO/1100000.
PARITAIR COMITE VOOR DE BANKEN
Collectieve arbeidsovereenkomst gesloten op 02/02/2026, neergelegd op 11/02/2026 en geregistreerd op 19/03/2026.
- onderwerp : cao voor de periode 2025-2026
- wijziging van overeenkomst nummer 028280 van 21/06/1991
- wijziging van overeenkomst nummer 144655 van 05/02/2018
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198673/CO/3100000.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 21/01/2026, neergelegd op 04/02/2026 en geregistreerd op 19/03/2026.
- toepassingsgebied :
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (cited by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### cao-deposit-notice-2026-04-23 p-304f2149250b39257009546a (context by lk-c04b75c5-817c-4236-9627-4ad593b13db5)

```text
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199093/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vorming van de syndicale mandatarissen
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199094/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Arbeidsduur en arbeidsregelingen
- wijziging van overeenkomst nummer 094391 van 15/06/2009
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199095/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vervoer tussen woonplaats en werkplaats
- wijziging van overeenkomst nummer 186595 van 13/02/2024
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199096/CO/3330000.
PARITAIR COMITE VOOR DE BEDIENDEN VAN HET KLEDING- EN CONFECTIEBEDRIJF
```

### programme-act-2006-limosa p-2159f3f146b0c28f2c04c647 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
noemde wet van 24 februari 2003. Indien de melding is gedaan per fax loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax
of per brief, levert het Rijksinstituut voor de sociale verzekeringen der ou par courrier l’Institut national d’assurances sociales pour tra­
zelfstandigen een ontvangstmelding per fax of per brief overeenkom­ vailleurs indépendants délivre un accusé de réception par fax ou par
stig een model dat hij vaststelt. courrier suivant un modèle qu’il établit.
De Koning bepaalt binnen welke termijn een voorafgaande melding Le Roi détermine le délai dans lequel une déclaration préalable peut
kan worden geannuleerd. être annulée.
Indien de detachering langer duurt dan de initieel voorziene duur, Lorsque le détachement se prolonge au-delà de la durée initialement
moet de aangever voorafgaand aan het einde van de initieel voorziene prévue, le déclarant doit procéder à une nouvelle déclaration préala­
duur van de detachering, een nieuwe melding doen. blement à la ﬁn de la durée du détachement initialement prévue.
```

### programme-act-2006-limosa p-f9b218d85d3bef356956d4aa (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de vooraf­ Art. 154. Le Roi détermine les groupes de données qui doivent
gaande melding zoals bedoeld in artikel 150 moeten worden opgeno­ ﬁgurer dans la déclaration préalable visée à l’article 153.
men.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen L’Institut national d’assurances sociales pour travailleurs indépen­
bepaalt de inhoud van deze groepen gegevens. dants déﬁnit le contenu de ces groupes de données.
Onderafdeling 2. — Verplichtingen Sous-Section 2. — Obligation des utilisateurs
van de eindgebruikers of opdrachtgevers ﬁnaux ou des commanditaires
```

### programme-act-2006-limosa p-b29e4661e4f48b2036c5797f (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld Art. 155. Toute personne auprès de laquelle ou pour laquelle sont
in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaam­ occupés, directement ou en sous-traitance, des personnes visés à
heden verricht worden, moet via elektronische weg, voorafgaand aan l’article 137, 8° et 10°, doit communiquer par voie électronique,
het begin van de tewerkstelling van deze personen, de identiteitsgege­ préalablement au début de l’occupation de ces personnes, les données
vens van deze personen die niet in de mogelijkheid zijn het ontvangst­ d’identiﬁcation des personnes qui ne sont pas en mesure de présenter
bewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit l’accusé de réception délivré conformément à l’article 153, alinéa 4, du
hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale présent chapitre, à l’Institut national d’assurances sociales pour tra­
verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door vailleurs indépendants, selon le cas, suivant les modalités déterminées
de Koning. par le Roi.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt Dès que la déclaration visée à l’alinéa précédent est effectuée, le
de aangever een ontvangstbewijs overeenkomstig artikel 3 van de déclarant reçoit un accusé de réception conformément à l’article 3 de la
voornoemde wet van 24 februari 2003. loi précitée du 24 février 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die Le Roi détermine les modalités et les groupes de données qui doivent
moeten voorkomen in deze melding. ﬁgurer dans cette déclaration.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen L’Institut national d’assurances sociales pour travailleurs indépen­
bepaalt de inhoud van deze groepen gegevens. dants déﬁnit le contenu de ces groupes de données.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze Le Roi peut désigner les personnes dispensées de cette obligation.
verplichting.
Afdeling 4. — Toezicht en sancties Section 4. — Surveillance et sanctions
```

### chamber-doc-51-2773-031 p-00b745dbc5849859972bcd88 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
voie électronique, ils peuvent l’adresser, par fax ou par via elektronische weg te doen, mogen zij deze zenden
courrier, à l’Institut national d’assurances sociales pour per fax of per brief aan het Rijksinstituut voor de sociale
travailleurs indépendants, selon les modalités fixées par verzekeringen der zelfstandigen volgens de modalitei-
cette institution. ten bepaald door deze instelling.
Dès que la déclaration visée aux alinéas précédents Zodra de melding bedoeld in de vorige leden is uitge-
est effectuée, le déclarant reçoit un accusé de réception voerd, ontvangt de aangever een ontvangstbewijs over-
conformément à l’article 3 de la loi précitée du 24 février eenkomstig artikel 3 van voornoemde wet van 24 fe-
2003. Lorsque la déclaration a été faite par fax ou par bruari 2003. Indien de melding is gedaan per fax of per
courrier l’Institut national d’assurances sociales pour tra- brief, levert het Rijksinstituut voor de sociale verzekerin-
vailleurs indépendants délivre un accusé de réception gen der zelfstandigen een ontvangstmelding per fax of
par fax ou par courrier suivant un modèle qu’il établit. per brief overeenkomstig een model dat hij vaststelt.
Le Roi détermine le délai dans lequel une déclaration De Koning bepaalt binnen welke termijn een vooraf-
préalable peut être annulée. gaande melding kan worden geannuleerd.
Lorsque le détachement se prolonge au-delà de la Indien de detachering langer duurt dan de initieel voor-
durée initialement prévue, le déclarant doit procéder à ziene duur, moet de aangever voorafgaand aan het einde
une nouvelle déclaration préalablement à la fin de la van de initieel voorziene duur van de detachering, een
durée du détachement initialement prévue. nieuwe melding doen.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER ·5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
66 DOC 51 2773/031
```

### chamber-doc-51-2773-031 p-fa638ff53bf450cf03c10c1a (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154 Art. 154
Le Roi détermine les groupes de données qui doivent De Koning bepaalt de groepen gegevens die in de
figurer dans la déclaration préalable visée à l’article 153. voorafgaande melding zoals bedoeld in artikel 150 moe-
ten worden opgenomen.
L’Institut national d’assurances sociales pour tra- Het Rijksinstituut voor de sociale verzekeringen der
vailleurs indépendants définit le contenu de ces grou- zelfstandigen bepaalt de inhoud van deze groepen ge-
pes de données. gevens.
Sous-Section 2 Onderafdeling 2
Obligation des utilisateurs finaux ou des Verplichtingen van de eindgebruikers of
commanditaires opdrachtgevers
```

### chamber-doc-51-2773-031 p-0b8418d82daa905ef8687b7c (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155 Art. 155
Toute personne auprès de laquelle ou pour laquelle Iedere persoon bij wie of voor wie door personen be-
sont occupés, directement ou en sous-traitance, des per- doeld in artikel 137, 8° en 10° rechtstreeks of via onder-
sonnes visés à l’article 137, 8° et 10°, doit communiquer aanneming werkzaamheden verricht worden, moet via
par voie électronique, préalablement au début de l’oc- elektronische weg, voorafgaand aan het begin van de
cupation de ces personnes, les données d’identification tewerkstelling van deze personen, de identiteitsgegevens
des personnes qui ne sont pas en mesure de présenter van deze personen die niet in de mogelijkheid zijn het
l’accusé de réception délivré conformément à l’arti- ontvangstbewijs afgeleverd overeenkomstig artikel 153,
cle 153, alinéa 4, du présent chapitre, à l’Institut natio- vierde lid, van dit hoofdstuk, voor te leggen, melden aan
nal d’assurances sociales pour travailleurs indépendants, het Rijksinstituut voor de sociale verzekeringen der zelf-
selon le cas, suivant les modalités déterminées par le standigen, volgens de modaliteiten bepaald door de
Roi. Koning.
Dès que la déclaration visée à l’alinéa précédent est Zodra de melding bedoeld in het vorige lid is uitge-
effectuée, le déclarant reçoit un accusé de réception voerd, ontvangt de aangever een ontvangstbewijs over-
conformément à l’article 3 de la loi précitée du 24 février eenkomstig artikel 3 van de voornoemde wet van 24 fe-
2003. bruari 2003.
Le Roi détermine les modalités et les groupes de don- De Koning bepaalt de modaliteiten en de groepen
nées qui doivent figurer dans cette déclaration. gegevens die moeten voorkomen in deze melding.
L’Institut national d’assurances sociales pour tra- Het Rijksinstituut voor de sociale verzekeringen der
vailleurs indépendants définit le contenu de ces grou- zelfstandigen bepaalt de inhoud van deze groepen ge-
```

### chamber-doc-51-2773-001 p-48dd3434da539d5818f83ad1 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
dans l’incapacité de faire cette déclaration par voie électroni- heid verkeren om deze melding via elektronische weg te doen,
que, ils peuvent l’adresser, par fax ou par courrier, à l’institut mogen zij deze zenden per fax of per brief aan het Rijksinstituut
national d’assurances sociales pour travailleurs indépendants, voor de Sociale Verzekeringen der Zelfstandigen volgens de
selon les modalités fixées par cette institution. modaliteiten bepaald door deze instelling.
Dès que la déclaration visée aux alinéas précédents est Zodra de melding bedoeld in de vorige leden is uitgevoerd,
effectuée, le déclarant reçoit un accusé de réception confor- ontvangt de aangever een ontvangstbewijs overeenkomstig
mément à l’article 3 de la loi précitée du 24 février 2003. Lors- artikel 3 van voornoemde wet van 24 februari 2003. Indien de
que la déclaration a été faite par fax ou par courrier l’institut melding is gedaan per fax of per brief, levert het Rijksinstituut
national d’assurances sociales pour travailleurs indépendants voor de Sociale Verzekeringen der Zelfstandigen een ont-
délivre un accusé de réception par fax ou par courrier suivant vangstmelding per fax of per brief overeenkomstig een model
un modèle qu’il établit. dat hij vaststelt.
Le Roi détermine le délai dans lequel une déclaration préa- De Koning bepaalt binnen welke termijn een voorafgaande
lable peut être annulée. melding kan worden geannuleerd.
Lorsque le détachement se prolonge au-delà de la durée Indien de detachering langer duurt dan de initieel voor-
initialement prévue, le déclarant doit procéder à une nouvelle ziene duur, moet de aangever voorafgaand aan het einde van
déclaration préalablement à la fin de la durée du détache- de initieel voorziene duur van de detachering, een nieuwe
ment initialement prévue. melding doen.
```

### chamber-doc-51-2773-001 p-3a4f9dcadc0db56e3383d5cd (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153 Art. 153
Le Roi détermine les groupes de données qui doivent figu- De Koning bepaalt de groepen gegevens die in de vooraf-
rer dans la déclaration préalable visée à l’article 152. gaande melding zoals bedoeld in artikel 152 moeten worden
opgenomen.
L’institut national d’assurances sociales pour travailleurs Het Rijksinstituut voor de Sociale Verzekeringen der Zelf-
indépendants définit le contenu de ces groupes de données. standigen bepaalt de inhoud van deze groepen gegevens.
Sous-Section 2 Onderafdeling 2
Obligation des utilisateurs finaux ou des commanditaires Verplichtingen van de eindgebruikers of opdrachtgevers
```

### chamber-doc-51-2773-001 p-80ca61235d00936aebe71486 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154 Art. 154
Toute personne auprès de laquelle ou pour laquelle sont Iedere persoon bij wie of voor wie door personen bedoeld
occupés, directement ou en sous-traitance, des personnes in artikel 136, 8° en 10°, rechtstreeks of via onderaanneming
visés à l’article 136, 8°, et 10°, doit communiquer par voie werkzaamheden verricht worden, moet via elektronische weg,
électronique, préalablement au début de l’occupation de ces voorafgaand aan het begin van de tewerkstelling van deze
personnes, les données d’identification des personnes qui ne personen, de identiteitsgegevens van deze personen die niet
sont pas en mesure de présenter l’accusé de réception déli- in de mogelijkheid zijn het ontvangstbewijs afgeleverd over-
vré conformément à l’article 152, alinéa 4, de la présente loi, eenkomstig artikel 152, vierde lid, van deze wet, voor te leg-
à l’Institut national d’assurances sociales pour travailleurs in- gen, melden aan het Rijksinstituut voor de Sociale Verzeke-
dépendants, selon le cas, suivant les modalités déterminées ringen der Zelfstandigen, volgens de modaliteiten bepaald
par le Roi. door de Koning.
Dès que la déclaration visée à l’alinéa précédent est effec- Zodra de melding bedoeld in het vorige lid is uitgevoerd,
tuée, le déclarant reçoit un accusé de réception conformé- ontvangt de aangever een ontvangstbewijs overeenkomstig
ment à l’article 3 de la loi précitée du 24 février 2003. artikel 3 van de voornoemde wet van 24 februari 2003.
Le Roi détermine les modalités et les groupes de données De Koning bepaalt de modaliteiten en de groepen gege-
qui doivent figurer dans cette déclaration. vens die moeten voorkomen in deze melding.
L’institut national d’assurances sociales pour travailleurs Het Rijksinstituut voor de Sociale Verzekeringen der Zelf-
indépendants définit le contenu de ces groupes de données. standigen bepaalt de inhoud van deze groepen gegevens.
CHAMBRE · 5e SESSION DE LA 51e LÉGISLATURE KAMER · 5e ZITTING VAN DE 51e ZITTINGSPERIODE
2006 2007
```

### programme-act-2006-12-27 p-5cd2c7ed933a83293abf43f9 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische herori�ntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### programme-act-2006-12-27 p-ca518fe6d3fe75bc20083a8f (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 150. Artikel 1bis, � 1, 5�, van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten, vervangen bij de wet van 23 maart 1994 en gewijzigd bij de wetten van 23 maart 1999, 24 december 1999, 26 juni 2000 en 24 januari 2003, word aangevuld met de volgende leden :
" D), a) van 1.875 tot 6.250 euro, aan de werkgever, zijn aangestelden of lasthebbers die zich niet schikken naar de bepalingen voorgeschreven door het hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan;
b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van (artikel 141 van de programmawet (I) van 27 december 2006) ". <Erratum, zie B.St. 23-02-2007, p. 8822>
```

### programme-act-2006-12-27 p-1d6f824867549719ff8a485a (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 151. In artikel 11, tweede lid van voornoemde wet van 30 juni 1971, gewijzigd bij de wetten van 10 april 1973, 4 augustus 1978, het koninklijk besluit nr. 5 van 23 oktober 1978, en de wetten van 2 juli 1981, 24 juli 1987, 30 december 1988, 22 december 1989, 20 juli 1991, 5 augustus 1992, 1 juni 1993, 23 maart 1994, 30 maart 1994, 23 maart 1999, 26 maart 1999, 26 juni 2000 en 24 januari 2003, worden de woorden " en C, a) en b) " vervangen door de woorden " en C, a) en b) en D, a) en b) ".
```

### programme-act-2006-12-27 p-2abb0c90b0716c1e7bff40cc (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153.Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 6, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-e2aa1f2b9222527f22a4189e (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 7, 017; Inwerkingtreding : 01-07-2013>
Afdeling 4. - Toezicht en sancties.
```

### programme-act-2006-12-27-fr p-66040b870d2528b9e7f3a96c (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153.Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
[1 ...]1
Lorsque l'indépendant détaché ou son mandataire [1 ...]1 sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
----------
(1)<L 2013-11-11/03, art. 6, 017; En vigueur : 01-07-2013>
```

### programme-act-2006-12-27-fr p-1eba9e25b0d7492a5e48327f (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-section 2. - Obligation des utilisateurs finaux ou des commanditaires.
```

### programme-act-2006-12-27-fr p-30f0acd0e796f2dc578587f8 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155.Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° [1 ...]1, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
----------
(1)<L 2013-11-11/03, art. 7, 017; En vigueur : 01-07-2013>
Section 4. - Surveillance et sanctions.
```

### programme-act-2006-12-27-fr p-27086c3e6593362fe491d485 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 152. Dans l'article 13ter de la loi précitée du 30 juin 1971, inséré par la loi-programme du 27 décembre 2005, les mots " - 1erbis, 5°, D, a et b " sont insérés entre les mots " - 1erbis, 5°, C " et " 1erbis, 6°, a, b, c, d, e et f ".
Section 3. - Déclaration préalable pour les indépendants détachés.
Sous-section 1re. - La déclaration préalable.
```

### programme-act-2006-errata-2007-01-24 p-bdc375151c6f638f92b8fbf7 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Inhoudstafel van 24 januari 2007
Numac : 2007200103
2007200103
```

### programme-act-2006-errata-2007-01-24 p-575126d7f544f5e1a28e9512 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I). - Errata
In het Belgisch Staatsblad van 28 december 2006, derde editie, nr. 424 :
- bladzijde 75180 : in de tekst van artikel 13 « CO2 » lezen in plaats van « CO2 »;
- bladzijde 75183 : in de tekst van artikel 29, « 2751 » lezen in plaats van « 2751 » en in de tekst van artikel 30, « 2753 » in plaats van « 2753 »;
- bladzijde 75184 : in de Nederlandse tekst van artikel 38 « 456 » lezen in plaats van « 452 »;
- bladzijde 75261 : in de Nederlandse tekst « Châteauneuf-de-Grasse » lezen in plaats van « Châteauneuf-de-Grase »;
- bladzijde 75262 : in de nota gevoegd bij voornoemde wet, in de lijst van Stukken van de Senaat, lezen
« Nr. 8 : Amendementen.
Nr. 9 : Beslissing om niet te amenderen. »
in plaats van
« Nr. 8 : Beslissing om niet te amenderen. ».
```

### programme-act-2006-errata-2007-01-24 p-300fda9a03ec02fdad424af4 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2007-01-24&lg_txt=n&numac_search=2007200103 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 januari 2007
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### programme-act-2006-errata-2007-02-23 p-ae1fa2e3880cc7a01efff1a3 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Inhoudstafel van 23 februari 2007
Numac : 2007022162
2007022162
```

### programme-act-2006-errata-2007-02-23 p-d71b81a2ff823b8119252b89 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (1). - Errata
In het Belgisch Staatsblad van 28 december 2006, derde editie, nr.424 :
- bladzijde 75204 : in de tekst van artikel 150 « artikel 141 van de programmawet (1) 27 december 2006 » lezen in plaats van « artikel 138 van de programmawet (1) van 27 december 2007 ».
```

### programme-act-2006-errata-2007-02-23 p-40432dd12f3580946e6182c2 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2007-02-23&lg_txt=n&numac_search=2007022162 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 februari 2007
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### programme-act-2006-12-27-gazette p-30f0cbaf29de39f2755181a6 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153. Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Voorafgaandelijk aan de aanvang van zijn stage op het Belgische grondgebied, moet de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, of de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
```

### programme-act-2006-12-27-gazette p-def3153e633d38b2c8109f1b (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen
van de eindgebruikers of opdrachtgevers
```

### programme-act-2006-12-27-gazette p-efa66e8ced311b1489cb337c (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
Afdeling 4. - Toezicht en sancties
```

### programme-act-2006-12-27-gazette-fr p-b2be164e692999709275516a (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 153. Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Préalablement au début de son stage sur le territoire belge, le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants, une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Lorsque l'indépendant détaché ou son mandataire ou le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
```

### programme-act-2006-12-27-gazette-fr p-494875a935f9e4ee1752cd9a (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-Section 2. - Obligation des utilisateurs
finaux ou des commanditaires
```

### programme-act-2006-12-27-gazette-fr p-4f2a55aa76faedee84cf11b2 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 155. Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° et 10°, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
Section 4. - Surveillance et sanctions
```

### programme-act-2006-12-27-gazette p-53f05e9de7ef6ee19d55861d (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 152. In artikel 13ter van voornoemde wet van 30 juni 1971, ingevoegd bij de programmawet van 27 december 2005, worden de woorden « - 1bis, 5°, D, a en b « ingevoegd tussen de woorden « - 1bis, 5°, C » en de woorden « 1bis, 6°, a, b, c, d, e en f ».
Afdeling 3. - Voorafgaande melding voor gedetacheerde zelfstandigen
Onderafdeling 1. - De voorafgaande melding
```

### programme-act-2006-12-27-gazette p-f85c0de38f11cc3d92ae44fc (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische heroriëntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### programme-act-2006-12-27-gazette p-51d68d6da8bb27531cc90ade (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 150. Artikel 1bis, § 1, 5°, van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten, vervangen bij de wet van 23 maart 1994 en gewijzigd bij de wetten van 23 maart 1999, 24 december 1999, 26 juni 2000 en 24 januari 2003, word aangevuld met de volgende leden :
« D), a) van 1.875 tot 6.250 euro, aan de werkgever, zijn aangestelden of lasthebbers die zich niet schikken naar de bepalingen voorgeschreven door het hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan;
b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van artikel 138 van de programmawet (I) van 27 december 2007 ».
```

### programme-act-2006-12-27-gazette p-068eb0a675d19d80505adb24 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Art. 151. In artikel 11, tweede lid van voornoemde wet van 30 juni 1971, gewijzigd bij de wetten van 10 april 1973, 4 augustus 1978, het koninklijk besluit nr. 5 van 23 oktober 1978, en de wetten van 2 juli 1981, 24 juli 1987, 30 december 1988, 22 december 1989, 20 juli 1991, 5 augustus 1992, 1 juni 1993, 23 maart 1994, 30 maart 1994, 23 maart 1999, 26 maart 1999, 26 juni 2000 et 24 januari 2003, worden de woorden « en C, a) en b) » vervangen door de woorden « en C, a) en b) en D, a) en b) ».
```

### programme-act-2006-12-27-gazette p-3ee6d05e88ee4137e0b069e9 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Inhoudstafel van 28 december 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette p-89253eb9b608b809d754831f (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I) (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
TITEL I. - Algemene bepaling
```

### programme-act-2006-12-27-gazette-fr p-bdf22525f564b1ff1b4f9cd7 (cited by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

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
Moniteur belge
Sommaire du 28 décembre 2006
Numac : 2006021362
2006021362
```

### programme-act-2006-12-27-gazette-fr p-feb0c3a6c1ff0aae8c980371 (context by lk-c1d6b229-c603-43d4-9e7a-64babc6a332c)

```text
Service public fédéral Chancellerie du Premier Ministre
27 DECEMBRE 2006. - Loi-programme (I) (1)
ALBERT II, Roi des Belges,
A tous, présents et à venir, Salut.
Les Chambres ont adopté et Nous sanctionnons ce qui suit :
TITRE Ier. - Disposition générale
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-904828c5f2299f8b4c74bf22 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Tekst
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-95c9d2c4246e69f302e6fbd9 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Artikel 1.§ 1. De betaling van het loon in giraal geld geschiedt uitsluitend door middel van :
1° [1 ...]1;
2° een circulaire check of
3° een overschrijving op een bank- of postcheckrekening.
§ 2. Bij betaling van het loon in giraal geld heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening.
----------
(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-27861bf59b3c5ef04e7b34d0 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 3.§ 1. Wanneer het loon van de werknemer of het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, het voorwerp zijn van een overdracht of een beslag, betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check.
§ 2. In geval van overdracht van of in geval van beslag op het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :
1) in geval van overdracht, hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;
2) in geval van beslag, een afschrift van de aanzegging van het beslag.
----------
(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-3e17c64507281680d494abe5 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 februari 1986.
```

### cash-wage-payment-royal-decree-2015-12-26 p-034f54f9117333a529829fbf (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Tekst
```

### cash-wage-payment-royal-decree-2015-12-26 p-c9377d0c3df0ab2ba98e7426 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Artikel 1. Het loon wordt in giraal geld uitbetaald vanaf de inwerkingtreding van de wet van 23 augustus 2015 tot wijziging van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wat de uitbetaling van het loon betreft.
Het loon kan echter van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of gebruik in de sector.
Een impliciet akkoord of gebruik inzake de uitbetaling van het loon van hand tot hand in de sector dient te worden vastgesteld en bekendgemaakt overeenkomstig de procedure en de nadere regels als bepaald bij dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b293c82364029c9befa72259 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 2. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van twaalf maanden na de bekendmaking van de voornoemde wet van 23 augustus 2015, om het sectoraal impliciet akkoord of het sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand, evenals een beschrijving ervan, ter kennis te brengen van het paritair orgaan. De beschrijving dient, desgevallend, een specifiëring omtrent het toepassingsgebied van het akkoord of gebruik binnen de sector te omvatten.
De kennisgeving gebeurt aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze kennisgeving naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
Een ontvangstbewijs dat de datum van deze kennisgeving vermeldt, wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-71e84d16370dda74282c0e05 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 3. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie beschikt over een termijn van zes maanden na de kennisgeving bedoeld in artikel 2 om het sectoraal impliciet akkoord te betwisten of het sectoraal gebruik te verwerpen door een gemotiveerde negatieve reactie ter kennis te brengen van het paritair orgaan. Deze negatieve reactie wordt gericht aan de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze negatieve reactie naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De voorzitter plaatst dit punt op de agenda van de eerstvolgende vergadering. In het proces-verbaal van deze vergadering neemt het paritair orgaan akte van de betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik.
Het bestaan van een betwisting van het sectoraal impliciet akkoord of de verwerping van het sectoraal gebruik wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-e99ab5c9a81a95298db07760 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 4. Bij gebrek aan een gemotiveerde negatieve reactie in de vorm en binnen de termijn als bedoeld in artikel 3, plaatst de voorzitter de kennisgeving van het sectoraal impliciet akkoord of van het sectoraal gebruik op de agenda van de eerstvolgende vergadering van het paritair orgaan. In het proces-verbaal van de vergadering neemt het paritair orgaan akte van het sectoraal impliciet akkoord of het sectoraal gebruik, eventueel verduidelijkt, evenals de beschrijving ervan. Het sectoraal impliciet akkoord of het sectoraal gebruik, evenals de beschrijving ervan, worden bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
```

### cash-wage-payment-royal-decree-2015-12-26 p-8495c8a99acb297e84839ffd (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 5. Elke in het bevoegde paritair orgaan vertegenwoordigde organisatie kan een overeenkomstig artikel 4 vastgesteld en bekendgemaakt sectoraal impliciet akkoord of sectoraal gebruik opzeggen. Deze opzegging wordt gemotiveerd en ter kennis gebracht van de voorzitter van het paritair orgaan bij aangetekend schrijven. Terzelfdertijd zendt de betrokken organisatie een afschrift van deze opzegging naar alle andere organisaties vertegenwoordigd in dit paritair orgaan.
De opzegging wordt bekendgemaakt op de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg. De uitbetaling van het loon van hand tot hand is niet meer toegestaan na verloop van een termijn van twee maanden te rekenen vanaf de dag van deze bekendmaking.
```

### cash-wage-payment-royal-decree-2015-12-26 p-b68f46e658f13d2b70ebc568 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Art. 6. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### cash-wage-payment-royal-decree-2015-12-26 p-abe1e10fe9a8f102dd41c3a6 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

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
Dossiernummer : 2015122634
Naar boven
Naar boven
```

### cash-wage-payment-royal-decree-2015-12-26 p-0d7fe93b1330172fe6517217 (cited by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Titel
2015205796
26 DECEMBER 2015. - Koninklijk besluit tot vaststelling van de nadere regels voor het vaststellen en bekendmaken van een sectoraal impliciet akkoord of een sectoraal gebruik inzake de uitbetaling van het loon van hand tot hand
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 19 januari 2016
Nummer: 2015205796
bladzijde: 1890
Dossiernummer: 2015-12-26/34
Inwerkingtreding : 29 januari 2016
```

### cash-wage-payment-royal-decree-2015-12-26 p-9762e98d70dd671202b612a6 (context by lk-c20d2f0c-a3dc-4076-8657-4621c6776516)

```text
Inhoudstafel
```

### brussels-road-works-implementing-decree-2019-04-04 p-0ec784a5b120977c33a5740b (context by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 19. Dossier de demande d'autorisation d'exécution de chantier
§ 1er. Le dossier de demande d'autorisation d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° Les zones de chargement/ déchargement, de stationnement des véhicules de chantier, de placement de containers et de stockage;
5° La période d'exécution envisagée;
6° La durée estimée du chantier;
7° Une brève description, en termes non techniques, à destination du public, des travaux à effectuer et de leur finalité.
§ 2. Le cas échéant, le dossier de demande d'autorisation d'exécution de chantier contient les informations complémentaires suivantes :
1° Pour les chantiers soumis à l'obligation de coordination : le rapport de coordination visé à l'article 27 de l'ordonnance.
2° Si le chantier nécessite un charroi important : le(s) itinéraire(s) de desserte proposé(s) par l'impétrant;
3° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement de substitution temporaire éventuellement proposé par l'impétrant et l'avis, respectivement, de la Direction des Taxis de Bruxelles Mobilité ou de la société de transports en commun concernée à ce sujet;
4° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé à une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant;
5° Si l'impétrant souhaite effectuer des opérations de chargement/ déchargement ponctuelles en dehors de l'emprise du chantier : une demande expressément motivée à ce sujet.
Sous-section 2. - L'avis de la Commission
```

### brussels-road-works-implementing-decree-2019-04-04 p-1f93f5f984e8e53e403abd40 (cited by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 20. Dispense d'avis de la Commission
Sont dispensés de l'avis de la Commission les chantiers qui répondent aux conditions suivantes :
1° Avoir une emprise :
a) Entièrement située en dehors de la chaussée;
b) De 50 m2 maximum;
2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;
3° Ne pas affecter les arrêts des lignes de transports en commun;
4° Durer 60 jours ouvrables maximum.
```

### brussels-road-works-implementing-decree-2019-04-04 p-e7f773d022229985e093024b (context by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 21. Voiries communales nécessitant l'avis de la Commission
La liste des voiries communales visées à l'article 32, alinéa 1er, 2°, de l'ordonnance est jointe en annexe 2.
Section 2. - Le contenu de l'autorisation
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (context by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 37. Clôture du chantier
§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie.
Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté.
§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier.
§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :
1° La dérogation vise à utiliser les clôtures :
a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;
b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;
c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;
2° Les dispositifs mentionnés au 1° sont :
a) Majoritairement composés de matériaux recyclés;
b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;
3° La publicité commerciale est interdite;
4° Les clôtures dérogatoires ne peuvent pas :
a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;
b) Mettre en péril la lisibilité de la situation en voirie;
c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;
d) Mettre en péril la sécurité des usagers de la voirie;
e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.).
§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I.
```

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (cited by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (context by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 39. Horaires du chantier
§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :
1° De 6 heures à 22 heures en continu pour :
a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;
b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;
c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination.
2° pendant minimum 7h30 en continu entre :
a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;
b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels.
§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :
1° Travaux en tunnel : de minuit à 6 heures, en continu;
2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures.
§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :
1° En cas d'urgence;
2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires.
§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents.
```

### brussels-roadworks-decree-2019-gazette-annexes p-ea182ef7feb53ac1c6b58435 (context by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
déchargement ponctuelles en dehors de l’emprise du chantier : une voeren buiten het terrein van de bouwplaats: een uitdrukkelijk
demande expressément motivée à ce sujet. gemotiveerde aanvraag hiertoe.
Sous-section 2. — L’avis de la Commission Subafdeling 1. — Het advies van de Commissie
```

### brussels-roadworks-decree-2019-gazette-annexes p-cdbf6df867df7c58decc16e0 (cited by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 20. Dispense d’avis de la Commission Art. 20. Vrijstelling van advies van de Commissie
Sont dispensés de l’avis de la Commission les chantiers qui Bouwplaatsen die aan de volgende voorwaarden voldoen zijn
répondent aux conditions suivantes : vrijgesteld van het advies van de Commissie:
1° Avoir une emprise : 1° Een terrein innemen:
a) Entièrement située en dehors de la chaussée; a) Dat volledig naast de rijbaan is gelegen;
b) De 50 m_ maximum; b) Van max. 50 m_;
2° Respecter les exigences énoncées à l’article 38, § 1er, alinéa 1er, 2° De eisen genoemd in artikel 38, § 1, lid 1, en § 2 naleven;
et § 2;
3° Ne pas affecter les arrêts des lignes de transports en commun; 3° De stopplaatsen van openbaarvervoers-lijnen niet beïnvloeden;
4° Durer 60 jours ouvrables maximum. 4° Max. 60 werkdagen duren.
```

### brussels-roadworks-decree-2019-gazette-annexes p-106c812036e82ff6d54f4aa7 (context by lk-d5e7414b-f491-4da3-b8a9-2c336aa4b0f4)

```text
Art. 21. Voiries communales nécessitant l’avis de la Commission Art. 21. Gemeentelijke wegen die het advies van de Commissie
vereisen
La liste des voiries communales visées à l’article 32, alinéa 1er, 2°, de De lijst met gemeentelijke wegen bedoeld in artikel 32, lid 1, 2°, van
l’ordonnance est jointe en annexe 2. de ordonnantie is bijgevoegd in bijlage 2.
Section 2. — Le contenu de l’autorisation Afdeling 2. — De inhoud van de vergunning
```

### brussels-road-works-implementing-decree-2019-04-04 p-8d2c1ee0dd387a23467869be (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines
Les accès aux immeubles riverains sont rendus accessibles par une passerelle conforme aux exigences reprises en annexe 4, titre II.
```

### brussels-road-works-implementing-decree-2019-04-04 p-1977135873f09a92ec9c79a1 (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d'urgence
Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :
1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;
2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;
3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres.
Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle.
La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades.
Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation.
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2d42965c9446107466a07bd7 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 34. Accessibilité des propriétés riveraines Art. 34. Toegang tot de naburige eigendommen
Les accès aux immeubles riverains sont rendus accessibles par une De naburige gebouwen zijn toegankelijk gemaakt via een loopplank
passerelle conforme aux exigences reprises en annexe 4, titre II. die voldoet aan de eisen van bijlage 4, titel II.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6bb9998fec128aa6f4a6cb8a (cited by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
Art. 35. Circulation des véhicules d’urgence Art. 35. Verkeer van voertuigen van hulpdiensten
Une zone de circulation est, en permanence, maintenue libre de tout Er wordt voortdurend een verkeerszone vrijgehouden van ieder
obstacle entre l’emprise du chantier et le trottoir opposé, en vue de obstakel tussen het terrein van de bouwplaats en het voetpad aan de
permettre la circulation des véhicules assurant des services d’incendie overkant om het verkeer van brandweervoertuigen of voertuigen van
ou d’aide médicale urgente. Sauf dans les voiries présentant une medische hulpdiensten toe te staan. Behalve op openbare wegen met
largeur de 4 mètres ou moins, cette zone présente une largeur de : een breedte van 4 meter of minder, heeft deze zone een breedte van:
1° Minimum 3 mètres, lorsque la longueur de l’emprise du chantier 1° Minstens 3 meter wanneer de lengte van het terrein van de
n’excède pas 20 mètres; bouwplaats niet meer dan 20 meter bedraagt;
2° Minimum 3,5 mètres, lorsque la longueur de l’emprise du chantier 2° Minstens 3,5 meter wanneer de lengte van het terrein van de
excède 20 mètres mais n’excède pas 50 mètres; bouwplaats meer dan 20 meter bedraagt, maar niet meer dan 50 meter;
3° Minimum 4 mètres, lorsque la longueur de l’emprise du chantier 3° Minstens 4 meter wanneer de lengte van het terrein van de
excède 50 mètres. bouwplaats meer dan 50 meter bedraagt.
Lorsque l’emprise du chantier se trouve sur ou à proximité d’un Wanneer het terrein van de bouwplaats zich op of in de buurt van een
endroit où les véhicules de secours sont susceptibles de manœuvrer, plaats bevindt waar hulpverleningsvoertuigen kunnen manoeuvreren,
une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres wordt een draaizone met een binnenstraal van 11 meter en een
de rayon extérieur est, en permanence, maintenue libre de tout obstacle. buitenstraal van 15 meter voortdurend vrijgehouden van obstakels.
La limite de la zone de circulation ne peut pas être située à plus De grens van de verkeerszone mag zich niet verder dan 10 meter van
de 10 mètres du plan des façades. het gevelplan bevinden.
Si ces prescriptions ne peuvent pas être respectées, l’impétrant, ou Indien niet aan deze eisen kan worden voldaan, vraagt de verzoeker
l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du of de leidende verzoeker het advies van de DBDMH bij een gecoördi-
```

### brussels-roadworks-decree-2019-gazette-annexes p-88496abff0d920ab7642a225 (context by lk-e31b338b-abb6-40dc-9500-8c5e75017ef4)

```text
SIAMU et le joint à sa demande d’autorisation d’exécution de chantier, neerde bouwplaats en voegt hij dit bij zijn aanvraag tot uitvoeringsver-
ou à son avis de démarrage de chantier si le chantier n’est pas soumis gunning, of zijn bericht van opstarting van de bouwplaats indien de
à autorisation. bouwplaats niet aan een vergunning is onderworpen.
41258 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

