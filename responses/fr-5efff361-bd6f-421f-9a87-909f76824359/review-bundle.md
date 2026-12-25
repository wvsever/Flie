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
  "seconds": 15.8,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.6,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-e9100432-4505-45e0-8f68-dbe1270807b8

- inputSha256: `1cb8734478eee0717339707af89259f7a035f72f9f27c36763282560609348c6`
- dependencyDigests: `{"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25": "1c12f1ce8b7508423cadaa2a207a1ceb32b67fb374b978af0c8d8f744806abf3"}`
- passages: fps-employment-posting-sheet-pc124-en/p-1d5b285dd64e15ecd5b38c1c (context), fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (cited), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-5d3c72d6230f9f5f9e269a01 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-9275227a0b851ddee03343ee (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-30efff3526f54986a3bf4401 (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-6d62e17a1c752ed7f0b250e7 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9100432-4505-45e0-8f68-dbe1270807b8","kind":"definition","title":"PC 124 worker categories (agreement 123570, art. 11bis, added by agreement 172483): the provisions on the division into categories of workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials also apply to workers engaged in the processing and removal of weakly-bound asbestos waste, from 1 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"Art.11bis. The provisions concerning the division into categories for workers engaged in the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"engaged in the processing and removal of weakly-bound asbestos waste."},{"id":"e3","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"précitée est complété avec un article 11 bis rédigé"},{"id":"e4","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"verwerking en het afvoeren van zwak gebonden"},{"id":"e5","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-30efff3526f54986a3bf4401","quote":"1 december 2021. 1er décembre 2021."},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"1 december 2021"}],"actor":{"text":"Employer of PC 124 manual workers active in the processing and removal of weakly-bound asbestos waste.","evidenceIds":["e3","e4"]},"action":{"text":"Classifies those workers under the category provisions that apply to workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials (art. 11bis, added to chapter 2 of 123570 by art. 4 of agreement 172483 of 20 January 2022).","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The extension relies on the asbestos categorisation of agreement 123570 (see lk-69851fdc-ced9-456e-86f0-5c1685dc143d); that categorisation is not described here.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Art. 11bis applies from 1 December 2021, the date on which agreement 172483 enters into force (its art. 5).","evidenceIds":["e3","e5","e10"]},{"text":"Binding force: agreement 172483/CO/124 was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 172483 starts on 1 December 2021, more than a year before 22 December 2022, so art. 11bis binds generally from 22 December 2021 at the earliest.","evidenceIds":["e7","e8","e9","e10","e6","e11","e12"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Open point: the position of employers for 1 to 21 December 2021 is left open. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) also makes the individual clauses of an agreement concluded in a joint committee binding on other employers and workers within its scope, unless the individual contract contains a contrary written clause, from fifteen days after the publication referred to in art. 25; that publication date was not read. The asbestos categorisation that art. 11bis extends is the asbestos indent of art. 6 (category II) as replaced by art. 3 of agreement 172483; those rules are not described here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 11bis extension to weakly-bound asbestos waste; it has its own agreement, start date and binding decree."},{"type":"DEPENDS_ON","target":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","evidenceIds":["e3","e4"],"note":"Art. 11bis extends the asbestos categorisation of agreement 123570 (category II asbestos workers); that categorisation is the subject of the target proposition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-12-22","evidenceIds":["e13","e8","e11","e12"],"note":"Agreement 172483 (asbestos item and art. 11bis) starts on 1 December 2021, but the royal decree making it generally binding was published on 22 December 2022 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The organisations that signed it were bound from 1 December 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ea93723f-b631-4a02-9264-1f6b881e83e5

- inputSha256: `a06e7903f8284dd124b5dfb22f6dac28bcdadc35e7990dcca7d2227eed2917f6`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-013b6b182cb3b2109b2955d9 (context), fps-employment-posting-sheet-pc124-en/p-29f947f3d4087f1f112dc06d (cited), fps-employment-posting-sheet-pc124-en/p-b5ba5eeb681e0dfd6db0b8ed (context), fps-employment-posting-sheet-pc124-fr/p-8e85cc4cd1897171ba6a3cdf (context), fps-employment-posting-sheet-pc124-fr/p-48b1e17ca882709eafe39897 (cited), fps-employment-posting-sheet-pc124-fr/p-bd602421f64c118b4668de02 (cited), fps-employment-posting-sheet-pc124-fr/p-dbf3cc9ba37838441066c7d4 (context), pc124-stamps-cao-binding-2014-04-28/p-fa86859a2fb31bd71b1d652a (context), pc124-stamps-cao-binding-2014-04-28/p-726053c70b24f257cf75fc3b (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea93723f-b631-4a02-9264-1f6b881e83e5","kind":"obligation","title":"PC 124 employers and temporary work agencies must follow OPOC's fidelity-stamp guidelines; the CLA runs from 1 September 2013","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-29f947f3d4087f1f112dc06d","quote":"Art. 24. The employers and temporary work agencies referred to in Article 1 must comply with the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-48b1e17ca882709eafe39897","quote":"Art. 24. Les employeurs et les agences d'intérim visés à l'article 1er sont tenus de se conformer aux"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-bd602421f64c118b4668de02","quote":"Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est"},{"id":"e4","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-726053c70b24f257cf75fc3b","quote":"Art. 24. De in artikel 1 bedoelde werkgevers en uitzendkantoren dienen de richtlijnen na te leven die door het in artikel 6 bedoelde inningsorganisme worden verspreid in uitvoering van deze collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers and temporary work agencies within the fidelity stamps CLA.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Must comply with the guidelines issued by the collecting body OPOC/PDOK in implementation of the CLA.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"CLA in force from 1 September 2013 for an indefinite period.","evidenceIds":["e3","e7","e8"]},{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e5","e6","e7","e9","e10"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement changes only art. 1, not arts. 24 and 26. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","The guidelines themselves are not in the archive.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e7","e6","e9","e10"],"note":"The PC 124 agreement on fidelity and bad-weather stamps entered into force on 1 September 2013. It was made generally binding by a royal decree published within a year of that start, so under art. 32 of the Act of 5 December 1968 it binds the whole sector from the same date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8

- inputSha256: `ae1912f4e6ef061d4ebe6b6bf3306001c6bdb20c728e16df5f3c639b96bbd522`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-4462aed9ba9c466c0ba3f7fd (cited), fps-employment-posting-sheet-pc124-fr/p-ff2699cf7b10db63bdb7535b (cited), fps-employment-posting-sheet-pc124-fr/p-86e484035cf6a1fea02043f5 (context), fps-employment-posting-sheet-pc124-fr/p-adea51e604822bf56a09f7c8 (context), fps-employment-posting-sheet-pc124-nl/p-f49d583783dd65961131c6d0 (cited), fps-employment-posting-sheet-pc124-nl/p-24932cecc543733d5851c7fb (cited), fps-employment-posting-sheet-pc124-nl/p-4d75a3aee58e16bae9adf5c8 (context), fps-employment-posting-sheet-pc124-nl/p-2f4ec9e054834a1952f25d97 (cited), fps-employment-posting-sheet-pc124-nl/p-d905ee385c749a7d31292e57 (context), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (cited), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (context), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (cited), pc124-cao-2019-09-30-travel/p-c88d93ec392b712f2f892b8f (context), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (cited), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (context), collective-agreements-act-1968/p-b10d7b922e4e22a2a1200b1c (cited), collective-agreements-act-1968/p-9fcc032c697a727b762ac196 (context), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8","kind":"threshold","title":"PC 124 posting sheet (FR): a paid mobility day from 28,500 km of mobility allowance a year (from 1 January 2026; earlier 30,000 km from 1 September 2023 and 43,000 km from 1 January 2019), taken by 31 March","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"Art. 10. L'ouvrier qui sur base annuelle (janvier/décembre) reçoit une indemnité de mobilité pour un"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"total de 28 500 kilomètres ou plus, a droit à un \"jour mobilité\", à prendre en accord avec l'employeur."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"L'employeur paie le salaire normal pour le \"jour mobilité\", calculé conformément à l'arrêté royal du"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"Le \"jour mobilité\" est pris en accord avec l'employeur au plus tard le 31 mars suivant l'année à laquelle"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"L'employeur ne doit le salaire normal que si le \"jour mobilité\" est effectivement pris. Il ne doit pas"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"verser de salaire pour ce jour si l'ouvrier ne prend pas le \"jour mobilité\" ou s'il n'a pas pu le prendre en"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"raison d'une suspension ou de la rupture de son contrat."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4462aed9ba9c466c0ba3f7fd","quote":"L’article 10 1er alinéa est remplacé par la CCT 181686 et modifié par la CCT 198496"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-24932cecc543733d5851c7fb","quote":"kilometers of meer, heeft recht op een"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-f49d583783dd65961131c6d0","quote":"Artikel 10 1elid is vervangen door CAO 181686 en gewijzigd bij de CAO 198496)"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-2f4ec9e054834a1952f25d97","quote":"gewijzigd door CAO van 30 september 2023 (181686)"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"Article 5. L'article 10, alinéa 1 de la convention"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"pour un total de 28.500 km ou plus, a droit à un"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"Article 6. La présente CCT entre en vigueur le"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"Article 5. L'article 10, alinéa 1 de la la CCT précitée"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"30.000 km of meer, heeft recht op een"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"september 2023. 1er septembre 2023."},{"id":"e20","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"voor in totaa143.000 km of meer, heeft recht op een"},{"id":"e21","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"un total de 43.000 km ou plus, a droit à un"},{"id":"e22","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-6e8c6c669f9a0f79208290ac","quote":"artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-b10d7b922e4e22a2a1200b1c","quote":"De in een paritair orgaan gesloten overeenkomst kan door de Koning algemeen verbindend worden verklaard"},{"id":"e29","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e30","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- wijziging van overeenkomst nummer 156421 van 30/09/2019"},{"id":"e31","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."}],"actor":{"text":"PC 124 manual worker whose mobility allowance over a calendar year (January to December) covers 28,500 km or more (art. 10, first paragraph, of agreement 156421 as replaced by agreement 198496 from 1 January 2026).","evidenceIds":["e1","e2","e12","e13"]},"action":{"text":"Is entitled to one 'mobility day', taken in agreement with the employer, for which the employer pays the normal wage computed under the royal decree of 18 April 1974 (public holidays).","evidenceIds":["e2","e3"]},"conditions":[{"text":"Binding force of agreement 198496 without a royal decree (Act of 5 December 1968): it binds the organisations that concluded it and the employers that are members of those organisations from its entry into force (art. 19, 1°), and all their workers (art. 19, 4°); its clauses on individual relations between employer and worker bind the other employers and workers within the joint committee's scope fifteen days after the Gazette notice under art. 25, unless the written individual employment contract contains a contrary clause (art. 26). The notice listing 198496 (amending 156421, valid from 1 January 2026) is in the Gazette table of contents of 1 April 2026. A royal decree declaring 198496 generally binding (arts. 28 and 31: binding on all employers and workers within the scope) has, per the sheet, only been requested and is not archived. Reading the mobility-day clause as a clause on individual relations is this improver's reading.","evidenceIds":["e8","e10","e11","e23","e24","e25","e26","e27","e28","e29","e30","e31"]}],"exceptions":[{"text":"No pay is due if the day is not actually taken, including where it could not be taken because of suspension or termination of the contract.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Taken at the latest on 31 March after the year to which it relates.","evidenceIds":["e4"]},{"text":"Threshold by period: 43,000 km under art. 10 of agreement 156421, with effect from 1 January 2019 (art. 12 § 3); 30,000 km under agreement 181686 art. 5, in force 1 September 2023 (art. 6); 28,500 km under agreement 198496 art. 5, in force 1 January 2026 (art. 6), so from calendar year 2026. The archived texts do not say which threshold applies to calendar year 2023, which straddles 1 September 2023; that stays unknown.","evidenceIds":["e20","e21","e22","e16","e17","e18","e19","e12","e13","e14","e15"]}],"quantities":[{"text":"28,500 km or more of mobility allowance per calendar year, from 1 January 2026 (30,000 km from 1 September 2023; 43,000 km from 1 January 2019).","evidenceIds":["e2","e9","e13","e17","e20","e21"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Effective periods were checked against the deposited agreements 156421, 181686 and 198496 (see timing). The binding royal decree for 198496 is not archived; the decree of 1 September 2024 for 181686 is recorded in lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9. The same rule is recorded from the deposited agreements in lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4 and lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e.","The regulatory register records 43,000 km in the 2019 text; 28,500 km is the sheet's figure after the 2023 and 2026 amendments. The periods of each threshold are now verified in the archived agreements (see timing).","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: no claim changed; effective dates added from the archive. The archived agreement 181686 (source pc124-cao-2023-06-26-travel, art. 5 and art. 6) set the threshold at 30,000 km from 1 September 2023; the archived agreement 198496 (source pc124-cao-2026-02-05-travel, art. 5 and art. 6) replaces it by 28,500 km with effect from 1 January 2026, and the sheet says its binding force is only requested. The English version of the sheet (EN p-1f1a3b53cef952a953d6d721) otherwise reads the same but adds a line the French version lacks ('This article 10 comes into effect on 1 September 2023 for an indefinite period'), which fits the 30,000 km text of 181686 and not the 28,500 km figure; the English heading also dates 181686 '30 September 2023' where the French says 26 June 2023 (the archived agreement is dated 26 June 2023).","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, section 4.5, passages p-2f4ec9e054834a1952f25d97 to p-24932cecc543733d5851c7fb) is now archived and was read. It agrees with the French version: 28 500 km (extracted as 'totaa1 28 500'), the same note that art. 10, first paragraph, was replaced by 181686 and amended by 198496, and no line saying that art. 10 'comes into effect on 1 September 2023'. That line is therefore only in the English version, which settles that the English sheet is the odd one out. The date of 181686 is not settled by the sheets: the Dutch heading of section 4.5 also says '30 september 2023' (as the English does), while the Dutch heading of section 3.2 says 26 juni 2023; the archived agreement is dated 26 June 2023. Still open: the binding force of 198496 (the Dutch sheet also says it is only requested).","LR5 improvement 2026-12-11: (1) cited the deposited agreements 198496 (art. 5, 28,500 km; art. 6, in force 1 January 2026), 181686 (art. 5, 30,000 km; art. 6, in force 1 September 2023) and 156421 (art. 10, 43,000 km; art. 12 § 3, from 1 January 2019), added the period of each threshold to the title, timing and quantities, and replaced two limitations that called the effective dates unverified (review lp-5fb7257d64b50d4cba5d322f, finding TIME). (2) Replaced the condition 'Per the sheet, art. 10, first paragraph, was replaced by agreement 181686 and amended by agreement 198496 (binding force requested).' by the binding effect under arts. 19, 26, 28 and 31 of the Act of 5 December 1968 and the Gazette deposit notice of 1 April 2026: 198496 binds members of the concluding organisations from 1 January 2026 and other employers in the scope from fifteen days after that notice unless a written individual contract departs from it; only general binding force by royal decree is pending. The sheet evidence (e8, e10, e11) is kept. Default under D-047877e9: the agreement in force, 28,500 km from 2026."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e13"],"note":"Start of the 28,500 km threshold: art. 6 of the PC 124 agreement of 5 February 2026 (198496/CO/124), in force on 1 January 2026. The mobility day itself is older (from 1 January 2019). No royal decree making agreement 198496 generally binding is archived, so employers that are not members of the signing organisations may be bound only later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-980fb672-e4d9-44be-a863-e2d8476f7a6a

- inputSha256: `92a2338bc23a9b6d12b9d7aa817d9cbab5dff37a334d6a7287f53b59a3eea764`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-30ecc4881ddf991c374898d9 (context), fps-employment-posting-sheet-pc124-fr/p-ecf352347b17665de72d9bad (cited), fps-employment-posting-sheet-pc124-fr/p-3c21055c6a4dd16c3420fcb0 (cited), fps-employment-posting-sheet-pc124-fr/p-662eb36265fce00979bbc866 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-47dc78613078a6a0eeb977c7 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-7de99f986d93e6d2ab5063bf (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-d6f75bb4d48484676491e121 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3127bd479b02719c7314fd84 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-abe90738442a7e1dcdafcbee (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980fb672-e4d9-44be-a863-e2d8476f7a6a","kind":"threshold","title":"PC 124 posting sheet (FR): accession procedure raises the non-recovery quota of Labour Act art. 26bis, § 2bis from 91 to at most 143 hours; the agreement's raise of the § 1bis internal limit has had no effect since the Act itself set 143 hours from 1 February 2017","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ecf352347b17665de72d9bad","quote":"Art. 4. La procédure des actes ou des CCT d'adhésion déterminée par les articles 7 et suivants de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ecf352347b17665de72d9bad","quote":"cette CCT doit être suivie pour porter la limite interne de 91 heures à 143 heures maximum par année"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"Art. 5. §1er. Lorsque les heures supplémentaires sont fondées sur l'article 25 (surcroît extraordinaire"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"suivants de cette CCT doit être suivie pour porter de 91 heures à 143 heures maximum par année la"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"limite interne et/ou le nombre d'heures pour lesquelles l'ouvrier peut choisir de ne pas récupérer en"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-3c21055c6a4dd16c3420fcb0","quote":"application de l'article 26bis, §2bis, de la même loi.»"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26,"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e13","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-7de99f986d93e6d2ab5063bf","quote":"Art. 3. In artikel 26bis, § 1bis, van dezelfde wet, ingevoegd bij de wet van 17 augustus 2013 en vervangen bij wet van 5 maart 2017, wordt het derde lid opgeheven."},{"id":"e14","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-abe90738442a7e1dcdafcbee","quote":"Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-fdecc95ae80dc6e03d970048","quote":"het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e19","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e20","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e21","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer wanting a higher internal overtime limit or non-recovery quota (agreement of 12 June 2014, 123.050, arts. 4 and 5, as reproduced).","evidenceIds":["e1","e3"]},"action":{"text":"For overtime based on art. 25 (exceptional increase of work) or art. 26, § 1, 3° (unforeseen necessity), follows the accession-act or accession-agreement procedure of arts. 7 and following to raise from 91 to at most 143 hours the number of hours the worker may choose not to recover under Labour Act art. 26bis, § 2bis. The agreement (arts. 4 and 5, as reproduced) also names raising the internal limit of art. 26bis, § 1bis from 91 to 143 hours, but the Labour Act itself has set that limit at 143 hours since 1 February 2017 and only a collective agreement made generally binding by the King can raise it further, so the accession changes nothing for that limit.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"timing":[{"text":"Labour Act art. 26bis, § 1bis sets the internal limit at 143 hours in the wording in force from 1 February 2017 (Act of 5 March 2017, art. 5); the third paragraph of § 1bis was repealed from 1 April 2026 by art. 3 of the Act of 18 May 2026 on voluntary overtime and the Social Penal Code (2026-05-18/09); that Act leaves the 143-hour limit and the power to raise it by a generally binding agreement unchanged. The wording of the repealed paragraph is not in the archived texts. The wording of § 1bis before 1 February 2017 is not archived.","evidenceIds":["e7","e8","e9","e12","e13","e14"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces arts. 4, 5 and 7 to 11. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e17","e18","e19","e15","e16","e20","e21","e22","e23"]}],"quantities":[{"text":"Non-recovery quota (§ 2bis): 91 hours per calendar year under the Act; the accession may raise it to at most 143 hours 'par année' (agreement wording); the Act allows 130 or 143 hours under procedures set by the King.","evidenceIds":["e4","e5","e6","e10","e11"]},{"text":"Internal limit (§ 1bis): 143 hours under the Act itself since 1 February 2017; the agreement's 91-to-143 raise for this limit has no effect.","evidenceIds":["e2","e7","e8","e9"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications. For agreement 123050 this is settled by the archived royal decree of 10 April 2015 (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015; see timing).","The saved Labour Act sets the § 1bis internal limit at 143 hours since 1 February 2017, so the accession adds nothing for that limit. For the statutory quota, § 2bis counts 91 hours per calendar year; how the agreement's 'par année' 143 hours are counted (calendar or other year) is unknown. The 180-hour combined cap with royal decree no. 213 is on the next sheet page (not in these passages). A higher internal limit of 280 hours applies to certain road-works undertakings under agreement 155213/CO/124 (see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b) and is not covered here.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: according to the archived labour-act-1971 art. 26bis (p-121770d601780853e9c32a7a, p-b1b2620b0375fa0dd3c87764), § 1bis reads 143 hours from 1 February 2017 (W 2017-03-05/03, art. 5) and only a generally binding agreement can raise it, while § 2bis keeps 91 hours per calendar year raisable to 130 or 143 hours. The current claim is restricted to the § 2bis quota; the § 1bis part is kept as overtaken. The third paragraph of § 1bis was repealed from 1 April 2026 by art. 3 of the Act of 18 May 2026 (W 2026-05-18/09, archived as voluntary-overtime-social-penal-code-act-2026-05-18); its earlier wording is not archived. Art. 3 of the agreement says that it was concluded in application of, among others, the royal decree of 11 September 2013 on the raising procedures (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, p-3127bd479b02719c7314fd84); that decree is not archived, so whether the accession procedure meets its conditions was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e12","e13","e14"],"note":"Labour Act, art. 26bis § 1bis: the Act of 18 May 2026, art. 3, repeals the third paragraph with effect from 1 April 2026. The rule that the limit can be raised by a generally binding agreement therefore stands in its present form only since that date; the wording of the repealed paragraph is not archived. The figure of 143 hours applies since 1 February 2017 and the sector procedure is generally binding since 6 May 2014, so most of this record applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44

- inputSha256: `a3e331401d208843a9a1bab41b5b1a35ee98398785a59270a898ad8f722c5c14`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-nl/p-c3355ff245fb9072e9d36945 (context), fps-employment-posting-sheet-pc124-nl/p-5d9494253d6f689d89c7d723 (cited), fps-employment-posting-sheet-pc124-nl/p-36b75fa9459c564933688621 (context), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-cao-2014-06-12-worker-categories/p-ca6dbb4d9fe132dc1a568a3e (cited), pc124-cao-2014-06-12-worker-categories/p-56e50e519d099be439f396ce (cited), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 11): in ready-mixed concrete work, the tasks and functions of manual workers preparing and/or transporting ready-mixed concrete and doing the related maintenance are paid at the level of the qualification listed against each of them (categories I to IV; maintenance entries 'at least' category III or IV), binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-5d9494253d6f689d89c7d723","quote":"stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"de la qualification figurant en regard de chacune d'el-"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie I: préposés au nettoyage des cours, lo-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"catégorie II: chargeurs, déchargeurs;"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie III: aide à la production, aide aux pom-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie IV: chauffeur camions-mixer et préposé"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"gaan automatisch over naar categorie IV;"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: chauffeur de bulldozer, grutier, do-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"b) ouvriers occupés à l'entretien:"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: mécanicien, mécanicien général;"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-3e7cdf1ddc1ea52ae0cf3913","quote":"c) motoristes bateliers: catégories IV (cf. avenant"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"aan het niveau dat tegenover hun kwalificatie staat:"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie III (te bepalen door de onderneming naar gelang"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie IV (te bepalen door de onderneming naar gelang"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die\nexerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton\npréparé uitvoeren"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b256d3d1dc83811d2733949d","quote":"machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-\nsur chantier; lingen uitvoeren op de bouwplaats;"}],"actor":{"text":"Employer of PC 124 manual workers who carry out tasks or functions inherent to ready-mixed concrete work: preparing and/or transporting ready-mixed concrete, or the maintenance that belongs to that work.","evidenceIds":["e1","e24"]},"action":{"text":"Pays the tasks and functions of those workers at the level of the qualification listed against each of them in art. 11 of agreement 123570 (as published in the Gazette annex of the binding royal decree).","evidenceIds":["e1","e21","e2","e24"]},"conditions":[{"text":"(a) Production and transport: category I cleaners of yards, premises, canteens, sanitary facilities, walkways or conveyor belts and garages; category II loaders and unloaders; category III production helper, pump helper, assistant laboratory technician and newcomers to the jobs of mixer-truck driver and pump operator; category IV mixer-truck driver and pump operator after one year of experience if the certificate was obtained (newcomers not enrolled in that training during their first year move to category IV automatically); category IV bulldozer driver, crane operator, batcher, dispatcher and qualified laboratory technician with a recognised certificate. Supervisory staff: see art. 13.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"(b) Maintenance belonging to ready-mixed concrete work: at least category III beginner mechanic and greaser; category IV mechanic and general mechanic; at least category IV bivalent mechanic, mechanic-electrician and diesel mechanic. For both 'at least' groups the exact category above the minimum is to be determined by the undertaking according to ability (the agreement: 'te bepalen door de onderneming naar gelang de bekwaamheid'). Supervisory staff: see art. 13.","evidenceIds":["e9","e10","e22","e23","e24"]},{"text":"(c) Skipper-motorists: category IV (see the amendment on dredging works).","evidenceIds":["e11"]}],"exceptions":[{"text":"Maintenance work in other PC 124 activities is not classified by art. 11 but by the general articles of the agreement: art. 8 lists maintenance mechanics among the category III workers, and art. 9 counts workshop mechanics, and under its conditions mechanics able to maintain and repair vehicles, as category IV.","evidenceIds":["e24","e25","e26"]}],"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e12","e13"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37. The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force follow from applying the Act to the dates in the decrees; the decrees themselves do not state them. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Where the Dutch and French texts of the category I cleaning list differ ('transportbanden' against 'passerelles') both are given. The English posting sheet says only that the tasks are paid 'at the rate that suits their qualification'; the French and Dutch sheets and the agreement refer to the level listed against each task. The classification decides the minimum wage; disputes about classification are not addressed. The archived amendments of 2019, 2020 and 2022 do not change the art. 11 task list.","The first paragraph of art. 11 names 'het onderhoud' / 'l'entretien' without repeating ready-mixed concrete; that the maintenance list belongs to ready-mixed concrete work follows from the heading of the article ('zekere taken of functies eigen aan het werk van stortklaar beton') and from the general classification of maintenance mechanics in arts. 8 and 9.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1"],"note":"Atomic successor for the art. 11 task list (ready-mixed concrete and maintenance classification); the art. 11bis extension and the art. 12 competence rule became lk-e9100432-4505-45e0-8f68-dbe1270807b8 and lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e13","e18","e16","e19","e20"],"note":"The PC 124 agreement of 12 June 2014 on worker categories entered into force on 1 July 2014 (art. 15). It was made generally binding by a royal decree published within a year of that start, so under art. 32 of the Act of 5 December 1968 it binds the whole sector from the same date. The older chapters that it replaced may have had a similar rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f

- inputSha256: `636fb46d76887bd0892b0130118a7d5cd370c0e80cf66f50425272b169b273f5`
- dependencyDigests: `{}`
- passages: health-insurance-royal-decree-1996-07-03/p-e4f89c4cb0d06da5a79c5d96 (context), health-insurance-royal-decree-1996-07-03/p-aee04f01c77c03989f35e77e (cited), health-insurance-royal-decree-1996-07-03/p-dd8cfa1b92d58275522806e1 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (context), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (cited), employment-contracts-act-1978/p-32c9c58e199dddc19d845599 (context), health-insurance-royal-decree-1996-07-03/p-941e1317cb04fe17782b2523 (context), health-insurance-royal-decree-1996-07-03/p-d750e1693af8e43dbc16d05f (cited), health-insurance-royal-decree-1996-07-03/p-5a6ad81edd3d872ebd96e54e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f","kind":"financial","title":"Royal decree of 3 July 1996 (health insurance) art. 223bis: the worker on birth leave is entitled to a health-insurance benefit for the last seventeen days of the leave that fall on normal working days, at 82 pct. of the lost wage, counted up to a daily ceiling whose base amount from 1 September 2026 is EUR 104.1568 at pivot index 103.14 and is index-linked under art. 237","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"heeft recht op een uitkering gedurende de laatste [3 zeventien]3 dagen van het"},{"id":"e2","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"die samenvallen met dagen tijdens dewelke de werknemer normaal gewerkt zou hebben, volgens zijn arbeidsregeling."},{"id":"e3","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"Het uitkeringspercentage wordt vastgesteld op 82 % van het gederfde loon"},{"id":"e4","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"Het maximumbedrag ten belope waarvan dit loon in aanmerking wordt genomen, [4 is 104,1568 euro vanaf 1 september 2026]4."},{"id":"e5","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"(3)<KB 2026-04-24/05, art. 1, 345; Inwerkingtreding : 01-04-2026>"},{"id":"e6","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"(4)<KB 2026-11-12/07, art. 7, 353; Inwerkingtreding : 01-09-2026>"},{"id":"e7","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"met uitzondering van de werknemer die een vergoeding geniet wegens verbreking van de arbeidsovereenkomst"},{"id":"e8","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-aee04f01c77c03989f35e77e","quote":"wordt toegekend onder dezelfde voorwaarden als deze, vastgesteld voor de toekenning van de moederschapsuitkering."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-2b10fc13a6f64d1d363ca44e","quote":"geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen."},{"id":"e10","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-d750e1693af8e43dbc16d05f","quote":"artikel 219/1, artikel 223bis"},{"id":"e11","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-d750e1693af8e43dbc16d05f","quote":"gekoppeld aan het spilindexcijfer 103,14, van kracht op 1 juni 1999 (basis 1996 = 100)"},{"id":"e12","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-d750e1693af8e43dbc16d05f","quote":"Deze bedragen worden verhoogd of verminderd overeenkomstig de bepalingen van de artikelen 1bis en 4 van de wet van 2 augustus 1971"},{"id":"e13","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-d750e1693af8e43dbc16d05f","quote":"De verhoging of vermindering van de bedragen bedoeld in de voorgaande leden wordt slechts toegepast voor de gerechtigden voor wie de aanvang van het refertetijdvak voor de berekening van de uitkeringen gesitueerd is"},{"id":"e14","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-d750e1693af8e43dbc16d05f","quote":"(2)<KB 2026-11-12/07, art. 11, 353; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"The worker within art. 86, § 1, 1° a) of the coordinated Health Insurance Act who takes birth leave, as the person entitled; the benefit is paid under the health-care and benefits insurance (art. 30, § 2 of the Employment Contracts Act), not by the employer.","evidenceIds":["e1","e9"]},"action":{"text":"Is entitled to a benefit for the last seventeen days of the birth leave, granted for the leave days that coincide with days on which the worker would normally have worked under the work schedule.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The benefit is granted on the same conditions as those set for the maternity benefit (§ 2); those conditions were not read.","evidenceIds":["e8"]}],"exceptions":[{"text":"Not for a worker who receives an indemnity for termination of the employment contract (§ 1).","evidenceIds":["e7"]}],"timing":[{"text":"The word 'zeventien' (seventeen) carries the amendment note of the royal decree of 24 April 2026 (art. 1), in force 1 April 2026; the wage ceiling carries that of the royal decree of 12 November 2026 (art. 7), in force 1 September 2026.","evidenceIds":["e5","e6"]},{"text":"The link of the art. 223bis, § 1 amount to the pivot index in art. 237 carries the amendment note of the royal decree of 12 November 2026 (art. 11), in force 1 September 2026; index adjustments take effect from the month set by art. 6, 3° of the Act of 2 August 1971.","evidenceIds":["e10","e14"]}],"quantities":[{"text":"Seventeen days (the last days of the birth leave), at 82 pct. of the lost wage.","evidenceIds":["e1","e3"]},{"text":"Wage ceiling: art. 223bis, § 1 states the maximum daily amount up to which the lost wage is taken into account as EUR 104.1568 from 1 September 2026. Under art. 237 of the same decree (as amended by the royal decree of 12 November 2026, art. 11, in force 1 September 2026) the amounts of art. 223bis, § 1 are linked to the pivot index 103.14 in force on 1 June 1999 (base 1996 = 100) and are raised or lowered under arts. 1bis and 4 of the Act of 2 August 1971. EUR 104.1568 is therefore the unindexed base amount, not the euro ceiling actually applied; the ceiling in force is that amount adjusted by the indexation in force, which is not archived here and stays unknown. An index adjustment applies only to beneficiaries whose reference period for calculating the benefit began before the adjustment date.","evidenceIds":["e4","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145; source passage p-aee04f01c77c03989f35e77e (art. 223bis), with art. 30, § 2 of the Employment Contracts Act (p-2b10fc13a6f64d1d363ca44e) for the payment channel, and art. 237 (p-d750e1693af8e43dbc16d05f) for the index link of the ceiling.","Archived Justel consolidated text of the royal decree of 3 July 1996 implementing the Health Insurance Act (health-insurance-royal-decree-1996-07-03, text updated to 23 November 2026). The consolidated text shows only the current wording; the wording that applied to births from 1 January 2023 until the 2026 amendment, the earlier ceilings, the maternity-benefit conditions that § 2 applies and the calculation of the 'gederfd loon' (average daily wage decree of 10 June 2001 and the regulation of art. 80, § 1, 5° of the coordinated Act) were not read and stay unknown.","The seventeen days of benefit with the employer's three days of wage under art. 30, § 2 of the Employment Contracts Act (lk-d1d917fc-3001-4f3d-a944-fd0f66d54f2a) make up the twenty days of birth leave for births from 1 January 2023; the ceiling is indexed and amended by royal decree, so the amount must be read again after each change.","LR5 improvement 2026-12-11: split from the compound record lk-cfdcc921-b497-4f0d-915d-88ced2d735ef, which an independent review found joined three instruments and actors; this record states the art. 223bis insurance benefit only. The original keeps its text, evidence and history.","LR5 improvement 2026-12-11: two independent reviews found that the title and quantity presented EUR 104.1568 as the ceiling applied; art. 237 of the same decree (p-d750e1693af8e43dbc16d05f) links the art. 223bis, § 1 amount to pivot index 103.14 of 1 June 1999 and indexes it. The title and quantity now state it as the unindexed base amount; the indexed euro ceiling, the indexation coefficient in force and the Act of 2 August 1971 were not read and stay unknown. No existing proposition states art. 237, so no DEPENDS_ON edge could be bound; that dependency is unresolved.","For Flie: the benefit is paid by the worker's health insurer, not through the company's payroll; Flie at most records the leave days and leaves pay to the payroll provider. It must not compute or claim the benefit.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cfdcc921-b497-4f0d-915d-88ced2d735ef","evidenceIds":["e1","e2","e3","e4","e5","e6","e9"],"note":"Atomic successor: the art. 223bis benefit, taken from the original's evidence e9 and e11 to e16."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e6","e14"],"note":"Start of the ceiling of EUR 104.1568 in art. 223bis and of its index link in art. 237 of the royal decree of 3 July 1996 (royal decree of 12 November 2026, arts. 7 and 11) according to Justel. The word 'seventeen' applies since 1 April 2026; an earlier ceiling applied before 1 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe

- inputSha256: `b5973d5c9e854bfe1629046801dab1e0ed5d2337ab49f7f0bbc2a3af89678d32`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-40ecd8888463131791df2e9e (context), inasti-withholding-fr/p-69dc0b3e271b7290618c9d68 (cited), inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (cited), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), inasti-withholding-fr/p-551d6bcd68fa861ccea22f46 (context), inasti-withholding-fr/p-f853cdefd53d9341df4379cc (cited), inasti-withholding-fr/p-9b2d92eb8db6204468f5daa9 (context), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe","kind":"obligation","title":"RSVZ withholding: RSVZ guidance to check the direct co-contractor in the Check withholding obligation service before every payment (including partial invoices); in law (royal decree no. 38 art. 15/1, §§ 5-6) a check possibility serving the duty to withhold at payment; status validity","actor":{"text":"Principal, contractor or subcontractor paying (part of) the price for works in the sectors concerned to its direct contractor or subcontractor.","evidenceIds":["e12","e14","e1","e7"]},"action":{"text":"Law (royal decree no. 38 art. 15/1, §§ 5 and 6): the principal or contractor may check at any time, using the § 4 data, whether the contractor or subcontractor has social debts, so that he can meet the § 6 obligation; the § 6 obligation is to withhold 15% of the amount owed, excluding VAT, at the payment and pay it to RSVZ when, at the moment of payment, the publicly accessible database shows that the payee has social debts. The law sets no separate duty to check. RSVZ guidance (not law): before each payment, check the direct co-contractor's KBO number (or foreign identifier) in the Check withholding obligation service, which shows the percentage to withhold in the social security box (no separate status for the RSVZ part) and supplies the structured communication for the payment; this per-payment check is the practical means guidance gives for meeting the § 6 duty.","evidenceIds":["e10","e11","e12","e13","e14","e1","e2","e3","e6","e7"]},"conditions":[{"text":"Embuild (commentary) adds that partial invoices are included, a check only at the start of the cooperation is not enough, and the result should be kept with the invoice and proof of payment.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Law (royal decree no. 38 art. 15/1, § 7): the article does not apply to a principal who is a natural person and has the works of § 1 carried out exclusively for private purposes.","evidenceIds":["e15"]}],"timing":[{"text":"RSVZ guidance (not law): red status is valid only at the moment of consultation; green or grey status is valid until the next monthly update (the Friday after the last Thursday of the month), adjusted without delay if the obligation ends mid-month.","evidenceIds":["e4","e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)","Keeping the result with the invoice is Embuild's recommendation; no legal record-keeping duty is established by these pages.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 4 as replaced by the Programme Act of 30 May 2026 art. 142 (programme-act-2026 p-dc87e38539ba4a87762e31f5; in force 11 June 2026 per the RD 38 note in p-d1fd1bc5f33efbce48d7361d) lists a (sub)contractor that has not paid or agreed a payment plan within fifteen calendar days after notice in a publicly accessible database with evidential value for the § 6 obligation, and removes the listing once no social debts remain (p-128cadafd96d426933a3f9ca); § 5 (p-a8382f1f93e77579d87b517e) now refers to 'de in § 6 bedoelde verplichting' and lets a principal or contractor check at any time; § 6 (p-b318df032fa7a5a808cf9e5c) ties the duty to what the public database shows at the moment of payment. Current force not certified. Compared with the 2023 wording, art. 142 keeps the notice by registered mail (or any means that guarantees the date and delivery) and the fifteen calendar days to settle the debts or agree a payment plan with the social insurance fund before listing (p-dc87e38539ba4a87762e31f5); it changes only how the database is described (now a publicly accessible database with evidential value for the § 6 obligation, instead of 'the database referred to in § 2') and repoints §§ 5 and 6 from § 2 to § 4. The listing procedure itself is unchanged, and art. 142 sets no date from which the withholding applies.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) names www.checkinhoudingsplicht.be for the RSVZ part, to be consulted before each invoice payment with the enterprise number or, for a foreign (sub)contractor, its identification data. A green status means no withholding and lets the payer download a control certificate to keep as proof, provided the invoice is paid before the certificate's validity ends; a red status shows the computed percentage, the account number and the payment reference. securex-withholding-construction-cleaning-faq (p-435f3ea6af0f4039b1f7c748, p-ec9a525e64dde41773b6805f) says a red status in the 'Sociale zekerheid' section after 30 October 2026 means withholding applies. Both confirm the RSVZ guidance on the address and that the service covers RSVZ debts; neither is an official service contract, and neither states the certificate's validity period.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01's advice to keep the downloaded control certificate (p-234261845802ecc2b5a7d0f5) is also private commentary; the archived law text sets no record-keeping duty, although royal-decree-38-1967 art. 15/1, § 4 (programme-act-2026 p-dc87e38539ba4a87762e31f5) gives the public database evidential value for the § 6 obligation.","Cross-check 2026-12-08: securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-c305d9f7a3aa57c15192a718, p-aff7f17b7c6f84e21d617a8c, p-f88d0abec621b0aaaee70ec6) describes an administrative cycle: RSVZ analyses debts on the first day of each month, sends a warning, reviews the situation monthly on the last Thursday and activates the withholding if the debt stays above the threshold; payments reach RSVZ through the fund with a delay, so a debtor who has paid can still be listed for a while, and the status is lifted once the debts are settled and reported. royal-decree-38-1967 art. 15/1, § 4 (programme-act-2026 p-dc87e38539ba4a87762e31f5) sets only the notice, the fifteen calendar days before listing and removal once no debts remain; the monthly calendar has no archived legal basis.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-56a3cb671c690697c15c9fa0), citing INASTI, says the principal consults checkobligationderetenue.be (the French name of the check service) before each payment with the KBO number or a foreign enterprise's identifier; red requires withholding and is valid only at the moment of consultation; green (no withholding) and grey (out of scope) stay valid until the next monthly update, on the Friday after the last Thursday of the month, and are adapted at once if the obligation ends during the month; for the social part the database is authoritative and the consultation reference serves as proof. liantis-rsvz-withholding (guidance; p-ad29a8559e24bac338d3da2c, p-b1aa7e1fe726698981a2b1ab) names 'Check Inhoudingsplicht' and the secured web service billRetainment for checking several enterprises at once and processing withholdings automatically, and says RSVZ warns the (sub)contractor once a debt is established and, after a last RSVZ check, lists it as red if it does not settle within 15 calendar days; the listing is public. The 15 calendar days match royal-decree-38-1967 art. 15/1, § 4 (programme-act-2026 p-dc87e38539ba4a87762e31f5); the status validity rules and the monthly calendar have no archived legal basis, and neither source is an official service contract.","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-e4615daee3c18eaa21b435ab) names www.checkinhoudingsplicht.be, which enterprises, principals, contractors and subcontractors can consult at any time, with three statuses: green (no withholding required), grey (enterprise outside the scope of the rules) and red (withholding on invoices required); for red the platform also gives the information needed to make the payment. Red is valid only at the moment of consultation; green and grey stay valid until the next monthly update, unless the obligation ends, when the status is adapted at once. This is RSVZ's own statement and agrees with OECCBB's account citing INASTI (oeccbb-inasti-withholding-2026-10-26 p-56a3cb671c690697c15c9fa0). royal-decree-38-1967 art. 15/1, §§ 4-6 (programme-act-2026 p-dc87e38539ba4a87762e31f5; p-a8382f1f93e77579d87b517e, p-b318df032fa7a5a808cf9e5c) sets no status validity rule, so the validity rules remain administrative practice with no archived legal basis; the press release is not a service contract.","Cross-check 2026-12-08: chamber-dossier-56k1378-programme-act-2026 (Chamber procedure page, not law; p-906b1be9578167fef9fab092) records the bill as DOC 56K1378/001, filed 23 February 2026, adopted by the Chamber on 28 May 2026, the Act dated 30 May 2026 and published in the Belgian Official Gazette of 1 June 2026 (no. 119). The 11 June 2026 entry into force noted for this Act's amendments to royal decree no. 38 falls on the tenth day after that publication, so the two agree. The dossier page lists documents and dates only; it does not show the content or numbering of the articles as enacted.","Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file, not law; rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9, p-1d100a31c61619d1b7775d90; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5): RSZ itself gives the same validity rule (red valid only at consultation; green and grey carry a validity date that ends at the next monthly update, the Friday after the last Thursday), and the API returns that date only for 'noObligation' and 'notInDomain'. RSZ adds that the check 'moet worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van een factuur'. For the RSVZ part the law ties the duty only to the moment of payment (royal-decree-38-1967 art. 15/1, § 6); the check at signing matters for the joint liability of social-security-act-1969 art. 30bis, § 3 (debts at the conclusion of the contract), which art. 15/1 does not contain. The service accepts an enterprise number, an intra-Community VAT number or another official foreign identifier.","LR5 improvement 2026-12-10: the action no longer presents the per-payment check as a legal duty. Royal decree no. 38 art. 15/1, § 5 only lets the principal or contractor check ('kan ... op elk moment nagaan', p-a8382f1f93e77579d87b517e); the legal duty is the § 6 withholding at payment when the public database lists the payee (p-b318df032fa7a5a808cf9e5c), now cited as e10 to e14. The 'vous devez vérifier' of INASTI (e1) and Embuild's advice (e8, e9) are labelled guidance and commentary.","LR5 improvement 2026-12-10: added the art. 15/1, § 7 exclusion of a natural-person principal having the works done exclusively for private purposes (e15, p-d12402609870d65fa559f543), and labelled the status-validity timing as RSVZ guidance, which has no archived legal basis (MINOR findings of reviews r21-a and r21-b)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Avant chaque paiement d'une facture émise pour des travaux dans les secteurs concernés, vous devez vérifier si une retenue sur facture doit être effectuée."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Il vous suffit d'indiquer le numéro d’entreprise de l’entrepreneur (n° BCE) ou l’identifiant de l’entreprise étrangère et vous obtenez immédiatement le résultat."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Aucun statut distinct n’a été prévu pour l’obligation de retenue dans le statut social des travailleurs indépendants."},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Une décision indiquant qu’une retenue sur facture est obligatoire (« statut rouge ») n’est valable qu’au moment de la consultation et est actualisée à chaque consultation."},{"id":"e5","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"est toujours assortie d’une date de validité expirant lors de la prochaine mise à jour mensuelle (chaque vendredi qui suit le dernier jeudi du mois)."},{"id":"e6","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"vous fournit la communication structurée qui doit être reprise lors dudit versement."},{"id":"e7","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"U controleert telkens uw rechtstreekse medecontractant."},{"id":"e8","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet."},{"id":"e9","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"Bewaar het controleresultaat bij uw factuur en het betalingsbewijs."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-a8382f1f93e77579d87b517e","quote":"Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6\nbedoelde verplichting]2, kan de opdrachtgever of aannemer"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-a8382f1f93e77579d87b517e","quote":"op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit\nartikel."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld,"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld,"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e16","sourceId":"inasti-withholding-fr","passageId":"p-f853cdefd53d9341df4379cc","quote":"L'obligation de retenue dans le statut social des travailleurs indépendants sera d'application à partir du 30 octobre 2026."},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-30","evidenceIds":["e16","e17"],"note":"Practical start: RSVZ says that the withholding applies from 30 October 2026, and its checking instructions have effect only from then. This is guidance; no archived law sets that date. The law part is older: art. 15/1 of royal decree no. 38 applies since 1 July 2024, and the quoted wording of §§ 5 and 6 since 11 June 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-67bbe499-47ca-4496-aae6-fbfbfd282967

- inputSha256: `f75b124c6881324717ab49783a787dd3ee0eee8aa9fe6ef1d14c8715eb0d3063`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-551d6bcd68fa861ccea22f46 (context), inasti-withholding-fr/p-f853cdefd53d9341df4379cc (cited), inasti-withholding-fr/p-9b2d92eb8db6204468f5daa9 (cited), inasti-withholding-fr/p-c5e4c61d79903ff517799f08 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), programme-act-2023-12-22/p-952817f3cc0f16228b7eb2d4 (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (cited), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67bbe499-47ca-4496-aae6-fbfbfd282967","kind":"obligation","title":"RSVZ withholding: at each payment (part or all of the price) under art. 15/1, § 6 of royal decree no. 38 of 27 July 1967 to a (sub)contractor that the public database lists as debtor of social debts, principals and contractors of the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 withhold 15% of the amount owed excl. VAT; start: in force by law on 1 July 2024 at the latest (art. 77 of the Programme Act of 22 December 2023), the default, while RSVZ guidance gives 30 October 2026 as the start of withholdings (law reading of the works: these works, including ready-mix concrete delivery; guidance reading: immovable works)","actor":{"text":"Any principal, contractor or subcontractor who executes or has executed the works defined in art. 15/1, § 1, 1° of royal decree no. 38 of 27 July 1967 as those of art. 30bis § 1, 1°, a) of the Act of 27 June 1969 (law reading, the default; RSVZ and Embuild guidance describe them as immovable works in construction and cleaning), whatever its own sector.","evidenceIds":["e9","e3","e7"]},"action":{"text":"At each payment of part or all of the price, withhold 15% of the amount owed for that payment excluding VAT (guidance calls it the invoice amount excluding VAT) and pay it to RSVZ/INASTI (art. 15/1, § 6: 'te storten aan het Rijksinstituut'); the guidance says to follow the online service's payment instructions. Which bank account receives it is an unsettled conflict (row 24 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","evidenceIds":["e10","e2","e8"]},"conditions":[{"text":"The direct co-contractor has social debts in the self-employed social status (as shown by the official service).","evidenceIds":["e4","e6"]},{"text":"At the moment of the payment, the public database of art. 15/1, § 4 shows the payee as debtor of social debts (listing follows a notice and fifteen calendar days without settlement or payment plan; that database has evidential value for the § 6 duty).","evidenceIds":["e11","e13"]}],"exceptions":[{"text":"A principal who is a natural person having the works done exclusively for private purposes is excluded (art. 15/1, § 7); the guidance words it as private individuals having works done for strictly private purposes.","evidenceIds":["e12","e14","e5"]}],"timing":[{"text":"In law: art. 15/1 of royal decree no. 38 was inserted by art. 65 of the Programme Act of 22 December 2023 (e17), in Title 5, chapter 1 of that Act (e16), and art. 77 puts that chapter into force on a date the King sets after deliberation in the Council of Ministers 'en uiterlijk op 1 juli 2024' (e15). No archived royal decree sets an earlier date, and the royal decree of 17 July 2024 that sets the payment rules enters into force on the same day as that chapter (e18). The default is therefore the law text's value: in force since 1 July 2024 at the latest (row 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d). From then the duty arises at each payment, whole or part of the price, to a (sub)contractor that the public database of § 4 lists as debtor at that moment (art. 15/1, § 6, e11; § 4, e13); without such a listing at the time of payment no withholding is owed. RSVZ/INASTI guidance and Embuild give 30 October 2026 as the date from which withholdings apply (e1, e6); that is the guidance reading, not a legal value. The company's administrator may record its own value, shown as the company's unvalidated value.","evidenceIds":["e15","e16","e17","e18","e11","e13","e1","e6"]}],"quantities":[{"text":"15% of the amount owed for that payment (part or all of the price), excluding VAT (art. 15/1, § 6); guidance calls it the invoice amount excluding VAT.","evidenceIds":["e10","e2","e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)","Combination with RSZ (35%) and tax (15%) withholding, the threshold and the exclusion of debtors already designated for RSZ and tax debts are in separate propositions.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 6 (passage p-b318df032fa7a5a808cf9e5c) obliges the principal paying a contractor, and the contractor paying a subcontractor, for art. 30bis, § 1, 1°, a) works to withhold 15% of the amount owed excluding VAT when the public database shows social debts at the moment of payment; § 7 (p-d12402609870d65fa559f543) excludes private natural-person principals. Current force not certified.","Cross-check 2026-12-08: royal-decree-2024-07-17 art. 2, inserting art. 53bis/2 in the general regulation of 19 December 1967 (passage p-b9d6773462014da9695788aa), requires the withheld amount to be paid at the same time as the payment to the (sub)contractor and exclusively by transfer to the bank account of the RSVZ ('het Rijksinstituut'), with the information needed for allocation; arts. 53bis/3-53bis/4 (p-443122627e71cf3172e5c7c5) govern allocation to funds within 10 working days and refunds. Art. 3 (p-f0991cc899676379ce52ffa8) and the Justel header (p-2dd29c1cbcebe8f1d9358d0a, in force 1 July 2024) tie its commencement to Title 5 chapter 1 of the Programme Act of 22 December 2023. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-7c1d5dff22339172a4742dfb) says the RSVZ withholding was originally planned for 1 January 2026, was postponed and 'treedt in werking' on 1 October 2026, whereas the archived royal-decree-38-1967 notes give art. 15/1 an entry into force of 1 July 2024 (p-d1fd1bc5f33efbce48d7361d). A deferring instrument is one possible reconciliation, but none is archived and its existence is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY); the archived texts can also be read together without one, because the § 6 duty arises only once the public database lists the debtor (royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c, p-128cadafd96d426933a3f9ca), so a later operational start need not conflict with the 1 July 2024 entry into force; no archived legal text records a 1 January 2026 date (correction 2026-12-08: liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4, also guidance, repeats the planned 1 January 2026 date and its postponement to 1 October 2026). DLPA is private commentary and does not settle the date. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400) and securex-withholding-construction-cleaning-faq (p-ec2e3a49263535ba004866b3, p-efbb8b8c6e87af22d15b5728), both private-sector commentary and not law, describe the RSVZ withholding as applying to construction and cleaning (immovable works); DLPA adds that it binds every professional principal whatever its own sector, but not private principals having immovable works done exclusively for private purposes. This agrees with the RSVZ guidance and with royal-decree-38-1967 art. 15/1, § 7 (p-d12402609870d65fa559f543); neither source shows a royal decree extending art. 15/1 to other sectors.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-42e1640fab4bce60885bc4d4, p-ad29a8559e24bac338d3da2c) says the duty applies to every professional principal, also outside construction and cleaning, that has immovable works done by a (sub)contractor from those sectors (examples: a baker renovating its workshop; a builder using a tiler as subcontractor). oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-75f10bc3b4dd2d61f26c94d2, p-1e06bbb795c55c921178d249) says art. 15/1 takes its works from art. 30bis, § 1, 1°, a) of the Act of 27 June 1969; INASTI's activity list is non-exhaustive and the activity actually invoiced decides, not the supplier's KBO activity code (INASTI treats garden maintenance as excluded landscaping, but earthworks, demolition, terrace laying and in principle solar panel installation as included, and architects' or developers' intellectual services as excluded unless they carry out works themselves); the duty repeats at every level of the chain; and only a natural person having works done for strictly private purposes is excluded, never a legal person such as a non-profit association or a holding company. This matches royal-decree-38-1967 art. 15/1, §§ 1 and 7 (p-2568cc1f49a6be9966f4b97e, p-d12402609870d65fa559f543). Liantis frames scope by the contractor's sector, whereas the law text and OECCBB frame it by the works; the borderline examples are INASTI's administrative reading, not law.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) says the Programme Act of 22 December 2023 introduced the withholding (p-f90ddb39f1584f59a7917a9b), that RSVZ informs construction and cleaning enterprises from 1 October 2026 and sends warning letters from that date, monthly and preferably through the e-Box, to introduce the scheme gradually (p-faf683cd293ea16224aeec56, p-f3dcae0ec64cfe4ef12933db), and that the withholding 'treedt eind oktober in werking' (p-e4615daee3c18eaa21b435ab). It gives the end of October, not a day, and names no instrument that sets the start date or defers the 1 July 2024 entry into force in the royal-decree-38-1967 notes (p-d1fd1bc5f33efbce48d7361d). The day 30 October 2026 still comes only from other guidance (rsvz-withholding p-1240245f018e3618a0ddb72c), and whether any instrument sets it is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). A press release does not settle the date in law. (corrected after the Fable review of 2026-12-08)","Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266): RSZ states that 'De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking': the certificate that the same notice describes for limiting the RSZ withholding has no RSVZ counterpart. This matches art. 15/1, § 6 as enacted (programme-act-2023-12-22 p-79932ee0d71129741260fe12), which provides only for refund of any excess; the full 15% is withheld whatever the size of the debt.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled. (Corrected after the Fable review of 10 December 2026.)","LR5 improvement 2026-12-10: the title and actor said only 'immovable works', which is RSVZ and Embuild guidance and the narrower reading of RSZ's FAQ. The legal instrument, art. 15/1, § 1, 1° of royal decree no. 38 (e9; programme-act-2023-12-22 art. 65), defines the works as those of art. 30bis, § 1, 1°, a) of the Act, which also include the delivery of ready-mix concrete (see lk-222ce3e8-f84f-4828-a605-1d25d3ba313a). Following that record, the law reading is now the default and the guidance wording is noted. The two readings differ only on ready-mix concrete deliveries; the conflict is recorded once as row 62 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and the company's administrator decides the value the company applies. The cited evidence e3 and e7 remain INASTI and Embuild guidance, not law.","LR5 improvement 2026-12-10: (1) The timing said 'From 30 October 2026' on guidance alone (e1, e6). The legal trigger is the payment to a payee that the public database lists (art. 15/1, § 6, e11; § 4, e13). The start date has no legal instrument in the archive: default unknown and company-set under D-047877e9-2593-41f5-8123-bc55b8264a28, with 30 October 2026 recorded as the guidance reading (row 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d). (2) § 4 as now worded (notice, fifteen calendar days, public database) and the references to it in §§ 5 and 6 come from art. 142 of the Programme Act of 30 May 2026, in force 11 June 2026 (Justel note (2) of royal-decree-38-1967, p-d1fd1bc5f33efbce48d7361d; programme-act-2026-05-30-justel p-da59a65ec7d705ede3776479); art. 15/1 itself is in force from 1 July 2024. Neither sets 30 October 2026. (3) The base is the amount owed at that payment excluding VAT (§ 6), not the invoice amount; the two can differ for part-payments. (4) The exception is evidenced from § 7, which excludes only a natural-person principal. (5) The action says to pay RSVZ, as the law does; the guidance that has the whole social withholding paid to the RSZ account is the conflict of row 24 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and is not settled here.","LR5 improvement 2026-12-10 (Opus arbitration of the two final reviews, run-lr5-opus-arb-67bb-41f0): the title and timing said that no legal instrument sets the start, so the default was unknown (point (1) of the previous LR5 line). That missed art. 77 of the Programme Act of 22 December 2023 (programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f, e15), in section 3 'Inwerkingtreding en overgangsbepalingen' of Title 5, chapter 1 'Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen' (p-23d186a4b7dc169a2794c7f9, e16), whose art. 65 inserts art. 15/1 (p-b42e1df68b467648f98073f6, e17): 'Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.' 'Uiterlijk' makes 1 July 2024 the latest date: the King could have set an earlier one, but on that day the chapter entered into force without any decree. That is a value in a legal instrument in force, not an annotation, so under D-047877e9-2593-41f5-8123-bc55b8264a28 it is the default, as row 2 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d already reads the same 'uiterlijk' wording for cleaning. No commencement decree for this chapter is archived: the archived Justel page of the Act (text updated to 2 July 2026) names a commencement decree only for arts. 83-86 (p-5c9da2495fad952b81512f27, p-657cbe69b985f088f4816452) and no amendment of arts. 65-78, and its header still lists 'onbepaald' among the Act's dates (p-211107564e0fbc6000025f15), an annotation that cannot displace art. 77's latest date. The royal decree of 17 July 2024 (published 26 July 2024) enters into force 'op dezelfde dag als Hoofdstuk 1 van Titel 5' (royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8, e18), and the Justel notes giving 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d; royal-decree-2024-07-17 header p-2dd29c1cbcebe8f1d9358d0a) agree. The start does not wait for the database: listing in the public database at the moment of payment is the condition of each § 6 duty (e11, e13), not a commencement rule, and art. 142 of the Programme Act of 30 May 2026 (in force 11 June 2026; programme-act-2026-05-30-justel p-da59a65ec7d705ede3776479) reworded § 4 and the references in §§ 5 and 6 without touching the start. 30 October 2026 stays recorded as the guidance reading (e1, e6); whether a decision fixed it is still asked (question 18 for RSVZ). Read together, it can be the first payment date on which RSVZ's database lists a debtor; that is an inference, not a text. The company's administrator may record its own value (row 4), shown as its unvalidated value; Flie claims no compliance from either reading."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-f853cdefd53d9341df4379cc","quote":"L'obligation de retenue dans le statut social des travailleurs indépendants sera d'application à partir du 30 octobre 2026."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-f853cdefd53d9341df4379cc","quote":"de retenir, au moment du paiement, 15% du montant de la facture (hors TVA) émise par l’entrepreneur ou sous-traitant auquel ils font appel"},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-9b2d92eb8db6204468f5daa9","quote":"exécute ou fait exécuter des travaux immobiliers, tels que visés à l'article 30bis, §1er, 1°, a), de la loi du 27 juin 1969"},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-9b2d92eb8db6204468f5daa9","quote":"dont le cocontractant a des dettes sociales dans le statut social des travailleurs indépendants."},{"id":"e5","sourceId":"inasti-withholding-fr","passageId":"p-9b2d92eb8db6204468f5daa9","quote":"L'obligation de retenue ne s'applique pas aux particuliers qui font réaliser des travaux à des fins strictement privées."},{"id":"e6","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut."},{"id":"e7","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"De aard van de werken is immers bepalend, niet de sector van de opdrachtgever."},{"id":"e8","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e15","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e16","sourceId":"programme-act-2023-12-22","passageId":"p-23d186a4b7dc169a2794c7f9","quote":"HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen"},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd"},{"id":"e18","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e19"],"note":"Start of the latest wording of art. 15/1 of royal decree no. 38 of 27 July 1967 that the record relies on: footnote (2), amendment by art. 142 of the Act of 30 May 2026, in force 11 June 2026. Art. 15/1 itself has been in force since 1 July 2024, so an earlier wording applied from then. The RSVZ guidance that withholdings start on 30 October 2026 is not a legal start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-ca3582d9-7def-4827-9915-ddbf7c47c311

