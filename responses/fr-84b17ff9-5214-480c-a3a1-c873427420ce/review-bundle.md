# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-12652118-1aff-4fa8-9e1b-4f04c856b794

- inputSha256: `324911b605c13449fa378b89b0f0149be4f75c91a062b7de9b39b1be098748dd`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-e1cd8d157d07028de53eb471 (context), collective-agreements-act-1968/p-530ea54b11f6643ccc3e97ba (cited), collective-agreements-act-1968/p-efcec0a5b4db6b97220a8525 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12652118-1aff-4fa8-9e1b-4f04c856b794","kind":"threshold","title":"Quorum and unanimity for joint committee deliberations","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De paritaire comit�s en subcomit�s beraadslagen en beslissen alleen dan geldig"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>"}],"actor":{"text":"Joint committees and subcommittees.","evidenceIds":["e1"]},"action":{"text":"Deliberate and decide validly only when at least half of the employer members and half of the employee members (full or substitute) are present; decisions are unanimous among members present unless a special law provides otherwise.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"With agreement of all organisations at the start and a chair's decision, one member per represented organisation on each side suffices.","evidenceIds":["e3"]}],"timing":[{"text":"Current wording in force 3 July 2020 per footnote.","evidenceIds":["e5"]}],"quantities":[{"text":"At least half of each side present.","evidenceIds":["e2"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Internal procedure of joint bodies; no direct effect on Flie's behaviour.","No executable rule; empty collections do not imply absence."]}
```

## lk-2f15a43f-0660-4662-bfea-4ee397ed377e

- inputSha256: `2c1815f1953ad79d3bdc0099d96bdcd76e9eca99ebc5690f7b9ce713092dd08e`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016/p-bf3a333f478ab3e670d1f455 (cited), constructiv-statutes-cao-2016/p-d7fce8fa962995d157d515b6 (cited), constructiv-statutes-cao-2016/p-de0686ceaa621cda1c48d079 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2f15a43f-0660-4662-bfea-4ee397ed377e","kind":"reference","title":"Annex 1 lists PC 124 training and employment agreements that referred to the training fund fvb-ffc Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-bf3a333f478ab3e670d1f455","quote":"Artikel 1. De collectieve arbeidsovereenkomsten"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-d7fce8fa962995d157d515b6","quote":"20 cao van 25 juni 2009 betreffende de organisatie"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-d7fce8fa962995d157d515b6","quote":"95393/CO/124, koninklijk besluit van 19 mei"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-d7fce8fa962995d157d515b6","quote":"30 cao van 25 juni 2009 betreffende de toekenning"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-d7fce8fa962995d157d515b6","quote":"van een opleidingspremie (registratienummer:"}],"actor":{"text":"PC 124 social partners and readers of training-related PC 124 agreements.","evidenceIds":["e1"]},"action":{"text":"Annex 1 enumerates the agreements referring to fvb-ffc Constructiv, including the agreement of 25 June 2009 on application procedures for training and employment schemes 2009-2013 (95393/CO/124, royal decree of 19 May 2010) and the agreement of 25 June 2009 on a training premium (95394/CO/124), each as amended in 2014.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Listing only; the content of the listed training agreements is not researched. Read with art. 3 of the agreement, which redirects those references to fbz-fse Constructiv. The '20'/'30' prefixes are OCR renderings of 2°/3°. Passage p-bf3a333f478ab3e670d1f455 read as neighbouring context.","No executable rule; empty collections do not imply absence."]}
```

## lk-36f92498-94d3-444c-9f92-1e626db6be3a

- inputSha256: `587990fca1cb71d29499851fcdb69390ef474240cf00e5effc8bacd94117bd5d`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-fca9f44f3a344438a892b3de (context), constructiv-statutes-cao-2016/p-9c0921929a886304fea38237 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-36f92498-94d3-444c-9f92-1e626db6be3a","kind":"reference","title":"Voluntary dissolution of Constructiv: joint committee appoints liquidators and allocates assets close to the fund's purposes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-9c0921929a886304fea38237","quote":"Artikel 41. In geval van vrijwillige ontbinding van"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-9c0921929a886304fea38237","quote":"Constructiv, stelt het Paritair Comité vereffenaars"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-9c0921929a886304fea38237","quote":"Deze bestemming zal zo nauw mogelijk aansluiten"}],"actor":{"text":"The PC 124 joint committee.","evidenceIds":["e2"]},"action":{"text":"On voluntary dissolution of Constructiv, appoints liquidators, sets their powers and decides on the allocation of assets after paying debts, as close as possible to Constructiv's purposes.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","No effect on Flie.","No executable rule; empty collections do not imply absence."]}
```

## lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912

- inputSha256: `22abc83be341c3225d01cc0586d5b5b85aef021b2afb14a0e01206866035c6b9`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (cited), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912","kind":"obligation","title":"Collective agreement in a joint body must be concluded by all organisations represented in it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"Organisations represented in a joint body (joint committee or subcommittee).","evidenceIds":["e1"]},"action":{"text":"An agreement in a joint body must be concluded by all represented organisations.","evidenceIds":["e1"]},"exceptions":[{"text":"Without prejudice to art. 5bis, third para., of the Act of 29 May 1952 on the National Labour Council (not archived here).","evidenceIds":["e2"]}],"timing":[{"text":"Current wording in force 1 January 2010 per footnote.","evidenceIds":["e3"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Art. 5bis of the 1952 Act is not read.","No executable rule; empty collections do not imply absence."]}
```

## lk-6f01be40-3fd2-43b2-96db-1c0e479338fe

- inputSha256: `7239b705640475c56776769c6315a72ebd00e588915fcf0e9a037d5c08fd80fc`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (context), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (cited), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (cited), constructiv-statutes-cao-2016/p-0840674d6d8bc128d2805534 (context), constructiv-statutes-cao-2016/p-8cfaf4d326b64a8ab2249be1 (context), constructiv-statutes-cao-2016/p-ae7f7f5f33cf77491354c470 (cited), constructiv-statutes-cao-2016/p-f35ca299bec949dfb44e811c (context), constructiv-statutes-cao-2016/p-516f81b37479cb85a29547f7 (context), constructiv-statutes-cao-2016/p-4e760f84d31eee6fec111c8f (cited), constructiv-statutes-cao-2016/p-8712b4af1e41b5d595271098 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","kind":"deadline","title":"Constructiv board executes PC 124 directives and submits an annual report with accounts within six months after the financial year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"§ 1. De raad van bestuur is belast met de uitvoering"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"De raad van bestuur legt ten laatste zes maanden"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"na het einde van het boekjaar een jaarverslag met"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0bc241575d9fb22fe64f77c7","quote":"§ 2. De raad van bestuur is bevoegd voor het"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0bc241575d9fb22fe64f77c7","quote":"met uitzondering van deze die uitdrukkelijk"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ae7f7f5f33cf77491354c470","quote":"§ 4. De raad van bestuur maakt een huishoudelijk"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"§ 5. Elke bestuurder mag zich voor een vergadering"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"per post of elektronisch gegeven worden."}],"actor":{"text":"Constructiv's board of directors.","evidenceIds":["e1"]},"action":{"text":"Executes the joint committee's directives and answers to it; presents an annual report including annual accounts to the joint committee; is competent for general policy and all acts useful to Constructiv's purpose except those reserved to the joint committee; adopts internal rules approved per art. 20, § 6.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"A director may be represented at a board meeting by another director with a valid written proxy given to the chair at the latest at the start of the meeting; proxies may be sent by post or electronically.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Annual report at the latest six months after the end of the financial year.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Six months.","evidenceIds":["e2"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Governance only; no effect on Flie. The extracted article label in the index is 'Art. 18' for these paragraphs, but the text heading reads 'Artikel19 - Bevoegdheden van de raad van bestuur' (art. 19); the proxy paragraph belongs to art. 20, § 5.","No executable rule; empty collections do not imply absence."]}
```

## lk-aba498d3-c549-4a5c-9fc8-56987418936c

- inputSha256: `8c2cf63d7a2011001206c17bdcd14e80da1af8589d1874d863d463432a179a9d`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-4fe161cb23f125011cd3ef8b (context), constructiv-statutes-cao-2016/p-b748051207962f862a5d7edf (cited), constructiv-statutes-cao-2016/p-e570f880d89cfb7acc5468ff (context), constructiv-statutes-cao-2016/p-a7ef5072fb66553f3f0b209e (context), constructiv-statutes-cao-2016/p-07bbb4237d6e59c0e094eba1 (cited), constructiv-statutes-cao-2016/p-316692654d636892dbb41bb8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aba498d3-c549-4a5c-9fc8-56987418936c","kind":"reference","title":"Building your Benefits' contribution to part of the statutory holiday pay follows the legal provisions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-b748051207962f862a5d7edf","quote":"Artikel 11. De tegemoetkoming van Building your"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-b748051207962f862a5d7edf","quote":"Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-b748051207962f862a5d7edf","quote":"conform de wettelijke bepalingen ter zake."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-07bbb4237d6e59c0e094eba1","quote":"3° een deel van het wettelijk vakantiegeld, zoals"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-07bbb4237d6e59c0e094eba1","quote":"bepaald in artikel 65, § 2 van het koninklijk"}],"actor":{"text":"Constructiv (Building your Benefits).","evidenceIds":["e1","e2"]},"action":{"text":"Its contribution to financing part of the statutory holiday pay (art. 65, § 2 of the royal decree of 28 June 1971 on annual holidays) is made in accordance with the legal provisions governing it.","evidenceIds":["e2","e3","e4","e5"]},"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","The royal decree of 28 June 1971 art. 65 is not read here. Passage p-07bbb4237d6e59c0e094eba1 (art. 4, § 3) read as neighbouring context.","No executable rule; empty collections do not imply absence."]}
```

## lk-d8f14ba0-6748-48a0-bc0d-83084afa2366

- inputSha256: `28a36a420816f8d6573dca3baffdf10c5fcf01260884d8af058d86b48a593ac0`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-773bce9afb1625f27c693bdb (context), collective-agreements-act-1968/p-8c81dd1adf933828e5de2bb8 (cited), collective-agreements-act-1968/p-5cca8d4f7dd38725d79fb648 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d8f14ba0-6748-48a0-bc0d-83084afa2366","kind":"reference","title":"Organisations may litigate on collective agreements; damages from organisations only where the agreement expressly provides","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-8c81dd1adf933828e5de2bb8","quote":"De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-8c81dd1adf933828e5de2bb8","quote":"Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-8c81dd1adf933828e5de2bb8","quote":"Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld."}],"actor":{"text":"Representative organisations (employer and employee organisations) and their members.","evidenceIds":["e1","e2"]},"action":{"text":"Organisations may act in court in disputes on the Act and to defend members' rights under agreements they concluded; members keep their own right to act. Damages for non-performance may be claimed from an organisation only to the extent the agreement expressly provides.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Litigation standing only; little direct effect on payroll or time recording.","No executable rule; empty collections do not imply absence."]}
```

## lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669

- inputSha256: `f98ff1f3f21b1a3849a3bcf132bf9544e483ae1c6142a106ae47ee240e7fe814`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669","kind":"reference","title":"Act of 5 December 1968 on collective labour agreements: publication, entry into force and consolidation date of the archived copy","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Publicatie: 15 januari 1969"},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023"}],"actor":{"text":"Researchers and reviewers using this archived copy as the source for collective-agreement rules.","evidenceIds":["e1"]},"action":{"text":"Treat the archived text as the Act of 5 December 1968 published 15 January 1969, in force 15 July 1969, consolidated by Justel with text updates up to 27 January 2023.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Publication 15 January 1969; entry into force 15 July 1969; consolidation up to 27 January 2023.","evidenceIds":["e2","e3","e4"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","Navigation metadata only, not a substantive rule. Check whether Justel has published amendments after 27 January 2023 before relying on any article.","No executable rule; empty collections do not imply absence."]}
```

## lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8

- inputSha256: `adc76c8070bfd511533c7058fe71cb3541019ccf07c437151b6bd4f8918065a6`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-562b5fb13e36a170cb07beaa (context), constructiv-statutes-cao-2016/p-4fe161cb23f125011cd3ef8b (cited), constructiv-statutes-cao-2016/p-b748051207962f862a5d7edf (context), constructiv-statutes-cao-2016/p-e396c3d1bcd76f7754f055d7 (context), constructiv-statutes-cao-2016/p-eaf5f49bd1f56fee7c7cc262 (cited), constructiv-statutes-cao-2016/p-3feef190a339c9627bbaf205 (context), constructiv-statutes-cao-2016/p-2c46a72c1524296c596166c7 (context), constructiv-statutes-cao-2016/p-a099c09077e60a8f8d49db6b (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8","kind":"obligation","title":"Bodies entrusted with paying Constructiv benefits are liable for advanced sums and must account for their use","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4fe161cb23f125011cd3ef8b","quote":"Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4fe161cb23f125011cd3ef8b","quote":"instellingen zijn aansprakelijk voor de door"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4fe161cb23f125011cd3ef8b","quote":"aanwending ervan verantwoorden."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-eaf5f49bd1f56fee7c7cc262","quote":"aan de voor de betaling van de"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a099c09077e60a8f8d49db6b","quote":"(een deel van) de administratieve organisatie van"}],"actor":{"text":"Institutions designated under statutes arts. 7, § 1, 8 and 9 (e.g. the recognised unemployment-benefit payment institutions paying supplementary unemployment benefits).","evidenceIds":["e1","e4","e5"]},"action":{"text":"Are liable for the amounts Constructiv advances to them and must justify their use.","evidenceIds":["e2","e3"]},"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Internal financing rule between Constructiv and payment bodies; no employer action. Neighbouring passages p-a099c09077e60a8f8d49db6b and p-eaf5f49bd1f56fee7c7cc262 (arts. 7 and 8) read for context.","No executable rule; empty collections do not imply absence."]}
```

## lk-efebddf2-3795-4da6-b062-6448ca7171e1

- inputSha256: `80a67ad1da6fedeebbbb828d61b7332a3cadc9f5b2909be592bd792324f89bcb`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (context), constructiv-statutes-cao-2016/p-9fae18837c3cb3a03d24bbc8 (context), constructiv-statutes-cao-2016/p-0ea974cb5eb3b2662720c497 (cited), constructiv-statutes-cao-2016/p-c380c12b5a573c4d7dd541d1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-efebddf2-3795-4da6-b062-6448ca7171e1","kind":"reference","title":"Transitional designation of Constructiv's directors, chair and vice-chairs for 3 years and 3 months at entry into force","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"aanduiding voor 3 jaar en 3 maanden van de"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0ea974cb5eb3b2662720c497","quote":"§ 1. Constructiv wordt bestuurd door een raad van"}],"actor":{"text":"The PC 124 joint committee for construction.","evidenceIds":["e1"]},"action":{"text":"By derogation from art. 18, §§ 3, 5 and 6, designates Constructiv's directors, chair and vice-chairs for 3 years and 3 months when this agreement enters into force.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"At entry into force of the agreement (1 October 2016), for 3 years and 3 months.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Term of 3 years and 3 months; the board has fourteen directors (art. 18, § 1).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Governance only; no effect on Flie.","No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### collective-agreements-act-1968 p-e1cd8d157d07028de53eb471 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 46. De Koning bepaalt de toekenningsvoorwaarden en het bedrag van de vergoedingen die worden toegekend aan de voorzitters, ondervoorzitters, leden en secretarissen van de paritaire comit�s en subcomit�s.
AFDELING III. _ WERKING.
```

