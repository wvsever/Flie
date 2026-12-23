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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a

- inputSha256: `0ec79c4ed504fee7a5b78ba3d742ffe07b05df9db782a3ec6871b7db8ecaa854`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-26f40e4d-1acb-4558-9a79-1f05f7e8d13a",
 "kind": "prohibition",
 "title": "Social Penal Code art. 233 §§ 2-3: intentionally failing to declare that one is no longer (fully) entitled to a social benefit is a level 3 offence, unless the institution already excluded the person",
 "jurisdiction": "BE",
 "regulatoryIds": [],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij"
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal"
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"
  },
  {
   "id": "e7",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-e88ae434c4427dac8975636b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"
  },
  {
   "id": "e8",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-ff956e1f5040ea3564f20762",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"
  },
  {
   "id": "e9",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-a82d57cfa4ba78d7371d4f6a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° een administratieve geldboete van 800 tot 8000 euro."
  },
  {
   "id": "e10",
   "sourceId": "social-criminal-law-amendment-act-2026-03-16",
   "sourceSha256": "de75f37210492bbc6b2c91e949aeb5b545bc41e78b700d35f121ea631df7c1ff",
   "passageId": "p-7718f8c9c18de88e0b38507e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"
  },
  {
   "id": "e11",
   "sourceId": "social-criminal-law-amendment-act-2026-03-16",
   "sourceSha256": "de75f37210492bbc6b2c91e949aeb5b545bc41e78b700d35f121ea631df7c1ff",
   "passageId": "p-7718f8c9c18de88e0b38507e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."
  },
  {
   "id": "e12",
   "sourceId": "social-criminal-law-amendment-act-2026-03-16",
   "sourceSha256": "de75f37210492bbc6b2c91e949aeb5b545bc41e78b700d35f121ea631df7c1ff",
   "passageId": "p-439bc5a4d1330db3b847801d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."
  },
  {
   "id": "e13",
   "sourceId": "subcontracting-act-2024-05-15",
   "sourceSha256": "3d7bc49c2139337b797768f0f484a16b8b9e8c343a394701951322d364d4968e",
   "passageId": "p-d65a1f4731be8238e6669c1e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."
  },
  {
   "id": "e14",
   "sourceId": "social-criminal-law-amendment-act-2026-03-16",
   "sourceSha256": "de75f37210492bbc6b2c91e949aeb5b545bc41e78b700d35f121ea631df7c1ff",
   "passageId": "p-5ed616d21d3cf9c0e780426d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"
  },
  {
   "id": "e15",
   "sourceId": "criminal-surcharges-act-1952-03-05",
   "sourceSha256": "00b046d361889269e48e7089b6c2d0f25717029a7bb9e4b82a7c174ddddf9b70",
   "passageId": "p-ffcd467d4bd7204ab2e43494",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt met [3 2,5 opdecimes]3 verhoogd"
  },
  {
   "id": "e16",
   "sourceId": "social-criminal-law-amendment-act-2026-03-16",
   "sourceSha256": "de75f37210492bbc6b2c91e949aeb5b545bc41e78b700d35f121ea631df7c1ff",
   "passageId": "p-c5d5cfd0758a573963a998bf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""
  },
  {
   "id": "e17",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-739c3b86722262f5c7dc1e2f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"
  },
  {
   "id": "e18",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-e009e042cd21ea934f66fddb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° opzet, voor de opzettelijke misdrijven;"
  },
  {
   "id": "e19",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-e009e042cd21ea934f66fddb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."
  },
  {
   "id": "e20",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-e009e042cd21ea934f66fddb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"
  },
  {
   "id": "e21",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-e009e042cd21ea934f66fddb",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."
  },
  {
   "id": "e22",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-9a6e1377e8647755f16c613a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."
  },
  {
   "id": "e23",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-f0803676ea34e8a468ce19c1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze wet treedt in werking [1 op 1 september 2026]1"
  },
  {
   "id": "e24",
   "sourceId": "criminal-code-harmonisation-act-ii-2026-03-30",
   "sourceSha256": "909496c93337aae110aba5424aaeb94ac41edfb21f47fff825954dae7ca00873",
   "passageId": "p-fec251b6d4ba6ab18f130cd2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vervangen door de woorden \"op 1 september 2026\"."
  },
  {
   "id": "e25",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-dfc34090c97f54c48e6d52ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."
  },
  {
   "id": "e26",
   "sourceId": "criminal-code-book-1-introduction-act-2024-02-29",
   "sourceSha256": "ada2157afe2f40942a7cf2a6718ce40fa5dbc8ded41328d9496122c57fb1aa29",
   "passageId": "p-dfc34090c97f54c48e6d52ac",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."
  },
  {
   "id": "e27",
   "sourceId": "social-penal-code-aggravation-act-2025-12-19",
   "sourceSha256": "f2137715442320acaa071410bcb8f01643bcc4b9e0f86d43b0c8f44ecdf8c8a5",
   "passageId": "p-bb94911432f8080c435524d0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."
  },
  {
   "id": "e28",
   "sourceId": "social-penal-code-aggravation-act-2025-12-19",
   "sourceSha256": "f2137715442320acaa071410bcb8f01643bcc4b9e0f86d43b0c8f44ecdf8c8a5",
   "passageId": "p-896b7e4c44bf199b92deda4b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inwerkingtreding : 1 februari 2026"
  },
  {
   "id": "e29",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-12fe0c0cad775cd933962218",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geldboeten worden met 8 vermenigvuldigd) en de wet"
  },
  {
   "id": "e30",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-12fe0c0cad775cd933962218",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ficiënt van 2,5, waardoor de bedragen met 1,25 worden"
  },
  {
   "id": "e31",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-cea0d2f18e3456d586e6a3f6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "feiten die dateren van voor deze inwerkingtreding indien"
  },
  {
   "id": "e32",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-cea0d2f18e3456d586e6a3f6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het nieuwe systeem in concreto tot een mildere straf leidt."
  },
  {
   "id": "e33",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-236dd8ad99820ff0e4142145",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet het algemeen opzet worden"
  },
  {
   "id": "e34",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-236dd8ad99820ff0e4142145",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "terminologie (wetens en willens) te vervangen door het"
  },
  {
   "id": "e35",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-2234b6e075b7b51a1fe55cc3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel wijzigt artikel 233 van het Sociaal Straf-"
  },
  {
   "id": "e36",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-4e777d6e08874120257c81d8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "artikel 31 van het wetsontwerp werd ontwikkeld, kan"
  },
  {
   "id": "e37",
   "sourceId": "chamber-doc-56-1373-001-social-penal-code-bill",
   "sourceSha256": "b83ae143da2d0987adeee2d0c5f6e75a2ee9fe176be07cf384863f0e9c0a7cfe",
   "passageId": "p-137607982e6acc6e6ac2bd77",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "duiden dat voor die misdrijven een algemeen opzet volstaat"
  }
 ],
 "actor": {
  "text": "Anyone receiving a social benefit, for example a worker receiving unemployment benefits.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a social benefit, in order to keep it wrongly.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.",
   "evidenceIds": [
    "e18",
    "e19",
    "e20",
    "e21",
    "e22",
    "e33",
    "e34",
    "e35",
    "e36",
    "e37"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "§§ 1 and 2 do not apply to a social insured person whom the granting institution has already excluded from the benefit for those reasons and also excluded from entitlement for a set period.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "§ 3 was inserted with effect from 1 July 2024. Until 31 August 2026 the § 2 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.",
   "evidenceIds": [
    "e6",
    "e7",
    "e10",
    "e11",
    "e12",
    "e23",
    "e24"
   ]
  },
  {
   "text": "For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 3 was criminal EUR 200-2,000 or administrative EUR 100-1,000, before surcharge. The Act of 16 March 2026 replaced that article.",
   "evidenceIds": [
    "e13",
    "e14"
   ]
  },
  {
   "text": "Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.",
   "evidenceIds": [
    "e25",
    "e26",
    "e22",
    "e31",
    "e32"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000 (probation, community service or benefit-based fines are alternatives).",
   "evidenceIds": [
    "e8",
    "e9"
   ]
  },
  {
   "text": "Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.",
   "evidenceIds": [
    "e15",
    "e16",
    "e17",
    "e27",
    "e28",
    "e29",
    "e30"
   ]
  }
 ],
 "limitations": [
  "Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-e88ae434c4427dac8975636b). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).",
  "Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.",
  "Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.",
  "9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.",
  "9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.",
  "9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.",
  "Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (context)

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

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited)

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

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context)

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

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited)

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

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (context)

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

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context)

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

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (context)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited)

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

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (context)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context)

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

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited)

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

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (context)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (context)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited)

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

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

## lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5