- inputSha256: `5e1e7df13fa3b5c3dccb08b5f5b3b5838c24f754cc3a165a674e43f0da42238f`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-40ecd8888463131791df2e9e (context), inasti-withholding-fr/p-69dc0b3e271b7290618c9d68 (cited), inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), inasti-withholding-fr/p-551d6bcd68fa861ccea22f46 (context), inasti-withholding-fr/p-f853cdefd53d9341df4379cc (cited), inasti-withholding-fr/p-9b2d92eb8db6204468f5daa9 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca3582d9-7def-4827-9915-ddbf7c47c311","kind":"financial","title":"Combined invoice withholding: RSZ/funds 35%, RSVZ 15%, together 50%; total across all regimes never exceeds 50% of the invoice excluding VAT","actor":{"text":"Principal or contractor applying invoice withholding as indicated by the official online service.","evidenceIds":["e1"]},"action":{"text":"Withhold 35% where only RSZ/OPOC/FSEG social debts exist, 15% where only self-employed social debts exist, and 50% where both apply (which implies no tax debts); the total of all withholdings never exceeds 50% of the invoice excluding VAT. The 35% part is limited, where applicable, to the amount of the contractor's debts at the moment of payment (see conditions).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The 35% social-security withholding is limited, where applicable, to the amount of the contractor's or subcontractor's debts at the moment of payment (art. 30bis, § 4, third paragraph, Act of 27 June 1969). For an invoice of EUR 7,143 or more the payer asks the co-contractor for a certificate of the debt; if the co-contractor confirms that the debts exceed the withholding, or does not supply the certificate within one month of the request, 35% of the invoice amount is withheld.","evidenceIds":["e6","e7","e8"]},{"text":"The 15% self-employed withholding has no such limit in art. 15/1, § 6, of royal decree no. 38: the text requires 15% of the amount due excluding VAT and leaves to the King the repayment of any payment above the debts.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"35% / 15% / 50%; overall maximum 50% of the invoice excluding VAT; the 35% part at most the contractor's debts at the moment of payment.","evidenceIds":["e1","e2","e4","e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: no 50% overall cap appears in royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1 (passages p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) or in royal-decree-2024-07-17. The cap is stated in RSZ guidance (rsz-withholding-overview p-bd351af719a370b01b85c3c9; rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b), which adds that the RSVZ status is sometimes (temporarily) 'neutralised' to stay within 50%; that neutralisation is the last indent of art. 15/1, § 1, 5° applied (see below). With the statutory rates of 35% (social-security-act-1969 art. 30bis, § 4, p-07a31f6a647d23be01194a45), 15% (recovery-code-art-55, p-0092b24d6492a5a0f04cfbbd) and 15% (art. 15/1, § 6), the possible combinations are 35, 15, 15, 50 (RSZ + tax), 50 (RSZ + RSVZ) and 30 (tax + RSVZ); the only combination above 50% (all three, 65%) is the one that indent removes (debtor with both a 30bis/30ter and an art. 55 Recovery Code debt, p-598ed73ca5f65638c93131da). The 50% maximum therefore follows from the archived texts, although no text states it as a cap. The online service, not Flie, indicates the percentage.","Contradiction: royal-decree-2024-07-17 art. 53bis/2 (passage p-b9d6773462014da9695788aa) says the withheld amount is paid exclusively by transfer to the RSVZ's bank account, whereas RSZ guidance (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b) says the social part, including the RSVZ part, must be paid to the RSZ account 'Retenue Sociale Inhoudingen' and cannot be paid directly to the RSVZ. No archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), the FOD Financiën and RSZ check-service page (not law, undated), names only FOD Financiën and/or RSZ as recipients of withheld amounts and refers to RSZ and RSVZ websites for social debts (p-cdd7d06a747d6d00ebdd8a10); this fits the RSZ guidance that the RSVZ part is paid through RSZ, but does not settle the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account).","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-234261845802ecc2b5a7d0f5) also says total withholding across all regimes can never exceed 50% of the invoice excluding VAT and that the online check computes the applicable percentage. Its table of combined percentages is an image that is not in the archived text, so the archived copy gives no RSZ, RSVZ-combined or tax percentages. This is a second, weaker source for the guidance cap and gives it no legal basis. securex-withholding-construction-cleaning-faq covers only the RSVZ 15% (p-266c7570c01f528f4a137106) and does not mention the 50% cap or the payment account.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-98a1ed4953bf72b9bf94de55), citing INASTI, gives a 50% overall cap on all withholdings excluding VAT; the online scenarios 35% (RSZ or fund debts), 15% (self-employed debts) and 50% (both, which implies no tax debts); and the coordination rule that an enterprise already designated for both RSZ (or the funds) and FOD Financiën is not designated for the self-employed status, which can be activated if it stops being red for one of them. OECCBB deduces that tax plus RSVZ debts give 15% + 15% = 30%, a scenario INASTI does not show, subject to the cap and to the percentage the service displays (example: EUR 20,000 invoice, EUR 7,000 RSZ plus EUR 3,000 RSVZ withheld). liantis-rsvz-withholding (p-f5c7e25726db037a69f898c1) gives the same 15/35/50% scenarios. The coordination rule matches royal-decree-38-1967 art. 15/1, § 1, 5°, last indent (p-598ed73ca5f65638c93131da); no archived text states the 50% cap as such, but it follows from the statutory rates (35% under social-security-act-1969 art. 30bis, § 4, p-07a31f6a647d23be01194a45; 15% under recovery-code-art-55, p-0092b24d6492a5a0f04cfbbd; 15% under art. 15/1, § 6) once that indent removes the only combination above 50%; the 30% tax-plus-RSVZ combination is OECCBB's deduction, consistent with the same rates but not shown by INASTI.","Basis of the 50% maximum: with rates of 35% (art. 30bis, § 4, social-security-act-1969 `p-07a31f6a647d23be01194a45`), 15% (Recovery Code art. 55, recovery-code-art-55 `p-0092b24d6492a5a0f04cfbbd`) and 15% (art. 15/1, § 6, royal-decree-38-1967 `p-b318df032fa7a5a808cf9e5c`), the last indent of art. 15/1, § 1, 5° (`p-598ed73ca5f65638c93131da`) removes the only combination above 50%, so the 50% maximum follows from the archived texts although no text states it as a cap; RSZ's 'neutralisation' ('Deze beperking vereist in sommige gevallen de (tijdelijke) neutralisatie van het statuut ten aanzien van het RSVZ (15%)', rsz-withholding-faq-other `p-978d12cecfdd5777c072eb8b`) is that indent applied.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (RSZ notice and OpenAPI file, not law; rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage): the notice's table gives 15% (tax), 35% (RSZ and/or fund) and 15% (RSVZ) and says the withholding 'is beperkt tot maximaal 50% voor beide luiken'. The API returns a tax percentage of 0 or 15 and a single social percentage of 0, 15, 35 or 50, so 15 is the RSVZ-only case and 50 is RSZ plus RSVZ. The schema has no rule linking the two fields (50 + 15 = 65 is not excluded by the contract), so the cap rests on RSZ's status decisions and on art. 15/1, § 1, 5°, last indent, not on the API; this confirms the guidance and adds no legal basis.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled.","Cross-check 2026-12-10 (RSZ test scenarios, technical guidance, not law; rsz-withholding-billretainment-test-scenarios-v2-1, version 2.1 of 13 March 2026, passages p-6fed2588a6f6b5177ef4b467 and p-d8a6a5ee0f7fb3907eebd075): RSZ's own simulation data apply the 50% cap by lowering the social part. Where RSZ, RSVZ and tax obligations all apply (scenario 1) the service returns a tax percentage of 15 and a social percentage of 35. Where RSZ and RSVZ apply without a tax obligation (scenario 2) it returns 0 and 50. Where only RSVZ and tax apply (scenario 10) it returns 15 and 15. This narrows the observation that the API schema alone would allow 50 + 15; it remains guidance, and the cap's legal basis is as stated above."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Il existe uniquement une obligation de retenue pour des dettes sociales auprès de l’ONSS et/ou l’Office Patronal d’Organisation et de Contrôle des régimes de sécurité d’existence (OPOC) et/ou le Fonds de Sécurité d’Existence du Gardiennage (FSEG)."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Il existe uniquement une obligation de retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Ce scénario implique qu’il n’y a pas de dettes fiscales."},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Le montant total des retenues sur la facture (tous régimes confondus) ne peut dès lors jamais excéder 50 % du montant total de la facture (hors TVA)."},{"id":"e5","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het\nbedrag van de sociale schulden overschrijden."},{"id":"e11","sourceId":"inasti-withholding-fr","passageId":"p-f853cdefd53d9341df4379cc","quote":"L'obligation de retenue dans le statut social des travailleurs indépendants sera d'application à partir du 30 octobre 2026."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-30","evidenceIds":["e11","e12"],"note":"Practical start: the 15 and 50 pct. scenarios exist only since RSVZ applies the withholding, from 30 October 2026 according to its page. This is guidance; no archived law sets that date. The law parts are older: art. 15/1 of royal decree no. 38 since 1 July 2024 and the 35 pct. rule of art. 30bis, § 4, of the Act of 27 June 1969 since 1 January 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-35e63822-750a-4e53-ae39-93cc11489579