### collective-agreements-act-1968 p-530ea54b11f6643ccc3e97ba (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 47.[1 � 1. De paritaire comit�s en subcomit�s beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comit�s en subcomit�s ook geldig beraadslagen en beslissen, wanneer minstens ��n gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en ��n gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
� 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald.]1
----------
(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>
```

### collective-agreements-act-1968 p-efcec0a5b4db6b97220a8525 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 48. De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-2f15a43f-0660-4662-bfea-4ee397ed377e)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016 p-bf3a333f478ab3e670d1f455 (cited by lk-2f15a43f-0660-4662-bfea-4ee397ed377e)

```text
Artikel 1. De collectieve arbeidsovereenkomsten Article 1. Les conventions collectives de travail
afgesloten in het Paritair Comité voor het conclues au sein de la commission partiaire de la
bouwbedrijf die naar het "Fonds voor Vakopleiding construction qui renvoient vers le « Fonds de
in de Bouwnijverheid - fvb-ffc Constructiv" Formation professionnelle de la Construction - fvb-
verwijzen, zijn de volgende: ffc Constructlv », sont les suivantes:
1a cao van 25 juni 2009 betreffende de organisatie 10 cet du 25 juin 2009 relative à l'organisation des
van opleidings- en tewerkstellingsstelsels voor régimes de formation et d'emploi pour les
de jaren 2009 tot 2013 (registratienummer: années 2009 à 2013 (numéro d'enregistrement:
95392/CO/124, koninklijk besluit van 17 juni 95392/CO/124, arrêté royal du 17 juin 2010,
2010, Belgisch Staatsblad van 5 augustus Moniteur belge du 5 août 2010);
2010):
a) gewijzigd door de cao van 12 juni 2014 tot a) modifiée par la cct du 12 juin 2014 modifiant
wijziging van sommige collectieve certaines conventions collectives de travail
arbeidsovereenkomsten over tewerkstelling relatives à l'emploi et à la formation (numéro
en opleiding (registratienummer: d'enregistrement: 123031/CO/124, arrêté
123031/CO/124, koninklijk besluit van 10 royal du 10 avril 2015, Moniteur belge
april 2015, Belgisch Staatsblad van 6 mei du 6 mai 2015);
2015);
b) gewijzigd door de cao van 10 december b) modifiée par la cet du 10 décembre 2015
2015 tot wijziging van de cao van 25 juni modifiant la cet du 25 juin 2009 relative à
```

### constructiv-statutes-cao-2016 p-d7fce8fa962995d157d515b6 (cited by lk-2f15a43f-0660-4662-bfea-4ee397ed377e)

```text
2009 betreffende de organisatie van l'organisation des régimes de formation et
opleidings- en tewerkstellingsstelsels d'emploi (numéro d'enregistrement:
(registratienummer: 132265/CO/124). 132265/CO/124).
20 cao van 25 juni 2009 betreffende de organisatie 20 cet du 25 juin 2009 relative à l'organisation des
van toepassingsprocedures voor de opleidings- procédures d'application des régimes de
en tewerkstellingsprocedures voor werknemers formation et d'emploi des travailleurs pour les
voor de jaren 2009 tot 2013 (registratienummer: années 2009 à 2013 (numéro d'enregistrement:
95393/CO/124, koninklijk besluit van 19 mei 95393/CO/124, arrêté royal du 19 mai 2010,
2010, Belgisch Staatsblad van 2 augustus Moniteur belge du 2 août 2010), modifiée par la
2010), gewijzigd door de cao van 12 juni 2014 cet du 12 juin 2014 modifiant certaines
tot wijziging van sommige collectieve conventions collectives de travail relatives à
arbeidsovereenkomsten over tewerkstelling en l'emploi et à la formation (numéro
opleiding (registratienummer: 123031/CO/124, d'enregistrement: 123031/CO/124, arrêté royal
koninklijk besluit van 10 april 2015, Belgisch du 10 avril 2015, Moniteur belge
Staatsblad van 6 mei 2015); du 6 mai 2015);
30 cao van 25 juni 2009 betreffende de toekenning 30 cet du 25 juin 2009 relative à l'octroi d'une prime
van een opleidingspremie (registratienummer: à la formation (numéro d'enregistrement:
95394/CO/124, koninklijk besluit van 19 mei 95394/CO/124, arrêté royal du 19 mai 2010,
2010, Belgisch Staatsblad van 2 augustus Moniteur belge du 2 août 2010), modifiée par la
2010), gewijzigd door de cao van 12 juni 2014 cet du 12 juin 2014 modifiant certaines
```

### constructiv-statutes-cao-2016 p-de0686ceaa621cda1c48d079 (context by lk-2f15a43f-0660-4662-bfea-4ee397ed377e)

```text
tot wijziging van sommige collectieve conventions collectives de travail relatives à
Constructiv _statuten_ 30.06.2016 Constructiv _ statuts_ 30.06.2016 4/23
arbeidsovereenkomsten over tewerkstelling en l'emploi et à la formation (numéro
opleiding (registratienummer: 123031/CO/124, d'enregistrement: 123031/CO/124, arrêté royal
koninklijk besluit van 10 april 2015, Belgisch du 10 avril 2015, Moniteur belge du 6 mai
Staatsblad van 6 mei 2015); 2015);
4° cao van 25 juni 2015 betreffende duurzame 4° cet du 25 juin 2015 concernant l'insertion
beroepsintegratie, herintegratie en opleiding van durable, la réinsertion et la formation
risicogroepen (registratienummer: professionnelle des groupes à risque (numéro
129079/CO/124, koninklijk besluit van 1 april d'enregistrement: 129079/CO/124, arrêté royal
2016, Belgisch Staatsblad van 17 mei 2016) : dut" avril 2016, Moniteur belge du 17 mai
2016) :
a) gewijzigd door de cao van 24 september a) modifiée par la cet du 24 septembre 2015
2015 tot wijziging van de cao van 25 juni modifiant la cet du 25 juin 2015 concernant
2015 betreffende de duurzame l'insertion durable, la réinsertion et la
beroepsintegratie, herintegratie en opleiding formation professionnelle des groupes à
van risicogroepen (registratienummer: risque (numéro d'enregistrement:
129814/CO/124, koninklijk besluit van 1 129814/CO/124; arrêté royal du 1er avril
,april 2016, Belgisch Staatsblad van 7 juni 2016, Moniteur belge du 7 juin 2016);
2016);
```

### constructiv-statutes-cao-2016 p-fca9f44f3a344438a892b3de (context by lk-36f92498-94d3-444c-9f92-1e626db6be3a)

```text
Artikel 40. Over een statutenwijziging kan slechts Article 40. Une modification des statuts peut
beraadslaagd worden indien deze uitdrukkelijk seulement faire l'objet d'une délibération si elle a
vermeld werd in de agenda van de uitnodiging voor été explicitement annoncée dans l'ordre du jour de
de vergadering van het Paritair Comité voor het la convocation à la réunion de la Commission
bouwbedrijf. paritaire de la construction.
Titel VIII - Wijze van ontbinding, Titre VIII - Mode de dissolution, de
verevening en aanwending van liquidation et d'affectation du
het vermogen patrimoine
```

### constructiv-statutes-cao-2016 p-9c0921929a886304fea38237 (cited by lk-36f92498-94d3-444c-9f92-1e626db6be3a)

```text
Artikel 41. In geval van vrijwillige ontbinding van Article 41. En cas de dissolution volontaire de
Constructiv, stelt het Paritair Comité vereffenaars Constructiv, la Commission paritaire nomme des
aan, bepaalt hun bevoegdheden en beslist over de liquidateurs, détermine leurs pouvoirs et décide de
bestemming van de goederen en de waarden van l'affectation des biens et valeurs de Constructiv,
Constructiv na vereffening van de schulden. après acquittement du passif.
Deze bestemming zal zo nauw mogelijk aansluiten Cette affectation doit se rapprocher autant que
op de doelen waarvoor Constructiv werd opgericht. possible des objets pour lesquels Constructiv a été
créé.
***** *****
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 23/23
```

### collective-agreements-act-1968 p-03e4b22bcc9d54648c854b1d (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 23. De individuele arbeidsovereenkomst die door een collectieve arbeidsovereenkomst stilzwijgend werd gewijzigd, blijft onveranderd, wanneer de collectieve arbeidsovereenkomst ophoudt uitwerking te hebben, tenzij het anders wordt bedongen in de overeenkomst zelf.
AFDELING IV. _ IN EEN PARITAIR ORGAAN GESLOTEN OVEREENKOMSTEN.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe, lk-efebddf2-3795-4da6-b062-6448ca7171e1)

```text
§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat § 7. Par dérogation à l'article 18 § 3, § 5 et § 6 et
het Paritair Comité voor het Bouwbedrijf bij de lors de l'entrée en vigueur de la présente CCT, la
inwerkingtreding van de huidige CAO over tot de Commission paritaire de la construction procède à
aanduiding voor 3 jaar en 3 maanden van de la désignation pour 3 ans et 3 mois, des
bestuurders, de voorzitter eri de ondervoorzitters administrateurs, président et vice-présidents de
van Constructiv. Constructiv.
Artikel19 - Bevoegdheden van de raad van Article 19 - Compétences du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe, lk-efebddf2-3795-4da6-b062-6448ca7171e1)