- inputSha256: `b0a7c8d8c298c19b8e0c07b4a25d3b47e189ec8cf5ef0750d1b33ba3c6c84ffe`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5",
 "kind": "prohibition",
 "title": "Brussels pesticides ordinance art. 8 § 2: mandatory buffer zones without derogation",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e9",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever"
  },
  {
   "id": "e10",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van"
  },
  {
   "id": "e13",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"
  },
  {
   "id": "e31",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide"
  },
  {
   "id": "e32",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 %"
  },
  {
   "id": "e47",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling."
  },
  {
   "id": "e48",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het gebruik van pesticiden is verboden in :"
  },
  {
   "id": "e49",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"
  },
  {
   "id": "e50",
   "sourceId": "brussels-pesticides-ordinance-2013-implementing-decrees-list",
   "sourceSha256": "ff1b68943181189f8284b594d0e4c7d14db8fd1dda619cebff1edfbab7fcb053",
   "passageId": "p-a043fc1fd96bc65b77229c23",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "23 november 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het verbod op pesticiden in zones met risico's voor het aquatische milieu en aquatische niet-doelwitorganismen"
  }
 ],
 "actor": {
  "text": "User of plant protection products near protected surface water or covered drainage surfaces and slopes.",
  "evidenceIds": [
   "e9",
   "e10",
   "e32"
  ]
 },
 "action": {
  "text": "Respects statutory no-pesticide buffer zones, with no art. 9 derogation.",
  "evidenceIds": [
   "e9",
   "e10",
   "e13",
   "e31",
   "e32"
  ]
 },
 "conditions": [
  {
   "text": "Article 8, § 2 regional buffer zones without Article 9 derogation: (1) at least six metres from the bank crest along surface water and no less than the product-authorisation width; (2) one metre along non-cultivable paved terrain connected to a rainwater collection network; (3) one metre measured from the break in slope, upstream of permanently uncultivated loose soil subject to runoff because of a slope of at least 10%, and contiguous with surface water or non-cultivable paved terrain connected to a rainwater collection network.",
   "evidenceIds": [
    "e9",
    "e31",
    "e10",
    "e32",
    "e13",
    "e47"
   ]
  },
  {
   "text": "Separate prohibitions, not buffers: art. 8, § 1 forbids pesticide use in listed protected groundwater and nature areas (record lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7), and the Government may add areas to the lists of §§ 1 and 2 (art. 8, § 3); the Brussels Government decree of 23 November 2017 on the prohibition of pesticides in zones at risk for the aquatic environment (NUMAC 2017031729) is listed as such an implementing decree, but its text is not archived. Being outside an art. 8, § 2 buffer zone is therefore not by itself permission to apply pesticides.",
   "evidenceIds": [
    "e48",
    "e49",
    "e50"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "GPT-6.2 draft correction 2026-12-11: archived Dutch Article 8, § 2 and French published-text reproduction (NUMAC 2013031469) corroborate adjacency, permanent uncultivated loose soil and slope-break measurement. These are regional prohibitions, not a universal safe distance. Federal Royal Decree 19 March 2013 (NUMAC 2013024124), Articles 7–9, separately distinguishes application methods and product authorisations: absent a specified buffer the default is 3 m for non-downward spraying (Article 8, 4°), 1 m for cases 3° and 5°; Article 9/1, inserted by the decree of 3 June 2025 (NUMAC 2025004441), adds specified 75% drift reduction requirements effective 1 January 2026. Verify authentic current federal sources, applicability and existing dependencies before operational use; do not infer regional exceptions from federal ones. Acceptance probes: isolated slope versus contiguous slope, exactly 10%, larger authorisation width, different spray directions. Independent final-digest review required.",
  "Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.",
  "Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.",
  "Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.",
  "LR5 improvement 2026-12-15: following the GPT-6.2 final review of 14 December (COVERAGE), a condition now separates the three art. 8, § 2 buffer zones (unchanged: at least six metres along surface water and not less than the authorisation width; one metre along connected paved terrain; one metre from the break of slope of at least 10%) from the art. 8, § 1 protected-area prohibitions and the Government's power to extend both lists, and states that being outside a buffer is not permission. The decree of 23 November 2017 (NUMAC 2017031729) is only listed in the archived Justel implementing-decree list; its content and any change it made to art. 8 are unknown here. The archived art. 8, § 2, 1° still refers to the product authorisation under the royal decree of 28 February 1994; which authorisation instrument applies today was not verified.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-pesticides-ordinance-2013-06-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378",
   "evidenceIds": [
    "e9",
    "e10",
    "e32",
    "e13",
    "e31"
   ],
   "note": "Independently applicable research claim retaining original version-bound evidence."
  }
 ]
}
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context)

```text
Art. 7. § 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
§ 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (cited)

```text
Art. 8. § 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie.
§ 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1° langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2° langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van één meter;
3° stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling.
§ 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (context)

```text
Art. 9. § 1. In afwijking op de artikelen 6, § 1, 7, § 1 en 8, § 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van geïntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1° Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2° invasieve soorten;
3° schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
§ 2. De afwijkingsregeling die van toepassing is op artikel 8, § 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
§ 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, § 2.
§ 4. In de gevallen bedoeld in § 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1° slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2° minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3° de beginselen van geïntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4° geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5° zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6° de in artikel 8, § 2 bepaalde bufferzones respecteert;
7° alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (context)

```text
Art. 10. § 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2 en 9, § 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 geïdentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
§ 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 geïdentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur vóór het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
§ 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-327e80dfb2f98facfbf1cc90 (context)

```text
29 april 2021. - Ministerieel besluit betreffende een tijdelijke afwijking op het verbod pesticiden die glyfosaat bevatten te gebruiken om de veiligheid van de uitbating van de spoorwegen te garanderen
Gepubliceerd op : 5 mei 2021
Bron : Brussels Hoofdstedelijk Gewest
05 mei 2021
2021031215
6 april 2020. - Ministerieel besluit betreffende een tijdelijke afwijking op het verbod pesticiden die glyfosaat bevatten te gebruiken om de veiligheid van de uitbating van de spoorwegen te garanderen
Gepubliceerd op : 15 april 2020
Bron : Brussels Hoofdstedelijk Gewest
15 april 2020
2020020761
20 december 2018. - Besluit van de Brusselse Hoofdstedelijke Regering dat het gebruik van pesticiden die neonicotinoïden of soortgelijke werkzame stoffen bevatten verbiedt
Gepubliceerd op : 17 januari 2019
Bron : Brussels Hoofdstedelijk Gewest
17 januari 2019
2018015702
27 april 2018. - Ministerieel besluit houdende de tijdelijke afwijking op het verbod pesticiden die glyfosaat bevatten te gebruiken om de veiligheid van de uitbating van de spoorwegen te garanderen
Gepubliceerd op : 20 juni 2018
Bron : Brussels Hoofdstedelijk Gewest
20 juni 2018
2018012288
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-a043fc1fd96bc65b77229c23 (cited)

```text
23 november 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het verbod op pesticiden in zones met risico's voor het aquatische milieu en aquatische niet-doelwitorganismen
Gepubliceerd op : 12 december 2017
Bron : Brussels Hoofdstedelijk Gewest
12 december 2017
2017031729
19 juli 2017. - Besluit van de Brusselse Hoofdstedelijke Regering ter goedkeuring van het Gewestelijk Programma voor Pesticidenreductie 2018-2022 in het Brussels Hoofdstedelijk Gewest
Gepubliceerd op : 13 december 2017
Bron : Brussels Hoofdstedelijk Gewest
13 december 2017
2017031727
31 maart 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Gepubliceerd op : 9 mei 2017
Bron : Brussels Hoofdstedelijk Gewest
09 mei 2017
2017011564
26 januari 2017. - Besluit van de Brusselse Hoofdstedelijke Regering dat het gebruik van pesticiden die fipronil of neonicotinoïden bevatten in het Brussels Hoofdstedelijk Gewest verbiedt
Gepubliceerd op : 10 februari 2017
Bron : Brussels Hoofdstedelijk Gewest
10 februari 2017
2017010522
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-c2e47eef04fe77f63f1de67e (context)

```text
10 november 2016. - Besluit van de Brusselse Hoofdstedelijke Regering dat het gebruik van pesticiden die glyfosaat bevatten in het Brussels Hoofdstedelijk Gewest verbiedt
Gepubliceerd op : 2 december 2016
Bron : Brussels Hoofdstedelijk Gewest
02 december 2016
2016031775
10 november 2016. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de aankondiging en afbakening in het raam van het gebruik van pesticiden
Gepubliceerd op : 2 december 2016
Bron : Brussels Hoofdstedelijk Gewest
02 december 2016
2016031776
10 november 2016. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het toepassingsplan van pesticiden in openbare ruimten
Gepubliceerd op : 2 december 2016
Bron : Brussels Hoofdstedelijk Gewest
02 december 2016
2016031777
16 juli 2015. - Besluit van de Brussels Hoofdstedelijke Regering betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Gepubliceerd op : 10 augustus 2015
Bron : Brussels Hoofdstedelijk Gewest
10 augustus 2015
2015031494
```

## lk-5113d183-3bf4-4a92-9c2b-4339fda0173b

