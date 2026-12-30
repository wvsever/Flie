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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at d223127d71f49dec9b9fe7a89bc318fa5a0bcced"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at d223127d71f49dec9b9fe7a89bc318fa5a0bcced"
 }
]
```

## lk-12652118-1aff-4fa8-9e1b-4f04c856b794

- inputSha256: `9da73376ed8b8ae9d1fc7239ce6238299fc38d2cd46c23fbceacf684282a5f49`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-e1cd8d157d07028de53eb471 (context), collective-agreements-act-1968/p-530ea54b11f6643ccc3e97ba (cited), collective-agreements-act-1968/p-efcec0a5b4db6b97220a8525 (cited), collective-agreements-act-1968/p-38cb683633aaf950490c6a30 (context), collective-agreements-act-1968/p-cdcdc9510a9f15292356821d (cited), collective-agreements-act-1968/p-aba415ca1957992a5d72648b (context), collective-agreements-act-1968/p-030e086aa4f160e3ef49e505 (context), covid-special-powers-royal-decree-37-2020-06-24/p-9344947563e4845dbc5b0c89 (context), covid-special-powers-royal-decree-37-2020-06-24/p-3215b855d22a21086d7a89b0 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-d81f25de40af1b367a7bf2e7 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-96ea894101cc6f78585cbc09 (context), covid-special-powers-royal-decree-37-2020-06-24/p-d41d5a40ee11e97f4dc21353 (context), covid-special-powers-royal-decree-37-2020-06-24/p-31d55f2f1ae876178c014477 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-08c7da353ea7e75e12b7b8b9 (context), covid-special-powers-royal-decree-37-2020-06-24/p-bd2576e4b64364c3f2d6f364 (context), covid-special-powers-royal-decree-37-2020-06-24/p-4506b1271093894f309326b6 (cited), covid-special-powers-royal-decree-37-2020-06-24/p-5c9fdde5ae4d55434640b67c (context), collective-agreements-act-1968/p-eda07039b3a7c3ce65c89b6d (context), collective-agreements-act-1968/p-0ce0a2af631d6b3b043b734b (cited), collective-agreements-act-1968/p-8506a55283c4d0b9a3f7fc13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12652118-1aff-4fa8-9e1b-4f04c856b794","kind":"threshold","title":"Joint committees and subcommittees: quorum of half of each side, or one member per organisation if all organisations agree and the chair so decides; decisions by the representatives only, unanimously among those present (Act of 5 December 1968, arts. 39, 47 and 48)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De paritaire comités en subcomités beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-cdcdc9510a9f15292356821d","quote":"De paritaire comités en subcomités zijn samengesteld uit :\n1. een voorzitter en een ondervoorzitter;\n2. een gelijk aantal vertegenwoordigers van werkgeversorganisaties en van werknemersorganisaties;\n3. twee of meer secretarissen."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-efcec0a5b4db6b97220a8525","quote":"De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn."},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comités en subcomités ook geldig beraadslagen en beslissen, wanneer minstens één gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en één gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-530ea54b11f6643ccc3e97ba","quote":"(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>"},{"id":"e8","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-3215b855d22a21086d7a89b0","quote":"Artikel 47 van dezelfde wet wordt vervangen als volgt :"},{"id":"e9","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-d81f25de40af1b367a7bf2e7","quote":"met uitzondering van artikel 3, dat in werking treedt op de dag waarop dit besluit in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e10","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-31d55f2f1ae876178c014477","quote":"Wijziging(en)\nWet van 24-12-2020 gepubliceerd op 15-01-2021\nGewijzigd artikel :BEVESTIGING"},{"id":"e11","sourceId":"covid-special-powers-royal-decree-37-2020-06-24","passageId":"p-4506b1271093894f309326b6","quote":"Publicatie: 3 juli 2020"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0ce0a2af631d6b3b043b734b","quote":"Inwerkingtreding : 15 juli 1969"}],"actor":{"text":"Joint committees and joint subcommittees, and in the vote only their members who represent employers' organisations and workers' organisations (art. 39, 2).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Deliberate and decide validly only when at least half of the ordinary or substitute members representing the employers and half of the ordinary or substitute members representing the workers are present. Only the representatives of the employers' and workers' organisations have a deciding vote, so not the chair, the vice-chair or the secretaries. Decisions are taken by unanimous vote of the members present.","evidenceIds":["e1","e3","e4","e2"]},"conditions":[{"text":"Substitute members may sit only to replace ordinary members who are prevented from attending (art. 48).","evidenceIds":["e5"]}],"exceptions":[{"text":"Reduced presence: if all organisations agree at the start of the meeting and the chair so decides, it is enough that at least one ordinary or substitute member of each organisation representing the employers and one of each organisation representing the workers is present, whatever the number of members present.","evidenceIds":["e6"]},{"text":"Unanimity does not apply where a special law provides otherwise.","evidenceIds":["e4"]}],"timing":[{"text":"The present art. 47 was inserted by special powers decree no. 37 of 24 June 2020 (art. 3), in force on the day of its publication (art. 4), which the consolidation dates to 3 July 2020. The archived text of the decree gives no end date for art. 3 and notes its confirmation by the Act of 24 December 2020.","evidenceIds":["e7","e8","e9","e10"]}],"quantities":[{"text":"At least half of each side; under the reduced presence at least one member of each organisation.","evidenceIds":["e1","e6"]}],"limitations":["Read from the Justel consolidated text of the Act of 5 December 1968 as updated to 27 January 2023 and from the archived text of special powers decree no. 37. Later amendments of arts. 39, 47 and 48 stay UNKNOWN.","Which special laws set another voting rule was not examined and stays UNKNOWN. The confirming Act of 24 December 2020 was not read; only the note on it in the text of decree no. 37.","Internal procedure of joint bodies. It creates no duty for an individual construction company.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-03","evidenceIds":["e7","e8","e9","e11","e12"],"note":"Art. 47 of the Act of 5 December 1968 in its present wording, with the reduced presence, was inserted by art. 3 of special powers decree no. 37 of 24 June 2020. Under art. 4 of that decree, art. 3 is in force on the day of its publication, 3 July 2020. Arts. 39 and 48 show no amendment marker; the Act itself is in force from 15 July 1969. An earlier wording of art. 47 applied before 3 July 2020."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for art. 47 in the archived texts; the archived Act is updated to 27 January 2023 and later amendments were not checked."},"verifiedOn":"2026-12-30"}}
```

## lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912