```text
§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de
van de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission
bouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de
activiteiten tegenover deze laatste. son activité vis-à-vis de cette dernière.
De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année
na het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un
inbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant
Comité voor het bouwbedrijf. la Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-0bc241575d9fb22fe64f77c7 (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour
algemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser
handelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation
de verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux
met uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents
voorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-0840674d6d8bc128d2805534 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 3. De raad van bestuur beschikt over de ruimste § 3. Le conseil d'administration est investi des
bevoegdheden in verband met het bestuur van pouvoirs les plus étendus pour la gestion de
Constructiv en de verwezenlijking van zijn doel. Constructiv et pour la réalisation de son objet.
Het betreft onder andere: Cela concerne entre autres:
1° het uitzetten van de krachtlijnen en de 1° la définition des lignes de force et les priorités
prioriteiten van het sectoraal paritair beheer; de la gestion paritaire sectorielle;
2° het uitvoeren van alle wettelijke en statutaire 2° la réalisation de toutes missions légales et
opdrachten, waaronder de goedkeuring van de statutaires, dont l'approbation des comptes
jaarrekeningen en de begroting(en); annuels et du(des) budget(s);
3° het bepalen van de strategie m.b.t.: 3° la définition de la stratégie relative à:
a) het beheer van het onroerend goed; a) la gestion des biens immobiliers;
b) het beheer van de financiële reserves; b) la gestion des réserves financières;
c) de externe communicatie, ICT en andere c) la communication externe, I'ICT et les autres
ondersteunende materies; matières de support;
d) het algemeen personeelsbeleid. d) la gestion générale du personnel.
4° het bepalen van de modaliteiten in verband met 4° la définition des modalités relatives au soutien à
het ondersteunen van andere paritaire d'autres institutions paritaires dans le cadre de
instellingen voor de realisatle van hun la réalisation de leurs objectifs.
doelstellingen.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 14/23
```