- inputSha256: `27739504e75bfd170479941af3bc9b8d952bdecba784102cbc984063498ee0ff`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5113d183-3bf4-4a92-9c2b-4339fda0173b",
 "kind": "prohibition",
 "title": "Brussels road-works decree of 4 April 2019, art. 37: the site footprint is permanently separated from the spaces for road users by fence barriers meeting annex 4, title I; no display of any kind is allowed on a site fence, unless a derogation is used for information on the site or accessibility or for art, on mainly recycled materials that are recovered afterwards, without commercial advertising and without departing from annex 4 or endangering legibility, safety or adding nuisance; otherwise the administrator may require immediate compliance",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie."
  },
  {
   "id": "e2",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté."
  },
  {
   "id": "e3",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier."
  },
  {
   "id": "e4",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :"
  },
  {
   "id": "e5",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;"
  },
  {
   "id": "e6",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;"
  },
  {
   "id": "e7",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;"
  },
  {
   "id": "e8",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) Majoritairement composés de matériaux recyclés;"
  },
  {
   "id": "e9",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;"
  },
  {
   "id": "e10",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° La publicité commerciale est interdite;"
  },
  {
   "id": "e11",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° Les clôtures dérogatoires ne peuvent pas :"
  },
  {
   "id": "e12",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) Mettre en péril la lisibilité de la situation en voirie;"
  },
  {
   "id": "e13",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "d) Mettre en péril la sécurité des usagers de la voirie;"
  },
  {
   "id": "e14",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I."
  },
  {
   "id": "e15",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;"
  },
  {
   "id": "e16",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;"
  },
  {
   "id": "e17",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-29bb94a4656a6e71b33425b4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.)."
  },
  {
   "id": "e18",
   "sourceId": "brussels-roadworks-decree-2019-gazette-annexes",
   "sourceSha256": "1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4",
   "passageId": "p-003b5b8aba936478aae85743",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. Behoudens de bepalingen van de ordonnantie en dit besluit of"
  },
  {
   "id": "e19",
   "sourceId": "brussels-roadworks-decree-2019-gazette-annexes",
   "sourceSha256": "1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4",
   "passageId": "p-003b5b8aba936478aae85743",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "toegestaan op de omheining van een bouwplaats."
  },
  {
   "id": "e20",
   "sourceId": "brussels-roadworks-decree-2019-gazette-annexes",
   "sourceSha256": "1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4",
   "passageId": "p-c1f72e7d5fb1b595a39cfb23",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° Commerciële reclame is verboden;"
  }
 ],
 "actor": {
  "text": "The impétrant of a site on the Brussels public road; the administrator (road manager) enforces.",
  "evidenceIds": [
   "e1",
   "e14"
  ]
 },
 "action": {
  "text": "The footprint is permanently isolated from the spaces for road users by fence barriers that meet annex 4, title I, and no display of any kind is placed on the fence unless the ordinance, the decree, another legal rule or the derogation of § 3 allows it.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e18",
   "e19"
  ]
 },
 "conditions": [
  {
   "text": "Under the derogation, commercial advertising is prohibited; derogating fences may not depart from annex 4, title I, on fence size, rigidity or logo dimensions, nor endanger the legibility of the road situation or road-user safety, nor cause a problem of contrast, light reflection or use of colours in the urban context, nor add nuisance of any kind (noise, vibration and so on).",
   "evidenceIds": [
    "e10",
    "e11",
    "e15",
    "e12",
    "e16",
    "e13",
    "e17",
    "e20"
   ]
  },
  {
   "text": "If the derogation conditions are not all met, the administrator may require immediate compliance with all requirements of annex 4, title I.",
   "evidenceIds": [
    "e14"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Derogation: the fences may carry information on the site and its objectives or on accessibility in and around the footprint, or art works or reproductions, provided the devices are mainly made of recycled materials and are managed for recovery after use.",
   "evidenceIds": [
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 37 (p-29bb94a4656a6e71b33425b4). Read as context, outside the batch: art. 33 (p-48a8634d1a6752187a0a1c4d, a QR code on each fence and safety element), deferred by art. 49, § 2, 2°, c) and, on Justel's list of implementing decrees read on 10 December 2026 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list), not yet brought into force by any decree; and art. 34 (p-8d2c1ee0dd387a23467869be, footbridges to adjoining properties under annex 4, title II).",
  "Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.",
  "The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.",
  "Annex 4, title I (fence dimensions, rigidity, logos) is an image in the Gazette and was not read; this proposition gives no fence specification. The relation to the Brussels planning rules for signs on hoardings (permit-exempt under the decree of 13 November 2008, art. 4/1/1) was not examined.",
  "For Flie: No feature is proposed beyond a site checklist item; the company decides what it displays. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.",
  "Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-e462f5fa-c156-40ee-9b85-e30cf32270c8 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: the panels the decree itself requires (art. 27, annex 5) are read as not being the 'affichage' banned by § 2 (a reading, not stated in the text); company logos on fences are dealt with only through the annex 4 limit on logo dimensions, which was not read.",
  "LR5 improvement 2026-12-11: the first limitation, in which the clause on art. 33 not yet being in force was spliced into the art. 34 remark, rewritten so that it is clear the deferral concerns art. 33 (trial follow-up from run-trial-opus-size-h1); no claim changed.",
  "Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (cited)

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

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-roadworks-decree-2019-gazette-annexes p-027859691d3dfda1f6eec6e3 (context)

```text
§ 1er. L’emprise du chantier est isolée, en permanence, des espaces § 1. Het terrein van de bouwplaats wordt voortdurend afgesloten van
réservés à la circulation des usagers de la voirie. de voor weggebruikers voorbehouden ruimten.
Cet isolement est effectué par des barrières de clôture conformes aux Deze afsluiting gebeurt via omheiningen die voldoen aan de eisen
exigences listées à l’annexe 4, titre I, du présent arrêté. van bijlage 4, titel I, van dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-003b5b8aba936478aae85743 (cited)

```text
§ 2. Sous réserve de ce que prévoient l’ordonnance et le présent arrêté § 2. Behoudens de bepalingen van de ordonnantie en dit besluit of
ou de ce qu’impose une autre disposition légale ou réglementaire, een andere wettelijke of regelgevende bepaling, is geen aanplakking
aucun affichage, de quelque nature que ce soit, n’est autorisé sur la toegestaan op de omheining van een bouwplaats.
clôture d’un chantier.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c1f72e7d5fb1b595a39cfb23 (context)

```text
§ 3. Il peut être dérogé à l’interdiction énoncée au § 2 aux conditions § 3. Er kan van het in § 2 genoemde verbod worden afgeweken onder
suivantes : de volgende voorwaarden:
1° La dérogation vise à utiliser les clôtures : 1° De afwijking is bedoeld om de omheiningen te gebruiken:
a) Comme dispositif d’information pouvant concerner le chantier a) Als inrichting voor informatie die betrekking kan hebben op de
et les objectifs poursuivis par celui-ci; bouwplaats en de doelstellingen ervan;
b) Comme dispositif d’information pouvant concerner l’accessibi- b) Als inrichting voor informatie die betrekking kan hebben op de
lité au sein et aux alentours de l’emprise du chantier; toegankelijkheid in en rond het terrein van de bouwplaats;
c) Comme support pour des œuvres d’art ou des reproductions c) Als drager voor kunstwerken of reproducties van kunstwerken;
d’œuvres d’art;
2° Les dispositifs mentionnés au 1° sont : 2° De in 1° vermelde inrichtingen zijn:
a) Majoritairement composés de matériaux recyclés; a) Grotendeels samengesteld uit gerecycleerde materialen;
b) Gérés afin d’être revalorisés après utilisation (réutilisation, b) Revaloriseerbaar na gebruik (hergebruik, recyclage, ...);
recyclage, ...) ;
3° La publicité commerciale est interdite; 3° Commerciële reclame is verboden;
4° Les clôtures dérogatoires ne peuvent pas : 4° De afwijkende omheiningen mogen:
a) S’écarter des exigences de l’annexe 4, titre I, relatives à la a) Niet afwijken van de eisen van bijlage 4, titel I, betreffende de
dimension des clôtures, à leur rigidité ou aux dimensions des dimensionering van de omheiningen, de stijfheid ervan en
logos; afmetingen van de logo’s;
b) Mettre en péril la lisibilité de la situation en voirie; b) De herkenbaarheid van de wegsituatie niet in gevaar brengen;
c) Causer un problème avec le contraste, la réflexion de la lumière, c) Geen probleem veroorzaken met het contrast, lichtreflectie, het
```

### brussels-roadworks-decree-2019-gazette-annexes p-aa884ea9980ebb2b80c09cff (context)

```text
l’usage des couleurs des dispositifs dérogatoires dans le contexte gebruik van kleuren van de afwijkende inrichtingen in de
urbain; stedelijke context;
d) Mettre en péril la sécurité des usagers de la voirie; d) De veiligheid van de weggebruikers niet in het gedrang
brengen;
e) Entraîner des nuisances complémentaires de quelque ordre que e) Geen extra overlast van welke aard dan ook met zich meebren-
ce soit (sonores, vibratoires, etc.). gen (lawaai, trillingen, enz.).
```

## lk-684a2e0a-a34e-43bc-96f9-35140f02993c

- inputSha256: `950ced9a2b45e9217d775a8bcf599d20c186438fbe0eb9ffdac60bf8e8f37e7b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-684a2e0a-a34e-43bc-96f9-35140f02993c",
 "kind": "reference",
 "title": "PC 124 deposit notice (2026) identifies agreement 199119 on time credit with motive, 1 July 2025 to 31 December 2026",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "cao-deposit-notice-2026-04-23",
   "sourceSha256": "40bfb53339ccc423d130853b0f6404714603611f81864653e299e838337b4990",
   "passageId": "p-9320b1da518dc0c7b8915b98",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- onderwerp : Tijdskrediet met motief"
  },
  {
   "id": "e2",
   "sourceId": "cao-deposit-notice-2026-04-23",
   "sourceSha256": "40bfb53339ccc423d130853b0f6404714603611f81864653e299e838337b4990",
   "passageId": "p-a231cf63d9211762fbeb98bd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- wijziging van overeenkomst nummer 181695 van 26/06/2023\n- geldigheidsduur : van 01/07/2025 tot 31/12/2026\n- registratienummer : 199119/CO/1240000."
  },
  {
   "id": "e3",
   "sourceId": "pc124-time-credit-cao-binding-2026-09-15",
   "sourceSha256": "4b36780c332c2baba5b53510d95b04d37c43ba6ab541c9e69070cdf0bf27b1dd",
   "passageId": "p-03278e7473ef1a459dc11485",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 7 oktober 2026\nNumac : 2026202182"
  },
  {
   "id": "e4",
   "sourceId": "pc124-time-credit-cao-binding-2026-09-15",
   "sourceSha256": "4b36780c332c2baba5b53510d95b04d37c43ba6ab541c9e69070cdf0bf27b1dd",
   "passageId": "p-f2f7df8c9a4c79654a8dfd7b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief."
  },
  {
   "id": "e5",
   "sourceId": "pc124-time-credit-cao-binding-2026-09-15",
   "sourceSha256": "4b36780c332c2baba5b53510d95b04d37c43ba6ab541c9e69070cdf0bf27b1dd",
   "passageId": "p-fa9530e0ee3298dba839e8dc",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf."
  },
  {
   "id": "e6",
   "sourceId": "pc124-time-credit-cao-binding-2026-09-15",
   "sourceSha256": "4b36780c332c2baba5b53510d95b04d37c43ba6ab541c9e69070cdf0bf27b1dd",
   "passageId": "p-6ace070b8041b840114a18cf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :\n- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;\n- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.\nHOOFDSTUK III. - Geldigheidsduur"
  },
  {
   "id": "e7",
   "sourceId": "pc124-time-credit-cao-binding-2026-09-15",
   "sourceSha256": "4b36780c332c2baba5b53510d95b04d37c43ba6ab541c9e69070cdf0bf27b1dd",
   "passageId": "p-811f4d6e6ac2efc2cc081080",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.\nDeze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt."
  },
  {
   "id": "e8",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-0bdd4ed71d11f396d4bbc92d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."
  },
  {
   "id": "e9",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-0bdd4ed71d11f396d4bbc92d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het kan evenwel nooit meer dan"
  },
  {
   "id": "e10",
   "sourceId": "collective-agreements-act-1968",
   "sourceSha256": "9bcdab92898a6c477cf8022c6c885244cf3c0e76ce70fc0312b9039ffadacd30",
   "passageId": "p-384076158ee5caffb9ca3388",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"
  }
 ],
 "actor": {
  "text": "PC 124 joint committee for the construction industry.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The notice identifies agreement 199119 of 5 February 2026 on time credit with motive, implementing NAR agreement 110211 and amending 181695 of 26 June 2023. The royal decree of 15 September 2026 (Gazette of 7 October 2026, numac 2026202182) makes the agreement generally binding; under art. 4, § 4 of NLC agreement no. 103 it gives the manual workers of PC 124 undertakings a right to full-time time credit or half-time career reduction with motive.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Valid 1 July 2025 to 31 December 2026 (notice and art. 4 of the agreement). From 1 July 2025 it repeals agreement 181695 of 26 June 2023 except its chapters I and III, which amend the time-credit agreement of 10 December 2015 (132264/CO/124) and stay in force with that agreement's term and notice rules.",
   "evidenceIds": [
    "e2",
    "e7"
   ]
  },
  {
   "text": "General binding effect: the royal decree of 15 September 2026 was published in the Official Gazette of 7 October 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the agreement, valid from 1 July 2025, is generally binding from 7 October 2025. From 1 July to 6 October 2025 it bound the signatory organisations and their member employers (art. 19); whether it bound other PC 124 employers for that period (for example under art. 26 of the Act) is not established.",
   "evidenceIds": [
    "e3",
    "e8",
    "e9",
    "e10",
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Up to 51 months for the motives of art. 4, § 1, a), b) and c) of NLC agreement no. 103; up to 36 months for training under art. 4, § 2 of that agreement (art. 3).",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "limitations": [
  "Research package rq-8cc5dd3e200b6facd4a75d2139e8c229; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.",
  "Later amendments, a successor agreement from 1 January 2027 and current applicability are unverified. The agreement is generally binding by royal decree of 15 September 2026 (see the update below). NLC agreement no. 103 itself (the motives of art. 4, § 1 and the other conditions of time credit) is not summarised here.",
  "The entry continues in passage p-a231cf63d9211762fbeb98bd, outside this package; it was read only to complete this entry. Textile, chemical, coachwork, non-ferrous and other committee entries in this package are outside scope.",
  "Update 2026-12-10: the royal decree of 15 September 2026 making agreement 199119 generally binding, with the agreement annexed (pc124-time-credit-cao-binding-2026-09-15, Gazette of 7 October 2026), is now archived; evidence e3-e7 quote it. It settles the binding status and the content that the notice did not give (51 and 36 months). The notice calls the effect on 181695 an amendment; the agreement text repeals 181695 except chapters I and III. The agreement ends on 31 December 2026; nothing later is archived.",
  "No executable rule; empty collections do not imply absence.",
  "LR5 improvement 2026-12-11: added the start of the general binding effect (7 October 2025, art. 32 of the Act of 5 December 1968, one year before the Gazette of 7 October 2026), quoted in e8, e9, e10; the agreement itself is valid from 1 July 2025.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-time-credit-cao-binding-2026-09-15 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### cao-deposit-notice-2026-04-23 p-664e6f1c5e1c55e1c0fab0b9 (context)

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

### cao-deposit-notice-2026-04-23 p-9320b1da518dc0c7b8915b98 (cited)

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

### cao-deposit-notice-2026-04-23 p-a231cf63d9211762fbeb98bd (context)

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

### cao-deposit-notice-2026-04-23 p-3814198bbd8a916ea18cc203 (context)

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

### pc124-time-credit-cao-binding-2026-09-15 p-03278e7473ef1a459dc11485 (cited)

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

### pc124-time-credit-cao-binding-2026-09-15 p-856723367ca35130e24da9d4 (context)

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

### pc124-time-credit-cao-binding-2026-09-15 p-f2f7df8c9a4c79654a8dfd7b (cited)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het tijdskrediet met motief.
```

### pc124-time-credit-cao-binding-2026-09-15 p-6765519db709e65265f43f35 (context)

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

### pc124-time-credit-cao-binding-2026-09-15 p-fa9530e0ee3298dba839e8dc (cited)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
```

### pc124-time-credit-cao-binding-2026-09-15 p-329a9af00daf696d667f1e18 (context)

```text
Art. 2. Deze collectieve arbeidsovereenkomst wordt gesloten in uitvoering van de collectieve arbeidsovereenkomst nr. 103 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen, gesloten in de Nationale Arbeidsraad op 27 juni 2012.
HOOFDSTUK II. - Recht op voltijds tijdskrediet of halftijdse loopbaanvermindering met motief
```

### pc124-time-credit-cao-binding-2026-09-15 p-6ace070b8041b840114a18cf (cited)

```text
Art. 3. In toepassing van artikel 4, § 4 van de voormelde collectieve arbeidsovereenkomst nr. 103, hebben de in artikel 1 bedoelde arbeiders recht op een voltijds tijdskrediet of een halftijdse loopbaanvermindering :
- tot maximaal 51 maanden voor de motieven bepaald in artikel 4, § 1, a°, b° en c° van de voormelde collectieve arbeidsovereenkomst nr. 103;
- tot maximaal 36 maanden voor het volgen van een opleiding zoals bepaald in artikel 4, § 2 van de voormelde collectieve arbeidsovereenkomst nr. 103.
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-time-credit-cao-binding-2026-09-15 p-811f4d6e6ac2efc2cc081080 (context)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2025 en houdt op van kracht te zijn op 31 december 2026.
Deze collectieve arbeidsovereenkomst heft vanaf 1 juli 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer 181695/CO/124) op, met uitzondering van hoofdstukken I en III (wijziging van de collectieve arbeidsovereenkomst van 10 december 2015 betreffende het tijdskrediet; registratienummer : 132264/CO/124) dat van toepassing blijft met dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 10 december 2015 die het wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-time-credit-cao-binding-2026-09-15 p-4867c8ee7756d3530dc4f0ba (context)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

## lk-c1d6b229-c603-43d4-9e7a-64babc6a332c

- inputSha256: `8cb15ed72469d0520111d1dbcc59f148822f05d760686df5858d64621480a1e0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c1d6b229-c603-43d4-9e7a-64babc6a332c",
 "kind": "reference",
 "title": "Programme Act (I) 2006 art. 154 (original text): the King sets the data groups of the self-employed Limosa declaration; RSVZ defines their content (Dutch text cross-refers to art. 150, French to art. 153)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-780d9ef1-f339-41fe-8732-1c158757b304"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-f9b218d85d3bef356956d4aa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 154. De Koning bepaalt de groepen gegevens die in de vooraf"
  },
  {
   "id": "e2",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-f9b218d85d3bef356956d4aa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gaande melding zoals bedoeld in artikel 150 moeten worden opgeno"
  },
  {
   "id": "e3",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-f9b218d85d3bef356956d4aa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "la déclaration préalable visée à l’article 153."
  },
  {
   "id": "e4",
   "sourceId": "programme-act-2006-limosa",
   "sourceSha256": "d5e7514a103e35fa39936c3d62dcd33fa405b870f61d7689eb690badc9961378",
   "passageId": "p-f9b218d85d3bef356956d4aa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bepaalt de inhoud van deze groepen gegevens."
  },
  {
   "id": "e5",
   "sourceId": "chamber-doc-51-2773-031",
   "sourceSha256": "b5ce7321405745087bbe2a5427652cab19b0c347890ff7df1b6e8b6c76ba5a7f",
   "passageId": "p-fa638ff53bf450cf03c10c1a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "figurer dans la déclaration préalable visée à l’article 153. voorafgaande melding zoals bedoeld in artikel 150 moe-"
  },
  {
   "id": "e6",
   "sourceId": "chamber-doc-51-2773-001",
   "sourceSha256": "16aa706634f6a8344c24d099581b0908c8aefe6b034f065985921319c9098092",
   "passageId": "p-3a4f9dcadc0db56e3383d5cd",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "rer dans la déclaration préalable visée à l’article 152. gaande melding zoals bedoeld in artikel 152 moeten worden"
  },
  {
   "id": "e7",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-ca518fe6d3fe75bc20083a8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van de wet van 30 juni 1971 betreffende de administratieve geldboeten"
  },
  {
   "id": "e8",
   "sourceId": "programme-act-2006-12-27",
   "sourceSha256": "bddc08c53a1f308757f03ed1eb8d97c9c6be29313feb50d8a6bc7f99fb3f62e5",
   "passageId": "p-e2aa1f2b9222527f22a4189e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."
  },
  {
   "id": "e9",
   "sourceId": "programme-act-2006-12-27-fr",
   "sourceSha256": "4050e307e6ebfc96ad712caef5ef8ea208aec95a873ac4701c7b9310e06b1569",
   "passageId": "p-1eba9e25b0d7492a5e48327f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."
  },
  {
   "id": "e10",
   "sourceId": "programme-act-2006-12-27-fr",
   "sourceSha256": "4050e307e6ebfc96ad712caef5ef8ea208aec95a873ac4701c7b9310e06b1569",
   "passageId": "p-66040b870d2528b9e7f3a96c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154"
  },
  {
   "id": "e11",
   "sourceId": "programme-act-2006-errata-2007-01-24",
   "sourceSha256": "2323a53918845d4646baf7a7159b5f93d1f0724121005e82de3b63606a6b3fae",
   "passageId": "p-bdc375151c6f638f92b8fbf7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 24 januari 2007"
  },
  {
   "id": "e12",
   "sourceId": "programme-act-2006-errata-2007-01-24",
   "sourceSha256": "2323a53918845d4646baf7a7159b5f93d1f0724121005e82de3b63606a6b3fae",
   "passageId": "p-575126d7f544f5e1a28e9512",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bladzijde 75180 : in de tekst van artikel 13"
  },
  {
   "id": "e13",
   "sourceId": "programme-act-2006-errata-2007-01-24",
   "sourceSha256": "2323a53918845d4646baf7a7159b5f93d1f0724121005e82de3b63606a6b3fae",
   "passageId": "p-575126d7f544f5e1a28e9512",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bladzijde 75183 : in de tekst van artikel 29"
  },
  {
   "id": "e14",
   "sourceId": "programme-act-2006-errata-2007-01-24",
   "sourceSha256": "2323a53918845d4646baf7a7159b5f93d1f0724121005e82de3b63606a6b3fae",
   "passageId": "p-575126d7f544f5e1a28e9512",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bladzijde 75184 : in de Nederlandse tekst van artikel 38"
  },
  {
   "id": "e15",
   "sourceId": "programme-act-2006-errata-2007-02-23",
   "sourceSha256": "5b44ec82c77896b6a95c3cf2887179d3fd22f1f754f60558fefac027c53da011",
   "passageId": "p-ae1fa2e3880cc7a01efff1a3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 23 februari 2007"
  },
  {
   "id": "e16",
   "sourceId": "programme-act-2006-errata-2007-02-23",
   "sourceSha256": "5b44ec82c77896b6a95c3cf2887179d3fd22f1f754f60558fefac027c53da011",
   "passageId": "p-d71b81a2ff823b8119252b89",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bladzijde 75204 : in de tekst van artikel 150"
  },
  {
   "id": "e17",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-def3153e633d38b2c8109f1b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."
  },
  {
   "id": "e18",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-494875a935f9e4ee1752cd9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."
  },
  {
   "id": "e19",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-30f0cbaf29de39f2755181a6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een elektronische melding doen, opgemaakt overeenkomstig artikel 154"
  },
  {
   "id": "e20",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-51d68d6da8bb27531cc90ade",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten"
  },
  {
   "id": "e21",
   "sourceId": "programme-act-2006-12-27-gazette",
   "sourceSha256": "b7bb2165045279d610dfa7dd838928660aa8c1a241e85b44a922b61607ff19f2",
   "passageId": "p-3ee6d05e88ee4137e0b069e9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inhoudstafel van 28 december 2006"
  },
  {
   "id": "e22",
   "sourceId": "programme-act-2006-12-27-gazette-fr",
   "sourceSha256": "ffbc1a55f4fdd987d93fc7f228cbb3bb7fa9d3cd01b7acaaeef3f2c16a546efb",
   "passageId": "p-bdf22525f564b1ff1b4f9cd7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Sommaire du 28 décembre 2006"
  }
 ],
 "actor": {
  "text": "The King (data groups) and RSVZ (content of the groups).",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "The King determines the data groups of the prior declaration of posted self-employed persons; RSVZ defines their content.",
  "evidenceIds": [
   "e1",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "The Dutch text refers to the prior declaration 'referred to in article 150' while the French text refers to article 153, which contains that declaration. The Dutch reference is a renumbering slip: it already appears in the text adopted by the Chamber, the bill read article 152 in both languages, and art. 150 of the Act amends the Act of 30 June 1971 on administrative fines.",
   "evidenceIds": [
    "e2",
    "e3",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  },
  {
   "text": "Never corrected: the errata to the Act of 24 January 2007 (arts. 13, 29, 30 and 38, a place name and the list of Senate documents) and 23 February 2007 (art. 150 only) do not touch art. 154, and the Justel consolidations still read 'artikel 150' in Dutch and 'l'article 153' in French.",
   "evidenceIds": [
    "e8",
    "e9",
    "e11",
    "e12",
    "e13",
    "e14",
    "e15",
    "e16"
   ]
  },
  {
   "text": "Original Gazette text (28 December 2006, numac 2006021362), checked in both full language versions: the Dutch art. 154 already reads 'zoals bedoeld in artikel 150' and the French 'visée à l'article 153'. In the same Dutch text, art. 153 is the article that creates the declaration 'opgemaakt overeenkomstig artikel 154', and art. 150 amends the Act of 30 June 1971 on administrative fines, so the slip was published as adopted.",
   "evidenceIds": [
    "e17",
    "e18",
    "e19",
    "e20",
    "e21",
    "e22"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "The Dutch text refers to art. 150 and the French to art. 153. The slip is in the original Gazette text of 28 December 2006 in both full language versions (programme-act-2006-12-27-gazette, p-def3153e633d38b2c8109f1b: 'artikel 150'; programme-act-2006-12-27-gazette-fr, p-494875a935f9e4ee1752cd9a: 'l'article 153'; checked 9 December 2026) and already in the text the Chamber adopted (Chamber doc 51 2773/031, archived as chamber-doc-51-2773-031). The bill (Chamber doc 51 2773/001, where the provision is art. 153) read art. 152 in both languages, so it is a Dutch renumbering slip. Art. 150 of the Act amends the Act of 30 June 1971 on administrative fines and is unrelated. The two language versions are equally authentic; both point at the same delegation to the King and no Flie behaviour depends on the discrepancy (documentation only). It was never corrected: the Justel Dutch consolidation (programme-act-2006-12-27, text to 4 June 2024) still reads 'artikel 150', the French consolidation (programme-act-2006-12-27-fr) reads 'l'article 153', and neither erratum (Gazette 24 January 2007: arts. 13, 29, 30, 38, a place name and the Senate documents list; Gazette 23 February 2007: art. 150, 'artikel 141' for 'artikel 138') concerns art. 154. The Justel title block lists only the January erratum; the February one is annotated at art. 150.",
  "Delegation only: the data groups are in the implementing royal decree and RSVZ instructions, not read here.",
  "Research proposition only, not legal advice and not an executable rule; review is pending.",
  "Follow-up 2026-12-09: The suspected Gazette error is settled: the Dutch text published on 28 December 2006 reads art. 150 and the French text art. 153, exactly as the two consolidations do, so the slip is in the original publication and was never corrected; art. 153 is meant, and no Flie behaviour depends on it (documentation only). Current rule (Justel consolidation to 4 June 2024): lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc (arts. 153-154, risk sectors since 1 January 2019).",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2006-12-27-fr, programme-act-2006-12-27-gazette-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### programme-act-2006-limosa p-2159f3f146b0c28f2c04c647 (context)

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

### programme-act-2006-limosa p-f9b218d85d3bef356956d4aa (cited)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de vooraf­ Art. 154. Le Roi détermine les groupes de données qui doivent
gaande melding zoals bedoeld in artikel 150 moeten worden opgeno­ ﬁgurer dans la déclaration préalable visée à l’article 153.
men.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen L’Institut national d’assurances sociales pour travailleurs indépen­
bepaalt de inhoud van deze groepen gegevens. dants déﬁnit le contenu de ces groupes de données.
Onderafdeling 2. — Verplichtingen Sous-Section 2. — Obligation des utilisateurs
van de eindgebruikers of opdrachtgevers ﬁnaux ou des commanditaires
```

### programme-act-2006-limosa p-b29e4661e4f48b2036c5797f (context)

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

### chamber-doc-51-2773-031 p-00b745dbc5849859972bcd88 (context)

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

### chamber-doc-51-2773-031 p-fa638ff53bf450cf03c10c1a (cited)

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

### chamber-doc-51-2773-031 p-0b8418d82daa905ef8687b7c (context)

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

### chamber-doc-51-2773-001 p-48dd3434da539d5818f83ad1 (context)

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

### chamber-doc-51-2773-001 p-3a4f9dcadc0db56e3383d5cd (cited)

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

### chamber-doc-51-2773-001 p-80ca61235d00936aebe71486 (context)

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

### programme-act-2006-12-27 p-5cd2c7ed933a83293abf43f9 (context)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische herori�ntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### programme-act-2006-12-27 p-ca518fe6d3fe75bc20083a8f (cited)

```text
Art. 150. Artikel 1bis, � 1, 5�, van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten, vervangen bij de wet van 23 maart 1994 en gewijzigd bij de wetten van 23 maart 1999, 24 december 1999, 26 juni 2000 en 24 januari 2003, word aangevuld met de volgende leden :
" D), a) van 1.875 tot 6.250 euro, aan de werkgever, zijn aangestelden of lasthebbers die zich niet schikken naar de bepalingen voorgeschreven door het hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan;
b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van (artikel 141 van de programmawet (I) van 27 december 2006) ". <Erratum, zie B.St. 23-02-2007, p. 8822>
```

### programme-act-2006-12-27 p-1d6f824867549719ff8a485a (context)

```text
Art. 151. In artikel 11, tweede lid van voornoemde wet van 30 juni 1971, gewijzigd bij de wetten van 10 april 1973, 4 augustus 1978, het koninklijk besluit nr. 5 van 23 oktober 1978, en de wetten van 2 juli 1981, 24 juli 1987, 30 december 1988, 22 december 1989, 20 juli 1991, 5 augustus 1992, 1 juni 1993, 23 maart 1994, 30 maart 1994, 23 maart 1999, 26 maart 1999, 26 juni 2000 en 24 januari 2003, worden de woorden " en C, a) en b) " vervangen door de woorden " en C, a) en b) en D, a) en b) ".
```

### programme-act-2006-12-27 p-2abb0c90b0716c1e7bff40cc (context)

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

### programme-act-2006-12-27 p-e2aa1f2b9222527f22a4189e (cited)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (context)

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

### programme-act-2006-12-27-fr p-66040b870d2528b9e7f3a96c (context)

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

### programme-act-2006-12-27-fr p-1eba9e25b0d7492a5e48327f (cited)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-section 2. - Obligation des utilisateurs finaux ou des commanditaires.
```

### programme-act-2006-12-27-fr p-30f0acd0e796f2dc578587f8 (context)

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

### programme-act-2006-12-27-fr p-27086c3e6593362fe491d485 (context)

```text
Art. 152. Dans l'article 13ter de la loi précitée du 30 juin 1971, inséré par la loi-programme du 27 décembre 2005, les mots " - 1erbis, 5°, D, a et b " sont insérés entre les mots " - 1erbis, 5°, C " et " 1erbis, 6°, a, b, c, d, e et f ".
Section 3. - Déclaration préalable pour les indépendants détachés.
Sous-section 1re. - La déclaration préalable.
```

### programme-act-2006-errata-2007-01-24 p-bdc375151c6f638f92b8fbf7 (cited)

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

### programme-act-2006-errata-2007-01-24 p-575126d7f544f5e1a28e9512 (context)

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

### programme-act-2006-errata-2007-01-24 p-300fda9a03ec02fdad424af4 (context)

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

### programme-act-2006-errata-2007-02-23 p-ae1fa2e3880cc7a01efff1a3 (cited)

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

### programme-act-2006-errata-2007-02-23 p-d71b81a2ff823b8119252b89 (context)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (1). - Errata
In het Belgisch Staatsblad van 28 december 2006, derde editie, nr.424 :
- bladzijde 75204 : in de tekst van artikel 150 « artikel 141 van de programmawet (1) 27 december 2006 » lezen in plaats van « artikel 138 van de programmawet (1) van 27 december 2007 ».
```

### programme-act-2006-errata-2007-02-23 p-40432dd12f3580946e6182c2 (context)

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

### programme-act-2006-12-27-gazette p-30f0cbaf29de39f2755181a6 (context)

```text
Art. 153. Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Voorafgaandelijk aan de aanvang van zijn stage op het Belgische grondgebied, moet de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, of de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
```

### programme-act-2006-12-27-gazette p-def3153e633d38b2c8109f1b (cited)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen
van de eindgebruikers of opdrachtgevers
```

### programme-act-2006-12-27-gazette p-efa66e8ced311b1489cb337c (context)

```text
Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
Afdeling 4. - Toezicht en sancties
```

### programme-act-2006-12-27-gazette-fr p-b2be164e692999709275516a (context)

```text
Art. 153. Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Préalablement au début de son stage sur le territoire belge, le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants, une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Lorsque l'indépendant détaché ou son mandataire ou le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
```

### programme-act-2006-12-27-gazette-fr p-494875a935f9e4ee1752cd9a (cited)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-Section 2. - Obligation des utilisateurs
finaux ou des commanditaires
```

### programme-act-2006-12-27-gazette-fr p-4f2a55aa76faedee84cf11b2 (context)

```text
Art. 155. Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° et 10°, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
Section 4. - Surveillance et sanctions
```

### programme-act-2006-12-27-gazette p-53f05e9de7ef6ee19d55861d (context)

```text
Art. 152. In artikel 13ter van voornoemde wet van 30 juni 1971, ingevoegd bij de programmawet van 27 december 2005, worden de woorden « - 1bis, 5°, D, a en b « ingevoegd tussen de woorden « - 1bis, 5°, C » en de woorden « 1bis, 6°, a, b, c, d, e en f ».
Afdeling 3. - Voorafgaande melding voor gedetacheerde zelfstandigen
Onderafdeling 1. - De voorafgaande melding
```

### programme-act-2006-12-27-gazette p-f85c0de38f11cc3d92ae44fc (context)

```text
Art. 149. Artikel 69 van de wet van 4 augustus 1978 tot economische heroriëntering wordt opgeheven.
Onderonderafdeling 5. - Wijziging van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten
```

### programme-act-2006-12-27-gazette p-51d68d6da8bb27531cc90ade (cited)

```text
Art. 150. Artikel 1bis, § 1, 5°, van de wet van 30 juni 1971 betreffende de administratieve geldboeten toepasselijk in geval van inbreuk op sommige sociale wetten, vervangen bij de wet van 23 maart 1994 en gewijzigd bij de wetten van 23 maart 1999, 24 december 1999, 26 juni 2000 en 24 januari 2003, word aangevuld met de volgende leden :
« D), a) van 1.875 tot 6.250 euro, aan de werkgever, zijn aangestelden of lasthebbers die zich niet schikken naar de bepalingen voorgeschreven door het hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006 en de uitvoeringsbesluiten ervan;
b) van 125 tot 1.250 euro, al wie die zich niet schikt naar de bepalingen van artikel 138 van de programmawet (I) van 27 december 2007 ».
```

### programme-act-2006-12-27-gazette p-068eb0a675d19d80505adb24 (context)

```text
Art. 151. In artikel 11, tweede lid van voornoemde wet van 30 juni 1971, gewijzigd bij de wetten van 10 april 1973, 4 augustus 1978, het koninklijk besluit nr. 5 van 23 oktober 1978, en de wetten van 2 juli 1981, 24 juli 1987, 30 december 1988, 22 december 1989, 20 juli 1991, 5 augustus 1992, 1 juni 1993, 23 maart 1994, 30 maart 1994, 23 maart 1999, 26 maart 1999, 26 juni 2000 et 24 januari 2003, worden de woorden « en C, a) en b) » vervangen door de woorden « en C, a) en b) en D, a) en b) ».
```

### programme-act-2006-12-27-gazette p-3ee6d05e88ee4137e0b069e9 (cited)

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

### programme-act-2006-12-27-gazette p-89253eb9b608b809d754831f (context)

```text
Federale Overheidsdienst Kanselarij van de Eerste Minister
27 DECEMBER 2006. - Programmawet (I) (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
TITEL I. - Algemene bepaling
```

### programme-act-2006-12-27-gazette-fr p-bdf22525f564b1ff1b4f9cd7 (cited)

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

### programme-act-2006-12-27-gazette-fr p-feb0c3a6c1ff0aae8c980371 (context)

```text
Service public fédéral Chancellerie du Premier Ministre
27 DECEMBRE 2006. - Loi-programme (I) (1)
ALBERT II, Roi des Belges,
A tous, présents et à venir, Salut.
Les Chambres ont adopté et Nous sanctionnons ce qui suit :
TITRE Ier. - Disposition générale
```

## lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d

- inputSha256: `238321d8756ecf5699cce9ec7be9825f25d861befcd8c484ebeb6d23d2ffd111`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d",
 "kind": "financial",
 "title": "Conditional employer half-payment for unworked bad-weather hours",
 "actor": {
  "text": "Employer of a worker covered by article 1.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "May pay half the normal wage for unworked hours only where the construction workers' subsistence security fund pays the complement.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Worker fit on presenting for work; cannot continue work already in progress due to bad weather; fund pays complement.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 4 releases the employer from the article 2 payment if the worker disregards the specified instructions that day: stopping, resumption, availability or article 3(2) tasks.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "Applies to hours not worked following interruption.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "One half (50%) of normal wage for unworked hours, not half of the entire day's wage.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "This is an extraction limitation, not a change to the legal wording.",
  "Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.",
  "Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.",
  "Verify fund coverage, relevant employer categories, weather-stamp arrangements, actual payroll method, and relationship to guaranteed wage and unemployment. Never reduce wages on the basis of weather data alone. Official corroboration: https://www.socialsecurity.be/employer/instructions/drs/fr/latest/instructions/onemrva/scenario_06/what.html and https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector---slecht-weer.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5753c1e1abfaa2c7cc0efbff",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"
  },
  {
   "id": "e2",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5e7e9c625e2bc683e8b5e800",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."
  },
  {
   "id": "e3",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-f20c12e46c9d7c8f42ffd19e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"
  },
  {
   "id": "e4",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-f20c12e46c9d7c8f42ffd19e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° de stopzetting van het werk;\n2° de hervatting van het werk;\n3° het ter beschikking blijven van de werkgever;\n4° de vervulling van de in artikel 3, tweede lid, bedoelde taken."
  }
 ]
}
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (context)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (context)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