- inputSha256: `08528a477d694511d759973157d17e4f770cccfbb1d880081321262c55bf787b`
- dependencyDigests: `{}`
- passages: income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), itc-royal-decree-art-63-19-income-2026/p-af2abed6f4c83e0e998ef3cb (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-7a00610c43514f7df964ca2c (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-16ff33c3d635299451d6792a (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-e8423a37abc00e5bb73bf12d (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-ae536d830197768ff8f54646 (context), kb-wib-92-amendment-royal-decree-2017-05-22/p-242ce678ca2c1965df7c018d (cited), kb-wib-92-amendment-royal-decree-2017-05-22/p-55c2505d86bcd254aec52d48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e63822-750a-4e53-ae39-93cc11489579","kind":"financial","title":"KB/WIB 92 art. 63/19 (version for income 2026): the worker's tax reduction for overtime (art. 154bis ITC 1992) is raised from 24.75% to 66.81% for an hour with a 20% statutory premium and to 57.75% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag"},{"id":"e2","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag"},{"id":"e3","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Indien meer dan 180 uren als overwerk zijn gepresteerd"},{"id":"e7","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:"},{"id":"e8","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026"},{"id":"e9","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;"},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-63-19-income-2026","passageId":"p-af2abed6f4c83e0e998ef3cb","quote":"Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)"},{"id":"e13","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-16ff33c3d635299451d6792a","quote":"Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden \"artikel 154bis, derde lid,\" vervangen door de woorden \"artikel 154bis, vijfde lid,\"."},{"id":"e14","sourceId":"kb-wib-92-amendment-royal-decree-2017-05-22","passageId":"p-242ce678ca2c1965df7c018d","quote":"Inwerkingtreding : 16 juni 2017"},{"id":"e15","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"}],"actor":{"text":"Workers who perform overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 154bis ITC 1992.","evidenceIds":["e1"]},"action":{"text":"Receive a tax reduction for that overtime at a percentage of the calculation base for the overtime premium that art. 63/19 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change; they are recorded in lk-afe1853b-9049-4d80-aa73-173dbe78ea04.","evidenceIds":["e6"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 154bis, fifth paragraph after the 2026 renumbering, which art. 63/19 cites).","evidenceIds":["e3","e7","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime). Other cases in which art. 154bis does not apply are recorded with that article.","evidenceIds":["e9"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"The royal decree of 22 May 2017 (art. 7, in force 16 June 2017) only updated the reference to the paragraph of art. 154bis; no rate changed.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"66.81% for an overtime hour with a 20% statutory premium; 57.75% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Stale cross-reference, documentation only: in the income-2026 version of art. 154bis the confirmation paragraph still speaks of decrees taken 'ter uitvoering van het zesde lid', while after the 2026 renumbering the power to raise the percentage is the fifth paragraph (the paragraph art. 63/19 cites). No Flie behaviour depends on it.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the worker's tax reduction (art. 63/19).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the worker's tax reduction (art. 63/19)."},{"type":"IMPLEMENTS","target":"lk-afe1853b-9049-4d80-aa73-173dbe78ea04","evidenceIds":["e2"],"note":"Art. 63/19 implements art. 154bis ITC 1992, whose hour ceilings that record holds."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e15","e8"],"note":"Start of the latest part of the record: the exception in art. 154bis, under a), of the Income Tax Code 1992 covers art. 38, § 1, 29°/1, for overtime worked from 1 April 2026 (Act of 15 July 2026, arts. 44 and 46). Other cited paragraphs apply from 1 January 2026. The raised rates themselves apply since 1 April 2007."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The version for income 2027 keeps the rates but adds an exception (art. 154bis, under c) for overtime worked from 1 January 2027, which this record does not state."},"verifiedOn":"2026-12-24"}}
```

## lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927

- inputSha256: `f7c2da44124b0f9dd73ca1906396de93718a7f681c1dfe0237609a0f02269d52`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-87150b8ed5571b7e039a88b9 (context), joint-committee-pc124-royal-decree-1975/p-0a9019546cbeccacc75dc80f (cited), joint-committee-pc124-royal-decree-1975/p-2fe60992d7820e45523daae8 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), fps-employment-competent-joint-committee/p-603f3df9b99b811819cd1217 (context), fps-employment-competent-joint-committee/p-7b5bc1932485fe1fd20a3786 (cited), fps-employment-competent-joint-committee/p-49c844a90909f0221fae7276 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927","kind":"definition","title":"Joint Committee for construction (PC 124): manual workers of undertakings whose usual activity is building work, and of undertakings that fit wooden objects that become immovable; exclusions for third-party logistics, some wholesalers and waste processing, and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de studiebureaus voor grondonderzoek en stabiliteitsstudies;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-0a9019546cbeccacc75dc80f","quote":"Inwerkingtreding : 29 april 1975"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de ondernemingen in onroerende goederen). <KB 15-10-1982>"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen;"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren."},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;"},{"id":"e14","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>"},{"id":"e15","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e16","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e17","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"},{"id":"e18","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"},{"id":"e19","sourceId":"fps-employment-competent-joint-committee","passageId":"p-7b5bc1932485fe1fd20a3786","quote":"een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124)"}],"actor":{"text":"Joint Committee for construction (Paritair Comité voor het bouwbedrijf).","evidenceIds":["e1"]},"action":{"text":"Is competent for employees who mainly do manual work, and their employers, in undertakings whose usual activities are building, altering, finishing, maintaining, repairing or demolishing buildings and works (point a), and in undertakings that make and also fit, or only fit, wooden objects and products that become immovable by destination (point b).","evidenceIds":["e1","e2","e10"]},"conditions":[{"text":"Also listed under point a): undertakings and private persons who regularly put up buildings for their own account or for sale; undertakings hiring out equipment to those undertakings; undertakings for sea and river investigation that do not fall under another joint committee; real-estate undertakings; wholesale of new or recovered building materials; treatment, storage, sorting and processing of waste, other residues and soil released by building works; soil-investigation and stability-study bureaus.","evidenceIds":["e3","e4","e11","e5","e6","e7","e9"]},{"text":"FOD WASO guidance (not law) on the 'normal' (gewone) activity: PC 124 is an example of a committee whose scope decree departs from the principle that the committee follows the main activity; an employer can fall under it on the basis of a normal activity, which excludes an occasional activity but need not be the main activity.","evidenceIds":["e19","e2"]}],"exceptions":[{"text":"Wholesale of building materials: not the undertakings whose workers fall under another joint committee because of the specific nature of the building materials traded.","evidenceIds":["e12"]},{"text":"Waste, residues and soil from building works: not the recovery or processing of waste of plastics or other chemical products, nor the operation, industrial treatment and recovery of waste, by-products and sludge by physico-chemical or chemical processes.","evidenceIds":["e13"]},{"text":"Not competent for undertakings assimilated to undertakings that carry out only logistics activities for third parties, as defined in the scope of the Joint Committee for transport and logistics, unless those activities are an inseparable part of a trading activity.","evidenceIds":["e14"]},{"text":"Not competent for the seagoing staff of undertakings that carry out dredging at sea (since 1 July 2014).","evidenceIds":["e15","e16"]}],"timing":[{"text":"The decree entered into force on 29 April 1975. Later decrees changed art. 1: those of 1982 and 2001, among others, added listed activities; that of 1987 (in force 26 October 1987) added occasional builders; those of 7 May 2007 (in force 10 June 2007) and 4 August 2014 (in force 1 July 2014) added exclusions, for third-party logistics undertakings and for the seagoing staff of undertakings dredging at sea.","evidenceIds":["e8","e9","e17","e18","e14","e16"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind and does not define that term; whether a given company has such an activity cannot be established from this text alone. That a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b).","White-collar staff of construction companies fall under other committees (not in this text).","The occasional builders of the last part of art. 1 are recorded in lk-67e95639-28d3-4660-bd83-c3159f4635fd; the list of works carried out by or assimilated to these undertakings, with its own exclusions, is recorded in lk-069f8763-be82-40b5-8204-c5abfae8db9d and is not repeated here.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e15","e16"],"note":"Start of the latest part of art. 1 of the royal decree of 4 March 1975 that this record states: the exclusion of seagoing dredging staff, in force on 1 July 2014 (note under art. 1). The rest of the scope is older. The start of the Federal Public Service Employment guidance on the meaning of the listed activities, where the record uses it, is not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022

- inputSha256: `7b5ba690c77c0699dc999e84189b324127b942a6fb89fda3c0b7fd3a6473fbf3`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (context), joint-committees-royal-decree-1978-07-05/p-64d886f52bb30a8074e1d8a5 (cited), joint-committees-royal-decree-1978-07-05/p-7ff9f68555b0c56ba9b7fc67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022","kind":"threshold","title":"Royal decree of 5 July 1978, art. 2: the joint committees for metal, machine and electrical construction, for the chemical industry, and for the white-collar staff of both industries each have twenty-two full and twenty-two substitute members","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden."},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-64d886f52bb30a8074e1d8a5","quote":"(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>"}],"actor":{"text":"The four joint committees set up by the royal decree of 5 July 1978.","evidenceIds":["e1"]},"action":{"text":"Each consist of twenty-two full and twenty-two substitute members.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"Point 1 (metal, machine and electrical construction) was replaced by the royal decree of 4 July 2005, in force 6 December 2005.","evidenceIds":["e2","e6"]}],"quantities":[{"text":"Twenty-two full members and twenty-two substitute members per committee.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","This number has no effect on an employer; Flie does not use it.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the number of members of four joint committees (art. 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the number of members of four joint committees (art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-12-06","evidenceIds":["e6"],"note":"Art. 2 of the royal decree of 5 July 1978 has this wording since 6 December 2005 (royal decree of 4 July 2005, art. 1). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7aa80136-dffc-48cd-929e-284ce2efa039

- inputSha256: `8ef862b1e8fe0781bd8e0477cb94dfb09fb48fcd77e1e3163d34f9a3ac90895d`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7aa80136-dffc-48cd-929e-284ce2efa039","kind":"definition","title":"Joint Committee for white-collar staff of the metal manufacturing industry (royal decree of 5 July 1978, art. 1, § 2, 1): undertakings that mainly make or work metal and similar materials with the techniques of metal, machine and electrical construction, and lifting undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;\n_ het uitvoeren van allerlei hijswerken.)"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen."},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>"}],"actor":{"text":"Employees who mainly do intellectual work, and their employers.","evidenceIds":["e1"]},"action":{"text":"Fall under this committee where the undertaking mainly makes, processes, works or assembles elements in ferrous and non-ferrous metal, precious metal, thermoplastic and thermosetting plastics, composites of these or any other substitute material, or carries out only one of these operations, when using these materials needs techniques or knowledge proper to metal, machine and electrical construction; related design offices are included.","evidenceIds":["e2"]},"conditions":[{"text":"Also covered: undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work.","evidenceIds":["e3"]},{"text":"The text lists sectors as examples, among them metal joinery for making and fitting, and building, assembling and inspecting bridges, trusses and lifts.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Persons and bodies under the Joint Committee for approved inspection bodies.","evidenceIds":["e7"]},{"text":"Lifting undertakings whose manual workers fall under the Joint Committee for construction.","evidenceIds":["e3"]},{"text":"Making and fitting metal joinery: undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all manual workers of the undertaking.","evidenceIds":["e5"]}],"timing":[{"text":"The definition and example list carry the marker of the royal decree of 23 March 1987, in force 25 April 1987; the lifting clause that of the royal decree of 8 January 1992, in force 31 January 1992.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Amendments after the archived consolidation (updated to 17 March 2015) are not verified, so current applicability is unverified. Committee numbers do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the text looks at what the undertaking mainly does ('hoofdzakelijk', and 'hoofdactiviteit' for lifting work) and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. PC 124 covers manual workers only, but lifting undertakings whose manual workers fall under PC 124 are excluded here, and the main activity alone does not settle that border: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","The example list is long (p-33c70f62a610c81af3733292, p-2155914f90f631dbfe8fa142, p-2d256f3b52ab01cb9aee596a); only construction-adjacent items are stated.","Unlike the manual-worker committee (art. 1, § 1, 1), this text has no extension to storage and distribution undertakings and no express exclusion of port-committee undertakings, metal traders or chemical distributors.","Split on 23 December 2026 from lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d; this record states only the scope of the committee for white-collar staff of metal manufacturing.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1cc7d8c6-2a62-42dd-9002-17da462ae31d","evidenceIds":["e2"],"note":"Atomic successor: the scope of the committee for white-collar staff of metal manufacturing."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1992-01-31","evidenceIds":["e9","e8"],"note":"Art. 1, § 2, 1, of the royal decree of 5 July 1978: the latest change shown is by the royal decree of 8 January 1992, in force 31 January 1992; an older change is from 25 April 1987. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-957d083e-260c-4089-bbe2-5cffb2587554

- inputSha256: `95c5e268ffb0b9f53367e110b0284b585ea762119d9deab85746949b3ebf2ed2`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-957d083e-260c-4089-bbe2-5cffb2587554","kind":"threshold","title":"Metal joinery made and fitted: outside the metal committee when own staff fit over half the output and site fitting exceeds 35% of hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-33c70f62a610c81af3733292","quote":"_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"<KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>"}],"actor":{"text":"Undertakings that both make and fit metal joinery (metalen schrijnwerk).","evidenceIds":["e1"]},"action":{"text":"Are an example of the metal committee's scope, except undertakings whose own staff fit more than half of their annual production where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers.","evidenceIds":["e1"]},"conditions":[{"text":"The same wording appears in the white-collar metal committee's example list (§ 2).","evidenceIds":["e2"]}],"quantities":[{"text":"More than half of annual production fitted with own staff, and more than 35% of all manual workers' hours on site fitting.","evidenceIds":["e1"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","The text does not say which committee covers the excluded undertakings; that they fall under PC 124 is not established here. How production and hours are measured, and over which period, is not stated.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1987-04-25","evidenceIds":["e3"],"note":"Art. 1 of the royal decree of 5 July 1978: the latest dated change to the quoted parts is by the royal decree of 23 March 1987, in force 25 April 1987. The part on manual workers goes back to a royal decree of 10 May 1982, which is older but shown without a start date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204

- inputSha256: `882f19b484ed1e175d5c27fc4a312d456accfe63c5f345eb67bfe4b882fac3e6`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-4fce7332db1b891ec9638fa3 (context), joint-committees-royal-decree-1978-07-05/p-099029947e73c2df4240957d (cited), joint-committees-royal-decree-1978-07-05/p-330d24306aef1e574e5d64db (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204","kind":"definition","title":"Joint Committee for metal, machine and electrical construction: manual workers of undertakings mainly working metal and similar materials where this requires techniques or knowledge specific to that industry","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-099029947e73c2df4240957d","quote":"Inwerkingtreding : 7 augustus 1978"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"fabriceren, verwerken, bewerken, ineenzetten of slechts"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"_ bouw, montage en controle van bruggen, gebinten en liften;"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit"},{"id":"e10","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten."},{"id":"e11","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003>"},{"id":"e12","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e13","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"<KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>"},{"id":"e14","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"en in elke andere vervangingsstof"},{"id":"e15","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :\n- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;\n- het uitvoeren van allerlei hijswerken.)"},{"id":"e16","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;)"},{"id":"e17","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"<KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>"}],"actor":{"text":"Joint Committee for metal, machine and electrical construction (art. 1, § 1, 1).","evidenceIds":["e2"]},"action":{"text":"Covers manual workers of undertakings that mainly make, process, work or assemble elements in ferrous and non-ferrous metal, precious metal, plastics, composites or any other substitute material (or carry out only one of these operations) where the use of these materials requires techniques or knowledge specific to metal, machine and electrical construction, and related design offices, and also undertakings whose main activity is storage or distribution of raw materials, goods or products on behalf of undertakings under this committee or of foreign-based manufacturers of metal products, machines, electrical or electronic equipment or means of transport, when these logistics activities are an inseparable part of a production activity, and undertakings whose main activity is hiring out services or equipment for lifting work or carrying out lifting work; examples include making and fitting metal joinery, building, assembling and inspecting bridges, trusses and lifts, making ventilation and air-treatment elements, and the electromechanical part of water-treatment installations.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e14","e15","e16"]},"exceptions":[{"text":"Contrary to the definition, the committee does not cover undertakings under the joint committee for the port sector, undertakings whose main activity is metal trade, or undertakings under the joint committee for the chemical industry whose activity is the distribution of chemical products.","evidenceIds":["e10"]},{"text":"Lifting undertakings that fall under the Joint Committee for construction (see lk-972c3047-b518-4d5f-8afe-192a94863fa6).","evidenceIds":["e15"]},{"text":"Making and fitting metal joinery is not covered for undertakings whose own staff fit more than half of the yearly production, where fitting on sites takes more than 35% of the hours worked by all the undertaking's manual workers (see lk-957d083e-260c-4089-bbe2-5cffb2587554).","evidenceIds":["e16"]}],"timing":[{"text":"Decree in force 7 August 1978.","evidenceIds":["e1"]},{"text":"The logistics extension and the exclusion paragraph of art. 1, § 1, 1 carry amendment markers of the royal decree of 10 January 2003 (art. 1, in force 1 February 2003) and of the royal decree of 7 May 2007 (art. 1, 1° and 2°, in force 10 June 2007); the consolidation does not say which words each decree inserted.","evidenceIds":["e11","e12","e13"]},{"text":"The lifting clause carries the marker of the royal decree of 12 December 1991, in force 30 December 1991.","evidenceIds":["e17"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. The main activity alone does not settle the border with PC 124: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","The example list is long; only construction-adjacent items are summarised.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: added the express exclusion of port-committee undertakings, metal traders and chemical-committee distributors as an exception, the storage and distribution extension to the action, and the 2003 and 2007 amendment dates to the timing, all from p-c4853f5050fa1c3503282af3. The '(...)' in the exclusion paragraph marks words removed by an amendment that the consolidation does not show. Amendments after the archived consolidation (updated to 17 March 2015) are unverified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-committees-royal-decree-1978-07-05 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","The lifting clause, the metal-joinery boundary and \"any other substitute material\" are part of the archived text of art. 1, § 1, 1; the lifting clause is also recorded in lk-972c3047-b518-4d5f-8afe-192a94863fa6 and the metal-joinery boundary in lk-957d083e-260c-4089-bbe2-5cffb2587554."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-06-10","evidenceIds":["e12","e13"],"note":"Art. 1 of the royal decree of 5 July 1978 has this wording since 10 June 2007 (royal decree of 7 May 2007, art. 1). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-03c0d229-8028-4ecc-8fed-83acfc4b1190

- inputSha256: `a20ae1014f3e6cb695e6075634d7cb33d1eb72f6ddea53f07268ee4d1fcfbffd`
- dependencyDigests: `{}`
- passages: joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (cited), joint-subcommittees-royal-decree-1985-03-13/p-e367f87c55232d5dc054bf74 (context), joint-subcommittees-royal-decree-1985-03-13/p-ce33cd4db86655bbf47faecd (cited), joint-subcommittees-royal-decree-1985-03-13/p-2021504232c8b42fe26d2d76 (context), joint-subcommittees-royal-decree-1985-03-13/p-6ed01121a9eb340ab3b83468 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03c0d229-8028-4ecc-8fed-83acfc4b1190","kind":"definition","title":"Joint sub-committee for electricians (installation and distribution): manual workers of undertakings that mainly do electrical installation, trade in electrical appliances or related work and do not fall under the joint committees for metal, construction, garages, department stores or large retail","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers."},{"id":"e2","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken"},{"id":"e3","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;"},{"id":"e4","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;"},{"id":"e5","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"e) de installatie van veiligheidsapparaten."},{"id":"e6","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-ce33cd4db86655bbf47faecd","quote":"Inwerkingtreding : 26 april 1985"},{"id":"e7","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"c) de radio- en teledistributie;"},{"id":"e8","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;"},{"id":"e9","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit."},{"id":"e10","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-8965a4b8e62645e9a98440ca","quote":"(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>"}],"actor":{"text":"Joint Sub-committee for electricians: installation and distribution (Paritair Subcomité voor de elektriciens : installatie en distributie).","evidenceIds":["e1"]},"action":{"text":"Is competent for manual workers and their employers in undertakings whose main business is: carrying out, exclusively or mainly, electrical and electronic assembly and installation work (lighting, power, heating, current transmission at low to very high voltage, telephony, signalling and others), wholesale or retail of electrical and electronic appliances (except those specifically for road vehicles and electrical or electronic office machines), radio and cable distribution, fitting or repair of sound, image, signalling and lighting installations, and installation of security devices.","evidenceIds":["e1","e3","e4","e5","e7","e8"]},"exceptions":[{"text":"Excluded: undertakings under the joint committees for metal, machine and electrical construction, construction, garages, department stores or large retail; and undertakings assimilated to undertakings carrying out only logistics for third parties, unless those activities are an inseparable part of a trading activity.","evidenceIds":["e2","e9"]}],"timing":[{"text":"Decree in force 26 April 1985.","evidenceIds":["e6"]}],"limitations":["Research package rq-10b7fb97448270846311042ef37c0929; reading of the royal decree of 13 March 1985 setting up joint sub-committees for sectors related to metal, machine and electrical construction (Gazette 16 April 1985, numac 1985012194), Justel consolidated text updated to 13 December 2012.","Archived metadata: entry into force 26 April 1985; latest amendment shown in force 23 December 2012. Later changes not verified; current applicability is unverified. Sub-committee numbers (such as 149.01) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. For this sub-committee the text looks at what the undertaking mainly does ('hoofdzakelijk') and at the worker category, which this text alone cannot establish for a given company; other scope decrees can use another test. Undertakings under PC 124 are excluded, and the main activity alone does not settle that border: art. 1 of the royal decree of 4 March 1975 attaches PC 124 to an undertaking's 'normal' (gewone) activities and does not define that term; according to the FOD WASO page on the competent joint committee (guidance, not law; see lk-32ead0a0-8118-493b-ad1b-e234c970064b) a normal activity excludes an occasional activity but need not be the main activity.","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Change 2026-12-10: e2 now quotes the whole list of excluded joint committees, e3 the whole of point a), and e8 (point b, wholesale and retail) and e9 (the logistics exclusion, inserted by the royal decree of 24 October 2012, in force 23 December 2012) were added; the exclusion text now states the exception for logistics that is an inseparable part of trade.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from joint-subcommittees-royal-decree-1985-03-13 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-23","evidenceIds":["e10"],"note":"Royal decree of 13 March 1985 on joint subcommittees, art. 1: the latest amendment marker (royal decree of 24 October 2012, art. 1), on the logistics exclusion, is in force from 23 December 2012. The decree itself is older; an earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Its list of amendments shows a royal decree of 18 April 2023 that changed only art. 2; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-posting-sheet-pc124-en p-1d5b285dd64e15ecd5b38c1c (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
and welders;
e) in the enterprises engaged in plastering, cementing and jointing work and those employing
ornementists and staff workers: the skilled blue collar workers known as “plasterers-copyists
of mouldings "and " simili- plasterers". Under "copyist of mouldings" are to be understood the
blue collar workers having the necessary competence to copy the mouldings themselves and
to execute them and to do all that is needed to do so.
f) the enterprises for demolition and / or removal of asbestos or asbestos-containing materials:
the blue collar workers capable of preparing the workshop all by themselves.
```

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-5d3c72d6230f9f5f9e269a01 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
sector van het bouwbedrijf secteur de (a construction.
De nieuwkomers die binnen het jaar na Les nouveaux entrants qui dans l'année suivant
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers-1
aanwerving niet werden ingeschreven in een l'engagement n'ont pas été inscrits à une formation
opleiding om het bedoelde persoonscertificaat te afin d'obtenir le certifcat de personne visé, passent
halen, gaan na 1 jaar automatisch over naar automatiquement après 1 ans dans la catégorie "
ceieqotte tl A" A»
Commentaar: Commentaire:
In uitvoering van het sectoraal akkoord 2021-2022 En exécution de l'accord sectoriel 2021-2022, les
geven de ondertekende sociale partners de partenaires sociaux signataires chargent
opdracht aan Constructiv een standaard Constructiv avec l'élaboration d'un formulaire
evaluatieformulier op te maken, te bekrachtigen standard d'évaluation, à valider par le groupe de
door de werkgroep asbest tegen uiterlijk 31 maart travail amiante pour le 31 mars 2022 au plus tard.
2022.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-9275227a0b851ddee03343ee (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 4. Hoofdstuk 2 van de voormelde cao van Article 4. Le chapitre 2 de la CCT du 12 juin 2014
12 juni 2014 wordt aangevuld met een artikel 11bis précitée est complété avec un article 11 bis rédigé
luidende als volgt: comme suit:
"Artikel 11bis. De bepalingen over de indeling in "Article 11bis. Les dispostions concernant la
categorieën wat betreft de arbeiders tewerkgesteld répartition en catégories en ce qui concerne les
aan de afbraak en/of verwijderdering van asbest of ouvriers occupés à la démolition et/ou retrait
van asbesthoudende materialen, zijn eveneens d'amiante ou de matériaux contenant de l'amiante,
van toepassing op de arbeiders actief in de sont également d'application aux ouvriers actifs
verwerking en het afvoeren van zwak gebonden dans le traitement et le retrait des déchets
asbestafval. ss d'amiante faiblement lié. »
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2022-01-20-worker-categories-amendment p-30efff3526f54986a3bf4401 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 5. Deze cao treedt in werking op Article 5. Cette CCT entre en vigueur le
1 december 2021. 1er décembre 2021.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
juni 2014 betreffende de arbeiderscategorieën die précitée du 12 juin 2014 relative aux catégories
zij wijzigt. d'ouvriers.qu'elle modifie.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-6d62e17a1c752ed7f0b250e7 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 6. De arbeiders bedoeld in artikel 3 van Article 6. Les ouvriers visés à t'article 3 de la
deze cao die in dienst zijn op de datum van présente CCT qui sont en service à la date de
inwerkingtreding van deze cao, en die het l'entrée en vigueur de cette CCT, et qui n'ont
bedoelde persoonscertificaat nog niet behaald encore obtenu le certificat de personne visé,
hebben, dienen vóór 1 april 2023 ingeschreven te doivent être inscrits avant le 1er avril 2023 dans
worden in een opleiding om dit persoonscertificaat une formation afin d'obtenir ce certificat de
te halen, zoniet gaan zij op dat ogenblik personne, sinon ils passent automatiquement à ce
automatisch over naar categorie II A. moment à la catégorie II A.
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers - 2
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-ea93723f-b631-4a02-9264-1f6b881e83e5, lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-ea93723f-b631-4a02-9264-1f6b881e83e5, lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8, lk-ea93723f-b631-4a02-9264-1f6b881e83e5, lk-980fb672-e4d9-44be-a863-e2d8476f7a6a, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-posting-sheet-pc124-en p-013b6b182cb3b2109b2955d9 (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 23. As far as fidelity stamps are concerned, the amount of the stamps mentioned in the
documents referred to in chapter V will be paid starting on the Monday prior to 1 November following
the end of the year of service as set out in Article 11, paragraph 2, 1°.
The amount of the stamps delivered in accordance with Article 17 will be paid no later than one year
after the date of bankruptcy adjudication.
2.2.1.6 General provisions
```

### fps-employment-posting-sheet-pc124-en p-29f947f3d4087f1f112dc06d (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 24. The employers and temporary work agencies referred to in Article 1 must comply with the
guidelines issued by the collecting body referred to in Article 6 in implementation of this CLA.
2.2.1.7 Validity
```

### fps-employment-posting-sheet-pc124-en p-b5ba5eeb681e0dfd6db0b8ed (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 26.This CLA comes into effect on 1 September 2013 and is concluded for an indefinite period.
2.2.2 Seniority bonus
CLA of 14 May 2009 (93291) (R.D.28/04/2010 – B.O.G.16/06/2010)
2.2.2.1 Granting of a seniority bonus
```

### fps-employment-posting-sheet-pc124-fr p-8e85cc4cd1897171ba6a3cdf (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 23. Le paiement du montant des timbres indiqué dans les documents visés au chapitre V est
effectué à partir du lundi qui précède le 1 er novembre suivant la fin de l'exercice fixé à l'article 11, 2e
alinéa, 1°, s'il s'agit des timbres fidélité.
Le paiement du montant des timbres délivrés conformément à l'article 17 se fait au plus tard un an
après la date du jugement déclaratif de la faillite.
CP 124 14
Dernière adaptation: 13/10/2026
2.2.1.6 Dispositions générales
```

### fps-employment-posting-sheet-pc124-fr p-48b1e17ca882709eafe39897 (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 24. Les employeurs et les agences d'intérim visés à l'article 1er sont tenus de se conformer aux
instructions diffusées par l'organisme de perception visé à l'article 6 en exécution de la présente CCT.
2.2.1.7 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-bd602421f64c118b4668de02 (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est
conclue pour une durée indéterminée.
2.2.2 Prime d'ancienneté
CCT du 19 mai 2009 (93291) (A.R. 28/04/2010 - M.B. 16/06/2010)
2.2.2.1 Octroi d'une prime d'ancienneté
```

### fps-employment-posting-sheet-pc124-fr p-dbf3cc9ba37838441066c7d4 (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 2. L'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté ininterrompue de 25 ans dans la
même entreprise, a droit à une prime unique brute de 500 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
```

### pc124-stamps-cao-binding-2014-04-28 p-fa86859a2fb31bd71b1d652a (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 23. De betaling van het bedrag van de zegels vermeld op de in hoofdstuk V bedoelde documenten gebeurt :
1° vanaf de maandag die voorafgaat aan 1 november volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het getrouwheidszegels betreft;
2° vanaf de maandag die voorafgaat aan 1 mei volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het weerverletzegels betreft.
De betaling van het bedrag van de overeenkomstig artikel 17 afgeleverde zegels gebeurt uiterlijk één jaar na de datum van de uitspraak van het faillissement.
HOOFDSTUK VII. - Algemene bepalingen
```

### pc124-stamps-cao-binding-2014-04-28 p-726053c70b24f257cf75fc3b (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 24. De in artikel 1 bedoelde werkgevers en uitzendkantoren dienen de richtlijnen na te leven die door het in artikel 6 bedoelde inningsorganisme worden verspreid in uitvoering van deze collectieve arbeidsovereenkomst.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-ea93723f-b631-4a02-9264-1f6b881e83e5)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### fps-employment-posting-sheet-pc124-fr p-4462aed9ba9c466c0ba3f7fd (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 14. § 1er. Cette convention collective de travail est conclue pour une durée indéterminée. Elle
entre en vigueur le 1er janvier 2014.
4.5 Jour Mobilité
CCT du 30 septembre 2019 (156421) (A.R. 06/09/2020 -M.B. 07/10/2020)
modifiée par la CCT du 26 juin 2023 (181686) (A.R. 01/09/2024 – M.B. 07/01/2025)
modifiée par la CCT du 5 février 2026 (198496) (La force obligatoire est demandée.)
L’article 10 1er alinéa est remplacé par la CCT 181686 et modifié par la CCT 198496
CP 124 34
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-fr p-ff2699cf7b10db63bdb7535b (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 10. L'ouvrier qui sur base annuelle (janvier/décembre) reçoit une indemnité de mobilité pour un
total de 28 500 kilomètres ou plus, a droit à un "jour mobilité", à prendre en accord avec l'employeur.
L'employeur paie le salaire normal pour le "jour mobilité", calculé conformément à l'arrêté royal du
18 avril 1974 déterminant les modalités générales d'exécution de la loi du 4 janvier 1974 relative aux
jours fériés.
Le "jour mobilité" est pris en accord avec l'employeur au plus tard le 31 mars suivant l'année à laquelle
se rapporte le "jour mobilité".
L'employeur ne doit le salaire normal que si le "jour mobilité" est effectivement pris. Il ne doit pas
verser de salaire pour ce jour si l'ouvrier ne prend pas le "jour mobilité" ou s'il n'a pas pu le prendre en
raison d'une suspension ou de la rupture de son contrat.
5 Fonds de sécurité d’existence
Base légale :
CCT du 12 septembre 2013 (117.345),
modifiée par la CCT du 14 février 2019 (151.099)
(A.R. 28/04/2014 - M.B. 19/08/2014)
(A.R. 23/06/2019 – M.B. 11/07/2019)
Les timbres fidélité (= prime de fin d’année) appartiennent aux conditions de travail et de salaire que
doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique et dont
l'activité relève de la compétence de la Commission paritaire de la construction.
Cet avantage n'est pas directement payé par l'employeur à ses ouvriers. Il est octroyé par le Fonds de
```

### fps-employment-posting-sheet-pc124-fr p-86e484035cf6a1fea02043f5 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
sécurité d'existence du secteur et l'employeur paie une cotisation au Fonds pour le financement de
l'avantage.
L'employeur étranger établi dans l'un des Etats membres de l'Union européenne peut être exempté de
cette cotisation pour autant qu'il puisse démontrer que les ouvriers détachés bénéficient déjà, pour la
période de leur occupation en Belgique, d'avantages équivalents aux timbres fidélité, en application
des régimes auxquels leur employeur est soumis dans le pays où il est établi.
Un employeur étranger est tenu de s'inscrire auprès de l'organisme de perception Office patronal
d’organisation et de contrôle des régimes de sécurité d’existence (en abrégé OPOC.
Un employeur étranger satisfait à l'obligation précitée par le biais de la déclaration Limosa, en
application du Chapitre 8 du Titre IV de la Loi-programme (I) du 27 décembre 2006, dans laquelle il
indique que la "construction" est la nature des services effectués dans le cadre du détachement en
Belgique et dans laquelle il répond également à la question de savoir si une prime comparable à
l'avantage du timbre fidélité visé par la présente CCT est versée à l'ouvrier.
Lorsque l'employeur étranger sollicite un régime équivalent, l'organisme de perception susmentionné
juge si le régime est équivalent ou non.
Les entreprises qui, conformément à la procédure ci-dessus n’ont pas obtenu une exemption, sont
redevables d’une cotisation de 9,12 p.c., dont 9 p.c. sont destinés à l’octroi de timbres fidélité à leurs
ouvriers et 0,12 p.c. à couvrir les frais de gestion.
Plus d’informations :
• site web Limosa
```

### fps-employment-posting-sheet-pc124-fr p-adea51e604822bf56a09f7c8 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
§ 3. La compétence du Comité restreint est strictement limitée à la vérification de la conformité des
actes et des conventions d'adhésion aux dispositions de cette convention
Art.11. Le président de la Commission paritaire informe l'employeur dans les 8 jours de la décision
arrêtée par le Comité restreint.
A défaut d'une décision dans le délai visé à l'article 10, la convention d'adhésion ou l'acte d'adhésion
est considéré comme ayant été approuvé.
En cas de refus motivé d'approbation dans le délai visé à l'article 10, la convention ou l'acte d'adhésion
ne peuvent être considérés comme ayant été établis en exécution de cette convention.
4.4.12 Durée de validité
```

### fps-employment-posting-sheet-pc124-nl p-f49d583783dd65961131c6d0 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 10 1elid is vervangen door CAO 181686 en gewijzigd bij de CAO 198496)
```

### fps-employment-posting-sheet-pc124-nl p-24932cecc543733d5851c7fb (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 10. De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in
totaa1 28 500 kilometers of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling
akkoord met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het normaal loon, berekend conform het koninklijk
besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van
4 januari 1974 betreffende de feestdagen.
De "mobiliteitsdag" wordt in onderling akkoord met de werkgever opgenomen uiterlijk op 31 maart
volgend op het jaar waarop de "mobiliteitsdag" betrekking heeft.
PC 124 34
Laatste aanpassing: 13/10/2026
De werkgever is het normaal loon enkel verschuldigd indien de "mobiliteitsdag" effectief wordt
opgenomen. Hij moet het loon voor die dag niet uitbetalen indien de arbeider de "mobiliteitsdag" niet
opneemt of niet heeft kunnen opnemen ingevolge schorsing of beëindiging van de overeenkomst.
```

### fps-employment-posting-sheet-pc124-nl p-4d75a3aee58e16bae9adf5c8 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt
gesloten voor onbepaalde duur.
```

### fps-employment-posting-sheet-pc124-nl p-2f4ec9e054834a1952f25d97 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 14. § 1. Deze CAO is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014
4.5 Mobiliteitsdag
CAO van 30 september 2019 (156421) (K.B. 06/09/2020 – B.S. 07/10/2020)
gewijzigd door CAO van 30 september 2023 (181686) (K.B. 01/09/2024 – B.S. 07/01/2025)
gewijzigd bij de CAO van 5 februari 2026 (198496) (De algemeen verbindendverklaring is gevraagd.)
```

### fps-employment-posting-sheet-pc124-nl p-d905ee385c749a7d31292e57 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 11. De voorzitter van het paritair comité brengt de werkgever binnen 8 dagen op de hoogte van de
beslissing van het beperkt comité.
Indien binnen de in artikel 10 bedoelde termijn geen beslissing wordt genomen, wordt de
toetredingsovereenkomst of -akte als goedgekeurd beschouwd.
In geval van een gemotiveerde weigering tot goedkeuring binnen de in artikel 10 bedoelde termijn, kan
de toetredingsovereenkomst of -akte niet worden beschouwd als opgesteld in uitvoering van deze
overeenkomst.
4.4.12 Geldigheidsduur
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le
september 2023. 1er septembre 2023.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 30 dénonciation sont identiques à celles de la CCT
september 2019 betreffende de tegemoetkoming précitée du 30 septembre 2019 relative à
in de reiskosten die zij wijzigt. l'intervention dans les frais de déplacement qu'elle
modifie.
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 2
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2019-09-30-travel p-c88d93ec392b712f2f892b8f (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
opnemen ingevolge schorsing of beëindiging van rupture de son contrat.
de overeenkomst.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-b10d7b922e4e22a2a1200b1c (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 28. De in een paritair orgaan gesloten overeenkomst kan door de Koning algemeen verbindend worden verklaard op verzoek van het orgaan of van een daarin vertegenwoordigde organisatie.
```

### collective-agreements-act-1968 p-9fcc032c697a727b762ac196 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Art. 29. Indien de Minister van oordeel is de algemeen verbindend verklaring niet aan de Koning te kunnen voorstellen, brengt hij de redenen daarvan ter kennis van het betrokken paritair orgaan.
```

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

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
Inhoudstafel van 1 april 2026
Numac : 2026200879
2026200879
```

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 194549 van 08/07/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198440/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198441/CO/1490100.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2028-2029
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
```

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
- registratienummer : 198491/CO/2250100.
PARITAIR SUBCOMITE VOOR DE BEDIENDEN VAN DE INRICHTINGEN VAN HET GESUBSIDIEERD VRIJ ONDERWIJS VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 02/03/2026, neergelegd op 03/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- Inrichtingen van het gesubsidieerd vrij onderwijs waarvan de maatschappelijke zetel gevestigd is in het Vlaams Gewest, en inrichtingen gesubsidieerd door de Vlaamse Gemeenschap, waarvan de maatschappelijke zetel in het Brussel Hoofdstedelijk Gewest gevestigd is en die bij de Rijksdienst voor Sociale Zekerheid ingeschreven zijn op de Nederlandse taalrol
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige mindervalide werknemers en werknemers met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198492/CO/2250100.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- niet van toepassing op :
- Handel in bier en drinkwaters en technische functies in de slagerij, spekslagerij en penserij
- onderwerp : Lonen
- vervanging van overeenkomst nummer 191692 van 15/01/2025
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 198493/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Maaltijdcheques
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
- registratienummer : 198494/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 198495/CO/1190000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978
- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten
- wijziging van overeenkomst nummer 156421 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198496/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement
- wijziging van overeenkomst nummer 176761 van 17/11/2022
- verlenging van overeenkomst nummer 176761 van 17/11/2022
- wijziging van overeenkomst nummer 181690 van 26/06/2023
```

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-16d62694-ee5e-4e65-82a1-2d4e837d7af8)

```text
- verlenging van overeenkomst nummer 181690 van 26/06/2023
- wijziging van overeenkomst nummer 181689 van 26/06/2023
- verlenging van overeenkomst nummer 181689 van 26/06/2023
- wijziging van overeenkomst nummer 181722 van 26/06/2023
- verlenging van overeenkomst nummer 181722 van 26/06/2023
- wijziging van overeenkomst nummer 181720 van 26/06/2023
- verlenging van overeenkomst nummer 181720 van 26/06/2023
- wijziging van overeenkomst nummer 183902 van 14/09/2023
- verlenging van overeenkomst nummer 183902 van 14/09/2023
- geldigheidsduur : van 01/04/2026 tot 31/12/2026
- registratienummer : 198497/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Toekenning aan sommige oudere arbeiders van een aanvullende vergoeding
- vervanging van overeenkomst nummer 197250 van 11/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2026
- registratienummer : 198498/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ERKENDE MAATSCHAPPIJEN VOOR SOCIALE HUISVESTING VAN HET WAALSE GEWEST
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 10/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
```

### fps-employment-posting-sheet-pc124-fr p-30ecc4881ddf991c374898d9 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 3. Cette CCT est notamment conclue en exécution des dispositions :
• de la loi du 17 mars 1987 et de la convention collective de travail n° 42 du 2 juin 1987 relatives
à l'instauration de nouveaux régimes de travail dans les entreprises,
• de la loi du 17 août 2013 relative à la modernisation du droit du travail et portant des
dispositions diverses
• de l'arrêté royal du 11 septembre 2013 déterminant les procédures de négociations pour
augmenter la limite interne de la durée du travail à respecter dans le courant d'une période de
référence et le quota d'heures supplémentaires pour lesquelles le travailleur peut renoncer à la
récupération en vertu de l'article 26bis § 1erbis et § 2bis de la loi du 16 mars 1971 sur travail.
4.4.11 Mise en œuvre de l'article 26bis de la loi du 16 mars 1971 sur le travail
```

### fps-employment-posting-sheet-pc124-fr p-ecf352347b17665de72d9bad (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 4. La procédure des actes ou des CCT d'adhésion déterminée par les articles 7 et suivants de
cette CCT doit être suivie pour porter la limite interne de 91 heures à 143 heures maximum par année
en exécution de l'article 26bis, §1"bis de la loi du 16 mars 1971 sur le travail.
```

### fps-employment-posting-sheet-pc124-fr p-3c21055c6a4dd16c3420fcb0 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 5. §1er. Lorsque les heures supplémentaires sont fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1', 3°(travaux commandés par une nécessité imprévue) de la loi du 16
mars 1971 sur le travail, la procédure des actes ou des CCT d'adhésion déterminée par les articles 7 et
suivants de cette CCT doit être suivie pour porter de 91 heures à 143 heures maximum par année la
limite interne et/ou le nombre d'heures pour lesquelles l'ouvrier peut choisir de ne pas récupérer en
application de l'article 26bis, §2bis, de la même loi.»
```

### fps-employment-posting-sheet-pc124-fr p-662eb36265fce00979bbc866 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
§ 2. Ne sont pas comprises dans ce maximum de 91 heures (143 heures en cas d'adhésion) par
année que l'ouvrier peut choisir de ne pas récupérer, les heures fondées sur l'article 7 de l'arrêté royal
n° 213 du 26 septembre 1983.
CP 124 32
Dernière adaptation: 13/10/2026
Néanmoins, lorsque l'entreprise utilise l'article 7 de l'AR n° 213 précité et que l'ouvrier, outre
l'application de ce régime de travail, dépasse également les limites normales du temps de travail en
application des articles 25 et/ou 26, §1 er, 3° de la loi du 16 mars 1971 sur le travail, le nombre
d'heures que l'ouvrier peut choisir de ne pas récupérer est égal à 180 heures maximum par année.
L'ouvrier garde la liberté du choix pour la récupération ou non de ces heures
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-47dc78613078a6a0eeb977c7 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 2. In artikel 25bis van de Arbeidswet van 16 maart 1971, ingevoegd bij wet van 5 maart 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "100 uren" vervangen door de woorden "360 uren";
2° in paragraaf 1 wordt het tweede lid opgeheven;
3° paragraaf 2 wordt vervangen als volgt:
" § 2. Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden.";
4° het artikel wordt aangevuld met de paragrafen 3 en 4, luidende:
" § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.".
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-7de99f986d93e6d2ab5063bf (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 3. In artikel 26bis, § 1bis, van dezelfde wet, ingevoegd bij de wet van 17 augustus 2013 en vervangen bij wet van 5 maart 2017, wordt het derde lid opgeheven.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-d6f75bb4d48484676491e121 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 4. In artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, ingevoegd bij de wet van 15 januari 2018, worden de volgende wijzigingen aangebracht:
1° de woorden "100 uren" worden vervangen door de woorden "360 uren";
2° de woorden "360 uren" worden vervangen door de woorden "450 uren".
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-25f9b0ff362a185c4190da2a (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 7. De Rijksdienst voor Sociale Zekerheid bezorgt jaarlijks, uiterlijk op 1 juni, aan de ministers van Werk, Sociale Zaken en Financiën een verslag met betrekking tot het gebruik van de vrijwillige overuren, zoals bedoeld in artikel 25bis van de Arbeidswet van 16 maart 1971, in het voorafgaande kalenderjaar.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c9752298e6496306b6c58778 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027.
Het akkoord van de werknemer dat vóór 1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan.
Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan.
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c1a57754649aa12425fd8167 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 9. In artikel 153, eerste lid, 1°, van het Sociaal Strafwetboek, worden de woorden "een werknemer of" opgeheven.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3127bd479b02719c7314fd84 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 3. Deze collectieve arbeidsovereenkomst is gesloten onder meer in toepassing van de bepalingen van :
- het sectoraal akkoord van 10 april 2014;
- de arbeidswet van 16 maart 1971;
- de wet van 17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen;
- de wet van 17 augustus 2013 betreffende de modernisering van het arbeidsrecht en houdende diverse bepalingen;
- het koninklijk besluit van 11 september 2013 tot vaststelling van de onderhandelingsprocedures voor het verhogen van de interne grens van de arbeidsduur die in de loop van een referteperiode moet worden nageleefd en van het quotum overuren waarvoor de werknemer kan afzien van de inhaalrust in toepassing van artikel 26bis, § 1bis en § 2bis, van de arbeidswet van 16 maart 1971.
HOOFDSTUK III. - Uitvoering van artikel 26bis
van de arbeidswet van 16 maart 1971
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-abe90738442a7e1dcdafcbee (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-980fb672-e4d9-44be-a863-e2d8476f7a6a)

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

### fps-employment-posting-sheet-pc124-nl p-c3355ff245fb9072e9d36945 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
gleiswerk";
e. in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties,
nijverheidsventilatie en -leidingen: al de monteerders - lassers;
PC 124 10
Laatste aanpassing: 13/10/2026
f. in de ondernemingen voor stukadoors-, cement- en voegwerk en in die waar ornemanisten en
stafwerkers tewerkgesteld zijn: de geschoolde arbeiders "stukadoorsafschrijvers van
lijstwerk" en "similistukadoors" genaamd. Onder "afschrijver van lijstwerk" wordt verstaan: de
arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren
en hiertoe al het nodige te doen;
g. in de ondernemingen voor afbraak en/of verwij¬dering van asbest of van asbesthoudende
materialen: de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### fps-employment-posting-sheet-pc124-nl p-5d9494253d6f689d89c7d723 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Graad van beroepsbekwaamheid van de arbeiders die zekere taken of functies eigen aan het
werk van stortklaar beton uitvoeren.
De taken en functies van de arbeiders die zich bezighouden met de bereiding of het vervoer van
stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie
staat.
```

### fps-employment-posting-sheet-pc124-nl p-36b75fa9459c564933688621 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11bis. De bepalingen over de indeling in categorieën wat betreft de arbeiders tewerkgesteld aan
de afbraak en/of verwijdering van asbest of van asbesthoudende materialen, zijn eveneens van
toepassing op de arbeiders actief in de verwerking en het afvoeren van zwak gebonden asbestafval.
2.1.3 Beoordeling van de beroepsbekwaamheid
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2014-06-12-worker-categories p-ca6dbb4d9fe132dc1a568a3e (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 11. Graad van beroepsbekvvaamheid van de Article 11. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vermer van stortklaar beton: du béton préparé:
- categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de - catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
dienaar, na 1 jaar ervaring in dit beroep op aux pompes, après 1 an d'expérience dans ce
```

### pc124-cao-2014-06-12-worker-categories p-56e50e519d099be439f396ce (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
voorwaarde dat het attest van betonmixer- métier, à condition d'avoir obtenu l'attestation de
chauffeur en/of pompbedienaar werd behaald. De chauffeur camion-mixer et/ou préposé aux
nieuwkomers die gedurende hun eerste jaar pompes. Les nouveaux entrants qui, au cours de
ervaring in deze functie niet werden ingeschreven leur première année d'expérience dans cette
in de opleiding om het bedoelde attest te halen, fonction, n'ont pas été inscrits à cette formation
gaan automatisch over naar categorie IV; afin d'obtenir l'attestation visée, passent
automatiquement dans la catégorie IV;
- categorie IV: chauffeur bulldozer, kraanmachinist, - catégorie IV: chauffeur de bulldozer, grutier, do-
doseerder, dispatcher, geschoolde laborant met seur, dispatcher, laborantin qualifié avec un certi-
een erkend certificaat in de basiskennis in de be- ficat reconnu en connaissance de base de la
tontechnologie; technologie du béton;
- leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir l'article 13.
Arbeiderscategorien - CAO - 12/06/2014- CCT - Catégories d'ouvriers -8
b) arbeiders voor het onderhoud: b) ouvriers occupés à l'entretien:
minstens categorie III (te bepalen door de onder- catégorie III: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): beginnend prise, selon les capacités): mécanicien débutant,
mecanicien, invetter; graisseur;
- categorie IV: mecanicien, algemeen mecanicien; - catégorie IV: mécanicien, mécanicien général;
minstens categorie IV (te bepalen door de onder- catégorie IV: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): bivalent prise, selon les capacités): mécanicien bivalent,
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
shift; overbrenging;
- vibro-finisseuses avec correcteur pour routes en béton; - trilafwerkmachines met effenaar voor betonwegen;
- vibro-finisseuses pour revêtements hydrocarbonés, avec et sans - trilafwerkmachines voor koolwatersofverhardingen, met of zonder
tapis d’alimentation, avec et sans trémie; toevoerband, met of zonder laadtrechter;
- vibro-finisseuses pour routes en béton de ciment. - trilafwerkmachines voor cementbetonwegen.
Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :
- ouvriers polyvalents; - polyvalente arbeiders;
- fumistes; - ovenmetsers;
- les conducteurs de grue sur pneus dont les pneus sont indispen- - de bestuurders van kranen op luchtbanden waarvan de lucht-
sables pour l’exécution de travaux sur chantier; banden noodzakelijk zijn voor de uitvoering van de werken op de
bouwplaats;
- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-
sur chantier; lingen uitvoeren op de bouwplaats;
- les mécaniciens capables d’entretenir et de réparer les véhicules, les - de mecaniciens die voertuigen kunnen onderhouden en herstellen,
soudeurs, les électriciens occupés dans les ateliers de réparation et de lassers, de elektriciens die tewerkgesteld zijn in de reparatie- en
d’entretien des entreprises ainsi que les électriciens-installateurs occu- onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-
pés par les entreprises du gros œuvre, qui participent à l’installation des installateurs die tewerkgesteld worden door de ruwbouwondernemin-
chantiers et à leur entretien, pour autant qu’ils répondent aux gen die meewerken aan de inrichting en het onderhoud van bouw-
conditions prescrites aux articles 9 et 10; plaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde
voorwaarden;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor
répartition pour enduisage; bestrijking;
23732 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
b) dans les entreprises s’occupant de la couverture des constructions, b) in de dakbedekkingsondernemingen kan het aantal arbeiders van
le nombre d’ouvriers de la catégorie IV peut excéder la proportion d’un de categorie IV de verhouding van één op drie tewerkgestelde
ouvrier par tranche de trois ouvriers occupés, quelle que soit la arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze
qualification professionnelle de ceux-ci; laatsten;
c) dans les entreprises s’occupant d’installations sanitaires, d’instal- c) in de ondernemingen voor het plaatsen van sanitaire installaties,
lations de chauffage au gaz, de plomberie et de zinguerie, le nombre gasverwarmingsinstallaties, de ondernemingen van lood- en zink-
d’ouvriers de la catégorie IV peut excéder la proportion d’un ouvrier bewerking, kan het aantal arbeiders van de categorie IV de verhouding
par tranche de quatre ouvriers occupés, quelle que soit la qualification van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de
professionnelle de ceux-ci; beroepsbekwaamheid van deze laatsten;
d) dans les entreprises de carrelage : tous les ouvriers dénommés d) in de tegelzettersondernemingen, al de zogenaamde ″tegelplaatsers-
″carreleurs-poseurs de faïence″; plaatsers van gleiswerk″;
e) dans les entreprises s’occupant d’installations de chauffage central, e) in de ondernemingen voor het plaatsen van centrale verwarmingsin-
ventilation et tuyauterie industrielles : tous les monteurs-soudeurs; stallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) dans les entreprises s’occupant de plafonnage, cimentage, rejoin- f) in de ondernemingen voor stukadoors-, cement- en voegwerk en in
toyage et dans celles occupant des ornemanistes et staffeurs : les die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde
ouvriers qualifiés dénommés ″plafonneurs-traceurs de moulures″ et arbeiders ″stukadoorsafschrijvers van lijstwerk″ en ″similistukadoors″
″plafonneurs de simili″. genaamd.
```

### health-insurance-royal-decree-1996-07-03 p-e4f89c4cb0d06da5a79c5d96 (context by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 223.[1 De verzekeringsinstelling die belast is met de uitbetaling aan de gerechtigde van de uitkering, bedoeld in artikel 113 van de gecoördineerde wet, in geval van toepassing van artikel 114, zevende lid, van de gecoördineerde wet, is de verzekeringsinstelling waarbij deze gerechtigde is aangesloten.
Deze instelling vraagt bij de verzekeringsinstelling van aansluiting van de moeder alle gegevens op die moeten toelaten het overblijvende gedeelte van het tijdvak van nabevallingsrust te bepalen, te rekenen vanaf het overlijden of de opname van de moeder in het ziekenhuis.]1
----------
(1)<KB 2015-06-11/14, art. 2, 231; Inwerkingtreding : 28-07-2014>
Afdeling IXbis. - <ingevoegd bij KB 2002-06-11/34, art. 1; Inwerkingtreding : 01-07-2002> Over het vaderschapsverlof [1 of geboorteverlof]1.
----------
(1)<KB 2015-06-11/14, art. 3, 231; Inwerkingtreding : 06-07-2015>
```