### constructiv-statutes-cao-2016 p-8cfaf4d326b64a8ab2249be1 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
Deze bevoegdheden worden verder beschreven in Ces compétences sont explicitées dans le
het huishoudelijk reglement beoogd in artikel 19 § règlement d'ordre intérieur visé à l'article 19 § 4.
4.
```

### constructiv-statutes-cao-2016 p-ae7f7f5f33cf77491354c470 (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 4. De raad van bestuur maakt een huishoudelijk § 4. Le conseil d'administration établit un règlement
reglement op dat goedgekeurd moet worden d'ordre intérieur qui doit être approuvé selon les
volgens de regels bepaald in artikel 20 §6. règles fixées à l'article 20 §6.
Het huishoudelijk reglement beschrijft de Le règlement d'ordre intérieur décrit les
bevoegdheden van de bestuursorganen van compétences des organes de gestion de
Constructiv, het dagelijks bestuur door de CEO en Constructiv, la gestion journalière exercée par le
de directeurs-generaal en de rol en opdrachten van CEO et les directeurs généraux et le rôle et les
de interne auditor. missions de l'auditeur interne.
```

### constructiv-statutes-cao-2016 p-f35ca299bec949dfb44e811c (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 5. De raad van bestuur mag een gedeelte van zijn § 5. Le conseil d'administration peut déléguer une
bevoegdheden overdragen naar en opdrachten partie de ses compétences et confier des missions
geven aan beheerscomités waarvan de à des comités de gestion dont la composition et les
samenstelling en de bevoegdheden vastgesteld compétences sont définis au Titre III, chapitre 2 des
worden in Titel III, hoofdstuk 2 van de statuten. In statuts. Dans ce cas, le comité de gestion agit au
dit geval handelt het beheerscomité in naam en nom et pour le compte du conseil d'administration.
voor rekening van de raad van bestuur.
```

### constructiv-statutes-cao-2016 p-516f81b37479cb85a29547f7 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 4. De raad van bestuur kan slechts geldig § 4. Le conseil d'administration ne peut délibérer
beraadslagen wanneer, naast de voorzitter, ten valablement que si outre le président, un membre
minste één lid van de groep van de werkgevers en au moins du groupe des employeurs et un membre
ten minste één lid van de groep van de werknemers au moins du groupe des travailleurs sont présents.
aanwezig zijn.
```