## lk-e31b338b-abb6-40dc-9500-8c5e75017ef4

- inputSha256: `2c5ed1195011476f28c0d455eb71dd749dc5bc3c220e6d85418143b706ba3c54`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e31b338b-abb6-40dc-9500-8c5e75017ef4",
 "kind": "threshold",
 "title": "Brussels road-works decree of 4 April 2019, art. 35: a lane kept permanently free for fire and emergency medical vehicles between the site footprint and the opposite pavement is at least 3 m wide if the footprint is at most 20 m long, 3.5 m up to 50 m and 4 m beyond (except on roads 4 m wide or less); a turning zone of 11 m inner and 15 m outer radius is kept free where emergency vehicles may manoeuvre; the lane edge is at most 10 m from the façades; otherwise the SIAMU's opinion is attached to the authorisation application or start notice",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Une zone de circulation est, en permanence, maintenue libre de tout obstacle entre l'emprise du chantier et le trottoir opposé, en vue de permettre la circulation des véhicules assurant des services d'incendie ou d'aide médicale urgente. Sauf dans les voiries présentant une largeur de 4 mètres ou moins, cette zone présente une largeur de :"
  },
  {
   "id": "e2",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1° Minimum 3 mètres, lorsque la longueur de l'emprise du chantier n'excède pas 20 mètres;"
  },
  {
   "id": "e3",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° Minimum 3,5 mètres, lorsque la longueur de l'emprise du chantier excède 20 mètres mais n'excède pas 50 mètres;"
  },
  {
   "id": "e4",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° Minimum 4 mètres, lorsque la longueur de l'emprise du chantier excède 50 mètres."
  },
  {
   "id": "e5",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Lorsque l'emprise du chantier se trouve sur ou à proximité d'un endroit où les véhicules de secours sont susceptibles de manoeuvrer, une zone de braquage de 11 mètres de rayon intérieur et de 15 mètres de rayon extérieur est, en permanence, maintenue libre de tout obstacle."
  },
  {
   "id": "e6",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "La limite de la zone de circulation ne peut pas être située à plus de 10 mètres du plan des façades."
  },
  {
   "id": "e7",
   "sourceId": "brussels-road-works-implementing-decree-2019-04-04",
   "sourceSha256": "a66d566b0e9574c4f771dcd515edf4e4be1da4650d62ac6ceaca314c17d98e70",
   "passageId": "p-1977135873f09a92ec9c79a1",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Si ces prescriptions ne peuvent pas être respectées, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis du SIAMU et le joint à sa demande d'autorisation d'exécution de chantier, ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation."
  },
  {
   "id": "e8",
   "sourceId": "brussels-roadworks-decree-2019-gazette-annexes",
   "sourceSha256": "1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4",
   "passageId": "p-6bb9998fec128aa6f4a6cb8a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt voortdurend een verkeerszone vrijgehouden van ieder"
  },
  {
   "id": "e9",
   "sourceId": "brussels-roadworks-decree-2019-gazette-annexes",
   "sourceSha256": "1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4",
   "passageId": "p-6bb9998fec128aa6f4a6cb8a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of de leidende verzoeker het advies van de DBDMH bij een gecoördi-"
  },
  {
   "id": "e10",
   "sourceId": "brussels-roadworks-decree-2019-gazette-annexes",
   "sourceSha256": "1b481d95aac55c16b2d2b83f2c62bfb46cd37394df5c47a32a058f4ed7a885f4",
   "passageId": "p-6bb9998fec128aa6f4a6cb8a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "l’impétrant-pilote en cas de chantier coordonné, requiert l’avis du"
  }
 ],
 "actor": {
  "text": "The impétrant, or the lead impétrant of a coordinated site.",
  "evidenceIds": [
   "e7",
   "e10"
  ]
 },
 "action": {
  "text": "A traffic zone free of any obstacle is permanently kept between the site footprint and the opposite pavement for fire and emergency medical vehicles.",
  "evidenceIds": [
   "e1",
   "e8"
  ]
 },
 "conditions": [
  {
   "text": "Where the footprint is on or near a place where emergency vehicles may manoeuvre, a turning zone with an inner radius of 11 m and outer radius of 15 m is permanently kept free.",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "The edge of the traffic zone may not be more than 10 m from the plane of the façades.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The minimum widths do not apply on roads 4 m wide or less.",
   "evidenceIds": [
    "e1"
   ]
  },
  {
   "text": "If these requirements cannot be met, the impétrant asks the opinion of the SIAMU (Brussels fire and emergency medical service) and attaches it to its site-execution authorisation application, or to its start notice if the site needs no authorisation.",
   "evidenceIds": [
    "e7",
    "e9",
    "e10"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Minimum width 3 m (footprint up to 20 m long), 3.5 m (over 20 m up to 50 m), 4 m (over 50 m); turning zone 11 m / 15 m radius; at most 10 m from the façades.",
   "evidenceIds": [
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "limitations": [
  "Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 31 to 38 neighbourhood and art. 35 (p-1977135873f09a92ec9c79a1).",
  "Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.",
  "The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.",
  "Whether the widths are measured from the fence or from the footprint edge is not stated beyond 'entre l'emprise du chantier et le trottoir opposé'.",
  "For Flie: A site set-up checklist could show these widths for the office or site manager to confirm on site, as the company's own check. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.",
  "Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-821864c7-e843-4bc3-9d3b-88acdb845367 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. SIAMU is the Brussels fire and emergency medical service, DBDMH in the Dutch column. The text says the impétrant asks for ('requiert') the SIAMU opinion; obtaining a favourable one is not required by the wording. Flie can only remind the office of these widths; it cannot measure the street and must not present a result as compliance.",
  "Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.",
  "Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ]
}
```

### brussels-road-works-implementing-decree-2019-04-04 p-8d2c1ee0dd387a23467869be (context)

```text
Art. 34. Accessibilité des propriétés riveraines
Les accès aux immeubles riverains sont rendus accessibles par une passerelle conforme aux exigences reprises en annexe 4, titre II.
```

### brussels-road-works-implementing-decree-2019-04-04 p-1977135873f09a92ec9c79a1 (cited)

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

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (context)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-roadworks-decree-2019-gazette-annexes p-2d42965c9446107466a07bd7 (context)

```text
Art. 34. Accessibilité des propriétés riveraines Art. 34. Toegang tot de naburige eigendommen
Les accès aux immeubles riverains sont rendus accessibles par une De naburige gebouwen zijn toegankelijk gemaakt via een loopplank
passerelle conforme aux exigences reprises en annexe 4, titre II. die voldoet aan de eisen van bijlage 4, titel II.
```

### brussels-roadworks-decree-2019-gazette-annexes p-6bb9998fec128aa6f4a6cb8a (cited)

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

### brussels-roadworks-decree-2019-gazette-annexes p-88496abff0d920ab7642a225 (context)

```text
SIAMU et le joint à sa demande d’autorisation d’exécution de chantier, neerde bouwplaats en voegt hij dit bij zijn aanvraag tot uitvoeringsver-
ou à son avis de démarrage de chantier si le chantier n’est pas soumis gunning, of zijn bericht van opstarting van de bouwplaats indien de
à autorisation. bouwplaats niet aan een vergunning is onderworpen.
41258 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

## lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7

- inputSha256: `2ccb5fd58ee6048195412112dbf2a1a403e1aa4c90f3a7d0e4c87a880f310500`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "66ae42dc3d55ede7013083b9c18195d8566aca8019491915aff5c6e051a828c6"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7",
 "kind": "prohibition",
 "title": "Brussels pesticides ordinance art. 8 § 1: protected groundwater and nature areas",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e11",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"
  },
  {
   "id": "e12",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"
  },
  {
   "id": "e13",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"
  },
  {
   "id": "e25",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"
  },
  {
   "id": "e26",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002"
  },
  {
   "id": "e27",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;"
  },
  {
   "id": "e28",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"
  },
  {
   "id": "e29",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;"
  },
  {
   "id": "e30",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "f) de Natura 2000-gebieden bedoeld in artikel 3, 27"
  },
  {
   "id": "e33",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking op de artikelen 6, "
  },
  {
   "id": "e34",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met naleving van de beginselen van ge"
  },
  {
   "id": "e35",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De gebruikte pesticiden mogen geen symbool T of C dragen"
  },
  {
   "id": "e36",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"
  },
  {
   "id": "e37",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De afwijkingsregeling die van toepassing is op artikel 8, "
  },
  {
   "id": "e47",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie."
  },
  {
   "id": "e48",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-2a9724fa23b8b82b6541042a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"
  },
  {
   "id": "e14",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :"
  },
  {
   "id": "e38",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;"
  },
  {
   "id": "e15",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013"
  },
  {
   "id": "e39",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de voorkeur geeft aan niet-chemische alternatieve methoden;"
  },
  {
   "id": "e40",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;"
  },
  {
   "id": "e41",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;"
  },
  {
   "id": "e42",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "bepaalde bufferzones respecteert;"
  },
  {
   "id": "e43",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-530588b0b53446604caf5345",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu."
  },
  {
   "id": "e60",
   "sourceId": "brussels-plant-protection-low-risk-decree-2024-06-06",
   "sourceSha256": "4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659",
   "passageId": "p-f8472ad5ad8e3b9464339b53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden aangevuld met onderstaande voorwaarden"
  },
  {
   "id": "e61",
   "sourceId": "brussels-plant-protection-low-risk-decree-2024-06-06",
   "sourceSha256": "4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659",
   "passageId": "p-f8472ad5ad8e3b9464339b53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel"
  },
  {
   "id": "e62",
   "sourceId": "brussels-plant-protection-low-risk-decree-2024-06-06",
   "sourceSha256": "4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659",
   "passageId": "p-f8472ad5ad8e3b9464339b53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert"
  },
  {
   "id": "e63",
   "sourceId": "brussels-plant-protection-low-risk-decree-2024-06-06",
   "sourceSha256": "4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659",
   "passageId": "p-f8472ad5ad8e3b9464339b53",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"
  },
  {
   "id": "e64",
   "sourceId": "brussels-plant-protection-low-risk-decree-2024-06-06",
   "sourceSha256": "4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659",
   "passageId": "p-a92553b65c94b748fa7e75e3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Inwerkingtreding : 27 juli 2024"
  },
  {
   "id": "e65",
   "sourceId": "brussels-plant-protection-low-risk-decree-2024-06-06",
   "sourceSha256": "4488f5549bb6663dacfe97afff04761325003f12d5926f7d6d77d52bbd384659",
   "passageId": "p-a5c55e3ec9739a6bf12c034b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9"
  },
  {
   "id": "e70",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-e02b8e1a163ac751fedb2a9c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, "
  },
  {
   "id": "e71",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-e02b8e1a163ac751fedb2a9c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is de toegang tot het deel van de in de artikelen 6 tot en met 8"
  },
  {
   "id": "e72",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-e02b8e1a163ac751fedb2a9c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die informatieve aanplakking wordt ten minste vierentwintig uur"
  },
  {
   "id": "e73",
   "sourceId": "brussels-pesticides-ordinance-2013-06-20",
   "sourceSha256": "1ec05cabf3b4af950d93ccdc25b00e776f7eeb48bb448ea70ae8bff09ae3200f",
   "passageId": "p-00b2259bb0e695f92572d6c4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt"
  }
 ],
 "actor": {
  "text": "User of plant protection products within listed Brussels protection zones.",
  "evidenceIds": [
   "e25",
   "e26",
   "e27",
   "e28",
   "e29",
   "e30",
   "e47",
   "e48"
  ]
 },
 "action": {
  "text": "Does not apply pesticides in the zones expressly listed in Article 8, § 1, except where the applicable derogation regime permits it. The list is not exhaustive of all regional pesticide prohibitions.",
  "evidenceIds": [
   "e25",
   "e26",
   "e27",
   "e28",
   "e29",
   "e30"
  ]
 },
 "conditions": [
  {
   "text": "Zones of art. 8, § 1: the groundwater protection zones of types I and II, and from 1 January 2016 type III, of the Brussels decree of 19 September 2002; a circle 10 metres in diameter around groundwater catchment installations, in use or not; nature reserves (arts. 25, 26 and 32), forest reserves (art. 36) and Natura 2000 areas of the nature-conservation ordinance of 1 March 2012, without prejudice to prohibitions adopted under its Article 47, § 2. Article 8, § 3 permits the Government to add protected areas.",
   "evidenceIds": [
    "e25",
    "e26",
    "e27",
    "e28",
    "e29",
    "e30",
    "e47",
    "e48"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2. The derogation is available only subject to the cumulative conditions of art. 9, § 4: the owner and/or manager of the area to be treated makes sure that the person applying the pesticides uses them only when the available non-chemical methods prove ineffective, holds at least a P2 phytolicence ('Professioneel gebruik') under the royal decree of 19 March 2013, follows the integrated pest management principles of annex I and prefers non-chemical alternatives, uses suitable, well-adjusted drift-limiting equipment in good condition, follows the label and packaging recommendations, respects the buffer zones of art. 8, § 2 and takes all other appropriate measures to avoid harm to the environment. Since 27 July 2024 the decree of 6 June 2024, art. 5, adds that the owner and/or manager makes sure the user reports the exceptional use to Leefmilieu Brussel beforehand by e-mail (date, enterprise number of the applying company, art. 9, § 1 reason and product name) at least 2 working days before the planned date (owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016 and lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11). Under decree art. 2, § 2 (in force from the first day of the thirteenth month after publication on 17 July 2024), products other than low-risk ones may be used in the Region only under the conditions of art. 9, §§ 1 and 4 (see lk-cb2e1073-29db-4f17-a645-f226e914ad10). Every use under art. 9, § 1 also triggers art. 10 (no public access to the treated part of places visited by the public during treatment and the re-entry period; demarcation and a notice posted at least 24 hours before use) and art. 11 (the manager of the treated area keeps a register of the pesticides used for at least three years).",
   "evidenceIds": [
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13",
    "e14",
    "e38",
    "e15",
    "e39",
    "e40",
    "e41",
    "e42",
    "e43",
    "e60",
    "e61",
    "e62",
    "e63",
    "e64",
    "e65",
    "e70",
    "e71",
    "e72",
    "e73"
   ]
  },
  {
   "text": "For the nature reserves, forest reserves and Natura 2000 areas of art. 8, § 1, d) to f), the derogation regime is that of arts. 27, 38 and 47 of the nature-conservation ordinance of 1 March 2012, not art. 9, § 1 of this ordinance.",
   "evidenceIds": [
    "e37"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "GPT-6.2 draft correction 2026-12-11: the 10 m catchment diameter is retained. The published-text reproduction of the Brussels Government decree of 23 November 2017 (NUMAC 2017031729), Article 1, adds aquatic risk zones under Article 8, § 1, including water/banks, specified connected hardstanding and qualifying contiguous runoff slopes. Obtain authenticated current text and version-bound archive evidence; search existing records for that decree before linking or adding claims. Do not infer Article 9 permission for added zones. Independent final-digest review required.",
  "Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.",
  "Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.",
  "Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.",
  "LR5 improvement 2026-12-15: the art. 9 derogation now states its cumulative art. 9, § 4 conditions, the decree of 6 June 2024 (arts. 2 and 5) and the art. 10 and 11 duties attached to every derogated use, verified against the archived texts; DEPENDS_ON lk-85eaf370 added.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-pesticides-ordinance-2013-06-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378",
   "evidenceIds": [
    "e25",
    "e26",
    "e27",
    "e28",
    "e29",
    "e30",
    "e33",
    "e11",
    "e34",
    "e12",
    "e35",
    "e36",
    "e13",
    "e37"
   ],
   "note": "Independently applicable research claim retaining original version-bound evidence."
  },
  {
   "type": "DEPENDS_ON",
   "target": "lk-85eaf370-389b-474a-8ec2-2b7c8c49e016",
   "evidenceIds": [
    "e33",
    "e14",
    "e60"
   ],
   "note": "The art. 9, § 1 derogation stated in the exceptions is subject to the art. 9, § 4 conditions and the decree of 6 June 2024, art. 5 notice, owned by lk-85eaf370."
  }
 ]
}
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (context)

```text
Art. 8. § 1. Het gebruik van pesticiden is verboden in :
a) de beschermingsgebieden van type I en II bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud;
b) de beschermingsgebieden van type III bedoeld in artikel 1 van het besluit van de Brusselse Hoofdstedelijke Regering van 19 september 2002 houdende afbakening van een beschermingszone rondom grondwaterwinningen in het Ter Kamerenbos en onder de Lotharingendreef in het Zoniënwoud, vanaf 1 januari 2016;
c) de beschermingsgebieden van al dan niet in gebruik zijnde grondwaterwinningsgebieden, afgebakend door een kring met een diameter van 10 meter rond de waterwinningsinstallaties;
d) de natuurgebieden bedoeld in de artikelen 25, 26 en 32 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
e) de bosreservaten bedoeld in artikel 36 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
f) de Natura 2000-gebieden bedoeld in artikel 3, 27° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, onverminderd de verbodsbepalingen die genomen worden krachtens artikel 47, § 2 van deze ordonnantie.
§ 2. De toepassing van pesticiden is verboden in de volgende bufferzones :
1° langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide krachtens het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik;
2° langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van één meter;
3° stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 % en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling.
§ 3. De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen om de risico's te beperken voor de gezondheid van mens en dier, het leefmilieu en het specifieke gebruik van water bestemd voor menselijk gebruik gekoppeld aan het gebruik van pesticiden in specifieke gebieden.
Afdeling 3. - Gemeenschappelijke bepalingen voor openbare ruimten en kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited)

```text
Art. 9. § 1. In afwijking op de artikelen 6, § 1, 7, § 1 en 8, § 1, a), tot en met c), mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed met naleving van de beginselen van geïntegreerde gewasbescherming, in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :
1° Carduus crispus, Cirsium palustre, Cirsium lanceolatum, Cirsium arvense en Rumex;
2° invasieve soorten;
3° schadelijke organismen zoals gedefinieerd in het koninklijk besluit van 10 augustus 2005 betreffende de bestrijding van voor planten en plantaardige producten schadelijke organismen.
De gebruikte pesticiden mogen geen symbool T of C dragen zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05, SGH06 of SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
De Regering kan andere soorten identificeren waarop een behandeling met pesticiden is toegestaan in overeenstemming met deze paragraaf. Ze kan ook de lijst met symbolen, risicozinnen en werkzame stoffen in pesticiden die niet gebruikt mogen worden krachtens deze paragraaf, aanvullen en wijzigen.
§ 2. De afwijkingsregeling die van toepassing is op artikel 8, § 1, d) tot en met f) is de regeling die van toepassing is op de artikelen 27, 38 en 47 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
§ 3. Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8, § 2.
§ 4. In de gevallen bedoeld in § 1 vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :
1° slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;
2° minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
3° de beginselen van geïntegreerde gewasbescherming bedoeld in bijlage I naleeft en de voorkeur geeft aan niet-chemische alternatieve methoden;
4° geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;
5° zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;
6° de in artikel 8, § 2 bepaalde bufferzones respecteert;
7° alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu.
De Regering kan de in deze paragraaf bedoelde gebruiksvoorwaarden aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (context)