### health-insurance-royal-decree-1996-07-03 p-aee04f01c77c03989f35e77e (cited by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 223bis.<ingevoegd bij KB 2002-06-11/34, art. 1; Inwerkingtreding : 01-07-2002> § 1. De werknemer, als bedoeld in artikel 86, § 1, 1° a) , van de gecoördineerde wet, met uitzondering van de werknemer die een vergoeding geniet wegens verbreking van de arbeidsovereenkomst, als bedoeld in voormeld artikel, heeft recht op een uitkering gedurende de laatste [3 zeventien]3 dagen van het [3 ...]3 [1 geboorteverlof]1 [2 ...]2 [1 ...]1.
[2 [3 ...]3]2
De [2 in het eerste [3 ...]3 lid]2 bedoelde uitkering wordt toegekend voor de dagen van [3 ...]3 [1 geboorteverlof]1 die samenvallen met dagen tijdens dewelke de werknemer normaal gewerkt zou hebben, volgens zijn arbeidsregeling. Het uitkeringspercentage wordt vastgesteld op 82 % van het gederfde loon, (bepaald overeenkomstig de bepalingen van het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip "gemiddeld dagloon" wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht, en op basis van de modaliteiten vastgelegd door het reglement bedoeld in [2 artikel 80, § 1, 5°]2, van de gecoördineerde wet). Het maximumbedrag ten belope waarvan dit loon in aanmerking wordt genomen, [4 is 104,1568 euro vanaf 1 september 2026]4. <KB 2003-03-12/42, art. 22, 090; Inwerkingtreding : 01-01-2003>
§ 2. De uitkering voor [3 ...]3 [1 geboorteverlof]1 wordt toegekend onder dezelfde voorwaarden als deze, vastgesteld voor de toekenning van de moederschapsuitkering. [3 In dat kader is de uitoefening van de in artikel 115, derde lid van de gecoördineerde wet bedoelde activiteiten evenwel mogelijk vanaf de eerste dag van het geboorteverlof.]3
§ 3. (opgeheven) <KB 2003-03-12/42, art. 22, 090; Inwerkingtreding : 01-01-2003>
§ 4. De dagen gedekt door een uitkering toegekend tijdens het [3 ...]3 [1 geboorteverlof]1, worden gelijkgesteld met arbeidsdagen voor de toepassing van de bepalingen van dit besluit.
----------
(1)<KB 2015-06-11/14, art. 4, 231; Inwerkingtreding : 06-07-2015>
(2)<KB 2021-01-10/01, art. 1, 286; Inwerkingtreding : 01-01-2021>
(3)<KB 2026-04-24/05, art. 1, 345; Inwerkingtreding : 01-04-2026>
(4)<KB 2026-11-12/07, art. 7, 353; Inwerkingtreding : 01-09-2026>
Afdeling IXter. - <ingevoegd bij KB 2002-06-11/34, art. 2; Inwerkingtreding : 01-07-2002 > Over het adoptieverlof.
```

### health-insurance-royal-decree-1996-07-03 p-dd8cfa1b92d58275522806e1 (context by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 223ter.<ingevoegd bij KB 2002-06-11/34, art. 2; Inwerkingtreding : 01-07-2002 > § 1. (De werknemer, als bedoeld in artikel 86, § 1, 1°, a), van de gecoördineerde wet, met uitzondering van de werknemer die een vergoeding geniet wegens verbreking vande arbeidsovereenkomst, bedoeld in voormeld artikel, heeft recht op een uitkering voor de werkdagen van het adoptieverlof, bedoeld in artikel 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten [1 ...]1.) <KB 2005-11-25/37, art. 1, 002; Inwerkingtreding : 25-07-2004>
(...). Het uitkeringspercentage wordt vastgesteld op 82 % van het gederfde loon, (bepaald overeenkomstig de bepalingen van het koninklijk besluit van 10 juni 2001 waarin, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, het uniform begrip "gemiddeld dagloon" wordt vastgesteld en sommige wettelijke bepalingen in overeenstemming worden gebracht, en op basis van de modaliteiten vastgelegd door het reglement bedoeld in [1 artikel 80, § 1, 5°]1, van de gecoördineerde wet). Het maximumbedrag ten belope waarvan dit loon in aanmerking wordt genomen, [3 is 104,1568 euro vanaf 1 september 2026]3. <KB 2003-03-12/42, art. 23, 090; Inwerkingtreding : 01-01-2003> <KB 2005-11-25/37, art. 1, 002; Inwerkingtreding : 25-07-2004>
§ 2. De uitkering voor adoptieverlof wordt toegekend onder dezelfde voorwaarden als deze, vastgesteld voor de toekenning van de moederschapsuitkering. [2 In dat kader is de uitoefening van de in artikel 115, derde lid van de gecoördineerde wet bedoelde activiteiten evenwel mogelijk vanaf de eerste dag van het adoptieverlof.]2
§ 3. (opgeheven) <KB 2003-03-12/42, art. 23, 090; Inwerkingtreding : 01-01-2003>
§ 4. De dagen gedekt door een uitkering toegekend tijdens het adoptieverlof, worden gelijkgesteld met arbeidsdagen voor de toepassing van de bepalingen van dit besluit.
----------
(1)<KB 2019-03-23/07, art. 1, 275; Inwerkingtreding : 01-01-2019>
(2)<KB 2026-04-24/05, art. 2, 345; Inwerkingtreding : 01-04-2026>
(3)<KB 2026-11-12/07, art. 8, 353; Inwerkingtreding : 01-09-2026>
Afdeling IXquater. - Borstvoedingspauzes. <ingevoegd bij KB 2002-11-05/44, art. 1; Inwerkingtreding : 01-07-2002>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (context by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (cited by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-32c9c58e199dddc19d845599 (context by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, betaalt de werkgever aan de werknemer een forfaitaire vergoeding gelijk aan het [4 brutoloon voor zes maanden]4, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding wordt evenwel niet samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.]2
[4 Voor de toepassing van deze paragraaf wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]4
[4 � 5. Wanneer de werknemer wiens werkgever op de hoogte is van de geboorte van een kind voor wie de werknemer gerechtigd is op geboorteverlof als bedoeld in paragraaf 2, zijn arbeidsovereenkomst voor uitvoering van tijdelijke arbeid of zijn arbeidsovereenkomst voor een bepaalde tijd niet hernieuwd ziet, wordt deze niet-hernieuwing geacht verband te houden met de geboorte van het kind.
Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van de redenen voor de niet-hernieuwing. De werkgever dient te bewijzen dat de niet-hernieuwing van de betrokken arbeidsovereenkomst vreemd is aan de geboorte van het kind.
Zo de ingeroepen reden tot staving van de niet-hernieuwing van de betrokken arbeidsovereenkomst niet vreemd is aan de geboorte van het kind, of bij ontstentenis van reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen die gelijk is aan het brutoloon voor drie maanden.
Voor de toepassing van deze paragraaf wordt de gebruiker van een uitzendkracht beschouwd als de werkgever.]4
----------
(1)<W 2011-04-13/09, art. 5, 072; Inwerkingtreding : 20-05-2011>
(2)<W 2011-06-11/17, art. 2, 074; Inwerkingtreding : 30-07-2011>
(3)<W 2020-12-20/09, art. 63, 098; Inwerkingtreding : 01-01-2021>
(4)<W 2022-10-07/08, art. 6, 104; Inwerkingtreding : 10-11-2022>
```