### constructiv-statutes-cao-2016 p-4e760f84d31eee6fec111c8f (cited by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 5. Elke bestuurder mag zich voor een vergadering § 5. Chaque administrateur peut se faire
van de raad van bestuur laten vertegenwoordigen représenter par un autre administrateur. A cet effet,
door een andere bestuurder. Daartoe moet een une procuration écrite valable doit être fournie au
geldige schriftelijke volmacht bezorgd worden aan président de la réunion au plus tard au début de la
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 15/23
de voorzitter van de vergadering ten laatste bij het réunion. Les procurations peuvent être
begin van de vergadering. De volmachten mogen communiquées par courrier ou par voie
per post of elektronisch gegeven worden. électronique.
```

### constructiv-statutes-cao-2016 p-8712b4af1e41b5d595271098 (context by lk-6f01be40-3fd2-43b2-96db-1c0e479338fe)

```text
§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des
stemmen genomen. voix.
```

### constructiv-statutes-cao-2016 p-4fe161cb23f125011cd3ef8b (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,
instellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées
Constructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.
aanwending ervan verantwoorden.
```

### constructiv-statutes-cao-2016 p-b748051207962f862a5d7edf (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits
Benefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite
conform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui
l'organisent.
```

### constructiv-statutes-cao-2016 p-e570f880d89cfb7acc5468ff (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 12 § 1. De controle en de administratieve, Article 12 § 1. Le contrôle et l'organisation
boekhoudkundige en financiële organisatie van de administrative, comptable et financière des
verrichtingen die betrekking, hebben op de opérations qui se rapportent aux avantages sociaux
toekenning van de bij artikel 4 § 1 en § 3 beoogde et aux interventions visés à l'article 4 § 1 et § 3,
sociale voordelen en tegemoetkomingen, worden sont confiés à « l'Office Patronal d'Organisation et
toevertrouwd aan de "Patronale Dienst voor de Contrôle des Régimes de Sécurité d'Existence »,
Organisatie en Kontrole van de association sans but lucratif, dont les statuts ont été
Bestaanszekerheidsstelsels", vereniging zonder publiés aux annexes du Moniteur belge
winstoogmerk, waarvan de statuten werden du 10 décembre 1987.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 9/23
gepubliceerd in de bijlagen bij het Belgisch
Staatsblad van 10 december 1987.
```