```text
Art. 10. § 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2 en 9, § 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 geïdentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
§ 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 geïdentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur vóór het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
§ 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (context)

```text
Art. 7. § 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
§ 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-54c6428dcc29edf62d96a294 (context)

```text
Art. 4. Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico, toegestaan overeenkomstig artikel 2, § 2, of artikel 3, §§ 1 en 3, zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing.
HOOFDSTUK II. - Toevoeging van gebruiksvoorwaarden in artikel 9, § 4, van de ordonnantie
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-f8472ad5ad8e3b9464339b53 (cited)

```text
Art. 5. De gebruiksvoorwaarden zoals vastgesteld in artikel 9, § 4, van de ordonnantie worden aangevuld met onderstaande voorwaarden:
- de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9, § 1, van de ordonnantie en de naam van het product, ten minste 2 werkdagen vóór de geplande datum van gebruik.
De Minister kan het formaat en de communicatiekanalen voor deze kennisgeving bepalen.
HOOFDSTUK III. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-446ff841f1256994ff843794 (context)

```text
Art. 6. In artikel 5, tweede lid, van het besluit van de regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden "dan is de opslag" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-ffefc435d93281376bda9034 (context)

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
Dossiernummer : 2024060607
Naar boven
Naar boven
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a92553b65c94b748fa7e75e3 (cited)

```text
Titel
2024006081
6 JUNI 2024. - Besluit van de Brusselse Hoofdstedelijke Regering tot reglementering van het gebruik van gewasbeschermingsmiddelen, behalve die met een laag risico, tot toevoeging van gebruiksvoorwaarden aan de afwijkingen bedoeld in artikel 9 van de ordonnantie van 20 juni 2013 en tot wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 17 juli 2024
Nummer: 2024006081
bladzijde: 85717
Dossiernummer: 2024-06-06/07
Inwerkingtreding : 27 juli 2024
Deze tekst wijzigt de volgende tekst:
2015031494
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-7c5cb27cd05c03ebf250cdbd (context)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-3b9b9a2d18feb320c241ce6e (context)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1° "ordonnantie": de ordonnantie van 20 juni 2013 betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest;
2° "gewasbeschermingsmiddelen met een laag risico": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
3° "basisstof": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
4° " gewasbeschermingsmiddel dat in de biologische landbouw mag worden gebruikt": om het even welk gewasbeschermingsmiddel dat uitsluitend werkzame stoffen bevat die mogen worden gebruikt in de biologische landbouw, overeenkomstig bijlage I van uitvoeringsverordening (EU) 2021/1165 van de Commissie van 15 juli 2021 betreffende de toelating van bepaalde producten en stoffen voor gebruik in de biologische productie en de opstelling van de lijsten van die producten en stoffen;
5° "plantaardige productie": de beroepsactiviteit betreffende het inzaaien, het aanplanten, het onderhoud of de oogst van planten of plantaardige producten voor ofwel commerciële doeleinden, ofwel zelfproductie wanneer het gaat om openbare diensten, met inbegrip van landbouw, tuinbouw, de productie van voeder-, sier- of energiegewassen, of elk ander type van marktgewassen, met inbegrip van de gewassen die verwant zijn met de teelt van landbouwhuisdieren;
6° "oppervlak voor plantaardige productie": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie, met uitsluiting van agro-ecologische infrastructuren die eraan grenzen zoals hagen, poelen, bloemenstroken of met gras bezaaide perceelsranden;
7° "exploitatie": het geheel, al dan niet doorlopend, van de oppervlakken voor plantaardige productie en de eraan grenzende agro-ecologische infrastructuren, die onder de verantwoordelijkheid staan van een producent en waarvan de zetel geografisch gezien identificeerbaar is door een adres;
8° "producent": de natuurlijke persoon, de groep van natuurlijke personen of de rechtspersoon die de juridische en economische verantwoordelijkheid draagt voor de exploitatie, ongeacht of die persoon zelf al dan niet de werkzaamheden van plantaardige productie verricht, en die een professionele gebruiker is of kan zijn;
9° "publiekelijk toegankelijke ruimte": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek, ofwel omdat de personen worden geacht gewoonlijk toegang te hebben tot de bewuste plaats, met name in het kader van vrijetijdsbesteding of werk, ofwel omdat ze er worden toegelaten of er toegang toe hebben zonder daartoe individueel te zijn uitgenodigd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a5c55e3ec9739a6bf12c034b (cited)