### health-insurance-royal-decree-1996-07-03 p-941e1317cb04fe17782b2523 (context by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 236bis.<Ingevoegd bij KB 1999-02-28/38, art. 1; Inwerkingtreding : 23-03-1999> Een gerechtigde kan het recht op uitkeringen verzaken. Hiertoe moet hij een aanvraag richten aan zijn verzekeringsinstelling, waarin hij de periode opgeeft van verzaking. De aanvraag moet slaan op een periode van minimum één maand (...). De aanvraag moet gebeuren bij aangetekende brief en heeft ten vroegste uitwerking vanaf de eerste dag van de maand, volgend op de maand waarin de aanvraag bij de verzekeringsinstelling is toegekomen, waarbij de poststempel bewijskracht heeft. (...). <KB 2002-04-15/33, art. 2, 075; Inwerkingtreding : 13-05-2002>
(De verzaking kan evenwel toegestaan worden voor een periode voorafgaand aan de in het eerste lid bedoelde datum :
a) wanneer een andere prestatie met terugwerkende kracht wordt toegekend,
b) of mits de goedkeuring van de Leidend ambtenaar van de Dienst voor uitkeringen, wanneer bijzondere elementen dit verantwoorden.) <KB 2002-04-15/33, art. 2, 075; Inwerkingtreding : 13-05-2002>
De verzaking dient te slaan op het volledig bedrag van de uitkeringen. De verzaking kan echter geen afbreuk doen aan de rechten die derden kunnen laten gelden op het geheel of op een gedeelte van de uitkeringen.
Onder dezelfde voorwaarden, als bedoeld (in de voorgaande leden,) kan de gerechtigde de verzaking aan de uitkeringen, die werd toegestaan, beëindigen. <KB 2002-04-15/33, art. 2, 075; Inwerkingtreding : 13-05-2002>
[1 Onder dezelfde voorwaarden, als bedoeld in de voorgaande leden, kan de gerechtigde verzaken aan de jaarlijkse inhaalpremie bedoeld in artikel 237quinquies, evenals deze verzaking beëindigen. Voor de toepassing van deze bepaling wordt deze inhaalpremie geacht betrekking te hebben op de maand mei.
In afwijking van het voorgaande lid kan de gerechtigde verzaken aan het volledige bedrag van de inhaalpremie bedoeld in artikel 237quinquies verschuldigd voor het jaar 2022 door deze verzakingsaanvraag schriftelijk te versturen naar zijn verzekeringsinstelling. De verzaking kan echter geen afbreuk doen aan de rechten die derden kunnen laten gelden op het geheel of op een gedeelte van de inhaalpremie.]1
[3 ...]3
----------
(1)<KB 2023-07-05/04, art. 1, 312; Inwerkingtreding : 01-05-2022>
(2)<KB 2024-04-24/10, art. 4, 326; Inwerkingtreding : 01-01-2024>
(3)<KB 2026-01-23/06, art. 9, 339; Inwerkingtreding : 01-01-2026>
Afdeling XVI. <KB 2001-06-14/37, art. 8, 061; Inwerkingtreding : 01-01-2002> - Aanpassing van het bedrag van de uitkeringen en van [1 de maximumbedragen]1 van het loon, bedoeld in [2 de artikelen 212, 215noviesdecies, 219/1, 223bis, § 1, 223ter, § 1 en 223quinquies, § 1.]2
----------
(1)<KB 2026-05-13/02, art. 2, 350; Inwerkingtreding : 01-09-2026>
(2)<KB 2026-11-12/07, art.10, 353; Inwerkingtreding : 01-09-2026>
```

### health-insurance-royal-decree-1996-07-03 p-d750e1693af8e43dbc16d05f (cited by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 237.<KB 2001-06-14/37, art. 8, 061; Inwerkingtreding : 01-01-2002> Onverminderd de afwijkingen voorzien in bijzondere bepalingen worden [1 de bedragen bedoeld in artikel 212]1 [2 , artikel 215noviesdecies, artikel 219/1, artikel 223bis, § 1, artikel 223ter, § 1 en artikel 223quinquies, § 1]2 en het bedrag van de uitkeringen en de forfaitaire tegemoetkoming voor hulp van derden bedoeld in dit hoofdstuk gekoppeld aan het spilindexcijfer 103,14, van kracht op 1 juni 1999 (basis 1996 = 100), overeenkomstig de bepalingen van artikel 1 van het koninklijk besluit van 20 juli 2000 betreffende de uniformering van de spilindexen in de sociale materies ter gelegenheid van de invoering van de euro.
Deze bedragen worden verhoogd of verminderd overeenkomstig de bepalingen van de artikelen 1bis en 4 van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De verhoging of de vermindering wordt doorgevoerd met ingang van de maand bepaald in artikel 6, 3° van de voormelde wet van 2 augustus 1971.
De verhoging of vermindering van de bedragen bedoeld in de voorgaande leden wordt slechts toegepast voor de gerechtigden voor wie de aanvang van het refertetijdvak voor de berekening van de uitkeringen gesitueerd is vóór de datum waarop de verhoging of vermindering wordt doorgevoerd.
----------
(1)<KB 2026-05-13/02, art. 3, 350; Inwerkingtreding : 01-09-2026>
(2)<KB 2026-11-12/07, art. 11, 353; Inwerkingtreding : 01-09-2026>
Afdeling XVIbis- Aanpassing van het bedrag van de invaliditeitsuitkeringen aan de herwaarderingscoëfficiënt. <ingevoegd bij KB 2005-07-03/70, art. 1 ; Inwerkingtreding : 30-09-2005>
```