### constructiv-statutes-cao-2016 p-a7ef5072fb66553f3f0b209e (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
§ 2. De uitvoering van wettelijke, reglementaire of § 2. L'exécution des dispositions légales,
conventionele opdrachten ter bestrijding van de réglementaires ou conventionnelles pour lutter
fiscale en sociale fraude en sociale dumping in de contre la fraude fiscale et sociale et contre le
sector. dumping social dans le secteur.
In dat kader kan Building your Benefits onder meer Dans ce cadre, Building your Benefits peut
overgaan tot het aanmaken en afleveren van een notamment procéder à la confection et à la
middel, al dan niet elektronisch, waarmee de délivrance d'un moyen, électronique ou non, qui
arbeiders die activiteiten uitoefenen die onder de permet d'identifier les ouvriers qui exercent des
bevoegdheid van het Paritair Comité voor het activités qui relèvent de la compétence de la
bouwbedrijf vallen, kunnen geïdentificeerd worden. Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-07bbb4237d6e59c0e094eba1 (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
§ 3. De financiering van: § 3. Le financement:
1° de syndicale en socio-professionele vorming 1 ° de la formation syndicale et socio-
van de arbeiders uit de sector; professionnelle des ouvriers du secteur;
2° de vakantieaccomodatie van de arbeiders uit de 2° de l'accommodation de vacances des ouvriers
sector; du secteur;
3° een deel van het wettelijk vakantiegeld, zoals 3° d'une partie du pécule de vacances légal,
bepaald in artikel 65, § 2 van het koninklijk comme prévu par l'article 65, § 2, de l'arrêté
besluit van 28 juni 1971 houdende aanpassing royal du 28 juin 1971 adaptant et coordonnant
en coördinatie van de wetsbepalingen les dispositions légales relatives aux vacances
betreffende de jaarlijkse vakantie van de annuelles des travailleurs salariés (Moniteur
werknemers (Belgisch Staatsblad van 30 belge du 30 septembre 1971);
september 1971);
4° de informatieopdracht van werkgevers met 4° d'initiatives d'information à l'attention des
betrekking tot de toepassing van de wetten en employeurs portant sur l'application des lois et
sectorale conventies; des conventions sectorielles;
5° de bijdragen ten voordele van de inrichter van 5° les contributions en faveur de l'organisateur
sectorale pensioen- en des engagements de pension et de solidarité
solidariteitstoezeggingen op basis van de wet sectoriels pris en vertu de la loi du 28 avril
van 28 april 2003 betreffende de aanvullende 2003 relative aux pensions complémentaires et
pensioenen en het fiscaal stelsel ervan. De au régime fiscal de celles-ci. Les modalités de
```

### constructiv-statutes-cao-2016 p-316692654d636892dbb41bb8 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
financieringsmodaliteiten van deze toezegging financement de cet engagement seront fixées
zullen vastgelegd worden in een dans une convention de gestion conclue entre
beheersovereenkomst gesloten tussen het le fonds de sécurité d'existence et
fonds voor bestaanszekerheid en de inrichter l'organisateur du régime social sectoriel de
van het sociaal sectoraal pensioenstelsel. pension.
De wijze van deelname van Constructiv in de Le mode de participation de Constructiv dans le
financiering van de onder artikel 4 § 3, 1° en 2° financement des objectifs visés sous l'article 4 § 3,
beoogde doelstellingen wordt vastgesteld in bij 1° et 2° est fixé dans des conventions collectives de
koninklijk besluit algemeen verbindend verklaarde, travail spécifiques, rendues obligatoires par arrêté
specifieke collectieve arbeidsovereenkomsten. royal.
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context by lk-d8f14ba0-6748-48a0-bc0d-83084afa2366)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### collective-agreements-act-1968 p-8c81dd1adf933828e5de2bb8 (cited by lk-d8f14ba0-6748-48a0-bc0d-83084afa2366)

```text
Art. 4. De organisaties mogen in rechte optreden in alle geschillen die uit de toepassing van deze wet kunnen ontstaan en ter verdediging van de rechten welke haar leden putten in de door haar gesloten overeenkomsten. Het optreden van de organisaties laat het recht van de leden onverkort om zelf op te treden, zich bij een vordering aan te sluiten of in het geding tussen te komen.
Van de organisaties kan evenwel maar schadevergoeding wegens niet-naleving van de uit een overeenkomst voortvloeiende verplichtingen worden gevorderd in de mate waarin zulks door de overeenkomst uitdrukkelijk is geregeld.
Tenzij de statuten het anders bepalen, worden de organisaties in rechte vertegenwoordigd door de persoon die met het dagelijks beheer van de organisatie is belast.
HOOFDSTUK II. _ COLLECTIEVE ARBEIDSOVEREENKOMST.
AFDELING I. _ BEGRIPSOMSCHRIJVING EN INHOUD.
```

### collective-agreements-act-1968 p-5cca8d4f7dd38725d79fb648 (context by lk-d8f14ba0-6748-48a0-bc0d-83084afa2366)

```text
Art. 5. De collectieve arbeidsovereenkomst is een akkoord dat gesloten wordt tussen ��n of meer werknemersorganisaties en ��n of meer werkgeversorganisaties of ��n of meer werkgevers en waarbij individuele en collectieve betrekkingen tussen werkgevers en werknemers in ondernemingen of in een bedrijfstak worden vastgesteld en de rechten en verplichtingen van de contracterende partijen worden geregeld.
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669)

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
Dossiernummer : 1968120501
Naar boven
Naar boven
```

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-e50ef0a4-f890-4ad1-9203-0b23a7e5f669)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### constructiv-statutes-cao-2016 p-562b5fb13e36a170cb07beaa (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
§ 2. Het beheerscomité van Building your Benefits § 2. Le comité de gestion de Building your Benefits
beslist over de toekenning of de intrekking van de accorde ou retire I'agréation à ces organismes.
erkenning van deze instellingen.
```