```text
Art. 2. § 1. Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9, §§ 1 en 4, van de ordonnantie.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-9f0486a9efbb3b6f222c0044 (context)

```text
Art. 3. § 1. In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie.
§ 2. In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan zonder andere voorwaarden dan die welke desgevallend worden vastgesteld in de federale mededeling die volgt op de goedkeuring van de stof overeenkomstig artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad.
§ 3. In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan om bepaalde andere gewasbeschermingsmiddelen dan deze bedoeld in de artikelen 2 en 3, § 1, te gebruiken, om als laatste redmiddel te strijden tegen de schadelijke organismen die hij bepaalt, wanneer een dergelijke maatregel nodig is wegens een uitzonderlijke noodsituatie op het vlak van gewasbescherming die niet met andere redelijke middelen kan worden bestreden. De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt.
```

### brussels-pesticides-ordinance-2013-06-20 p-00b2259bb0e695f92572d6c4 (context)

```text
Art. 11. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2, en 9, § 1, moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt, met vermelding van de naam van het pesticide, de datum van gebruik, de gebruikte dosis, het gebied en het gewas waarvoor het pesticide werd gebruikt, conform artikel 67 van verordening nr. 1107/2009/EG.
Afdeling 4. - Algemene bepaling
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van geïntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

## lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd

- inputSha256: `76e69aebe5e3e1108dfef5e2c34c4865b9dd76e7c88f8fae76a6dc53c2573864`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd",
 "kind": "obligation",
 "title": "Bad-weather wage in construction (royal decree of 16 December 1981, art. 3): the employer or its delegate decides whether bad weather requires the work to stop, the decision that gives rise to the bad-weather wage payment, with full discretion over when work resumes and over requiring the worker to stay available for reasonable tasks under shelter or with suitable protective clothing",
 "actor": {
  "text": "The employer or its delegate, in an undertaking whose employers and manual workers fall under the decree (art. 1: undertakings under the Joint Committee for construction with one of the listed normal activities).",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Decides whether bad weather entails suspension of the work; that decision is what gives rise to the bad-weather wage payment of the decree (art. 3, first paragraph). With full discretion, it also decides when the work must resume and may require the worker to remain at its disposal to perform any task that can reasonably be imposed under the employment contract, either in a sheltered place or after being given suitable protective clothing (art. 3, second paragraph).",
  "evidenceIds": [
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "The payment concerned is the bad-weather wage: under art. 1bis, the full wage the worker would have earned for a normal working day, for a worker who was fit for work when leaving for work, found on presenting at the site that he could start his normal task, but cannot continue the work in progress because of bad weather (except in case of strike); under art. 2, the employer may instead pay half the normal wage for the hours not worked if the Subsistence Security Fund for construction workers (Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf) pays the complement. Arts. 1bis and 2 derogate from art. 27, first paragraph, of the Act of 3 July 1978.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The employer is released from the art. 2 payment if, during the day concerned, the worker fails to follow the instructions given to him on stopping the work, resuming the work, remaining at the employer's disposal or performing the tasks of art. 3, second paragraph (art. 4).",
   "evidenceIds": [
    "e8"
   ]
  }
 ],
 "timing": [
  {
   "text": "Arts. 1bis and 2 in their current wording were inserted or replaced by the royal decree of 3 May 1999 with effect from 1 October 1999; art. 3 carries no amendment marker in the archived consolidated text.",
   "evidenceIds": [
    "e9",
    "e10"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "This is an extraction limitation, not a change to the legal wording.",
  "Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.",
  "Arts. 1, 1bis, 2, 3 and 4 were read in the archived consolidated text (NUMAC 1982000051); archived metadata gives entry into force on 16 January 1982. Art. 3 still refers to the payment 'bedoeld in artikel 1', although since 1 October 1999 art. 1 is the scope article and the payments are in arts. 1bis and 2; the cross-reference is kept as written and not silently corrected. Art. 4 names only the art. 2 payment; whether it also releases the employer from the art. 1bis wage is not stated.",
  "Art. 3 does not govern temporary unemployment for bad weather under art. 50 of the Act of 3 July 1978 or the RVA practice in leaflet E29; those are separate records. Separate workplace safety obligations apply; this proposition does not permit unsafe continuation or autonomous suspension by software. No executable rule; empty collections do not imply absence.",
  "LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w14-f865-a and -b, package lp-f865967f4651dfbbe0842294) found the record stated only who decides, without the payment effect of the decision, the second paragraph (discretion over resumption and the duty to stay available for reasonable tasks) and art. 4. Rebuilt from arts. 1, 1bis, 2, 3 and 4 of the decree: title, action, condition (statutory conditions of arts. 1bis and 2 instead of 'bad weather affects work'), exception (art. 4) and timing added; kind changed from definition to obligation (the indicative 'beslist' assigns the decision to the employer or its delegate). The former limitation on unverified applicability was replaced by what was read.",
  "Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5753c1e1abfaa2c7cc0efbff",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"
  },
  {
   "id": "e2",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-90bc8687ca550c35b7a6d66a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"
  },
  {
   "id": "e3",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-90bc8687ca550c35b7a6d66a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft"
  },
  {
   "id": "e4",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-90bc8687ca550c35b7a6d66a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat"
  },
  {
   "id": "e5",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-90bc8687ca550c35b7a6d66a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij"
  },
  {
   "id": "e6",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-1c438d3f4110a625f0872ad3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."
  },
  {
   "id": "e7",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5e7e9c625e2bc683e8b5e800",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."
  },
  {
   "id": "e8",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-f20c12e46c9d7c8f42ffd19e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"
  },
  {
   "id": "e9",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-1c438d3f4110a625f0872ad3",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"
  },
  {
   "id": "e10",
   "sourceId": "bad-weather-wages-royal-decree-1981",
   "sourceSha256": "473086ffb9e1b656d7bdf38fc9be0799525eefdf9aa10d23db3376f0a3d6e87c",
   "passageId": "p-5e7e9c625e2bc683e8b5e800",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"
  }
 ]
}
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (context)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (context)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