### health-insurance-royal-decree-1996-07-03 p-5a6ad81edd3d872ebd96e54e (context by lk-66bbbcdc-b294-48ec-ba83-12b5c7bcdb2f)

```text
Art. 237bis.<ingevoegd bij KB 2005-07-03/70, art. 1 ; Inwerkingtreding : 30-09-2005> Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen uiterlijk op 31 augustus 1997, wordt met ingang van 1 september 2005 verhoogd met een herwaarderingscoëfficiënt van 2 pct.
Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen in de periode van 1 september 1997 tot 31 augustus 1999, wordt met ingang van 1 september 2006 verhoogd met een herwaarderingscoëfficiënt van 2 pct.
(Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen in de periode van 1 september 1999 tot 31 augustus 2001, wordt met ingang van 1 september 2007 verhoogd met een herwaarderingscoëfficiënt van 2 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.
Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen uiterlijk op 31 augustus 1987, wordt met ingang van 1 september 2007 verhoogd met een herwaarderingscoëfficiënt van 2 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.
Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen in de periode van 1 september 1987 tot 31 augustus 1993, wordt met ingang van 1 september 2008 verhoogd met een herwaarderingscoëfficiënt van 2 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.) <KB 2007-06-05/44, art. 5, 144; Inwerkingtreding : 09-07-2008>
[1 Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen in de periode van 1 september 1993 tot 31 december 2002, wordt met ingang van 1 september 2009 verhoogd met een herwaarderingscoëfficiënt van 2 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.
Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen in de periode van 1 september 2002 tot 31 december 2002, wordt met ingang van 1 september 2009 verhoogd met een herwaarderingscoëfficiënt van 2 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.
Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen vóór 1 januari 2008, wordt met ingang van 1 september 2009 verhoogd met een herwaarderingscoëfficiënt van 0,8 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.]1
[2 Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen uiterlijk op 31 december 2009, wordt met ingang van 1 augustus 2019 verhoogd met een herwaarderingscoëfficiënt van 0,7 pct. en wordt met ingang van 1 januari 2020 verhoogd met een herwaarderingscoëfficiënt van 0,0993 pct. Deze herwaarderingen zijn evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.]2
[3 Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen uiterlijk op 31 december 2005, wordt met ingang van 1 juli 2021 verhoogd met een herwaarderingscoëfficiënt van 0,95 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.]3
[4 Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid is aangevangen uiterlijk op 31 december 2007, wordt met ingang van 1 juli 2023 verhoogd met een herwaarderingscoëfficiënt van 0,95 pct. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.]4
----------
(1)<KB 2009-02-12/43, art. 5, 160; Inwerkingtreding : 22-03-2009>
(2)<KB 2019-05-17/09, art. 4, 279; Inwerkingtreding : 01-08-2019>
(3)<KB 2021-06-29/02, art. 5, 291; Inwerkingtreding : 01-07-2021>
(4)<KB 2023-03-12/04, art. 4, 311; Inwerkingtreding : 01-07-2023>
Art. 237bis/1.[1 Het bedrag van de invaliditeitsuitkering van de gerechtigde wiens arbeidsongeschiktheid de duur van vijf jaar bereikt uiterlijk op 31 december van het betrokken jaar, wordt verhoogd met een herwaarderingscoëfficiënt van 2 pct. vanaf 1 september van dat jaar. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.
In afwijking van het vorige lid wordt voor de gerechtigde wiens arbeidsongeschiktheid uiterlijk op 31 december 2020 de duur van vijf jaar bereikt, het bedrag van de invaliditeitsuitkering evenwel vanaf 1 januari 2020 met een herwaarderingscoëfficiënt van 2 pct. verhoogd. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.]1
[2 In afwijking van het eerste lid wordt voor de gerechtigde wiens arbeidsongeschiktheid uiterlijk op 31 december 2021 de duur van vijf jaar bereikt, het bedrag van de invaliditeitsuitkering vanaf 1 juli 2021 met een herwaarderingscoëfficiënt van 2 pct. verhoogd. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.
In afwijking van het eerste lid wordt voor de gerechtigde wiens arbeidsongeschiktheid uiterlijk op 31 december 2022 de duur van vijf jaar bereikt, het bedrag van de invaliditeitsuitkering vanaf 1 januari 2022 met een herwaarderingscoëfficiënt van 2 pct. verhoogd. Deze herwaardering is evenwel niet van toepassing op de gerechtigden die een minimumuitkering ontvangen, bedoeld in artikel 214.]2
```