### constructiv-statutes-cao-2016 p-e396c3d1bcd76f7754f055d7 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
§ 2. Het doel en de omvang van dit mandaat § 2. L'objet et la portée de ce mandat sont
worden uitsluitend vastgelegd volgens de exclusivement définis suivant les modalités et
modaliteiten en voorwaarden bepaald in onderlinge conditions arrêtées de commun accord entre les
overeenstemming tussen de voornoemde organismes précités et le comité de gestion de
instellingen en het beheerscomité van Building your Building your Benefits.
Benefits.
```

### constructiv-statutes-cao-2016 p-eaf5f49bd1f56fee7c7cc262 (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 8. In toepassing van artikel 7 § 1 wordt de Article 8. En application de l'article 7 § 1, la
uitbetaling van de bij artikel 4, § 1, 1° beoogde liquidation des allocations complémentaires de
aanvullende werkloosheidsuitkeringen toevertrouwd chômage visées par l'article 4 § 1, 1° est confiée
aan de voor de betaling van de aux organismes de paiement agréés des allocations
hoofdwerkloosheidsuitkeringen erkende principales de chômage.
uitbetalingsinstellingen.
```

### constructiv-statutes-cao-2016 p-3feef190a339c9627bbaf205 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 9 § 1. In toepassing van artikel 7 § 1 wordt Article 9 § 1. En application de l'article 7 § 1, la
de uitbetaling van de bij artikel 4, § 1, 8° beoogde liquidation de l'avantage visé par l'article 4, § 1, 8°
voordeel toevertrouwd aan de est confiée aux organismes de paiement créés par
uitbetalingsinstellingen die werden opgericht door les organisations signataires de ces conventions.
de partijen die deze overeenkomsten hebben
ondertekend.
```

### constructiv-statutes-cao-2016 p-2c46a72c1524296c596166c7 (context by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 6. Het beheerscomité van Building your Article 6. Le comité de gestion de Building your
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 8/23
Benefits wordt belast met de uitvoering, de Benefits est chargé de la mise en œuvre, de
interpretatie en de toepassing van de in de artikelen l'interprétation et de l'application des conventions
4 en 5 beoogde collectieve arbeidsovereenkomsten. collectives de travail visées aux articles 4 et 5.
```