- inputSha256: `e2aeaed82e0de0f60c4b3d212c77b28f1f28d397c90a9eb9ce6f92eaef598336`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-6c6820da51515252faf89b69 (context), collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (cited), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (context), collective-agreements-act-1968/p-03e4b22bcc9d54648c854b1d (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (cited), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), national-labour-council-act-1952-05-29/p-cc3306a3303c20a4d31cd4b4 (context), national-labour-council-act-1952-05-29/p-7c9606bc6dd370d46853c2f3 (cited), national-labour-council-act-1952-05-29/p-17a04ae46ea15e2ec0c849ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912","kind":"obligation","title":"A collective agreement in a joint body must be concluded by all organisations represented in it; in the National Labour Council organisations representing at least 90% of the members on each side are enough (Act of 5 December 1968, art. 24; Act of 29 May 1952, art. 5bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-8462a02d0ef836167a2befdd","quote":"3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;"},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad"},{"id":"e4","sourceId":"national-labour-council-act-1952-05-29","passageId":"p-7c9606bc6dd370d46853c2f3","quote":"In afwijking van artikel 24 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kunnen de collectieve arbeidsovereenkomsten in de Nationale Arbeidsraad worden gesloten door de organisaties die vertegenwoordigd zijn door minstens 90 % van de leden die de werkgevers vertegenwoordigen en minstens 90 % van de leden die de werknemers vertegenwoordigen."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-a7c2d9a5af38a3a91bca6f70","quote":"(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>"},{"id":"e6","sourceId":"national-labour-council-act-1952-05-29","passageId":"p-7c9606bc6dd370d46853c2f3","quote":"(1)<W 2009-12-30/01, art. 92, 003; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The employers' and workers' organisations represented in a joint body: the National Labour Council, a joint committee or a joint subcommittee (art. 1, 3).","evidenceIds":["e1","e2"]},"action":{"text":"To conclude a collective agreement in a joint body, all organisations represented in that body must conclude it.","evidenceIds":["e2"]},"exceptions":[{"text":"National Labour Council only: by derogation from art. 24, agreements can be concluded there by the organisations represented by at least 90% of the members who represent the employers and at least 90% of the members who represent the workers (Act of 29 May 1952, art. 5bis, third paragraph). Both percentages must be reached. The derogation does not cover joint committees and subcommittees.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Both the present art. 24 and the derogation apply from 1 January 2010 (Act of 30 December 2009, arts. 95 and 92).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least 90% of the employers' members and at least 90% of the workers' members, in the National Labour Council.","evidenceIds":["e4"]}],"limitations":["Read from the Justel consolidated texts of the Act of 5 December 1968 (updated to 27 January 2023) and of the Act of 29 May 1952. Later amendments stay UNKNOWN. The amending Act of 30 December 2009 itself was not read.","The rule addresses the organisations. For a construction company it only bears on whether a sector agreement of its joint committee was validly concluded; it creates no duty for the company.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e5","e6"],"note":"Both the present art. 24 of the Act of 5 December 1968 and the derogation in art. 5bis, third paragraph, of the Act of 29 May 1952 come from the Act of 30 December 2009 (arts. 95 and 92) and are in force from 1 January 2010, as the consolidations show. The definition of a joint body in art. 1 shows no amendment marker. The Act of 30 December 2009 itself is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived texts, which are updated to 27 January 2023 (Act of 1968) and 31 December 2009 (Act of 1952); later amendments not checked."},"verifiedOn":"2026-12-30"}}
```

## lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa

- inputSha256: `a78af7ff7f36b43a7cdd37893d184e324f081a3ef315ea07584b7d5b1c16290d`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (cited), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4d20067f8bb67720c8fdc5e2 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa","kind":"deadline","title":"Constructiv: the board presents an annual report with the annual accounts to the joint committee for construction within six months after the financial year (statutes, art. 19, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année\nna het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un\ninbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant\nComité voor het bouwbedrijf. la Commission paritaire de la construction."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e7","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-90e1cd85c384c02939c518f5","quote":"Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016"},{"id":"e8","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Presents an annual report, including the annual accounts, to the joint committee for the construction industry.","evidenceIds":["e1"]},"timing":[{"text":"At the latest six months after the end of the financial year.","evidenceIds":["e1"]},{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Six months.","evidenceIds":["e1"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the annual report with the annual accounts (art. 19, § 1, second paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the annual report with the annual accounts (art. 19, § 1, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Art. 5 of the agreement of 30 June 2016: the coordinated statutes, with art. 19, § 1, apply from 1 October 2016 for an indefinite period. The royal decree of 11 August 2017 that makes the agreement generally binding was published on 7 September 2017, less than a year after that start, so under art. 32 of the Act of 5 December 1968 it takes effect from the same date. The agreement of 19 March 2026 names the 2016 agreement as the last change to the statutes before it. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period. The agreement of 19 March 2026 only adds a point to art. 4, § 1, from 1 January 2026 and leaves the quoted parts of the statutes as they are; later amendments not checked.","evidenceIds":["e8"]},"verifiedOn":"2026-12-30"}}
```

## lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4

- inputSha256: `1b1b09582cfae7e5dcd39c6d64f4122c46b60e98b8de02215baeca5ab651f495`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3222154e907f934a806f2c01 (context), employment-contracts-act-1978-recopy-2026-12/p-7143b5e61767c963e7b0c3c5 (cited), employment-contracts-act-1978-recopy-2026-12/p-5cbcce2ebe8773570a1f2e73 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-b6d862c453a7b753697767f4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-dc0f8a05ba6409b5934353ca (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ba46353b7e9cf2eb1867ea4b (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-5a6a002f60a546d68b7a3f2f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-19854c31224edc96bc52e0d4 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35607ed97a34681c92f80867 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-3ed65203b8ed124748fa80a9 (context), welfare-act-1996/p-d69d4f9dff0449e2d535919f (context), welfare-act-1996/p-b5b30a3430e48f925edb56d3 (cited), welfare-act-1996/p-caf16be21a8675f3b111cbbd (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-cf42d347efb6c8188580618f (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ec31323c8b493b9fd0e22edc (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-427e7797bc5dd34934f067cb (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-ceb4a66a16b93fa75ede4fb9 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-10cde32372a6a084adce8bd4 (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-531c1ef1ee8f4850f6b263bd (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-a19ebfe23ec45f46cb65af4c (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-35aba692f88ac19e553d518a (cited), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-559f8f4d42669008ff2823fa (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), judicial-code-part-3-competence-1967/p-2c22664e9163c1cf46185141 (context), judicial-code-part-3-competence-1967/p-0dad1acd886805f39558a1df (cited), judicial-code-part-3-competence-1967/p-35777dbca29824d673aca680 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-d531b7ae57d54a75b5699b67 (context), pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06/p-0b909aeca98d96e0ced10ccd (context), unified-status-act-2013-12-26/p-e82ddfc15d8441bdd1e2682b (context), unified-status-act-2013-12-26/p-4c027d84e4578f15233aa089 (cited), unified-status-act-2013-12-26/p-219387e6aedd60b29deb201c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4","kind":"deadline","title":"Dismissal for urgent reason within three working days of knowledge, reasons notified within three working days by registered letter, bailiff or handing over a writing; protected worker representatives only under a special procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Onder dringende reden wordt verstaan de ernstige tekortkoming die elke professionele samenwerking tussen de werkgever en de werknemer onmiddellijk en definitief onmogelijk maakt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"wanneer het feit ter rechtvaardiging ervan sedert ten minste drie werkdagen bekend is aan de partij die zich hierop beroept."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Alleen de dringende reden waarvan kennis is gegeven binnen drie werkdagen na het ontslag kan worden aangevoerd"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Op straffe van nietigheid, geschiedt de kennisgeving van de dringende reden hetzij bij een ter post aangetekende brief, hetzij bij gerechtsdeurwaardersexploot."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"Deze kennisgeving kan ook geschieden door afgifte van een geschrift aan de andere partij."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-7143b5e61767c963e7b0c3c5","quote":"De partij die een dringende reden inroept, dient hiervan het bewijs te leveren; bovendien moet zij bewijzen dat zij de termijnen voorzien in het derde en vierde lid geëerbiedigd heeft."},{"id":"e7","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"In dat geval genieten de effectieve en plaatsvervangende leden van"},{"id":"e8","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-dc0f8a05ba6409b5934353ca","quote":"de syndicale afvaardiging dezelfde bescherming als de personeelsafge-"},{"id":"e9","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"vakbondsafgevaardigden slechts worden ontslagen om een dringende"},{"id":"e10","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"reden die vooraf door het arbeidsgerecht aangenomen werd of om"},{"id":"e11","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"economische of technische redenen die vooraf door het bevoegd"},{"id":"e12","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ba46353b7e9cf2eb1867ea4b","quote":"paritair orgaan werden erkend."},{"id":"e13","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"§ 6. Voor de regelmatig aangewezen kandidaten begint de in de"},{"id":"e14","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35607ed97a34681c92f80867","quote":"vanaf de postdatum vermeld op het aangetekend schrijven waarvan"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-b5b30a3430e48f925edb56d3","quote":"In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991"},{"id":"e16","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-ec31323c8b493b9fd0e22edc","quote":"1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e17","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-10cde32372a6a084adce8bd4","quote":"overgenomen collectieve arbeidsovereenkomst van 19 november 2015,"},{"id":"e18","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-531c1ef1ee8f4850f6b263bd","quote":"Gegeven te Brussel, 6 november 2016."},{"id":"e19","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-35aba692f88ac19e553d518a","quote":"BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"judicial-code-part-3-competence-1967","passageId":"p-0dad1acd886805f39558a1df","quote":"de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;"},{"id":"e23","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-5a6a002f60a546d68b7a3f2f","quote":"Wanneer in de onderneming een comité voor preventie en bescher-"},{"id":"e24","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"Bij ontslag om dringende redenen wordt de syndicale afvaardiging"},{"id":"e25","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"alsmede de vakorganisatie die de betrokken afgevaardigde heeft"},{"id":"e26","sourceId":"pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06","passageId":"p-cf42d347efb6c8188580618f","quote":"voorgedragen daarvan onmiddellijk in kennis gesteld."},{"id":"e27","sourceId":"unified-status-act-2013-12-26","passageId":"p-4c027d84e4578f15233aa089","quote":"Artikel 64 van dezelfde wet, gewijzigd bij de wet van 18 juli 1985, wordt opgeheven."}],"actor":{"text":"Either party ending the contract without notice for urgent reason (an employer may not use this procedure directly against protected worker representatives, see the exceptions).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Subject to the exceptions below, must dismiss within three working days of knowing the facts and notify the reason within three working days after dismissal, on pain of nullity by registered letter, bailiff's writ or handing over a writing; bears the burden of proof.","evidenceIds":["e2","e3","e4","e5","e6"]},"exceptions":[{"text":"PC 124 union delegates in an undertaking without a committee for prevention and protection at work: the employer may not dismiss a full or substitute delegate of the manual workers directly under art. 35. The delegate may be dismissed only for an urgent reason that the labour court has accepted beforehand, or for economic or technical reasons that the competent joint body has recognised beforehand (art. 27 of the PC 124 agreement of 19 November 2015, 131215/CO/124; Welfare Act of 4 August 1996, art. 52). For a regularly nominated candidate the protection already starts on the postmark date of the registered nomination letter (art. 11, § 6). The agreement was made generally binding by the royal decree of 6 November 2016 (Belgian Official Gazette of 12 December 2016) and has general binding force from its start on 1 January 2016, for an indefinite period.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Staff representatives on the works council or the committee for prevention and protection at work, and candidates for those bodies, fall under the special dismissal rules of the Act of 19 March 1991, with proceedings before the labour court. That Act is not archived; its procedure and time limits must be read before any dismissal of such a worker, also for urgent reason.","evidenceIds":["e22"]},{"text":"PC 124 union delegates in an undertaking with a committee for prevention and protection at work: art. 35 applies as to the time limits, but the union delegation and the union that nominated the delegate must be informed immediately of a dismissal for urgent reason (art. 28, § 3, of the same agreement). A delegate who is also a member of, or candidate for, the works council or the committee falls under the previous exception.","evidenceIds":["e23","e24","e25","e26"]}],"timing":[{"text":"Three working days for both steps; the special procedures for protected worker representatives are not covered by this.","evidenceIds":["e2","e3","e9","e10"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","For Flie: attendance or GPS-free time records may be evidence but Flie must not suggest urgent-reason dismissals.","No executable rule; empty collections do not imply absence.","The quotation e6 supports the burden of proof, including proof that both three-day terms were respected.","REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) covers this record because it concerns dismissal for urgent reason.","The statement that a delegate who also sits on, or stood for, the works council or the committee follows the Act of 19 March 1991 rests on the title of that Act and on references to it, not on its own text. In the archive no later agreement on the PC 124 union delegation than that of 19 November 2015 was found.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e16","e19","e20","e21","e27"],"note":"Latest start among the parts: the exceptions for PC 124 union delegates rest on the agreement of 19 November 2015, in force and generally binding from 1 January 2016. For the general rule this date is later than necessary. The present fourth to eighth paragraphs of art. 35 of the Employment Contracts Act come from the Act of 18 July 1985, art. 7. Justel gives no start date for that amendment and the Act is not archived, but it is older: the Act of 26 December 2013 already treats the Act of 18 July 1985 as having amended the Employment Contracts Act."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-30"}}
```

## lk-7652fffd-a599-469c-b382-fc7e7e444d9c

- inputSha256: `333eaf649b8dbe37918a080063dbbe1b669534253b16d22d25623e742abc0c22`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-8cfaf4d326b64a8ab2249be1 (context), constructiv-statutes-cao-2016/p-ae7f7f5f33cf77491354c470 (cited), constructiv-statutes-cao-2016/p-f35ca299bec949dfb44e811c (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (context), constructiv-statutes-cao-2016/p-4e760f84d31eee6fec111c8f (context), constructiv-statutes-cao-2016/p-8712b4af1e41b5d595271098 (cited), constructiv-statutes-cao-2016/p-fb47622dbaaab64ba3b39fc7 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4d20067f8bb67720c8fdc5e2 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7652fffd-a599-469c-b382-fc7e7e444d9c","kind":"obligation","title":"Constructiv: the board draws up internal rules, approved by unanimous vote (statutes, arts. 19, § 4, and 20, § 6)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ae7f7f5f33cf77491354c470","quote":"§ 4. De raad van bestuur maakt een huishoudelijk § 4. Le conseil d'administration établit un règlement\nreglement op dat goedgekeurd moet worden d'ordre intérieur qui doit être approuvé selon les\nvolgens de regels bepaald in artikel 20 §6. règles fixées à l'article 20 §6."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-ae7f7f5f33cf77491354c470","quote":"Het huishoudelijk reglement beschrijft de Le règlement d'ordre intérieur décrit les\nbevoegdheden van de bestuursorganen van compétences des organes de gestion de\nConstructiv, het dagelijks bestuur door de CEO en Constructiv, la gestion journalière exercée par le\nde directeurs-generaal en de rol en opdrachten van CEO et les directeurs généraux et le rôle et les\nde interne auditor. missions de l'auditeur interne."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-8712b4af1e41b5d595271098","quote":"§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des\nstemmen genomen."},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e7","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e9","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-90e1cd85c384c02939c518f5","quote":"Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016"},{"id":"e10","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Draws up internal rules. They describe the powers of the management bodies, the daily management by the CEO and the directors-general, and the role and tasks of the internal auditor.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The internal rules must be approved under the rules of art. 20, § 6: decisions are taken by unanimous vote.","evidenceIds":["e1","e4"]}],"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e5","e6"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the internal rules (art. 19, § 4).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the internal rules (art. 19, § 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5","e6","e7","e8","e9"],"note":"Art. 5 of the agreement of 30 June 2016: the coordinated statutes, with arts. 19, § 4, and 20, § 6, apply from 1 October 2016 for an indefinite period. The royal decree of 11 August 2017 that makes the agreement generally binding was published on 7 September 2017, less than a year after that start, so under art. 32 of the Act of 5 December 1968 it takes effect from the same date. The agreement of 19 March 2026 names the 2016 agreement as the last change to the statutes before it. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period. The agreement of 19 March 2026 only adds a point to art. 4, § 1, from 1 January 2026 and leaves the quoted parts of the statutes as they are; later amendments not checked.","evidenceIds":["e10"]},"verifiedOn":"2026-12-30"}}
```

## lk-792fda42-011d-4e36-a83b-c628c5f914b9

- inputSha256: `c5aba64c73bbc37bffffcec7a7cc634f2c4c1321f1f34d5fbfe6afb45f87803c`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (cited), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (context), rsz-royal-decree-1969/p-81785aebd5657f284a4458bd (context), rsz-royal-decree-1969/p-a31b80c8576f1c54205383e2 (cited), rsz-royal-decree-1969/p-a4b2e4589ad8434ae82641f6 (context), social-security-act-1969/p-0d03a62e11b84cf0289c75f8 (context), social-security-act-1969/p-58cc8af3febf3c6524c54455 (cited), social-security-act-1969/p-a5d29f41a79dbbed065ad32a (context), rsz-royal-decree-1969/p-7114e1b412f2ed6694d087c6 (context), rsz-royal-decree-1969/p-21e7bfcdf2d20523e76c6b84 (cited), rsz-royal-decree-1969/p-aa21aa065bebf9ec6af92f31 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-792fda42-011d-4e36-a83b-c628c5f914b9","kind":"obligation","title":"Dimona for occasional workers in horticulture, agriculture, funeral undertakings and agency work: start and end time per day (royal decree of 5 November 2002, art. 5bis, § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° het tijdstip van het begin van de prestatie;\n2° het tijdstip van het einde van de prestatie."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"In de zin van dit artikel wordt als gelegenheidsarbeider beschouwd :"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"de handarbeider tewerkgesteld gedurende maximaal [16 100 dagen]16 per kalenderjaar, tenzij de tewerkstelling bestaat uit het aanplanten en onderhouden van parken en tuinen;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"de handarbeider tewerkgesteld aan werken op de eigen gronden van de werkgever of de gebruiker van diensten, gedurende maximaal [16 50 dagen]16 per kalenderjaar;"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"3° wat de handarbeiders betreft die onder het Paritair Comité voor de uitzendarbeid ressorteren"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"bij een gebruiker die onder het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van het aanplanten en onderhouden van parken en tuinen ressorteert en de handarbeider tewerkgesteld aan werken op de eigen gronden van de gebruiker die onder het Paritair Comité voor de landbouw ressorteert, gedurende maximaal [16 50 dagen]16 per kalenderjaar;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-58cc8af3febf3c6524c54455","quote":"Worden in de zin van dit artikel als gelegenheidswerknemers beschouwd : de werknemers die in de sector van de begrafenisondernemingen ter gelegenheid van een overlijden, occasioneel in dienst genomen worden en verbonden zijn door een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk. Het gaat daarbij uitsluitend om de werknemers die :"},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 3. [2 De werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;\n2° ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>"},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-21e7bfcdf2d20523e76c6b84","quote":"(16)<KB 2026-04-14/05, art. 1, 259; Inwerkingtreding : 01-01-2024>"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-a31b80c8576f1c54205383e2","quote":"4° [16 voor de periode van 1 januari 2024 tot en met 31 december 2026"}],"actor":{"text":"An employer under the joint committee for horticulture, for agriculture, for funeral undertakings or for agency work, for the occasional workers whom it employs.","evidenceIds":["e1"]},"action":{"text":"Declares per day, at the same time as the data of art. 4, the time at which the work starts and the time at which it ends.","evidenceIds":["e1"]},"conditions":[{"text":"The worker must be an occasional worker within the meaning of art. 5bis, § 1. That paragraph refers to art. 2/4 of the Act of 27 June 1969 and to arts. 8bis and 31ter, first paragraph, of the royal decree of 28 November 1969.","evidenceIds":["e2"]},{"text":"Art. 8bis covers manual workers. Horticulture: up to 100 days per calendar year, not for laying out and maintaining parks and gardens. Agriculture: work on the own land of the employer or user, up to 50 days per calendar year. Agency workers: with a user in horticulture (up to 100 days, same exclusion) or, on the own land of the user, in agriculture (up to 50 days). Art. 8bis has further rules, among others for mushroom growing and, until 31 December 2026, for animal breeding.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"Art. 2/4 covers workers taken on occasionally by a funeral undertaking on the occasion of a death, with a contract for a fixed term or for clearly defined work, and only for the tasks that the article lists.","evidenceIds":["e8"]}],"exceptions":[{"text":"The King may extend or restrict art. 5bis to occasional workers and their employers in sectors that he specifies, only by a decree deliberated in the Council of Ministers (§ 4).","evidenceIds":["e9"]},{"text":"Agency work with a user in the hotel sector has its own rule in § 3.","evidenceIds":["e10"]}],"timing":[{"text":"Per day, together with the data of art. 4. Art. 5bis applies from 1 July 2007. The joint committee for funeral undertakings, the reference to art. 2/4 and § 4 were added from 1 April 2019.","evidenceIds":["e1","e11","e12"]}],"limitations":["Read from the Justel consolidated text of the royal decree of 5 November 2002 in the archive copy of December 2026. Whether the King used the power of § 4 stays UNKNOWN. The instructions and the technical specifications of the National Social Security Office for Dimona were not read.","Construction (PC 124) is not among the sectors named in the article, so it places no duty on a PC 124 employer for its own construction workers. Never report a Dimona as accepted without the positive confirmation of the institution.","Art. 2/4 names only workers of employers under the joint committee for funeral undertakings. The conditions of art. 8bis are summarised as in the archived consolidation; its full rules on numbers of days and on mushroom growing and animal breeding are not stated here.","Split on 29 December 2026 from lk-1533ed81-cab7-43d6-82eb-049ba1443ba9; this record states only the daily start and end time under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings and agency work).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1533ed81-cab7-43d6-82eb-049ba1443ba9","evidenceIds":["e1"],"note":"Atomic successor: the daily start and end time under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings and agency work)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4","e5","e13","e11","e12"],"note":"Latest start among the parts stated: the maximum of 100 days in horticulture and 50 days in agriculture in art. 8bis of the royal decree of 28 November 1969. The consolidation dates these figures to 1 January 2024; they come from a royal decree of 14 April 2026, which therefore works back and is not archived. The declaration duty itself is older: art. 5bis of the royal decree of 5 November 2002 (Dimona) applies from 1 July 2007, and its present wording, with the funeral undertakings, from 1 April 2019. Before 1 January 2024 the same duty applied with other limits on the number of days."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text of the royal decree, which is updated to 31 March 2022; later amendments not checked. In art. 8bis the special rules for animal breeding run only until 31 December 2026, as the conditions say; the other rules stated here have no end date there.","evidenceIds":["e14"]},"verifiedOn":"2026-12-30"}}
```

## lk-8cff0119-5622-4d09-a410-c9bcf904ebf4

- inputSha256: `b522bb8f38bea9ca02146a100826e00e55afdb5d16f5ddb0292786b5cb8084b1`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-516f81b37479cb85a29547f7 (context), constructiv-statutes-cao-2016/p-4e760f84d31eee6fec111c8f (cited), constructiv-statutes-cao-2016/p-8712b4af1e41b5d595271098 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4d20067f8bb67720c8fdc5e2 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cff0119-5622-4d09-a410-c9bcf904ebf4","kind":"exception","title":"Constructiv: a director may be represented at a board meeting by another director with a written proxy, given to the chair at the start of the meeting at the latest (statutes, art. 20, § 5)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"§ 5. Elke bestuurder mag zich voor een vergadering § 5. Chaque administrateur peut se faire\nvan de raad van bestuur laten vertegenwoordigen représenter par un autre administrateur. A cet effet,\ndoor een andere bestuurder. Daartoe moet een une procuration écrite valable doit être fournie au\ngeldige schriftelijke volmacht bezorgd worden aan"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-4e760f84d31eee6fec111c8f","quote":"de voorzitter van de vergadering ten laatste bij het réunion. Les procurations peuvent être\nbegin van de vergadering. De volmachten mogen communiquées par courrier ou par voie\nper post of elektronisch gegeven worden."},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e7","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-90e1cd85c384c02939c518f5","quote":"Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016"},{"id":"e8","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :"}],"actor":{"text":"A director of Constructiv.","evidenceIds":["e1"]},"action":{"text":"May be represented at a meeting of the board of directors by another director.","evidenceIds":["e1"]},"conditions":[{"text":"A valid written proxy must be given to the chair of the meeting. Proxies may be given by post or electronically.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At the latest at the start of the meeting.","evidenceIds":["e2"]},{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the proxy between directors for a board meeting (art. 20, § 5).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the proxy between directors for a board meeting (art. 20, § 5)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Art. 5 of the agreement of 30 June 2016: the coordinated statutes, with art. 20, § 5, apply from 1 October 2016 for an indefinite period. The royal decree of 11 August 2017 that makes the agreement generally binding was published on 7 September 2017, less than a year after that start, so under art. 32 of the Act of 5 December 1968 it takes effect from the same date. The agreement of 19 March 2026 names the 2016 agreement as the last change to the statutes before it. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period. The agreement of 19 March 2026 only adds a point to art. 4, § 1, from 1 January 2026 and leaves the quoted parts of the statutes as they are; later amendments not checked.","evidenceIds":["e8"]},"verifiedOn":"2026-12-30"}}
```

## lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602

- inputSha256: `80685cd7c530b5d3487665069a84703c0ec970ba8958759904a3fb35345fa572`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ccf5cfddd19b0c4de8197017 (context), employment-contracts-act-1978-recopy-2026-12/p-fbc3230f5e196e8404f9a635 (cited), employment-contracts-act-1978-recopy-2026-12/p-98cdd8696a952bdfa0889d58 (context), employment-contracts-act-1978-recopy-2026-12/p-f116633d9108835c77bee687 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (cited), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602","kind":"obligation","title":"Employer duties towards domestic workers: work clothing, hygiene and comfort, storage, and notifying a minor's guardian at termination","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- de voor de uitvoering van het werk nodige kleding ter beschikking van de dienstbode te stellen;"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden wat betreft de hygiëne en het comfort;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-fbc3230f5e196e8404f9a635","quote":"- aan de dienstbode de middelen ter beschikking te stellen om zijn persoonlijke voorwerpen te bewaren."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9e7c9e430e17720af7781bea","quote":"Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"}],"actor":{"text":"Employer of a domestic worker (dienstbode).","evidenceIds":["e1"]},"action":{"text":"Provides the clothing needed for the work, ensures decent hygiene and comfort, and provides means to store personal belongings.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"On termination of a live-in unemancipated minor's contract, immediately informs the person who normally has custody.","evidenceIds":["e4"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 110 and 118 (title V, domestic workers). Not applicable to construction workers; recorded because assigned.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1978-09-01","evidenceIds":["e5"],"note":"Start date that Justel shows for the Employment Contracts Act of 3 July 1978; it shows no later amendment of the quoted arts. 110 and 118. Art. 118 was art. 119 before a renumbering for which Justel gives no date; the marker does not report a change of wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-30"}}
```

## lk-aba498d3-c549-4a5c-9fc8-56987418936c

- inputSha256: `a40c063552e3353e00692a26fd91320baef7076dbca45977eea4005d8840d2d7`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-4fe161cb23f125011cd3ef8b (context), constructiv-statutes-cao-2016/p-b748051207962f862a5d7edf (cited), constructiv-statutes-cao-2016/p-e570f880d89cfb7acc5468ff (context), constructiv-statutes-cao-2016/p-a7ef5072fb66553f3f0b209e (context), constructiv-statutes-cao-2016/p-07bbb4237d6e59c0e094eba1 (cited), constructiv-statutes-cao-2016/p-316692654d636892dbb41bb8 (context), annual-holidays-laws-1971/p-854a518a695a7dc0d9d63e83 (context), annual-holidays-laws-1971/p-236b7dc551bd03967a8ef356 (cited), annual-holidays-laws-1971/p-117e1743ebdb58517a591beb (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4d20067f8bb67720c8fdc5e2 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aba498d3-c549-4a5c-9fc8-56987418936c","kind":"reference","title":"Constructiv's share in financing statutory holiday pay follows the legal provisions, namely the conditional scheme of art. 65, § 2, of the holiday laws (statutes, arts. 4, § 3, 3°, and 11)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-b748051207962f862a5d7edf","quote":"Artikel 11. De tegemoetkoming van Building your Article 11. L'intervention de Building your Benefits\nBenefits, beoogd bij artikel 4 § 3, 3°, gebeurt telle que visée par l'article 4 § 3, 3° est faite\nconform de wettelijke bepalingen ter zake. conformément aux dispositions légales qui\nl'organisent."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-07bbb4237d6e59c0e094eba1","quote":"3° een deel van het wettelijk vakantiegeld, zoals 3° d'une partie du pécule de vacances légal,\nbepaald in artikel 65, § 2 van het koninklijk comme prévu par l'article 65, § 2, de l'arrêté\nbesluit van 28 juni 1971 houdende aanpassing royal du 28 juin 1971 adaptant et coordonnant\nen coördinatie van de wetsbepalingen les dispositions légales relatives aux vacances\nbetreffende de jaarlijkse vakantie van de"},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking)."},{"id":"e4","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %."},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e6","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e7","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"<W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001>"},{"id":"e8","sourceId":"annual-holidays-laws-1971","passageId":"p-236b7dc551bd03967a8ef356","quote":"<KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>"},{"id":"e9","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-90e1cd85c384c02939c518f5","quote":"Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016"},{"id":"e12","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :"}],"actor":{"text":"Constructiv, for its operation \"Building your Benefits\".","evidenceIds":["e1","e2"]},"action":{"text":"Its contribution to financing a part of the statutory holiday pay, as meant in art. 4, § 3, 3°, of the statutes, is made in accordance with the legal provisions that organise it. The statutes refer to art. 65, § 2, of the laws on annual holidays coordinated on 28 June 1971; they create no separate right to holiday pay.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 65, § 2, is an enabling provision. The King may decide that the 10.27% part of the contribution does not apply to employers who must contribute to the subsistence-security fund for construction workers, when the contribution to that fund is meant for: double holiday pay for the second holiday week, ordinary and double holiday pay for the third and fourth weeks, and ordinary and double holiday pay for the assimilated days other than those for military duties and strike.","evidenceIds":["e3"]},{"text":"Only in that case does the fund pay the institution charged with paying holiday pay to the workers of those employers the amount of the contributions actually collected for that part of 10.27%.","evidenceIds":["e4"]}],"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e5","e6"]},{"text":"Art. 65 has its present structure from 1 January 2001; the note of the consolidation dates the last change of § 2 to 1 January 2003.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"10.27% is the part of the annual contribution that art. 65, § 2, names.","evidenceIds":["e3"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","The statutes call the holiday laws a royal decree of 28 June 1971. That decree coordinated the laws; art. 65 is read in the archived Justel consolidation of the coordinated laws.","Whether the King has used the power of art. 65, § 2, by which decree and from when, stays UNKNOWN. The rate that construction employers now owe also stays UNKNOWN. This record is no proof that the scheme is in operation.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"],"note":"Art. 5 of the agreement of 30 June 2016: the coordinated statutes, with arts. 4, § 3, 3°, and 11, apply from 1 October 2016 for an indefinite period. The royal decree of 11 August 2017 that makes the agreement generally binding was published on 7 September 2017, less than a year after that start, so under art. 32 of the Act of 5 December 1968 it takes effect from the same date. The agreement of 19 March 2026 names the 2016 agreement as the last change to the statutes before it. Art. 65 of the holiday laws, to which the statutes refer, is older: the consolidation dates its present structure to 1 January 2001 and the last change of § 2 to 1 January 2003. The date says nothing about whether the King has used the power in art. 65, § 2. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period. The agreement of 19 March 2026 only adds a point to art. 4, § 1, from 1 January 2026 and leaves the quoted parts of the statutes as they are; later amendments not checked.","evidenceIds":["e12"]},"verifiedOn":"2026-12-30"}}
```

## lk-bdb7ad54-7818-4532-ab1c-34e6171641c1

- inputSha256: `36936d28e0823c7f60f1f82466c08b520114262d89f7abf776c778b9c6a5fddf`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (context), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (cited), constructiv-statutes-cao-2016/p-0840674d6d8bc128d2805534 (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4d20067f8bb67720c8fdc5e2 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdb7ad54-7818-4532-ab1c-34e6171641c1","kind":"definition","title":"Constructiv: the board is competent for general policy, except for acts expressly reserved to the joint committee (statutes, art. 19, § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-0bc241575d9fb22fe64f77c7","quote":"§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour\nalgemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser\nhandelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation\nde verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux\nmet uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents\nvoorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.\nhet Paritair Comité voor het bouwbedrijf."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e7","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-90e1cd85c384c02939c518f5","quote":"Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016"},{"id":"e8","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Is competent for the general policy of Constructiv and may perform all acts necessary or useful to achieve its purpose.","evidenceIds":["e1"]},"exceptions":[{"text":"Not the acts that the law or the statutes expressly reserve to the joint committee for the construction industry.","evidenceIds":["e1"]}],"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Delegation and special powers under other paragraphs of art. 19 are not stated here.","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the powers of the board for general policy (art. 19, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the powers of the board for general policy (art. 19, § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Art. 5 of the agreement of 30 June 2016: the coordinated statutes, with art. 19, § 2, apply from 1 October 2016 for an indefinite period. The royal decree of 11 August 2017 that makes the agreement generally binding was published on 7 September 2017, less than a year after that start, so under art. 32 of the Act of 5 December 1968 it takes effect from the same date. The agreement of 19 March 2026 names the 2016 agreement as the last change to the statutes before it. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period. The agreement of 19 March 2026 only adds a point to art. 4, § 1, from 1 January 2026 and leaves the quoted parts of the statutes as they are; later amendments not checked.","evidenceIds":["e8"]},"verifiedOn":"2026-12-30"}}
```

## lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2

- inputSha256: `f59befeced520b5ad0d913d1f798f9b7bf20e7f654af4df9cb6d82a193b19d61`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-2999446db74927468ba49ef2 (cited), constructiv-statutes-cao-2016/p-a62d7939690b0942b74c087a (cited), constructiv-statutes-cao-2016/p-0bc241575d9fb22fe64f77c7 (context), constructiv-statutes-cao-2016/p-2604ffbd347a3f34a0b33579 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4d20067f8bb67720c8fdc5e2 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2","kind":"obligation","title":"Constructiv: the board carries out the directives of the joint committee for construction and answers to it (statutes, art. 19, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-a62d7939690b0942b74c087a","quote":"§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de\nvan de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission\nbouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de\nactiviteiten tegenover deze laatste. son activité vis-à-vis de cette dernière."},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2999446db74927468ba49ef2","quote":"Artikel19 - Bevoegdheden van de raad van"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail\ntreedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue\ngesloten voor onbepaalde duur. pour une durée indéterminée."},{"id":"e4","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e7","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-90e1cd85c384c02939c518f5","quote":"Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016"},{"id":"e8","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :"}],"actor":{"text":"The board of directors of Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"Is charged with carrying out the directives of the joint committee for the construction industry and is responsible to that committee for its activity.","evidenceIds":["e1"]},"timing":[{"text":"The statutes in this wording apply from 1 October 2016 for an indefinite period (art. 5 of the agreement of 30 June 2016). The royal decree of 11 August 2017 made that agreement generally binding.","evidenceIds":["e3","e4"]}],"limitations":["Read from the deposited bilingual text of the PC 124 collective agreement of 30 June 2016 (134501/CO/124). The Dutch and French columns are interleaved in the quotations.","The archived agreement of 19 March 2026 (199672/CO/124) only adds a point to art. 4, § 1, of the statutes. Other changes to the statutes between 2016 and 2026 were not found in the archive and stay UNKNOWN.","Internal governance of the sector fund Constructiv. It places no duty on a construction company.","The archive index labels this passage as art. 18. In the document itself the paragraph stands under the heading of art. 19 (powers of the board).","Split on 29 December 2026 from lk-6f01be40-3fd2-43b2-96db-1c0e479338fe; this record states only the execution of the directives and the responsibility towards the joint committee (art. 19, § 1, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-6f01be40-3fd2-43b2-96db-1c0e479338fe","evidenceIds":["e1"],"note":"Atomic successor: the execution of the directives and the responsibility towards the joint committee (art. 19, § 1, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Art. 5 of the agreement of 30 June 2016: the coordinated statutes, with art. 19, § 1, apply from 1 October 2016 for an indefinite period. The royal decree of 11 August 2017 that makes the agreement generally binding was published on 7 September 2017, less than a year after that start, so under art. 32 of the Act of 5 December 1968 it takes effect from the same date. The agreement of 19 March 2026 names the 2016 agreement as the last change to the statutes before it. Older statutes may have had the same rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period. The agreement of 19 March 2026 only adds a point to art. 4, § 1, from 1 January 2026 and leaves the quoted parts of the statutes as they are; later amendments not checked.","evidenceIds":["e8"]},"verifiedOn":"2026-12-30"}}
```

## lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f

- inputSha256: `eb6ce72a79d59050f618aa8939f5362037e7d8b2816600dcfbd65963d30754c8`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-ac61e8c9cd0d57003c5f7a6f (context), dimona-royal-decree-2002-recopy-2026-12/p-57812c220f75e7d72eb72edd (cited), dimona-royal-decree-2002-recopy-2026-12/p-9dd12d31cd14815684a030bc (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context), dimona-royal-decree-2002-recopy-2026-12/p-259f507f60119ae7f872150c (cited), dimona-royal-decree-2002-recopy-2026-12/p-c853d16bdc6bb72302deda07 (cited), dimona-royal-decree-2002-recopy-2026-12/p-43466fcadae227899e930923 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (cited), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f","kind":"deadline","title":"Dimona with a declared end time: if the worker works longer than declared, adapt the working-time data within eight hours after the declared end time, or by 08:00 the next day if that end time lies between 20:00 and 24:00 (royal decree of 5 November 2002, art. 9quinquies)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initiële aangifte voorziene einduur volgt."},{"id":"e2","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"§ 2. De werkgever die ressorteert onder het Paritair Comité [3 voor het tuinbouwbedrijf, het paritair comité voor de landbouw, het paritair comité voor de begrafenisondernemingen]3 of onder het paritair comité voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :\n1° het tijdstip van het begin van de prestatie;\n2° het tijdstip van het einde van de prestatie."},{"id":"e3","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"1° ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;"},{"id":"e4","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-c853d16bdc6bb72302deda07","quote":"(6° per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comité van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :\n1° het tijdstip van het begin van de prestaties;\n2° het tijdstip van het einde van de prestaties.)"},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-2ab64161192e2c7cd12e682d","quote":"Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie."},{"id":"e6","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag."},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006>"},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-57812c220f75e7d72eb72edd","quote":"(2)<W 2016-12-01/13, art. 2,4°, 016; Inwerkingtreding : 16-12-2016>"},{"id":"e9","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-259f507f60119ae7f872150c","quote":"(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"An employer who declared, in the immediate declaration at the start of the day, working-time data as meant in art. 5bis, § 2, 2° or § 3, first paragraph, 1°, in art. 6, 6°, 2° or in art. 7/1, second paragraph.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"If the worker is employed for a longer daily period than declared, must adapt the working-time data.","evidenceIds":["e1"]},"conditions":[{"text":"The data concerned are: the end time for occasional workers under art. 5bis, § 2 (horticulture, agriculture, funeral undertakings, agency work); the start and end time under art. 5bis, § 3 (hotel sector, or an agency with a hotel-sector user), so not the day block; the end time for agency workers employed as occasional workers with a user in the hotel sector, agriculture or horticulture (art. 6, 6°, 2°); and the start and end time per day for flexi-job workers with an oral contract for a fixed term (art. 7/1, second paragraph).","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"At the latest within eight hours after the end time in the initial declaration. If that end time lies between 20:00 and 24:00, the employer has until 08:00 on the following calendar day.","evidenceIds":["e1","e6"]},{"text":"Art. 9quinquies applies from 1 July 2006. Its present list of articles applies from 16 December 2016.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Eight hours; 08:00 on the following calendar day for a declared end time between 20:00 and 24:00.","evidenceIds":["e1","e6"]}],"limitations":["Read from the Justel consolidated text of the royal decree of 5 November 2002 in the archive copy of December 2026. The instructions and the technical specifications of the National Social Security Office for Dimona were not read.","The article does not cover a declaration without such daily times, such as an ordinary Dimona for an indefinite period. A PC 124 employer is concerned only if it uses one of the listed declarations, for example for an oral fixed-term flexi-job contract. Whether flexi-jobs are allowed for certain construction work is not stated here.","A shorter working day than declared falls under another article. Never report a Dimona as accepted without the positive confirmation of the institution.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e9","e7","e8"],"note":"Latest start among the parts stated: funeral undertakings were added to art. 5bis, § 2, of the royal decree of 5 November 2002 (Dimona) from 1 April 2019, and art. 9quinquies refers to that paragraph. Art. 9quinquies itself applies from 1 July 2006 and has its present list of articles from 16 December 2016, so for the other employers the same time limit applied before 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text of the royal decree, which is updated to 31 March 2022; later amendments not checked."},"verifiedOn":"2026-12-30"}}
```

## lk-d98dd94e-8c3a-4991-8b73-efc786f4b246

- inputSha256: `5e9f2b2dfb2a8b1b12939ce705e289737e72952bb1f018e3c6c12f5be42b53a1`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-02ca93620cf2779e2b96af10 (cited), employment-contracts-act-1978-recopy-2026-12/p-ddef546489c35b2981201c79 (cited), employment-contracts-act-1978-recopy-2026-12/p-075cb4672259be3068d42fa1 (cited), employment-contracts-act-1978-recopy-2026-12/p-e86ae8c3d771a853ee8f9aca (context), employment-contracts-act-1978-recopy-2026-12/p-037c62ae90534de70fcbb520 (context), employment-contracts-act-1978-recopy-2026-12/p-9e7c9e430e17720af7781bea (context), employment-contracts-act-1978-recopy-2026-12/p-f3d72cf7751f3ec3490241cc (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d98dd94e-8c3a-4991-8b73-efc786f4b246","kind":"obligation","title":"Homework contract in writing per worker by the start of work, with mandatory particulars; employer supplies tools where needed unless otherwise agreed and pays as agreed","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ddef546489c35b2981201c79","quote":"De overeenkomst voor tewerkstelling van huisarbeiders moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ddef546489c35b2981201c79","quote":"7° de overeengekomen arbeidsregeling en/of werkrooster en/of het overeengekomen minimale volume van de prestaties;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ddef546489c35b2981201c79","quote":"4° de vergoeding van de kosten die verbonden zijn aan de huisarbeid;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-075cb4672259be3068d42fa1","quote":"kan de huisarbeider op elk ogenblik aan de arbeidsovereenkomst een einde stellen zonder naleving van een opzeggingstermijn of -vergoeding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-02ca93620cf2779e2b96af10","quote":"1° zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-02ca93620cf2779e2b96af10","quote":"2° het loon te betalen op de overeengekomen wijze, tijd en plaats."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f3d72cf7751f3ec3490241cc","quote":"<W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>"}],"actor":{"text":"Employer of a homeworker.","evidenceIds":["e1"]},"action":{"text":"Records the homework contract in writing for each worker by the time work starts, with the statutory particulars, and provides, where circumstances require and unless otherwise agreed, the help, tools and materials needed and pays the wage as agreed.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Particulars include identity of the parties, wage or calculation method, reimbursement of homework costs, chosen workplace(s), work description, working arrangement or schedule or minimum volume, and the joint committee.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Without a compliant written contract (other than the cost item), the homeworker may end the contract at any time without notice or indemnity.","evidenceIds":["e4"]},{"text":"Arts. 119.3 to 119.12 do not apply to workers under the National Labour Council collective agreement on telework, nor to workers outside the Act of 5 December 1968 whom the King has placed under a special telework regime (art. 119.1 § 2).","evidenceIds":["e7","e8"]}],"timing":[{"text":"Written at the latest when the worker starts.","evidenceIds":["e1"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 119.3, 119.4 and 119.5 (in force 1997). The King may amend the particulars on proposal of the joint body.","LR5 improvement 2026-12-25: the telework exclusion and the reservation \"unless otherwise agreed\" added.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-28","evidenceIds":["e9"],"note":"Latest start among the quoted parts: the telework exclusion in art. 119.1, § 2, of the Employment Contracts Act, in force on 28 July 2006. According to Justel art. 119.3 (tools and wage) applies since 1 March 1997 and arts. 119.4 and 119.5 (written contract and its absence) since 24 December 1997, so the main rule applied before this date without that exclusion."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-30"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### collective-agreements-act-1968 p-e1cd8d157d07028de53eb471 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 46. De Koning bepaalt de toekenningsvoorwaarden en het bedrag van de vergoedingen die worden toegekend aan de voorzitters, ondervoorzitters, leden en secretarissen van de paritaire comités en subcomités.
AFDELING III. _ WERKING.
```

### collective-agreements-act-1968 p-530ea54b11f6643ccc3e97ba (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 47.[1 § 1. De paritaire comités en subcomités beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comités en subcomités ook geldig beraadslagen en beslissen, wanneer minstens één gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en één gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
§ 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald.]1
----------
(1)<KB 37 2020-06-24/10, art. 3, 030; Inwerkingtreding : 03-07-2020>
```

### collective-agreements-act-1968 p-efcec0a5b4db6b97220a8525 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 48. De plaatsvervangende leden kunnen alleen zitting hebben ter vervanging van de gewone leden, die verhinderd zijn.
```

### collective-agreements-act-1968 p-38cb683633aaf950490c6a30 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 38. De paritaire comités en subcomités hebben als opdracht :
1. collectieve arbeidsovereenkomsten door de vertegenwoordigde organisaties tot stand te doen komen;
2. geschillen tussen werkgevers en werknemers te voorkomen of bij te leggen;
3. de Regering, de Nationale Arbeidsraad, de Centrale Raad voor het bedrijfsleven of de bedrijfsraden, op hun verzoek of op eigen initiatief, te adviseren over aangelegenheden die tot hun bevoegdheid behoren;
4. elke andere taak te vervullen die hun door of krachtens de wet is toevertrouwd.
Wanneer door of krachtens een wet een bepaalde taak aan de paritaire comités is opgedragen, wordt deze door de Nationale Arbeidsraad vervuld, wanneer geen paritair comité is opgericht of het opgerichte paritair comité niet werkt.
AFDELING II. _ SAMENSTELLING.
```

### collective-agreements-act-1968 p-cdcdc9510a9f15292356821d (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 39. De paritaire comités en subcomités zijn samengesteld uit :
1. een voorzitter en een ondervoorzitter;
2. een gelijk aantal vertegenwoordigers van werkgeversorganisaties en van werknemersorganisaties;
3. twee of meer secretarissen.
```

### collective-agreements-act-1968 p-aba415ca1957992a5d72648b (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 40. De Koning benoemt de voorzitters en ondervoorzitters onder de personen die bevoegd zijn in sociale aangelegenheden en onafhankelijk staan tegenover de belangen waarmee het paritair comité of subcomité te maken heeft.
De functie van voorzitter en ondervoorzitter is onverenigbaar met de uitoefening van een mandaat van lid van een der Wetgevende Kamers.
De ondervoorzitter vervangt de voorzitter bij diens verhindering. Is de ondervoorzitter verhinderd, dan wordt hij vervangen door een ambtenaar die door de Minister is aangewezen.
In de uitoefening van hun opdracht staan de voorzitter en de ondervoorzitter onder het gezag van de Minister.
```

### collective-agreements-act-1968 p-030e086aa4f160e3ef49e505 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 49. De Koning bepaalt de werkwijze van de paritaire comités en subcomités.
De Minister houdt toezicht op de werking van de paritaire comités en subcomités.
```

### covid-special-powers-royal-decree-37-2020-06-24 p-9344947563e4845dbc5b0c89 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 2. Artikel 18 van dezelfde wet wordt vervangen als volgt :
" § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging. "
```

### covid-special-powers-royal-decree-37-2020-06-24 p-3215b855d22a21086d7a89b0 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 3. Artikel 47 van dezelfde wet wordt vervangen als volgt :
" § 1. De paritaire comités en subcomités beraadslagen en beslissen alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Mits akkoord van alle organisaties bij de aanvang van de vergadering en op basis van een beslissing van de voorzitter kunnen de leden van de paritaire comités en subcomités ook geldig beraadslagen en beslissen, wanneer minstens één gewoon of plaatsvervangend lid van elke organisatie die de werkgevers vertegenwoordigt en één gewoon of plaatsvervangend lid van elke organisatie die de werknemers vertegenwoordigt, aanwezig is, ongeacht het aantal aanwezige gewone of plaatsvervangende leden.
§ 2. Alleen de bij artikel 39, 2, bedoelde leden hebben een beslissende stem.
De beslissingen worden genomen bij eenparigheid van stemmen van de aanwezige leden, tenzij een bijzondere wet het anders bepaald. "
```

### covid-special-powers-royal-decree-37-2020-06-24 p-d81f25de40af1b367a7bf2e7 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 4. Dit hoofdstuk heeft uitwerking met ingang van 1 maart 2020, met uitzondering van artikel 3, dat in werking treedt op de dag waarop dit besluit in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK 2. - Sociale en fiscale Maribel
```

### covid-special-powers-royal-decree-37-2020-06-24 p-96ea894101cc6f78585cbc09 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Art. 5. Voor de toepassing van dit besluit wordt met Fonds sociale Maribel bedoeld, de fondsen opgericht met toepassing van artikel 35, § 5, C, 1° en 2°, a) van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid.
```

### covid-special-powers-royal-decree-37-2020-06-24 p-d41d5a40ee11e97f4dc21353 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 27 maart 2020 die machtiging verleent aan de Koning om maatregelen te nemen in de strijd tegen de verspreiding van het coronavirus COVID-19 (II), de artikelen 2 en 5, §§ 1 en 2;
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 30, § 2, eerste lid, 30ter, § 1/1, eerste lid en 30sexies, § 2, eerste lid;
Gelet op de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid;
Gelet op de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, artikel 4, § 1, genummerd bij de wet van 7 april 1999 en gewijzigd bij de wet van 28 februari 2014;
Gelet op het Sociaal Strafwetboek;
Gelet op titel 4 betreffende de maatregelen in verband met het gezondheidstoezicht op de werknemers van boek I van de codex over het welzijn op het werk, gewijzigd bij de wet van 5 mei 2019 en het koninklijk besluit van 14 mei 2019;
Gelet op het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 26 mei 2020;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 29 mei 2020;
Gelet op het artikel 8 van de wet van 15 december 2013 houdende diverse bepalingen inzake administratieve vereenvoudiging, is dit besluit vrijgesteld van een regelgevingsimpactanalyse;
Gelet op het advies nr. 67.527/1 van de Raad van State, gegeven op 9 juni 2020 en op het advies nr. 67.610/1 van de Raad van State, gegeven op 19 juni 2020, met toepassing van artikel 4, derde lid, van de wet van 27 maart 2020 die machtiging verleent aan de Koning om maatregelen te nemen in de strijd tegen de verspreiding van het coronavirus COVID-19 (I);
Op de voordracht van de Minister van Justitie, de Minister van Veiligheid en Binnenlandse Zaken, de Minister van Sociale Zaken, de Minister van Werk, de Minister van Zelfstandigen en de Minister belast met de Bestrijding van sociale fraude, en op het Advies van Onze in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### covid-special-powers-royal-decree-37-2020-06-24 p-31d55f2f1ae876178c014477 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Wijziging(en)
Wet van 24-12-2020 gepubliceerd op 15-01-2021
Gewijzigd artikel :BEVESTIGING
```

### covid-special-powers-royal-decree-37-2020-06-24 p-08c7da353ea7e75e12b7b8b9 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het ontwerpbesluit dat wij de eer hebben voor te leggen ter ondertekening aan Uwe Majesteit beoogt :
-de mogelijkheid te openen om collectieve arbeidsovereenkomsten, zowel deze die in een paritair orgaan als deze die op ondernemingsvlak worden gesloten, te kunnen laten ondertekenen via een gekwalificeerde elektronische handtekening zoals hieronder uitgelegd. Deze mogelijkheid geldt ook voor andere akten zoals de opzeggingen van en de toetredingen tot een overeenkomst.
Gelet op het beoogde opzet van dit ontwerpbesluit, met name het creëren van de mogelijkheid om collectieve arbeidsovereenkomsten op een elektronische wijze af te sluiten, impliceert dit eveneens dat de vergaderingen van paritaire organen ook elektronisch zouden kunnen verlopen.
De mogelijkheid van het elektronisch vergaderen van paritaire organen zal mogelijk gemaakt worden via een (aparte) wijziging van het gewoon koninklijk uitvoeringsbesluit van 6 november 1969 tot vaststelling van de algemene regels voor de werking van de paritaire comités en paritaire subcomités.
Deze aanpassingen zijn bedoeld om te voorzien in het gebod van sociale afstand dat de autoriteiten hebben opgelegd sinds de verspreiding van de infecties die verband houden met COVID-19.
Deze maatregelen maken het voorwerp uit van hoofdstuk 1.
- ervoor te zorgen dat de tewerkstelling binnen de non-profitsectoren die gefinancierd wordt via de sociale en fiscale Maribel niet in het gevaar komt door de tijdelijke vermindering aan bijdrages die de COVID-19-epidemie met zich meebrengt.
Deze maatregelen maken het voorwerp uit van hoofdstuk 2.
- nadere modaliteiten vast te leggen wat betreft de schorsing van de uitvoering van de arbeidsovereenkomst wegens tijdelijke overmacht als gevolg van de COVID-19-epidemie.
Als gevolg van de uitbraak van het coronavirus COVID-19 is het voor heel wat werkgevers en werknemers momenteel onmogelijk om de verbintenissen die voortvloeien uit de arbeidsovereenkomst na te leven.
Zo bv. zijn er bedrijven die hun activiteiten dienen te staken omdat zij de regels van social distancing niet kunnen garanderen. Daarnaast worden heel wat bedrijven ook geconfronteerd met een gebrek aan werk als rechtstreeks gevolg van de coronacrisis. Werknemers die tot een risicogroep behoren (bv. personen met een auto-immuunziekte) of die in contact zijn geweest met een besmette persoon, dienen dan weer verplicht in quarantaine te gaan en kunnen zich niet naar het werk begeven, ook als zij voor het overige arbeidsgeschikt zijn.
In de bovenvermelde situaties wordt de uitvoering van de arbeidsovereenkomst geschorst omwille van tijdelijke overmacht, zoals bedoeld in artikel 26 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Door de bijzondere aard van de huidige situatie en het groot aantal werknemers dat momenteel tijdelijk werkloos is (meer dan 1 miljoen personen) evenals het stilzwijgen van de voornoemde wet is het nodig om nadere regels met betrekking tot de toepassing van deze algemene schorsingsgrond te nemen.
De focus dient daarbij te liggen op de bescherming van de werknemers en op het maximale behoud van de tewerkstelling, zodat na het einde van de epidemie zo veel mogelijk werknemers terug hun normale job kunnen opnemen.
Deze nadere modaliteiten maken het voorwerp uit van de hoofdstukken 3 en 4.
- de uitvoering van het periodiek gezondheidstoezicht op de werknemers aan te passen tijdens de periode dat de dringende maatregelen om de verspreiding van het coronavirus te beperken van toepassing zijn opdat de veiligheid en de gezondheid van de medewerkers van de interne en de externe diensten voor preventie en bescherming op het werk die instaan voor de uitvoering van het gezondheidstoezicht en van de werknemers die dit gezondheidstoezicht moeten ondergaan, maximaal gewaarborgd wordt.
Deze aanpassing maakt het voorwerp uit van de hoofdstuk 5.
```

### covid-special-powers-royal-decree-37-2020-06-24 p-bd2576e4b64364c3f2d6f364 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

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
Dossiernummer : 2020062410
Naar boven
Naar boven
```

### covid-special-powers-royal-decree-37-2020-06-24 p-4506b1271093894f309326b6 (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Titel
2020041992
24 JUNI 2020. - Bijzondere-machtenbesluit nr. 37 tot uitvoering van artikelen 2 en 5 van de wet van 27 maart 2020 die machtiging verleent aan de Koning om maatregelen te nemen in de strijd tegen de verspreiding van het coronavirus COVID-19 (II) tot ondersteuning van de werknemers (NOTA : bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2020-12-24/20, art. 26)
Bron: Justitie - Binnenlandse Zaken - Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 3 juli 2020
Nummer: 2020041992
bladzijde: 49515
Dossiernummer: 2020-06-24/10
Inwerkingtreding :
1 maart 2020 (Art.1) (Art.12) (Art.2)
3 juli 2020 (Art.14) (Art.14-Art.17) (Art.17) (Art.3) (Art.5-Art.9)
13 juli 2020 (Art.10-Art.11)
Deze tekst heeft de volgende teksten gewijzigd:
1968120503 2010A09589
5 uitvoeringbesluiten
```

### covid-special-powers-royal-decree-37-2020-06-24 p-5c9fdde5ae4d55434640b67c (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Inhoudstafel
HOOFDSTUK 1. - Wijziging van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités
```

### collective-agreements-act-1968 p-eda07039b3a7c3ce65c89b6d (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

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

### collective-agreements-act-1968 p-0ce0a2af631d6b3b043b734b (cited by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Titel
1968120503
5 DECEMBER 1968. - Wet betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. (NOTA : Raadpleging van vroegere versies vanaf 20-10-1984 en tekstbijwerking tot 27-01-2023)
Publicatie: 15 januari 1969
Nummer: 1968120503
bladzijde: 267
Dossiernummer: 1968-12-05/01
Inwerkingtreding : 15 juli 1969
Erratum :Publicatie van 4 maart 1969, nummer 1968120509, ERRATUM
33 gearchiveerde versies
7896 uitvoeringbesluiten
```

### collective-agreements-act-1968 p-8506a55283c4d0b9a3f7fc13 (context by lk-12652118-1aff-4fa8-9e1b-4f04c856b794)

```text
Inhoudstafel
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-6c6820da51515252faf89b69 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Tekst
HOOFDSTUK I. _ INLEIDENDE BEPALINGEN.
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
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

### national-labour-council-act-1952-05-29 p-cc3306a3303c20a4d31cd4b4 (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 5. De werkende en plaatsvervangende leden worden voor vier jaar benoemd, (...) <W 27-7-1979, art. 2>
Hun mandaten zijn hernieuwbaar.
```

### national-labour-council-act-1952-05-29 p-7c9606bc6dd370d46853c2f3 (cited by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 5bis.<W 5-12-1968, art.64> Wanneer de Nationale Arbeidsraad bijeenkomt met het oog op het sluiten van een collectieve arbeidsovereenkomst beraadslaagt en beslist hij alleen dan geldig, wanneer ten minste de helft van de gewone of plaatsvervangende leden die de werkgevers vertegenwoordigen, en de helft van de gewone of plaatsvervangende leden die de werknemers vertegenwoordigen, aanwezig zijn.
Alleen de werkgevers- en werknemersvertegenwoordigers hebben een beslissende stem.
[1 In afwijking van artikel 24 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kunnen de collectieve arbeidsovereenkomsten in de Nationale Arbeidsraad worden gesloten door de organisaties die vertegenwoordigd zijn door minstens 90 % van de leden die de werkgevers vertegenwoordigen en minstens 90 % van de leden die de werknemers vertegenwoordigen.]1
----------
(1)<W 2009-12-30/01, art. 92, 003; Inwerkingtreding : 01-01-2010>
```

### national-labour-council-act-1952-05-29 p-17a04ae46ea15e2ec0c849ad (context by lk-46be29fb-7c0d-4b2d-90c6-2ec66fd7f912)

```text
Art. 6. De Raad maakt zijn huishoudelijk reglement op; het wordt aan de Koning ter goedkeuring voorgelegd. Het kan bepalen dat in de Raad beperkte commissies worden opgericht, bestaande uit een gelijk aantal leden die de werkgevers en leden die de werknemers vertegenwoordigen.
Het reglement bepaalt eveneens de wijze van aanstelling en de werkwijze van een uitvoerend dagelijks bestuur, dat inzonderheid tot opdracht heeft :
1° de agenda van de vergaderingen van de Raad vast te stellen;
2° te zorgen voor het overmaken van de voorstellen, resoluties of adviezen aangenomen door de Raad;
3° de jaarlijkse begrotingsvoorstellen voor te bereiden.
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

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

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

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

### constructiv-statutes-cao-2016 p-0bc241575d9fb22fe64f77c7 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour
algemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser
handelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation
de verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux
met uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents
voorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-2604ffbd347a3f34a0b33579 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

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

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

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

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2017/200915] [2017/200915]
11 AOUT 2017. — Arrêté royal rendant obligatoire la convention 11 AUGUSTUS 2017. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 30 juin 2016, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, relative à la modification 30 juni 2016, gesloten in het Paritair Comité voor het bouwbedrijf,
et la coordination des statuts du ″Fonds de sécurité d’existence des betreffende de wijziging en de coördinatie van de statuten van het
ouvriers de la construction - fbz-fse Constructiv″ dans le cadre de ″Fonds voor bestaanszekerheid van de werklieden uit het bouw-
l’intégration des fonds sectoriels (1) bedrijf - fbz-fse Constructiv″ in het kader van de integratie van de
sectorfondsen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4d20067f8bb67720c8fdc5e2 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-6122ac2a-a4a8-4108-90bb-ef9676b894aa, lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4, lk-aba498d3-c549-4a5c-9fc8-56987418936c, lk-bdb7ad54-7818-4532-ab1c-34e6171641c1, lk-cc394f82-53e2-4cc4-937e-ff34a48fb6a2)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-12-18&lg_txt=n&numac_search=2026202652 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 18 december 2026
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

### employment-contracts-act-1978-recopy-2026-12 p-3222154e907f934a806f2c01 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4; excerpt; retrieve the complete passage with source.passages)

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

### employment-contracts-act-1978-recopy-2026-12 p-7143b5e61767c963e7b0c3c5 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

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

### employment-contracts-act-1978-recopy-2026-12 p-5cbcce2ebe8773570a1f2e73 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 36. Nietig zijn de bedingen waarbij wordt bepaald dat het huwelijk, het moederschap en het bereiken van de wettelijke of conventionele pensioengerechtigde leeftijd een einde maken aan de overeenkomst.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-b6d862c453a7b753697767f4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 26. Tijdens de duur van zijn mandaat geniet de effectieve en Art. 26. Pendant la durée de son mandat, le délégué syndical effectif
plaatsvervangende syndicale afgevaardigde de bescherming tegen et suppléant bénéficie de la protection contre le licenciement prévue par
ontslag bepaald in artikel 27 of 28. Zijn tewerkstelling op een les articles 27 ou 28. Son affectation à un poste ou un lieu de travail
welbepaalde post of werkpunt wordt geregeld door overleg tussen het déterminé fait l’objet d’un contact entre le chef d’entreprise et la
ondernemingshoofd en de syndicale afvaardiging. délégation syndicale.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-dc0f8a05ba6409b5934353ca (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 27. Procedure wanneer geen comité voor preventie en bescher- Art. 27. Procédure lorsqu’aucun comité pour la prévention et la
ming op het werk wordt opgericht in de onderneming protection au travail n’a été institué dans l’entreprise
Overeenkomstig artikel 52 van de wet van 4 augustus 1996 betref- Conformément à l’article 52 de la loi du 4 août 1996 relative au
fende het welzijn van de werknemers bij de uitvoering van hun werk, bien-être des travailleurs lors de l’exécution de leur travail, la
is de syndicale afvaardiging ermee belast de opdrachten van het comité délégation syndicale est chargée de l’exercice des missions du comité
voor preventie en bescherming op het werk uit te oefenen wanneer in pour la prévention et la protection au travail lorsqu’aucun comité n’est
de onderneming geen comité is opgericht. institué dans l’entreprise.
In dat geval genieten de effectieve en plaatsvervangende leden van Dans cette situation, les membres effectifs et suppléants de la
de syndicale afvaardiging dezelfde bescherming als de personeelsafge- délégation syndicale bénéficient de la même protection contre le
vaardigden in de comités voor preventie en bescherming op het werk, licenciement que les délégués du personnel des comités pour la
zoals die wordt bepaald in de wet van 19 maart 1991 houdende prévention et la protection au travail, telle que prévue par la loi du
bijzondere ontslagregeling voor de personeelsafgevaardigden in de 19 mars 1991 portant un régime de licenciement particulier pour les
ondernemingsraden en in de comités voor veiligheid, gezondheid en délégués du personnel aux conseils d’entreprise et aux comités de
verfraaiing van de werkplaatsen en haar uitvoeringsbesluiten. sécurité, d’hygiène et d’embellissement des lieux de travail et de ses
arrêtés d’exécution.
Deze bescherming vangt aan op het tijdstip bedoeld in artikel 11, § 6 Cette protection débute au moment visé à l’article 11, § 6 et prend fin,
en loopt af overeenkomstig artikel 5, § 8 terzelfdertijd als het mandaat conformément à l’article 5, § 8, en même temps que le mandat du
van de vakbondsafgevaardigde, onverminderd de andersluidende délégué syndical, sous réserve des dispositions contraires de la
bepalingen in deze overeenkomst die tot gevolg hebben dat de présente convention qui ont pour effet de prolonger la protection
bescherming wordt verlengd na afloop van het mandaat. au-delà de l’échéance du mandat.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ba46353b7e9cf2eb1867ea4b (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Tijdens de hierboven bedoelde beschermingsperiode kunnen de Pendant la période de protection visée ci-avant, les délégués
vakbondsafgevaardigden slechts worden ontslagen om een dringende syndicaux ne peuvent être licenciés que pour un motif grave préala-
reden die vooraf door het arbeidsgerecht aangenomen werd of om blement reconnu par la juridiction du travail ou pour des raisons
economische of technische redenen die vooraf door het bevoegd d’ordre économique ou technique préalablement reconnues par l’organe
paritair orgaan werden erkend. paritaire compétent.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-5a6a002f60a546d68b7a3f2f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 28. § 1. Procedure wanneer een comité voor preventie en Art. 28. § 1er. Procédure lorsqu’un comité pour la prévention et la
bescherming op het werk is opgericht protection au travail est institué
Wanneer in de onderneming een comité voor preventie en bescher- Lorsqu’un comité pour la prévention et la protection au travail est
ming op het werk is opgericht, genieten de effectieve en plaatsvervan- institué dans l’entreprise, les membres effectifs et suppléants de la
gende leden van de syndicale afvaardiging de volgende bescherming délégation syndicale bénéficient de la protection contre le licenciement
tegen ontslag. suivante.
De werkgever die voorneemt een syndicale afgevaardigde te ont- L’employeur qui envisage de licencier un délégué syndical, pour
slaan om gelijk welke reden met uitzondering van dringende redenen, quel que motif que ce soit sauf pour motifs graves, en informe
verwittigt voorafgaandelijk de syndicale afvaardiging en de vakorga- préalablement la délégation syndicale ainsi que l’organisation syndi-
nisatie die de afgevaardigde als kandidaat heeft voorgedragen. Deze cale qui a présenté la candidature de ce délégué. Cette information se
verwittiging geschiedt per aangetekend schrijven dat uitwerking heeft fait par lettre recommandée sortant ses effets le troisième jour ouvrable
op de derde werkdag volgend op de datum van de verzending. suivant la date de son expédition.
De betrokken vakorganisatie beschikt over een termijn van zeven L’organisation syndicale intéressée dispose d’un délai de sept jours
werkdagen om mee te delen dat zij de geldigheid van de voorgenomen ouvrables pour notifier son refus d’admettre la validité du licenciement
afdanking weigert te aanvaarden. Deze mededeling geschiedt per envisagé. Cette notification se fait par lettre recommandée; la période
aangetekend schrijven. De periode van zeven werkdagen neemt een de sept jours ouvrables débute le jour où la lettre envoyée par
aanvang op de dag waarop het door de werkgever verzonden schrijven l’employeur sort ses effets.
uitwerking heeft.
Het uitblijven van reactie van de vakorganisatie moet beschouwd L’absence de réaction de l’organisation syndicale est à considérer
worden als een aanvaarding van de geldigheid van de voorgenomen comme une acceptation de la validité du licenciement envisagé.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-19854c31224edc96bc52e0d4 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 5. De kandidaturen welke worden ingediend zonder de in dit § 5. Les présentations faites sans observer la procédure prévue par le
artikel voorgeschreven regels in acht te nemen, zijn ongeldig en geven présent article ne sont pas valables et ne procurent pas la protection
geen aanleiding tot de in de artikelen 26 tot en met 28 bepaalde contre le licenciement définie aux articles 26 à 28.
bescherming tegen ontslag.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35607ed97a34681c92f80867 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 6. Voor de regelmatig aangewezen kandidaten begint de in de § 6. Pour les candidats régulièrement désignés, la protection contre le
artikelen 26 tot en met 28 bepaalde bescherming tegen ontslag te lopen licenciement prévue par les articles 26 à 28 sort ses effets à partir de la
vanaf de postdatum vermeld op het aangetekend schrijven waarvan date postale de la lettre recommandée dont mention au § 1er, 2e alinéa.
sprake in § 1, 2de lid.
Wat de betwiste kandidaturen betreft, blijft de bescherming tegen Pour les candidatures faisant l’objet d’une contestation, la protection
ontslag van kracht gedurende de hele verzoeningsprocedure, zoals contre le licenciement est maintenue pendant toute la durée de la
bepaald in § 7. procédure de conciliation telle que décrite au § 7.
Deze bescherming tegen ontslag eindigt vanaf het ogenblik dat de La protection contre le licenciement cesse à partir du moment où la
verzoeningsprocedure leidt tot het intrekken van de betwiste kandida- procédure de conciliation aboutit au retrait de la candidature en litige.
tuur.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-3ed65203b8ed124748fa80a9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 7. Zo de moeilijkheden waarvan sprake in de voorafgaande § 7. Si les difficultés auxquelles il est fait état dans les paragraphes
paragrafen, niet op het gewestelijk vlak kunnen worden opgelost précédents ne peuvent être résolues sur le plan régional dans le mois
binnen de daarvoor bepaalde maand, wordt de kwestie ter kennis prévu à cet effet, le problème est porté à la connaissance du président
gebracht van de voorzitter van het paritair comité op initiatief van de de la commission paritaire à l’initiative de la partie la plus diligente.
meest gerede partij.
De voorzitter treft alle nuttig geachte maatregelen, inclusief de Le président prend toutes mesures jugées utiles, y compris la
eventuele samenroeping van een beperkt paritair comité, waarvan de convocation éventuelle d’une commission paritaire restreinte dont la
samenstelling telkens aan de partijen wordt overgelaten, zodat binnen composition est chaque fois laissée aux soins des parties, de façon à ce
de volgende maand uitspraak kan worden gedaan. qu’il soit statué dans le mois qui suit.
```

### welfare-act-1996 p-d69d4f9dff0449e2d535919f (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 51bis.[1 De berekening van het gemiddeld aantal gewoonlijk tewerkgestelde werknemers, bedoeld in de artikelen 49, 50 en 51, wordt uitgevoerd op basis van een door de Koning vastgestelde referentieperiode; in geval van overgang van onderneming krachtens overeenkomst, in de zin van afdeling 6 van dit hoofdstuk of in geval van overdracht onder gerechtelijk gezag, in de zin van afdeling 7 van dit hoofdstuk, tijdens deze referentieperiode, wordt er enkel rekening gehouden met het deel van de referentieperiode na de overgang krachtens overeenkomst of na de overdracht onder gerechtelijk gezag.]1
----------
(1)<W 2013-05-27/15, art. 53, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-b5b30a3430e48f925edb56d3 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 52. Wanneer in de onderneming geen Comité is opgericht, is de vakbondsafvaardiging ermee belast de opdrachten van de Comités uit te oefenen.
In dat geval genieten de leden van de vakbondsafvaardiging, onverminderd de bepalingen van de collectieve arbeidsovereenkomsten die voor hen gelden, dezelfde bescherming als de personeelsafgevaardigden in de Comités, zoals die wordt bepaald in de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden. Deze bescherming vangt aan op de datum van het begin van hun opdracht en eindigt op de datum waarop de bij de volgende verkiezingen verkozen kandidaten worden aangesteld als lid van het Comité.
(Het eerste lid is niet van toepassing op hoofdstuk VIII, afdeling 4, onderafdeling 2, van deze wet.) <L 2008-04-23/31, art. 2, 018; Inwerkingtreding : 16-05-2008>
```

### welfare-act-1996 p-caf16be21a8675f3b111cbbd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 53. In de ondernemingen waar noch een Comité, noch een vakbondsafvaardiging bestaat, nemen de werknemers zelf rechtstreeks deel aan de behandeling van vraagstukken die betrekking hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
De Koning bepaalt, bij een in Ministerraad overlegd besluit, op welke wijze deze deelneming gebeurt.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-cf42d347efb6c8188580618f (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 3. Dringende redenen § 3. Motif grave
Bij ontslag om dringende redenen wordt de syndicale afvaardiging En cas de licenciement pour motifs graves, la délégation syndicale
alsmede de vakorganisatie die de betrokken afgevaardigde heeft ainsi que l’organisation syndicale qui a présenté l’intéressé, en sont
voorgedragen daarvan onmiddellijk in kennis gesteld. informées immédiatement.
Dezelfde vergoeding als bepaald in § 2 moet worden uitbetaald La même indemnité que celle qui est prévue au § 2 doit être payée
wanneer de overeenkomst wordt beëindigd wegens zware fout van de lorsque le contrat prend fin en raison d’une faute grave de l’employeur,
werkgever die voor de afgevaardigde een reden is tot onmiddellijk qui constitue pour le délégué un motif de résiliation immédiate du
beëindigen van de overeenkomst waarvan de geldigheid door de contrat, dont la validité est reconnue par le tribunal du travail.
arbeidsgerechten word erkend.
Dit is eveneens het geval wanneer de werkgever de afgevaardigde Il en est également ainsi lorsque l’employeur a licencié le délégué
wegens dringende redenen heeft ontslagen en de bevoegde rechtbank pour motifs graves et que le tribunal compétent déclare le licenciement
het ontslag ongegrond verklaart. non fondé.
HOOFDSTUK XV. — Slotbepaling CHAPITRE XV. — Disposition finale
er
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ec31323c8b493b9fd0e22edc (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 29. § 1. Deze collectieve arbeidsovereenkomst vervangt deze Art. 29. § 1 . La présente convention collective de travail remplace
van 10 september 2015 (registratienummer : 129440/CO/124), gesloten celle du 10 septembre 2015 (numéro d’enregistrement : 129440/CO/124),
in het Paritair Comité voor het bouwbedrijf, betreffende het statuut van conclue au sein de la Commission paritaire de la construction, portant
de syndicale afvaardigingen. le statut des délégations syndicales.
Deze collectieve arbeidsovereenkomst treedt in werking op La présente convention collective de travail entre en vigueur le
1 januari 2016. Zij wordt gesloten voor een onbepaalde tijd. 1er janvier 2016. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen mits een opzegging Elle peut être dénoncée par une des parties, moyennant un préavis de
van zes maanden betekend bij een ter post aangetekende brief gericht six mois. La dénonciation est signifiée par lettre recommandée à la
aan de voorzitter van het Paritair Comité voor het bouwbedrijf. poste, adressée au président de la Commission paritaire de la
construction.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-427e7797bc5dd34934f067cb (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. De mandaten van de syndicale afgevaardigden die werden § 2. Les mandats des délégués syndicaux qui avaient été désignés
aangewezen tijdens de geldigheidsduur van de collectieve arbeidsover- pendant la durée de validité de la convention collective de travail du
eenkomst van 29 januari 2004 (registratienummer 71692/CO/124) 29 janvier 2004 (numéro d’enregistrement 71692/CO/124) sont consi-
worden beschouwd als zijnde stilzwijgend hernieuwd voor de termij- dérés comme étant tacitement renouvelés pour les délais fixés par la
nen die zijn vastgesteld door deze collectieve arbeidsovereenkomst als présente convention collective de travail pour autant que l’employeur
de werkgever zich niet heeft verzet tegen deze hernieuwing binnen de ne se soit pas opposé à ce renouvellement dans le délai fixé par
termijn vastgesteld door artikel 5, § 7 van deze collectieve arbeidsover- l’article 5, § 7 de la présente convention collective de travail.
eenkomst.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 novembre 2016.
6 november 2016.
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2016/204630] [2016/204630]
6 NOVEMBER 2016. — Koninklijk besluit waarbij algemeen verbin- 6 NOVEMBRE 2016. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 15 octobre 2015, conclue au sein de la
15 oktober 2015, gesloten in het Paritair Subcomité voor het Sous-commission paritaire pour la maintenance technique, l’assis-
technisch onderhoud, bijstand en opleiding in de luchtvaartsector, tance et la formation dans le secteur de l’aviation, relative à
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-ceb4a66a16b93fa75ede4fb9 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-10cde32372a6a084adce8bd4 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 19 november 2015, du 19 novembre 2015, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende het Commission paritaire de la construction, relative au statut des déléga-
statuut van de syndicale afvaardigingen. tions syndicales.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-531c1ef1ee8f4850f6b263bd (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 november 2016. Donné à Bruxelles, le 6 novembre 2016.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 19 november 2015 Convention collective de travail du 19 novembre 2015
Statuut van de syndicale afvaardigingen Statut des délégations syndicales
(Overeenkomst geregistreerd op 1 februari 2016 (Convention enregistrée le 1er février 2016
onder het nummer 131215/CO/124) sous le numéro 131215/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-a19ebfe23ec45f46cb65af4c (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
81912 BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE
HOOFDSTUK II. — Algemene bepalingen CHAPITRE II. — Dispositions générales
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-35aba692f88ac19e553d518a (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81911
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-559f8f4d42669008ff2823fa (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 6. De werkgeversbijdrage wordt vanaf het eerste trimester Art. 6. La cotisation des employeurs est fixée, à partir du premier
van 2016 als volgt vastgesteld : trimestre 2016, de la façon suivante :
Basisbijdrage : 0,10 pct. Cotisation de base : 0,10 p.c.
```

### judicial-code-part-3-competence-1967 p-2c22664e9163c1cf46185141 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2013-12-26/36, art. 13, 220; Inwerkingtreding : 31-05-2014>
(3)<W 2014-05-15/06, art. 6, 226; Inwerkingtreding : 31-05-2014>
(4)<W 2014-03-26/33, art. 6, 230; Inwerkingtreding : 01-07-2014>
(5)<W 2013-07-30/23, art. 131, 233; Inwerkingtreding : 01-09-2014>
(6)<W 2018-04-15/14, art. 12, 291; Inwerkingtreding : 01-11-2018>
(7)<W 2018-04-27/18, art. 51,§1, 292; Inwerkingtreding : 01-11-2018>
(8)<W 2022-03-20/05, art. 22,1°, 316; Inwerkingtreding : 01-06-2022>
```

### judicial-code-part-3-competence-1967 p-0dad1acd886805f39558a1df (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 587bis.<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden;
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen;
[2 4°bis de vorderingen krachtens artikel 32decies, § § 2 en 3 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]2
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
Art. 587bis_VLAAMS_GEWEST.
<W 2007-05-10/37, art. 10, 148; Inwerkingtreding : 09-06-2007> De voorzitter van de arbeidsrechtbank, aangezocht bij verzoekschrift, doet uitspraak over :
1° de vorderingen krachtens de artikelen 4 en 5, §§ 3 en 4 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden;
2° de vorderingen tot staking krachtens artikel 20 van de wet van 10 mei 2007 ter bestrijding van bepaalde vormen van discriminatie;
3° de vorderingen tot staking krachtens artikel 18 van de wet van 30 juli 1981 tot bestraffing van bepaalde door racisme of xenofobie ingegeven daden
4° de vorderingen tot staking krachtens artikel 25 van de wet van 10 mei 2007 ter bestrijding van discriminatie tussen vrouwen en mannen.
([1 5°]1 over de vorderingen tot staking en hij legt de maatregelen van openbaarmaking van zijn beslissing op die hij nodig acht, krachtens artikel 30 van het decreet van 10 juli 2008 houdende een kader voor het Vlaamse gelijkekansen- en gelijkebehandelingsbeleid.)<DVR 2008-07-10/56, art. 47, 162; Inwerkingtreding : 03-10-2008>
[3 5° de vorderingen krachtens de artikelen 165 en 166 §§ 3 en 4 van hoofdstuk 13 inzake de ontslagregeling van de contractuele syndicale afgevaardigden en kandidaat-syndicaal afgevaardigden, bedoeld in de wet van 23 juli 1926 betreffende de NMBS en het personeel van de Belgische Spoorwegen.]3
----------
(1)<DVR 2011-06-10/05, art. 5, 190; Inwerkingtreding : 14-07-2011>
```

### judicial-code-part-3-competence-1967 p-35777dbca29824d673aca680 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
(2)<W 2014-03-28/21, art. 5, 221; Inwerkingtreding : 01-09-2014>
(3)<W 2018-03-18/01, art. 46, 273; Inwerkingtreding : 01-04-2018>
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-d531b7ae57d54a75b5699b67 (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
afdanking.
Indien de vakorganisatie weigert de geldigheid van de voorgenomen Si l’organisation syndicale refuse d’admettre la validité du licencie-
afdanking te aanvaarden, heeft de meest gerede partij de mogelijkheid ment envisagé, la partie la plus diligente a la faculté de soumettre le cas
het geval voor te leggen aan het Paritair Comité voor het bouwbedrijf. à l’appréciation de la Commission paritaire de la construction; l’exécu-
De maatregel tot afdanking mag niet worden uitgevoerd gedurende tion de la mesure de licenciement ne peut intervenir pendant soixante
zestig dagen vanaf de aanvraag om tussenkomst. jours à partir de la demande d’intervention.
```

### pc124-cao-2015-11-19-union-delegation-binding-royal-decree-2016-11-06 p-0b909aeca98d96e0ced10ccd (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
§ 2. Sanctie § 2. Sanction
Indien de werkgever een syndicale afgevaardigde onrechtmatig Si l’employeur licencie un délégué syndical de manière abusive, le
ontslaat, heeft de ontslagen afgevaardigde recht op een vaste vergoe- délégué licencié a droit à une indemnité forfaitaire. Cette indemnité
ding. Deze vergoeding is gelijk aan : équivaut à :
- twee jaar loon wanneer de afgevaardigde minder dan 10 jaar in de - deux ans de rémunération lorsque le délégué compte moins de
onderneming werkzaam is; 10 ans de service dans l’entreprise;
BELGISCH STAATSBLAD — 12.12.2016 − Ed. 2 — MONITEUR BELGE 81923
- drie jaar loon wanneer de afgevaardigde van 10 tot minder dan - trois ans de rémunération lorsque le délégué compte de 10 à moins
20 jaar in de onderneming werkzaam is; de 20 ans de service dans l’entreprise;
- vier jaar loon wanneer de afgevaardigde 20 jaar of langer in de - quatre ans de rémunération lorsque le délégué compte 20 années
onderneming werkzaam is. de service ou plus dans l’entreprise.
De vergoeding die verschuldigd is aan de afgevaardigde in de Toutefois, l’indemnité due aux délégués dans les entreprises occu-
onderneming met 30 tot 49 arbeiders wordt evenwel éénvormig pant de 30 à 49 ouvriers est uniformément fixée à deux ans de
bepaald op twee jaar loon. rémunération.
```

### unified-status-act-2013-12-26 p-e82ddfc15d8441bdd1e2682b (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 38. Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°.
```

### unified-status-act-2013-12-26 p-4c027d84e4578f15233aa089 (cited by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 39. Artikel 64 van dezelfde wet, gewijzigd bij de wet van 18 juli 1985, wordt opgeheven.
```

### unified-status-act-2013-12-26 p-219387e6aedd60b29deb201c (context by lk-6cd24916-bd5d-41c3-8a0c-4b6d491147d4)

```text
Art. 40. In titel II, hoofdstuk III, van dezelfde wet wordt afdeling 2, die de artikelen 65/1 tot 65/4 bevat, ingevoegd bij de wet van 12 april 2011, opgeheven.
```

### constructiv-statutes-cao-2016 p-8cfaf4d326b64a8ab2249be1 (context by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
Deze bevoegdheden worden verder beschreven in Ces compétences sont explicitées dans le
het huishoudelijk reglement beoogd in artikel 19 § règlement d'ordre intérieur visé à l'article 19 § 4.
4.
```

### constructiv-statutes-cao-2016 p-ae7f7f5f33cf77491354c470 (cited by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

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

### constructiv-statutes-cao-2016 p-f35ca299bec949dfb44e811c (context by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
§ 5. De raad van bestuur mag een gedeelte van zijn § 5. Le conseil d'administration peut déléguer une
bevoegdheden overdragen naar en opdrachten partie de ses compétences et confier des missions
geven aan beheerscomités waarvan de à des comités de gestion dont la composition et les
samenstelling en de bevoegdheden vastgesteld compétences sont définis au Titre III, chapitre 2 des
worden in Titel III, hoofdstuk 2 van de statuten. In statuts. Dans ce cas, le comité de gestion agit au
dit geval handelt het beheerscomité in naam en nom et pour le compte du conseil d'administration.
voor rekening van de raad van bestuur.
```

### constructiv-statutes-cao-2016 p-4e760f84d31eee6fec111c8f (cited by lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4)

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

### constructiv-statutes-cao-2016 p-8712b4af1e41b5d595271098 (cited by lk-7652fffd-a599-469c-b382-fc7e7e444d9c, lk-8cff0119-5622-4d09-a410-c9bcf904ebf4)

```text
§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des
stemmen genomen. voix.
```

### constructiv-statutes-cao-2016 p-fb47622dbaaab64ba3b39fc7 (context by lk-7652fffd-a599-469c-b382-fc7e7e444d9c)

```text
§ 7. De goedgekeurde notulen van de § 7. Les procès-verbaux approuvés des réunions
vergaderingen worden bewaard op de zetel van sont conservés au siège de Constructiv et peuvent
Constructiv en kunnen door alle bestuurders être consultés par tous les administrateurs.
geraadpleegd worden.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9, lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002-recopy-2026-12 p-259f507f60119ae7f872150c (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9, lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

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

### dimona-royal-decree-2002-recopy-2026-12 p-c853d16bdc6bb72302deda07 (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9, lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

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

### rsz-royal-decree-1969 p-81785aebd5657f284a4458bd (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 8. De toepassing van de wet wordt beperkt tot de regeling voor verplichte verzekering tegen ziekte en invaliditeit, tot de regeling voor rust- en overlevingspensioenen voor werknemers en tot de regeling voor arbeidersvoorziening en werkloosheid, wat betreft de private personen die een dienst voor school- en beroepsorientering of een psycho-medisch-sociaal centrum inrichten alsmede de leden van hun personeel die een weddetoelage (van een Gemeenschap) ontvangen. <KB 1991-02-15/31, art. 2, 035; Inwerkingtreding : 17-03-1991>
De toepassing van de wet wordt echter beperkt tot de regeling voor verplichte verzekering tegen ziekte- en invaliditeit, sector van de geneeskundige verzorging, wanneer belanghebbenden aanspraak maken op het pensioen, ingesteld bij de wet van 31 juli 1963 betreffende het pensioen van het personeel van de diensten voor scholen beroepsoriëntering en van de psycho-medisch-sociale centra, die een weddetoelage (van een Gemeenschap) ontvangen. <KB 1991-02-15/31, art. 2, 035; Inwerkingtreding : 17-03-1991>
```

### rsz-royal-decree-1969 p-a31b80c8576f1c54205383e2 (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 8bis.<KB 2007-04-21/44, art. 1, 133; Inwerkingtreding : 01-01-2007 ; Opheffing : 01-01-2010 in wat betreft art. 8bis, § 1, tweede lid, 4°, § 2, tweede lid en § 3, tweede lid> §1. De toepassing van de wet wordt beperkt tot de regeling voor de verplichte verzekering tegen ziekte en invaliditeit, tot de regeling van de werkloosheid, [8 en tot de regeling voor rust- en overlevingspensioenen voor werknemers]8, wat betreft de gelegenheidsarbeiders tewerkgesteld bij een werkgever die ressorteert onder het Paritair Comité voor het tuinbouwbedrijf of het Paritair Comité voor de landbouw.
In de zin van dit artikel wordt als gelegenheidsarbeider beschouwd :
1° [12 wat de handarbeiders betreft die onder het Paritair Comité voor het tuinbouwbedrijf ressorteren [16 ...]16: de handarbeider tewerkgesteld gedurende maximaal [16 100 dagen]16 per kalenderjaar, tenzij de tewerkstelling bestaat uit het aanplanten en onderhouden van parken en tuinen;[13 ...]13]12
2° wat de handarbeiders betreft die ressorteren onder het Paritair Comité voor de landbouw ressorteren [16 , met uitzondering, voor de periode van 1 januari 2024 tot en met 31 december 2026, van de handarbeiders die tewerkgesteld zijn in een onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen]16 : de handarbeider tewerkgesteld aan werken op de eigen gronden van de werkgever of de gebruiker van diensten, gedurende maximaal [16 50 dagen]16 per kalenderjaar;
3° wat de handarbeiders betreft die onder het Paritair Comité voor de uitzendarbeid ressorteren [16 , met uitzondering, voor de periode van 1 januari 2024 tot en met 31 december 2026, van de handarbeiders die tewerkgesteld zijn in een onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen]16 : de handarbeider tewerkgesteld gedurende maximaal [16 100 dagen]16 per kalenderjaar bij een gebruiker die onder het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van het aanplanten en onderhouden van parken en tuinen ressorteert en de handarbeider tewerkgesteld aan werken op de eigen gronden van de gebruiker die onder het Paritair Comité voor de landbouw ressorteert, gedurende maximaal [16 50 dagen]16 per kalenderjaar;
4° [16 voor de periode van 1 januari 2024 tot en met 31 december 2026, wat de handarbeiders betreft die tewerkgesteld zijn in een onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen of de handarbeiders die tewerkgesteld zijn bij een gebruiker wiens onderneming met als hoofdactiviteit, een activiteit die beantwoordt aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen: de handarbeider tewerkgesteld gedurende maximaal 100 halve dagen per kalenderjaar voor de activiteiten die beantwoorden aan een omschrijving zoals opgenomen onder NACE-code 01.4 of onder NACE-code 01.5 met betrekking tot de activiteiten die het fokken van dieren betreffen. Onder "halve dag" wordt verstaan, een periode van 4 uur tussen middernacht en twaalf uur `s middags of tussen twaalf uur `s middags en middernacht. Indien het aantal uren wordt overschreden of bij overlapping over twee periodes, worden deze als twee halve dagen geteld.]16
[4 5° [16 ...]16]4
[11 6° [13 ...]13]11
[13 ...]13
[13 § 1/1. [16 ...]16]13
§ 2. De beperking van de onderwerping bedoeld in § 1, eerste lid, wordt beperkt tot maximaal [16 100 dagen]16 per handarbeider en per kalenderjaar.
[1 Voor de gelegenheidsarbeiders in de champignonteelt moet de tewerkstelling plaatsvinden bij één of meerdere werkgevers gedurende de periode van intense activiteit, beperkt per kalenderjaar tot 156 dagen per werkgever.[4 Wanneer de voorwaarden vermeld in § 2bis vervuld zijn, wordt de tewerkstelling van de werknemer niet beperkt tot de periode van intense activiteit van 156 dagen per kalenderjaar.]4]1
[16 ...]16
[13 ...]13
[13 § 2/1. [16 ...]16]13
[4 § 2bis. [16 In afwijking van § 2, eerste lid, moet, voor de gelegenheidsarbeiders in de champignonteelt, de tewerkstelling bij één of meerdere werkgevers plaatsvinden gedurende de periode van intense activiteit, beperkt tot 156 dagen per werkgever per kalenderjaar. De tewerkstelling van de werknemer wordt niet beperkt tot de periode van intense activiteit van 156 dagen per kalenderjaar voor zover gelijktijdig aan volgende voorwaarden is voldaan:]16
1° de betrokken werkgever verbindt zich ertoe het werk in zijn onderneming met eigen personeel, ingeschreven en aangegeven bij de Rijksdienst voor Sociale Zekerheid, onder het paritair comité voor het tuinbouwbedrijf uit te voeren.
2° [16 ...]16
3° de betrokken werkgever toont ieder jaar een tewerkstellingsvolume aan, uitgedrukt in voltijdse equivalent, dat minstens gelijk is aan het gemiddelde van de vier multifunctionele-aangiften bij de Rijksdienst voor Sociale zekerheid voor het kalenderjaar 2011.
4° Het paritair comité voor het tuinbouwbedrijf bekijkt jaarlijks of er voldaan is aan de voorwaarden onder 1°, 2° en 3°, evenals aan het naleven van de sectorale collectieve arbeidsovereenkomsten. Om na te gaan of de tewerkstellingsnorm bedoeld in 3° is nageleefd, vergelijkt het per werkgever het tewerkstellingsvolume van het afgelopen jaar met het tewerkstellingsvolume van het jaar 2011.
```

### rsz-royal-decree-1969 p-a4b2e4589ad8434ae82641f6 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
5° de betrokken werkgever moet een schriftelijke aanvraag richten aan de voorzitter van het paritair comité voor het tuinbouwbedrijf, waarbij hij de cijfergegevens bedoeld onder 3° hierboven toevoegt en een verbintenis aangaat zoals vermeld onder 1°. Voor de ondernemingen waar een overlegorgaan bestaat, zoals een ondernemingsraad, een comité voor preventie en bescherming op het werk of een vakbondsafvaardiging, moet het akkoord van de werknemersvertegenwoordiging toegevoegd worden.
In het geval bedoeld in het eerste lid, 4°, bezorgt de voorzitter van het paritair comité voor het tuinbouwbedrijf het jaarlijks evaluatieverslag van voornoemd comité uiterlijk tegen 30 april aan de Minister van Sociale Zaken en de Minister van Werk.
Het jaarlijkse evaluatieverslag vermeld in de tweede lid wordt door de Minister van Werk aan de Nationale Arbeidsraad bezorgd.
De Minister van Sociale Zaken beschikt over een termijn van vijftien kalenderdagen om zich uit te spreken over het respecteren van de voorwaarden onder eerste lid 1°, 2° en 3° en van de sectorale collectieve arbeidsovereenkomsten en over het geheel of gedeeltelijk invorderen van de vrijgestelde bijdragen voor het betrokken kwartaal. Deze termijn begint te lopen vanaf het bezorgen van het verslag door de voorzitter van het paritair comité voor het tuinbouwbedrijf. Indien de Minister van Sociale Zaken binnen deze termijn geen beslissing neemt, dan wordt de beslissing geacht positief te zijn.
In het geval bedoeld in het eerste lid, 5°, moeten de schriftelijke aanvraag en verbintenis jaarlijks hernieuwd worden voor het daaropvolgende kalenderjaar, zodra de multifunctionele-aangiften van het lopende kalenderjaar gekend zijn.
De voorzitter van het paritair comité voor het tuinbouwbedrijf bezorgt de lijst van de werkgevers die een dergelijke aanvraag en verbintenis hebben bezorgd, aan de leden van de werkgroep "champignonteelt" van het paritair comité voor het tuinbouwbedrijf. De lijst wordt ter goedkeuring voorgelegd aan het paritair comité voor het tuinbouwbedrijf. De goedgekeurde lijst wordt aan de Rijksdienst voor Sociale zekerheid bezorgd.
Het paritair comité voor het tuinbouwbedrijf stelt een modeldocument op voor deze schriftelijke aanvraag en verbintenis.
De individuele bedrijfsregeling wordt jaarlijks geëvalueerd in de daartoe opgerichte werkgroep "champignonteelt" van het paritair comité voor het tuinbouwbedrijf.]4
[13 ...]13
[13 § 2bis/1. [16 ...]16]13
[11 § 2ter.[13 ...]13]11
§ 3. In geval van werkzaamheden uitgevoerd bij werkgevers of gebruikers die zowel onder het Paritair Comité voor het tuinbouwbedrijf als onder het Paritair Comité voor de landbouw ressorteren, is de toepassing van dit artikel beperkt tot [16 100 dagen]16 per arbeider en per kalenderjaar. Wanneer de gelegenheidsarbeider bedoeld in § 1, tweede lid, eveneens een gelegenheidsactiviteit uitoefent in de zin van [3 artikel 31ter]3 van dit besluit, is de cumulatie van de verschillende gelegenheidsactiviteiten beperkt tot [16 100 dagen]16 per kalenderjaar.
[16 ...]16
[16 Voor de toepassing van het eerste lid wordt één dag beschouwd als twee halve dagen voor de handarbeiders in een onderneming zoals bedoeld in § 1, tweede lid, 4°, met dien verstande dat het aantal gepresteerde dagen in deze laatste onderneming beperkt is tot maximaal 50 volledige of 100 halve dagen per handarbeider en per kalenderjaar.
In geval van werkzaamheden uitgevoerd bij werkgevers of gebruikers die onder het Paritair Comité voor de landbouw ressorteren en waarbij deels prestaties worden geleverd in een onderneming als bedoeld in § 1, tweede lid, 2°, en deels in een onderneming als bedoeld in § 1, tweede lid, 4°, wordt de toepassing van dit artikel beperkt tot maximaal 50 volledige of 100 halve dagen per handarbeider en per kalenderjaar, waarbij enkel voor wat de prestaties in een onderneming als bedoeld in § 1, tweede lid, 4° betreft, in halve dagen mag worden geteld.]16
§ 4. [1 De werkgever doet een onmiddellijke aangifte van tewerkstelling overeenkomstig artikel 5bis of 6 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
[12 Wordt niet als gelegenheidsarbeider in de zin van dit artikel beschouwd, de werknemer die in de loop van de 180 voorafgaande dagen in dezelfde onderneming heeft gewerkt met toepassing van de wet in een andere hoedanigheid dan die van gelegenheidsarbeider zoals hier omschreven.]12
Wanneer nagelaten is de gelegenheidsarbeiders in te schrijven in de ter zake opgelegde sociale documenten of wanneer de werkgever nalaat de onmiddellijke aangifte van tewerkstelling dagelijks te doen overeenkomstig artikel 5bis, § 2 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, kunnen de betrokken werknemers voor het hele kalenderjaar waarin dit werd nagelaten, niet in de hoedanigheid van gelegenheidsarbeiders bij deze werkgever bij de Rijksdienst voor Sociale Zekerheid worden aangegeven.
Voor de werknemers die nog niet in het bezit zijn van het gelegenheidsformulier, vraagt de werkgever vóór de tewerkstelling van deze werknemers het formulier voor het vaststellen van het aantal dagen tewerkstelling respectievelijk in de tuinbouwsector of de landbouwsector bij de instelling aangeduid door de Ministers van Werk en van Sociale Zaken. Deze ministers bepalen het model, de voorwaarden voor het afleveren en het bijhouden van dit formulier; in geen enkel geval wordt een duplicaat afgeleverd.
De werkgever parafeert eenmaal per week de aantekeningen van de werknemer. Indien de werkgever het gelegenheidsformulier niet parafeert, worden de aantekeningen van de werknemer als correct beschouwd tenzij het tegendeel wordt bewezen.]1
```

### social-security-act-1969 p-0d03a62e11b84cf0289c75f8 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 2/3. [1 De toepassing van de wet wordt uitgebreid naar de personen die zijn aangeworven met een uitzendarbeidsovereenkomst voor onbepaalde duur in de zin van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers aangezien voor de bepaling van de rechten in het geheel van socialezekerheidsstelsels de periodes zonder uitzendopdracht bedoeld in paragraaf 3 van het voormelde artikel 8ter aan periodes van activiteit worden gelijkgesteld.]1
----------
(1)<Ingevoegd bij W 2017-09-30/01, art. 41, 066; Inwerkingtreding : 16-10-2017>
```

### social-security-act-1969 p-58cc8af3febf3c6524c54455 (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 2/4.[1 De toepassing van de wet wordt uitgebreid naar de gelegenheidswerknemers tewerkgesteld bij een werkgever die ressorteert onder het paritair comité voor de begrafenisondernemingen.
Worden in de zin van dit artikel als gelegenheidswerknemers beschouwd : de werknemers die in de sector van de begrafenisondernemingen ter gelegenheid van een overlijden, occasioneel in dienst genomen worden en verbonden zijn door een arbeidsovereenkomst van bepaalde duur of voor een duidelijk omschreven werk. Het gaat daarbij uitsluitend om de werknemers die :
- taken als bode verrichten, transporten verzorgen, opbaringen verzorgen, een rouwkapel plaatsen, het onthaal in het rouwcentrum verzorgen en/ of bij de koffietafel helpen;
- de kist met het stoffelijk overschot of de urne met de as van de overledene dragen en in de (ceremonie)wagen plaatsen, de nabestaanden begeleiden en/of de (ceremonie)wagen besturen en net houden;
[2 - rouwdrukwerk klaarmaken voor verzending: plooien, in omslagen steken;
- kleine werkzaamheden op de begraafplaats uitvoeren, zoals accessoires plaatsen of wegnemen;
- kleine, niet-regelmatige onderhoudswerkzaamheden in en aan gebouwen in functie van bezoeken en ceremonies uitvoeren.]2
Voor deze werknemers geldt een verplichte tijdregistratie met opgave van het tijdstip van het begin en van het einde van de prestaties in de dimona.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 49, 072; Inwerkingtreding : 01-04-2019>
(2)<W 2022-12-26/01, art. 50, 088; Inwerkingtreding : 01-01-2023>
```

### social-security-act-1969 p-a5d29f41a79dbbed065ad32a (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 3.Onverminderd het bepaalde in [1 Europese verordeningen of internationale overeenkomsten die onder meer betrekking hebben op de sociale zekerheid en waar België door gebonden is]1 en artikel 13, tweede lid, van de wet van 17 juli 1963 betreffende de overzeese sociale zekerheid, is deze wet van toepassing op de werknemers die in België in dienst zijn van een in België gevestigde werkgever of verbonden zijn aan een in België gevestigde exploitatiezetel.
----------
(1)<W 2022-12-05/06, art. 4, 087; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-7114e1b412f2ed6694d087c6 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
[12 Voor de toepassing van deze paragraaf verstaat men onder dezelfde onderneming, het geheel van juridische entiteiten die worden bestuurd door dezelfde bestuurders en/ of beheerders of die behoren tot dezelfde technische bedrijfseenheid zoals bedoeld in de wet van 20 september 1948 houdende organisatie van het bedrijfsleven.]12
[11 § 4/1. [12 Voor de berekening van de 180 dagen, bedoeld in paragraaf 4, wordt geen rekening gehouden met een tewerkstelling in de onderneming tijdens genoemde periode, wanneer deze werd uitgevoerd in het kader van een contract voor bepaalde duur of voor een duidelijk omschreven werk van maximaal zes opeenvolgende kalenderweken.]12
§ 4/2. [12 In afwijking van paragraaf 4 is de 180-dagenregel niet van toepassing op de werknemer die als gelegenheidswerknemer in dezelfde onderneming wenst te werken nadat diens arbeidsovereenkomst op de wettelijke pensioenleeftijd werd beëindigd.]12]11
[13 § 5. Deze regelingen worden vijfjaarlijks geëvalueerd in de betrokken paritaire comités. Deze evaluaties worden overgemaakt aan de Nationale Arbeidsraad.]13
----------
(1)<KB 2011-11-30/15, art. 1, 153; Inwerkingtreding : 01-01-2012>
(2)<KB 2013-07-04/11, art. 1, 159; Inwerkingtreding : 01-07-2013>
(3)<KB 2013-11-12/06, art. 1, 162; Inwerkingtreding : 01-10-2013>
(4)<KB 2013-12-15/26, art. 1, 166; Inwerkingtreding : 01-01-2013>
(5)<KB 2014-01-20/07, art. 1, 169; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2014>
(6)<KB 2014-01-20/07, art. 2, 169; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2014>
(7)<KB 2014-01-20/07, art. 3, 169; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2014>
(8)<KB 2014-04-28/13, art. 6, 173; Inwerkingtreding : 01-01-2015>
(9)<KB 2020-04-09/08, art. 2, 208; Inwerkingtreding : 01-04-2020>
(10)<KB 2020-04-09/08, art. 2,c,d,e,g, 208; Inwerkingtreding : 01-03-2020>
(11)<KB 2020-12-28/04, art. 1, 217; Inwerkingtreding : 01-01-2021; Opheffing : 31-12-2021>
(12)<KB 2022-06-17/03, art. 1, 231; Inwerkingtreding : 01-01-2022>
(13)<KB 2023-11-08/03, art. 1, 242; Inwerkingtreding : 01-07-2023>
(14)<KB 2023-12-17/13, art. 1, 244; Inwerkingtreding : 01-01-2024>
(15)<KB 2024-03-21/18, art. 1, 248; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-21e7bfcdf2d20523e76c6b84 (cited by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
(16)<KB 2026-04-14/05, art. 1, 259; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-aa21aa065bebf9ec6af92f31 (context by lk-792fda42-011d-4e36-a83b-c628c5f914b9)

```text
Art. 8ter.<Ingevoegd bij KB 2003-03-18/32, art. 2; Inwerkingtreding : 01-04-2003> Voor de in artikel 3, 9° van dit besluit bedoelde werknemers wordt de toepassing van de wet beperkt tot de regeling voor verplichte verzekering tegen ziekte en invaliditeit, tot de specifieke regeling inzake werkloosheid bedoeld in artikel 7, § 1, derde lid, q - van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, [1 en tot de regeling voor rust- en overlevingspensioenen voor werknemers]1.
----------
(1)<KB 2014-04-28/13, art. 7, 173; Inwerkingtreding : 01-01-2015>
```

### constructiv-statutes-cao-2016 p-516f81b37479cb85a29547f7 (context by lk-8cff0119-5622-4d09-a410-c9bcf904ebf4)

```text
§ 4. De raad van bestuur kan slechts geldig § 4. Le conseil d'administration ne peut délibérer
beraadslagen wanneer, naast de voorzitter, ten valablement que si outre le président, un membre
minste één lid van de groep van de werkgevers en au moins du groupe des employeurs et un membre
ten minste één lid van de groep van de werknemers au moins du groupe des travailleurs sont présents.
aanwezig zijn.
```

### employment-contracts-act-1978-recopy-2026-12 p-ccf5cfddd19b0c4de8197017 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 109.
<Opgeheven bij W 2013-12-26/08, art. 55, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Verplichtingen der partijen.
```

### employment-contracts-act-1978-recopy-2026-12 p-fbc3230f5e196e8404f9a635 (cited by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 110. De werkgever is verplicht :
- de voor de uitvoering van het werk nodige kleding ter beschikking van de dienstbode te stellen;
- te zorgen dat de arbeid wordt verricht in behoorlijke omstandigheden wat betreft de hygiëne en het comfort;
- aan de dienstbode de middelen ter beschikking te stellen om zijn persoonlijke voorwerpen te bewaren.
```

### employment-contracts-act-1978-recopy-2026-12 p-98cdd8696a952bdfa0889d58 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 111. Indien de werkgever zijn gezin voorlopig naar een andere plaats overbrengt zonder de inwonende dienstbode mede te nemen, heeft deze voor zover hij bij zijn werkgever in dienst blijft, buiten zijn loon in speciën, recht op de voordelen in natura die hij vóór de overbrenging genoot, of op een dagvergoeding waarvan de waarde hiermede overeenstemt.
In dat geval is de werkgever ook verplicht de niet-ontvoogde minderjarige dienstbode naar huis terug te zenden of hem onder het gezag van een ander persoon te plaatsen.
HOOFDSTUK III. _ Schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-f116633d9108835c77bee687 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Art. 117.
<Opgeheven bij W 2013-12-26/08, art. 58, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-9e7c9e430e17720af7781bea (cited by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602, lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 118. (oude artikel 119) Wanneer de arbeidsovereenkomst van een inwonende niet-ontvoogde minderjarige dienstbode beëindigd wordt, moet de werkgever onmiddellijk de persoon verwittigen onder wiens hoede bedoelde dienstbode gewoonlijk is gesteld.
TITEL VI. _ DE OVEREENKOMST VOOR TEWERKSTELLING VAN HUISARBEIDERS <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-f3d72cf7751f3ec3490241cc (cited by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602, lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.1. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> (§ 1.) Deze titel regelt de tewerkstelling van huisarbeiders die tegen loon arbeid verrichten onder het gezag van een werkgever, in hun woonplaats of op elke andere door hen gekozen plaats, zonder dat zij onder het toezicht of de rechtstreekse controle van deze werkgever staan. Naargelang het geval betreft het een arbeidsovereenkomst voor werklieden of een arbeidsovereenkomst voor bedienden, zoals geregeld door deze wet. <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
(§ 2. De artikelen 119.3 tot 119.12 zijn niet van toepassing op de werknemers op wie de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad, van toepassing is.
De artikelen bedoeld in het eerste lid zijn niet van toepassing op de werknemers op wie de wet van 5 december 1968 over de collectieve arbeidsovereenkomsten en de paritaire comités niet van toepassing is, wanneer dezen door de Koning onderworpen zijn aan een bijzonder stelsel van telewerk.) <W 2006-07-20/39, art. 241, 062; Inwerkingtreding : 28-07-2006>
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-9a68aefe-e048-42bf-aa5e-fae00d8a2602)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### constructiv-statutes-cao-2016 p-4fe161cb23f125011cd3ef8b (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Artikel 10. De in artikelen 7 § 1, 8 en 9 beoogde Article 10. Les organismes visés aux articles 7 § 1,
instellingen zijn aansprakelijk voor de door 8 et 9 sont responsables des sommes avancées
Constructiv voorgeschoten bedragen en moeten de par Constructiv et doivent en justifier l'emploi.
aanwending ervan verantwoorden.
```

### constructiv-statutes-cao-2016 p-b748051207962f862a5d7edf (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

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

### annual-holidays-laws-1971 p-854a518a695a7dc0d9d63e83 (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 64. (Opgeheven) <W. 27-12-1973, art. 1>
```

### annual-holidays-laws-1971 p-236b7dc551bd03967a8ef356 (cited by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 65. <W 2001-05-22/36, art. 8, 019; Inwerkingtreding : 01-01-2001> § 1. De Koning kan beslissen dat een deel van 8 % of van 6 %, begrepen in de jaarlijkse bijdrage van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, niet verschuldigd is door de werkgevers die dienen bij te dragen in een fonds voor bestaanszekerheid, zo de aan dat fonds verschuldigde bijdrage respectievelijk dient tot het toekennen hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek en het gewoon vakantiegeld voor de vierde week, hetzij van het dubbel vakantiegeld voor de tweede week, het gewoon of het dubbel vakantiegeld voor de derde week en het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek.
In dat geval stort het fonds voor bestaanszekerheid aan de instelling belast met de uitbetaling van het vakantiegeld aan de werknemers die tijdens het vakantiedienstjaar tewerkgesteld waren bij de werkgevers die dienen bij te dragen tot het Fonds, een bedrag gelijk aan het bij het eerste lid bedoelde deel van 8 % of van 6 %.
§ 2. De Koning kan beslissen dat het deel van 10,27 % bedoeld bij artikel 3, § 4, vierde lid, van voornoemde besluitwet van 28 december 1944 op de werkgevers die bijdrageplichtig zijn aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid niet toepasselijk is, wanneer de aan dat fonds verschuldigde bijdrage bestemd is voor de toekenning van het dubbel vakantiegeld voor de tweede vakantieweek, het gewoon en het dubbel vakantiegeld voor de derde vakantieweek, het gewoon en het dubbel vakantiegeld voor de vierde vakantieweek en het gewoon en dubbel vakantiegeld voor (de andere gelijkgestelde dagen dan de dagen ingevolge militieverplichtingen en staking). In dat geval stort het fonds voor bestaanszekerheid aan de instelling die belast is met het betalen van het vakantiegeld aan de werknemers die bij de aan dit fonds bijdrageplichtige werkgevers waren tewerkgesteld, het bedrag van de werkelijk geïnde bijdragen van het in het eerste lid bedoelde gedeelte van 10,27 %. <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
```

### annual-holidays-laws-1971 p-117e1743ebdb58517a591beb (context by lk-aba498d3-c549-4a5c-9fc8-56987418936c)

```text
Art. 65bis. <ingevoegd bij W 1996-04-29/32, art. 137, Inwerkingtreding : 01-01-1999> De Rijksdienst voor Jaarlijkse vakantie neemt de bevoegdheden en taken over van het Nationaal Pensioenfonds voor mijnwerkers inzake de toepassing van de bepalingen betreffende de jaarlijkse vakantie, de bijkomende vakantie, het vakantiegeld en de kosteloze reisbiljetten van de mijnwerkers en gelijkgestelden.
```

### constructiv-statutes-cao-2016 p-0840674d6d8bc128d2805534 (context by lk-bdb7ad54-7818-4532-ab1c-34e6171641c1)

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

### dimona-royal-decree-2002-recopy-2026-12 p-ac61e8c9cd0d57003c5f7a6f (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002-recopy-2026-12 p-57812c220f75e7d72eb72edd (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, § 2, 2°, en § 3, eerste lid, 1°, artikel 6, 6°, 2° en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initiële aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4°, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002-recopy-2026-12 p-9dd12d31cd14815684a030bc (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002-recopy-2026-12 p-43466fcadae227899e930923 (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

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

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (cited by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (context by lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-02ca93620cf2779e2b96af10 (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.3. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> In afwijking van artikel 20 is de werkgever ten aanzien van de huisarbeider verplicht om :
1° zo de omstandigheden dit vereisen en behoudens strijdige bepaling, de voor de uitvoering van het werk nodige hulp, hulpmiddelen en materialen ter beschikking te stellen;
2° het loon te betalen op de overeengekomen wijze, tijd en plaats.
```

### employment-contracts-act-1978-recopy-2026-12 p-ddef546489c35b2981201c79 (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.4. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> § 1. De overeenkomst voor tewerkstelling van huisarbeiders moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
§ 2. Dit geschrift moet vermelden :
1° wat de werkgever betreft : de naam, de voornamen en de hoofdverblijfplaats of de firmanaam en de maatschappelijke zetel en, in voorkomend geval, de benaming waaronder de werkgever zich tot het publiek richt;
2° wat de werknemer betreft : de naam, de voornamen en de hoofdverblijfplaats;
3° het overeengekomen loon of, ingeval dit niet kan vastgesteld worden, de wijze en de grondslag voor de berekening van het loon;
4° de vergoeding van de kosten die verbonden zijn aan de huisarbeid;
5° de plaats of de plaatsen die de huisarbeider gekozen heeft om zijn werk te verrichten;
6° een beknopte beschrijving van het overeengekomen werk;
7° de overeengekomen arbeidsregeling en/of werkrooster en/of het overeengekomen minimale volume van de prestaties;
8° het bevoegd paritair comité.
§ 3. De Koning kan, op voorstel van het bevoegd paritair orgaan, de bovengenoemde vermeldingen wijzigen en vervolledigen.
```

### employment-contracts-act-1978-recopy-2026-12 p-075cb4672259be3068d42fa1 (cited by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.5. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> Zo er geen geschrift is overeenkomstig de bepalingen van artikel 119.4, met uitzondering van § 2, 4°, kan de huisarbeider op elk ogenblik aan de arbeidsovereenkomst een einde stellen zonder naleving van een opzeggingstermijn of -vergoeding.
```

### employment-contracts-act-1978-recopy-2026-12 p-e86ae8c3d771a853ee8f9aca (context by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.6. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-12-24> Bij ontstentenis van de in artikel 119.4, § 2, 4°, bedoelde vermelding en bij ontstentenis van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités die deze aangelegenheid regelt, is een forfaitair bedrag van 10 % van het loon verschuldigd als vergoeding van de kosten die aan de huisarbeid verbonden zijn, tenzij de werknemer met verantwoordingsstukken aantoont dat de werkelijke kosten hoger zijn dan 10 % van het " loon ".
```

### employment-contracts-act-1978-recopy-2026-12 p-037c62ae90534de70fcbb520 (context by lk-d98dd94e-8c3a-4991-8b73-efc786f4b246)

```text
Art. 119.2. <Ingevoegd bij W 1996-12-06/30, art. 4; Inwerkingtreding : 1997-03-01> § 1. Voor zover er in deze titel (of in de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid,) niet wordt van afgeweken, zijn op de overeenkomst voor tewerkstelling van huisarbeiders, naargelang het geval, de bepalingen betreffende de arbeidsovereenkomst voor werklieden of de arbeidsovereenkomst voor bedienden van toepassing. <W 2006-07-20/39, art. 242, 062; Inwerkingtreding : 28-07-2006>
§ 2. (Wanneer in het kader van eenzelfde overeenkomst slechts een gedeelte van de prestaties van een werknemer onder de toepassing van deze titel valt, dan zijn de bepalingen van deze titel of van de collectieve arbeidsovereenkomst bedoeld in artikel 119.1, § 2, eerste lid, of van de reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van toepassing op de prestaties die in zijn woonplaats of op de door de werknemer gekozen plaats moeten worden of zouden moeten worden verricht, terwijl de andere prestaties onder de toepassing vallen van de bepalingen betreffende de arbeidsovereenkomsten voor werklieden of bedienden. Op deze overeenkomst zijn, naargelang het geval, de bepalingen van de artikelen 119.4 en 119.5 van toepassing.) <W 2006-07-20/39, art. 243, 062; Inwerkingtreding : 28-07-2006>
```