### inasti-withholding-fr p-40ecd8888463131791df2e9e (context by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Je suis donneur d'ordre
```

### inasti-withholding-fr p-69dc0b3e271b7290618c9d68 (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Service en ligne Check obligation de retenue
Avant chaque paiement d'une facture émise pour des travaux dans les secteurs concernés, vous devez vérifier si une retenue sur facture doit être effectuée.
Cette vérification peut se faire via www.checkobligationderetenue.be. Il vous suffit d'indiquer le numéro d’entreprise de l’entrepreneur (n° BCE) ou l’identifiant de l’entreprise étrangère et vous obtenez immédiatement le résultat.
Votre entrepreneur ou sous-traitant a des dettes sociales dans le statut social des travailleurs indépendants ? L’entreprise est signalée par un statut rouge dans la case « sécurité sociale » et vous devez peut-être retenir 15% du montant dont vous lui êtes redevable et les reverser à l'Institut national d'assurances sociales pour travailleurs indépendants.
Attention ! Le service en ligne indiquera quel pourcentage de la facture doit être retenu. Aucun statut distinct n’a été prévu pour l’obligation de retenue dans le statut social des travailleurs indépendants.
Plusieurs scénarios sont possibles :
Retenue de 35% :
Il existe uniquement une obligation de retenue pour des dettes sociales auprès de l’ONSS et/ou l’Office Patronal d’Organisation et de Contrôle des régimes de sécurité d’existence (OPOC) et/ou le Fonds de Sécurité d’Existence du Gardiennage (FSEG).
Retenue de 15% :
Il existe uniquement une obligation de retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants.
Retenue de 50% :
Il y a une obligation de retenue pour des dettes sociales auprès des Fonds (OPOC, FSEG) et/ou de l’ONSS (35%) et en même temps une retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants (15%). Ce scénario implique qu’il n’y a pas de dettes fiscales.
Le montant total des retenues sur la facture (tous régimes confondus) ne peut dès lors jamais excéder 50 % du montant total de la facture (hors TVA).
Attention ! Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances.
Lorsque vous devez effectuer une retenue, le service en ligne Check obligation de retenue vous permet de préparer le versement du montant de la retenue sur facture à effectuer pour le compte d'un cocontractant et vous fournit la communication structurée qui doit être reprise lors dudit versement.
Une décision indiquant qu’une retenue sur facture est obligatoire (« statut rouge ») n’est valable qu’au moment de la consultation et est actualisée à chaque consultation.
Une décision indiquant qu’aucune retenue sur facture n’est obligatoire (« statut vert ») ou que l’entreprise ne relève pas du champ d’application («statut gris ») est toujours assortie d’une date de validité expirant lors de la prochaine mise à jour mensuelle (chaque vendredi qui suit le dernier jeudi du mois).
Attention ! Si l’obligation de retenue prend fin en cours de mois, la décision est adaptée sans délai.
```

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-80441ba2c5f1825b1d9f9567 (context by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Uitbreidingstraat 66 - 2600 Berchem
03 203 44 00
Kleinhoefstraat 6 - 2440 Geel
014 63 95 70
Vacatures
Bedrijven controleren
Modeldocumenten
Ik heb een vraag
Evenementen
Opleidingen & Infosessies
Bouwnieuws
Contact
Lid worden
Home » Nieuws » Geen categorie » Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-5b021e0f261028693e46417c (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
30 oktober 2026
OPGELET: vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut. Gelet op het groot aantal zelfstandigen dat actief is in de bouw en aanverwante sectoren is de impact niet klein. Zeker zelfstandigen zonder personeel die samenwerken hebben niet de gewoonte om hun medecontractant te controleren op sociale schulden.
Wat verandert er?
Tot en met 29 oktober 2026 controleerde u bij de betrokken werken op een inhoudingsplicht wegens RSZ- en fiscale schulden. Vanaf vandaag, 30 oktober 2026, komt daar een bijkomend RSVZ-luik bij: ook sociale schulden binnen het zelfstandigenstatuut kunnen aanleiding geven tot een verplichte inhouding. Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro. Alleen wanneer de in aanmerking genomen sociale schulden samen hoger zijn dan dat bedrag, kan een inhoudingsplicht ontstaan. U hoeft die schulden niet zelf te berekenen: controleer voor iedere betaling via Check Inhoudingsplicht of u een bedrag moet inhouden en doorstorten aan het RSVZ.
Naast achterstallige sociale bijdragen kunnen onder meer de jaarlijkse vennootschapsbijdrage en bepaalde administratieve geldboeten meetellen. Ook aannemersvennootschappen kunnen onder de regeling vallen, onder meer wegens bijdragen waarvoor zij hoofdelijk gehouden zijn voor hun vennoten of mandatarissen. Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder.
Voor wie geldt de verplichting?
De verplichting geldt voor professionele opdrachtgevers, aannemers en onderaannemers die werken in onroerende staat laten uitvoeren. Het gaat onder meer om bouw-, verbouwings-, herstellings-, installatie- en bepaalde schoonmaakwerken. Zowel eenmanszaken als
vennootschappen kunnen onder de nieuwe inhoudingsplicht vallen. Particulieren die uitsluitend voor privédoeleinden werken laten uitvoeren, zijn evenwel uitgesloten.
U controleert telkens uw rechtstreekse medecontractant. Bijvoorbeeld:
Uw bouwbedrijf schakelt een zelfstandige stukadoor zonder personeel in: u controleert hem voor betaling.
Een transportbedrijf laat zijn kantoor verbouwen: ook deze opdrachtgever moet zijn aannemer controleren. De aard van de werken is immers bepalend, niet de sector van de opdrachtgever.
Uw onderaannemer besteedt zelf werken uit: hij moet op zijn beurt de onderaannemer controleren aan wie hij betaalt.
Wat moet u doen?
Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet.
Controleer de beslissingen voor fiscale schulden, RSZ-schulden en schulden binnen het zelfstandigenstatuut (RSVZ).
Indien de toepassing een inhoudingsplicht voor schulden binnen het zelfstandigenstatuut aangeeft, dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing. De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw.
Bewaar het controleresultaat bij uw factuur en het betalingsbewijs.
Wat zijn de gevolgen bij niet-naleving?
Indien u een verplichte RSVZ-inhouding niet toepast, riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026. Die boete kan er bovendien toe leiden dat uw eigen onderneming in het rood verschijnt in de Check Inhoudingsplicht.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-c3d029fc6cad0cc67570d7b6 (context by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Wenst u bijkomende toelichting of hebt u nog vragen?
Neem in dat geval gerust contact op met Anne-Catherine Deignan (EmBiss) via annecatherine.deignan@embiss.be of via 0470 95 15 76.
EmBiss is de gezamenlijke vennootschap van Embuild Antwerpen en ORBISS sociaal secretariaat en biedt aanvullende, gespecialiseerde juridische en soft HR-begeleiding op maat. U kan er o.a. terecht voor dossiers met betrekking tot inhoudingsplicht en risico’s bij werken met onderaannemers.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### inasti-withholding-fr p-551d6bcd68fa861ccea22f46 (context by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Obligation de retenue dans le statut social des travailleurs indépendants
```

### inasti-withholding-fr p-f853cdefd53d9341df4379cc (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Obligation de retenue à partir du 30 octobre 2026
L'obligation de retenue dans le statut social des travailleurs indépendants sera d'application à partir du 30 octobre 2026.
L’obligation de retenue est une obligation pour les donneurs d’ordre et entrepreneurs qui exécutent (ou font exécuter) des activités dans les secteurs de la construction et du nettoyage de retenir, au moment du paiement, 15% du montant de la facture (hors TVA) émise par l’entrepreneur ou sous-traitant auquel ils font appel, s’il s’avère que ce dernier a des dettes sociales dans le cadre du statut social des travailleurs indépendants.
Attention ! Une obligation de retenue existe aussi pour l'ONSS et le SPF Finances.
```

### inasti-withholding-fr p-9b2d92eb8db6204468f5daa9 (cited by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Qu’est-ce que l’obligation de retenue ?
L'obligation de retenue dans le statut social des travailleurs indépendants s'applique à tout donneur d'ordre, entrepreneur ou sous-traitant qui :
exécute ou fait exécuter des travaux immobiliers, tels que visés à l'article 30bis, §1er, 1°, a), de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs (secteurs de la construction et du nettoyage) et;
dont le cocontractant a des dettes sociales dans le statut social des travailleurs indépendants.
Attention ! L'obligation de retenue ne s'applique pas aux particuliers qui font réaliser des travaux à des fins strictement privées.
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-4a387049-3ed6-4182-8fcd-fd135ccc0cfe, lk-67bbe499-47ca-4496-aae6-fbfbfd282967, lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### inasti-withholding-fr p-c5e4c61d79903ff517799f08 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
De quelles activités s’agit-il ?
L'obligation de retenue dans le statut social des travailleurs indépendants s'applique dans les secteurs de la construction et du nettoyage ("travaux immobiliers"). Pour des raisons pratiques, une liste, non exhaustive, reprenant 28 activités tombant dans le champ d'application de l'article 30bis, §1, 1°, a) de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs, a été établie.
Il s'agit des mêmes activités que celles qui tombent dans le champ d'application de l'obligation d'enregistrement des associés actifs et des aidants à la Banque-Carrefour des entreprises.
Consultez la liste des activités qui entrent dans le champ d’application
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-952817f3cc0f16228b7eb2d4 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 63.
<Opgeheven bij W 2025-12-08/05, art. 4, 003; Inwerkingtreding : 01-01-2026>
TITEL 4. - Ontwikkelingssamenwerking
ENIG HOOFDSTUK. - Wijziging van de programmawet van 20 december 2020 - Wijziging van de vereffeningsmodaliteiten voor de Belgische deelname aan de algemene en selectieve kapitaalsverhoging van de Internationale Bank voor Wederopbouw en Ontwikkeling
```

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (cited by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-67bbe499-47ca-4496-aae6-fbfbfd282967)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-ca3582d9-7def-4827-9915-ddbf7c47c311; excerpt; retrieve the complete passage with source.passages)

```text
[... 1285 characters before]
oor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storte
[... 107 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### itc-royal-decree-art-63-19-income-2026 p-af2abed6f4c83e0e998ef3cb (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
​Art. 6319 is van toepassing vanaf 16.06.2017 (art. 7, KB 22.05.2017 - B.S. 06.06.2017; Numac: 2017030371)
In uitvoering van artikel 154bis, vijfde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het tweede lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Inhoudstafel
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-7a00610c43514f7df964ca2c (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 6. In artikel 637 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 1 september 1995 en gewijzigd bij de koninklijke besluiten van 20 juli 2000 en 1 september 2006, worden de volgende wijzigingen aangebracht :
1° in paragraaf 1 worden de woorden "de twee bestuurders bedoeld in artikel 3, § 1, 8°, van het koninklijk besluit van 4 maart 1991 met betrekking tot bepaalde instellingen voor collectieve belegging" vervangen door de woorden "de leiders bedoeld in artikel 25, van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders";
2° in paragraaf 3 worden de woorden "in artikel 68, § 1, van voormeld koninklijk besluit van 4 maart 1991 en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 8 maart 1994 op de boekhouding en de jaarrekening van bepaalde instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming" vervangen door de woorden "in B van onderafdeling I, Afdeling II, Hoofdstuk 3, Titel I, Boek I, deel II van de wet van 19 april 2014 betreffende de alternatieve instellingen voor collectieve belegging en hun beheerders, in de afdelingen IV en V, van hoofdstuk II, van titel II van het koninklijk besluit van 12 november 2012 met betrekking tot bepaalde openbare instellingen voor collectieve belegging en moeten overeenstemmen met de voorwaarden gesteld in het koninklijk besluit van 10 november 2006 op de boekhouding, de jaarrekening en de periodieke verslagen van bepaalde openbare instellingen voor collectieve belegging met een veranderlijk aantal rechten van deelneming".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-16ff33c3d635299451d6792a (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 7. In artikel 6319 van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 3 juni 2007, worden de woorden "artikel 154bis, derde lid," vervangen door de woorden "artikel 154bis, vijfde lid,".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-e8423a37abc00e5bb73bf12d (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Art. 8. In artikel 65 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 20 mei 1997, worden de woorden "of meewerkende echtgenoot" ingevoegd tussen de woorden "bezoldigen van bedrijfsleiders" en de woorden "behalen en die voorafbetalingen".
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-ae536d830197768ff8f54646 (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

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
Dossiernummer : 2017052210
Naar boven
Naar boven
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-242ce678ca2c1965df7c018d (cited by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Titel
2017030371
22 MEI 2017. - Koninklijk besluit houdende diverse bepalingen tot wijziging van het KB/WIB 92
Bron: Financiën
Publicatie: 6 juni 2017
Nummer: 2017030371
bladzijde: 62026
Dossiernummer: 2017-05-22/10
Inwerkingtreding : 16 juni 2017
```

### kb-wib-92-amendment-royal-decree-2017-05-22 p-55c2505d86bcd254aec52d48 (context by lk-35e63822-750a-4e53-ae39-93cc11489579)

```text
Inhoudstafel
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### joint-committee-pc124-royal-decree-1975 p-87150b8ed5571b7e039a88b9 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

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
Dossiernummer : 1975030401
Naar boven
Naar boven
```

### joint-committee-pc124-royal-decree-1975 p-0a9019546cbeccacc75dc80f (cited by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Titel
1975030401
4 MAART 1975. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 16-10-1987 en tekstbijwerking tot 21-08-2014)
Publicatie: 19 april 1975
Nummer: 1975030401
bladzijde: 4844
Dossiernummer: 1975-03-04/01
Inwerkingtreding : 29 april 1975
6 gearchiveerde versies
4 uitvoeringbesluiten
```

### joint-committee-pc124-royal-decree-1975 p-2fe60992d7820e45523daae8 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Inhoudstafel
```

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
- (de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- het maken en/of het plaatsen van sierschoorstenen;
- het plaatsen van afsluitingen;
- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comité voor het groefbedrijf ressorteert;
- het vervoer te water eventueel door een der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
(- aanmaak van asfalt uitsluitend voor wegenbouw in daartoe speciaal uitgeruste centrales;
- bekistings- en/of ontkistingswerkzaamheden;
- aanleggen van zwembaden;
- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;
- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt, met inbegrip van ex situ en in situ reiniging, opslaan en/of behandelen van uitgegraven en getransporteerde grond;
- de verwerking van inerte en niet-gevaarlijke afvalstoffen in installaties die overwegend dienen voor afvalstoffen afkomstig van bouwwerken;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan.
(Tot de bevoegdheid van het paritair comité behoren eveneens, de ondernemingen, met name de natuurlijke personen of de rechtspersonen, of de particulieren, die normaal geen activiteiten in de bouwsector uitoefenen maar occasioneel toch bouwwerken in eigen beheer uitvoeren met daartoe speciaal in dienst genomen werklieden uit de bouwsector en met de bedoeling het gebouwde geheel of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die bouwwerken en tot voormelde werklieden.) <KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>
[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1
----------
(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>
```

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### fps-employment-competent-joint-committee p-603f3df9b99b811819cd1217 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Reële activiteit uitgeoefend in België
Het belangrijkste criterium om het bevoegd paritair comité te bepalen is de activiteit die werkelijk wordt uitgeoefend door de werkgever op het Belgisch grondgebied:
deze activiteit kan worden gedefinieerd als die welke het bestaan rechtvaardigt en de aard bepaalt van de onderneming of van de vereniging. Bijvoorbeeld, een vervoersactiviteit uitgeoefend in een onderneming van handel in bouwmaterialen wordt niet beschouwd als de reële activiteit van de werkgever maar als een activiteit die bijdraagt tot de verwezenlijking van de activiteit die het bestaan van de onderneming rechtvaardigt;
dit betekent eveneens dat de activiteiten die worden onderaanbesteed door een onderneming niet moeten in aanmerking worden genomen;
tenslotte moet eveneens een onderscheid worden gemaakt tussen de activiteit uitgeoefend door de werkgever en de functies uitgeoefend in de onderneming door de werknemers : een verkoper in een onderneming voor metaalfabricage zal bijvoorbeeld tot de sector van de metaalfabrikaten behoren en niet tot de sector van de handel.
De elementen die het mogelijk maken om de activiteit van een onderneming te bepalen zijn met name de volgende:
de activiteit uitgeoefend door de onderneming zelf;
de activiteit waarin het personeel is tewerkgesteld;
objectieve criteria zoals de fabricageprocédés, gebruikte werktuigen, de aard en de bestemming van de geproduceerde of verkochte producten, de verdeling van de omzet tussen posten zoals handel, fabricage, verwerking, montage, verpakking, onderhoud, plaatsing, vervoer, enz.
De volgende criteria zijn daarentegen niet relevant om de activiteit van de onderneming af te bakenen: het sociaal oogmerk; het type van arbeidsovereenkomst, de opleiding of de taken van de werknemer; het lidmaatschap bij een werkgeversfederatie; de activiteit aangegeven bij het handelsregister; het RSZ-kengetal of de bepalingen van de collectieve arbeidsovereenkomsten.
Tenslotte bestaat er een uitzondering op dit principe: sommige paritaire comités worden toegekend op basis van het beroep of de overeenkomst van de werknemers, zoals bijvoorbeeld het nationaal paritair comité voor de sport nr. 223, bevoegd voor de betaalde sportbeoefenaars, of het paritair comité voor het beheer van gebouwen en voor de dienstboden nr. 323, bevoegd voor de werknemers met een arbeidsovereenkomst voor huispersoneel.
```

### fps-employment-competent-joint-committee p-7b5bc1932485fe1fd20a3786 (cited by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Eén paritair comité per werkgever
Een werkgever valt in principe onder één enkel paritair comité, volgens het principe "de bijzaak volgt de hoofdzaak". De hoofdactiviteit is de economische activiteit waaraan de meeste arbeidsuren worden besteed of waaraan de meeste personeelsleden worden tewerkgesteld.
Er bestaan echter uitzonderingen op deze regel:
er bestaan specifieke paritaire comités voor arbeiders en voor bedienden; een onderneming kan dus onder verschillende paritaire comités vallen voor haar arbeiders en haar bedienden (voorbeelden: de scheikundige nijverheid, de voedingsnijverheid,…);
sommige koninklijke besluiten tot vaststelling van de bevoegdheid van de paritaire comités wijken af van het principe dat de bijzaak de hoofdzaak volgt en preciseren dat een werkgever onder het paritair comité kan vallen op basis van een normale activiteit, gedefinieerd als een activiteit die de occasionele activiteit uitsluit maar die niet noodzakelijk de hoofdactiviteit vormt (bijvoorbeeld het paritair comité voor de bouwnijverheid nr. 124), of op basis van een bijkomstige activiteit (bijvoorbeeld het paritair comité voor het vermakelijkheidsbedrijf nr. 304);
een onderneming die verschillende activiteiten uitoefent zonder onderlinge verwantschap, uitgeoefend in verschillende lokalen met personeel dat uitsluitend wordt ingezet voor elk van deze activiteiten, kan onder verschillende paritaire comités vallen;
wanneer valabele argumenten kunnen worden verstrekt, bijvoorbeeld in functie van de traditie of van een oude gewoonte, kunnen verschillende paritaire comités worden toegekend.
```

### fps-employment-competent-joint-committee p-49c844a90909f0221fae7276 (context by lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927)

```text
Rol van de Algemene Directie van de Collectieve Arbeidsbetrekkingen
De Algemene Directie van de Collectieve Arbeidsbetrekkingen heeft een opdracht inzake informatie en advies aan de werkgevers en derden opdat deze op een efficiënte manier de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités (PDF, 165.44 KB) zouden kunnen naleven of doen naleven.
In de praktijk brengt de Algemene Directie van de Collectieve Arbeidsbetrekkingen, op verzoek van een werkgever of van een derde, advies uit tot bepaling van het bevoegd paritair comité, op basis van een onderzoek dat ter plaatse gebeurt door de Arbeidsinspectie - Algemene Directie Toezicht op de Sociale Wetten.
Het advies dat verstrekt wordt door de administratie heeft geen enkele bindende kracht en heeft geen enkel juridisch gevolg. Het advies vormt geen administratieve handeling.
Enkel de arbeidsrechtbank kan een bindend besluit nemen betreffende het behoren tot een paritair comité. Enkel de individuele geschillen kunnen echter voor de rechtbank komen, met name in geval van geschil tussen werkgever en werknemer betreffende de toepassing van de sectorale collectieve arbeidsovereenkomsten of tussen de werkgever en de RSZ of een Fonds voor Bestaanszekerheid betreffende de inning van de bijdragen. De beslissing van de rechtbank zal slechts een individuele draagkracht hebben en zal geen invloed hebben op sectoraal niveau.
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (context by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

### joint-committees-royal-decree-1978-07-05 p-64d886f52bb30a8074e1d8a5 (cited by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
Art. 2.Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :
1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1
2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
----------
(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>
```

### joint-committees-royal-decree-1978-07-05 p-7ff9f68555b0c56ba9b7fc67 (context by lk-40f2c2a3-e1df-4b4b-9828-8d8350c9f022)

```text
Art. 3. <Opheffingsbepaling>
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039, lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (cited by lk-7aa80136-dffc-48cd-929e-284ce2efa039, lk-957d083e-260c-4089-bbe2-5cffb2587554)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039, lk-957d083e-260c-4089-bbe2-5cffb2587554)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-7aa80136-dffc-48cd-929e-284ce2efa039, lk-957d083e-260c-4089-bbe2-5cffb2587554)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (context by lk-7aa80136-dffc-48cd-929e-284ce2efa039, lk-957d083e-260c-4089-bbe2-5cffb2587554)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-957d083e-260c-4089-bbe2-5cffb2587554, lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-committees-royal-decree-1978-07-05 p-4fce7332db1b891ec9638fa3 (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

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
Dossiernummer : 1978070501
Naar boven
Naar boven
```

### joint-committees-royal-decree-1978-07-05 p-099029947e73c2df4240957d (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Titel
1978070501
5 JULI 1978. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 02-07-1981 en tekstbijwerking tot 17-03-2015)
Publicatie: 28 juli 1978
Nummer: 1978070501
bladzijde: 8608
Dossiernummer: 1978-07-05/01
Inwerkingtreding : 7 augustus 1978
12 gearchiveerde versies
7 uitvoeringbesluiten
```

### joint-committees-royal-decree-1978-07-05 p-330d24306aef1e574e5d64db (context by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
Inhoudstafel
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-a19ef8e2-a0e9-4ec5-80e2-8b6f7c025204)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-e367f87c55232d5dc054bf74 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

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
Dossiernummer : 1985031335
Naar boven
Naar boven
```

### joint-subcommittees-royal-decree-1985-03-13 p-ce33cd4db86655bbf47faecd (cited by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Titel
1985012194
13 MAART 1985. - Koninklijk besluit tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan. (NOTA : Raadpleging van vroegere versies vanaf 05-10-1985 en tekstbijwerking tot 13-12-2012)
Bron: Tewerkstelling en Arbeid
Publicatie: 16 april 1985
Nummer: 1985012194
bladzijde: 5207
Dossiernummer: 1985-03-13/35
Inwerkingtreding : 26 april 1985
7 gearchiveerde versies
5 uitvoeringbesluiten
```

### joint-subcommittees-royal-decree-1985-03-13 p-2021504232c8b42fe26d2d76 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Inhoudstafel
```

### joint-subcommittees-royal-decree-1985-03-13 p-6ed01121a9eb340ab3b83468 (context by lk-03c0d229-8028-4ecc-8fed-83acfc4b1190)

```text
Art. 2. <KB 1985-09-05/34, art. 1, 002> Het aantal leden van de bij artikel 1 opgerichte paritaire subcomités wordt als volgt vastgesteld :
1. (het Paritair Subcomité voor de elektriciens : installatie en distributie bestaat uit achttien gewone en achttien plaatsvervangende leden;) <KB 2000-03-01/34, art. 1, 005; Inwerkingtreding : 5555-55-55>
2. het Paritair Subcomité voor het koetswerk bestaat uit veertien gewone en veertien plaatsvervangende leden;
(3. het Paritair Subcomité voor de edele metalen bestaat uit tien gewone en tien plaatsvervangende leden;) <KB 1999-06-21/49, art. 1, 004; Inwerkingtreding : 1999-09-25>
4. het Paritair Subcomité voor de metaalhandel bestaat uit achttien gewone en achttien plaatsvervangende leden.
```