### constructiv-statutes-cao-2016 p-a099c09077e60a8f8d49db6b (cited by lk-e9f947f6-be8b-4ffa-862c-ca024bb3f6f8)

```text
Artikel 7 § 1. Het Paritair Comité van het Article 7 § 1. La Commission paritaire la
bouwbedrijf kan bij collectieve arbeidsovereenkomst construction peut confier par convention collective
(een deel van) de administratieve organisatie van de travail (une partie de) l'organisation
de taken beoogd onder artikel 4 § 1 en § 2 administrative des missions visées à l'article 4 § 1
toevertrouwen aan instellingen die uitdrukkelijk et § 2 à des organismes expressément désignés à
daartoe aangeduid werden. ceteffet.
```

### constructiv-statutes-cao-2016 p-2604ffbd347a3f34a0b33579 (context by lk-efebddf2-3795-4da6-b062-6448ca7171e1)

```text
§ 6. Het Paritair Comité voor het bouwbedrijf § 6. La Commission paritaire de la construction
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts _30.06.2016 13/23
benoemt eveneens om de drie jaar de twee nomme également tous les trois ans, les deux vice-
ondervoorzitters, die worden voorgesteld door de présidents proposés par le conseil d'administration,
raad van bestuur, de ene vanuit de groep van de l'un émanant du groupe des travailleurs et l'autre
werknemers en de andere vanuit de groep van de émanant du groupe des employeurs.
werkgevers.
Wanneer de voorzitter verhinderd is op een En cas d'empêchement du président pour une
vergadering van de raad van bestuur, neemt één réunion du conseil d'administration, un des vice-
van de ondervoorzitters zijn ambt waar. présidents exerce ses fonctions.
```

### constructiv-statutes-cao-2016 p-9fae18837c3cb3a03d24bbc8 (context by lk-efebddf2-3795-4da6-b062-6448ca7171e1)

```text
Artikel 18 - Samenstelling van de raad van Article 18 - Composition du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-0ea974cb5eb3b2662720c497 (cited by lk-efebddf2-3795-4da6-b062-6448ca7171e1)

```text
§ 1. Constructiv wordt bestuurd door een raad van § 1. Constructiv est administré par un conseil
bestuur die is samengesteld uit veertien d'administration, composé de quatorze
Constructiv _ statuten_ 30.06.2016 Constructiv _ statuts _ 30.06.2016 12/23
bestuurders die door en onder de leden van het administrateurs désignés par et parmi les membres
Paritair Comité voor het bouwbedrijf worden de la Commission paritaire de la construction.
aangeduid.
```

### constructiv-statutes-cao-2016 p-c380c12b5a573c4d7dd541d1 (context by lk-efebddf2-3795-4da6-b062-6448ca7171e1)

```text
§ 2. Deze bestuurders worden voor de helft § 2. Ces administrateurs sont désignés pour moitié
aangeduid op voordracht van de organisaties die de sur proposition des organisations qui représentent
werkgevers vertegenwoordigen en voor de andere les employeurs et pour l'autre moitié, sur
helft op voordracht van de organisaties die de proposition des organisations qui représentent les
werknemers vertegenwoordigen: travailleurs:
1 zeven
0
vertegenwoordigers van de 1 sept représentants des organisations des
0
werkgeversorganisaties, waarvan: employeurs dont:
a) vier aangeduid door de Confederatie Bouw; a) quatre désignés par la Confédération
b) twee aangeduid door Bouwunie; Construction;
c) een aangeduid door FEMA. b) deux désignés par Bouwunie ;
c) un désigné par FEMA.
2 0
zeven vertegenwoordigers van de 2 sept
0
représentants des organisations
werknemersorganisaties, waarvan: syndicales dont:
a) drie aangeduid door ACV~BIE; a) trois désignés par la CSC~BIE;
```

