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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e

- inputSha256: `4f999b731593edcda5edfeffcb92bd1922aba973a71c33b46fbe78c93abfdce3`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-22b95f25081e7fc30208f2da (cited), fps-employment-posting-sheet-pc124-en/p-6f195a710def9d1c0ab605dd (cited), fps-employment-posting-sheet-pc124-en/p-3c1444c69cc4a3119acd70e8 (cited), fps-employment-posting-sheet-pc124-fr/p-564f3c452a33c68f9761aa2c (context), fps-employment-posting-sheet-pc124-fr/p-b2d961c6fef18176a4f06daa (cited), fps-employment-posting-sheet-pc124-fr/p-2e11a8c0aefc76448c6aa7ae (context), fps-employment-posting-sheet-pc124-en/p-9a5c92581bc185db0efa7d86 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fps-employment-posting-sheet-pc124-en/p-64807aaa6661ed3ad0e1451c (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), pc124-cao-2011-07-01-working-time-organisation/p-914bbe914c8d0e05377b1a87 (context), pc124-cao-2011-07-01-working-time-organisation/p-919eccf3fff6dcfeb8e4deb9 (cited), pc124-cao-2011-07-01-working-time-organisation/p-09e1be44690f30373df69aa8 (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-b2ac88b994944e972242086f (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-1ca1c7aaf755574267429a59 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-5daf6a29bdcac9f6052b4145 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e","kind":"obligation","title":"PC 124 (royal decree no. 213, art. 7 § 1): up to 180 extra hours a year in summer or peak periods, max 1h30 a day at normal pay, with compensatory rest or a 20% supplement at the worker's choice; not for young workers (Labour Act, art. 31), nor as overtime for pregnant or breastfeeding employees (art. 44); at most 11 hours a day and 50 hours a week in all (art. 27)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"Art. 7. § 1. In companies, the working time limits laid down by art.19 of the Labour Act of 16/03/1971,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"may be exceeded by 180 hours per calendar year during the summer period or a period of intense"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"activity, to the extent of up to 1 hour and 30 minutes per day, paid at the normal wage."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"For each additional hour compensatory rest days may be allocated or a wage supplement of 20% may"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"In the absence of choice referred to in the preceding paragraph before the end of the payment period,"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"following the period in which the limits were exceeded, in proportion to one day of rest per 8 additional"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b2d961c6fef18176a4f06daa","quote":"du 16/03/1971 sur le travail peuvent être dépassées à concurrence de 180 heures par année civile"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-22b95f25081e7fc30208f2da","quote":"R.D.213 on working in companies governed by the JBC 124 (R.D. 26/09/1983 – B.O.G. 07/10/1983)"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"compensatory rest. The number of hours worked on Saturday shall be deducted of the number of\nhours specified in § 1, 1st paragraph."},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e22","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"wordt als arbeidsduur beschouwd."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"die nog onderworpen is aan de deeltijdse leerplicht"},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e32","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"\"De invoering van deze arbeidsregeling is afhankelijk"},{"id":"e33","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"van het naleven van de toepassingsmodaliteiten"},{"id":"e34","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"zoals de vrijwilligheid voor de werknemer, de"},{"id":"e35","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-1ca1c7aaf755574267429a59","quote":"overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten"}],"actor":{"text":"PC 124 companies and the manual workers they employ (royal decree no. 213 of 26 September 1983, art. 1; for young workers and for pregnant or breastfeeding employees, see the exceptions).","evidenceIds":["e1","e8","e22"]},"action":{"text":"May exceed the Labour Act article 19 limits by up to 180 hours per calendar year during summer or a period of intense activity, at most 1 hour 30 minutes per day, paid at the normal wage, subject to the conditions and exceptions below.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"For each extra hour the worker chooses, before the end of the pay period, compensatory rest days or a 20% wage supplement; without a choice, rest days are granted.","evidenceIds":["e4","e5"]},{"text":"Not shown on the posting sheet, but in the archived consolidated text of royal decree no. 213, art. 7 § 1 (legislation): for the first 130 hours the employer must first obtain the agreement of the majority of the union delegation (without a union delegation, the chairman of the joint committee is informed); for the 50 hours above the first 130, the rules of § 2, fourth to sixth paragraphs (union-delegation agreement or accession protocol, as for Saturday work) must be followed.","evidenceIds":["e9","e10"]},{"text":"The general ceiling of art. 27, § 1, of the Labour Act stays: working time may never exceed eleven hours a day or fifty hours a week, even when several provisions apply at the same time, for example the extra hours together with Saturday work under art. 7, § 2. The exceptions of art. 27 are in lk-c72c620b-67d4-4732-90b2-9849d7377dd4.","evidenceIds":["e31"]},{"text":"Full-time workers in undertakings with a union delegation: the PC 124 agreement of 22 December 2005 on working time (art. 10, § 2, as supplemented by the agreement of 1 July 2011, generally binding) makes the introduction of the regime depend on conditions such as the worker's voluntary participation. That agreement was written for an earlier text of art. 7; see lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7.","evidenceIds":["e32","e33","e34","e35"]}],"exceptions":[{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3, of the Labour Act: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c), and they may do overtime only in the cases of art. 26 (art. 32, § 1). Art. 7, § 1, lets only the limits of art. 19 be exceeded, so the extra hours cannot be used for them. Their working time is the time at the disposal of one or more employers (art. 30, 3°). For a young worker still subject to part-time compulsory schooling, time spent in education with a reduced curriculum, or in training recognised for meeting compulsory schooling, also counts as working time (art. 19bis).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e30","e29","e28"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 of the Labour Act (art. 44): no work above nine hours a day or 40 hours a week, or above the lower limits set under art. 28. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime; art. 7 of royal decree no. 213 is not in that list. The ban applies once the employee has informed the employer of her condition, and in the same way to an employee during breastfeeding (art. 41bis). The 180 hours of art. 7, § 1, therefore do not allow overtime for them.","evidenceIds":["e23","e24","e25","e26","e27"]}],"timing":[{"text":"Rest days are agreed within twelve months after the period in which the limits were exceeded, one day per 8 extra hours; the extra hours are then paid when the rest is taken.","evidenceIds":["e6"]},{"text":"The current wording of art. 7 § 1 (the 'up to 1 hour 30 minutes a day' proportion and the twelve-month window for rest days) results from the Act of 12 December 2021, in force 20 January 2022, according to the Justel footnote; the 180 hours and the 130 + 50 hour procedure come from the Act of 28 April 2010, in force 20 May 2010.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"180 h/year; 1 h 30 min/day; 20%; 1 rest day per 8 hours. For young workers at most 8 hours a day and 40 hours a week (Labour Act, art. 31). Pregnant and breastfeeding employees: no overtime (art. 44). Overall ceiling: 11 hours a day and 50 hours a week in all (art. 27, § 1).","evidenceIds":["e2","e3","e4","e6","e17","e23","e31"]},{"text":"The 180 hours are a shared quota: hours worked on Saturday under art. 7 § 2 (up to 96 hours per calendar year per worker, a separate derogation) are deducted from the 180 hours of § 1, first paragraph, so the hours still available under § 1 are 180 minus the Saturday hours already worked in that calendar year.","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-22b95f25081e7fc30208f2da, p-b2d961c6fef18176a4f06daa.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Royal decree no. 213 (amended by Acts of 28 April 2010, 23 April 2015 and 12 December 2021) is legislation; this is the sheet's summary. Read the decree itself. FR p-b2d961c6fef18176a4f06daa (RD 213 art. 7 § 1) and EN header passage p-22b95f25081e7fc30208f2da are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The posting sheet (EN and FR) leaves out the prior union-delegation agreement for the first 130 hours and the procedure for the further 50 hours; both are taken from the archived Justel text of royal decree no. 213, art. 7 § 1, fifth and sixth paragraphs. The version date of that consolidated text was not checked.","The in-force dates of the current § 1 wording are those of the Justel footnotes. The 20 May 2010 date is the footnote of the inserted 180-hour and 130 + 50-hour text in the same passage.","That art. 7, § 1, does not raise the limit of young workers is read from its words, which name only art. 19 of the Labour Act; the decree does not mention young workers. Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."]}
```

## lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63

- inputSha256: `ad49159d95c80d26f8990f52d7e40f2ea71ad655bee55d2862e60df75df2d6b4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-2d49c0ced609616351d8ab96 (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (cited), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (context), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (cited), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (context), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-31707deff862c801a993673a (cited), pc124-stamps-cao-binding-2014-04-28/p-cbbfd004b1bb9fd6d0c72915 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (context), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63","kind":"definition","title":"PC 124 fidelity stamps CLA also covers temporary agency workers and their agencies, but not student contracts; flexi-job workers excluded by a sector agreement from 1 July 2026 (binding effect partly open)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"This CLA is not applicable to people employed with a student employment contract."},{"id":"e5","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt."},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e13","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e14","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e16","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une"},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition."},{"id":"e20","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e21","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen."},{"id":"e22","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."}],"actor":{"text":"Temporary work agencies supplying temporary workers to a PC 124 company.","evidenceIds":["e1","e3","e5"]},"action":{"text":"The fidelity stamps CLA applies to these temporary workers and agencies (with reference to article 12 of the Act of 24 July 1987 on temporary work), subject to the exceptions below.","evidenceIds":["e1","e3","e5"]},"exceptions":[{"text":"Not applicable to persons employed under a student employment contract (Title VII of the Act of 3 July 1978).","evidenceIds":["e2","e4","e6"]},{"text":"Flexi-job workers, from 1 July 2026 to 30 June 2027: under arts. 6 and 8 of the PC 124 agreement of 15 October 2026 on flexi-jobs (202768/CO/124, replacing the agreement of 16 July 2026) the sectoral subsistence-security contributions, including those for fidelity and bad-weather stamps, are not due for workers employed under a flexi-job contract by an undertaking referred to in its art. 1, and these workers are excluded from all sectoral subsistence-security benefits. Its art. 1 makes the agreement applicable to temporary agency workers at a PC 124 undertaking and to the agencies that supply them. No royal decree making that agreement generally binding is archived: it binds the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968); whether it also binds other employers and agencies is open. The RSZ table for the first quarter of 2027 (instruction, not law) says, without distinction between employers, that the flat-rate and percentage subsistence-security contributions are not collected for flexi-job workers; it does not name the stamp contributions. See lk-d3319921-0c1f-48c2-86fe-a0f882072aff.","evidenceIds":["e18","e19","e12","e13","e14","e15","e16","e17"]},{"text":"Foreign employers and the workers they employ temporarily in Belgium, since 1 January 2019 (art. 1, § 2, as replaced by agreement 151099/CO/124): the provisions on contributions and on the issue and valuation of bad-weather stamps do not apply to them; those for fidelity stamps do not apply to an employer established in an EU Member State whose workers already receive comparable benefits for the period of work in Belgium (see lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda).","evidenceIds":["e20","e21","e22"]}],"timing":[{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-28515294c67895ae608f94b3.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement replaces art. 1 § 2 and adds § 3; it leaves art. 1 § 1 unchanged. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","EN passage p-28515294c67895ae608f94b3 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The cited article 1 § 1 only sets the personal scope of the fidelity stamps CLA (agency workers and their agencies in, student contracts out); § 2 and the flexi-job agreement limit it further, see the exceptions; the duties themselves are in other articles (contributions in arts. 2 to 4, guidelines in art. 24).","Art. 6 of the flexi-job agreement speaks of workers employed \"by an undertaking referred to in art. 1\", while an agency worker is employed by the agency, which art. 1 names in a separate paragraph. The text does not say expressly that art. 6 covers agency workers with a flexi-job contract.","Whether § 2 on foreign employers also covers a foreign temporary work agency is not stated expressly."]}
```

## lk-55db2d4e-9368-4791-8cbd-e0f22d61e444

- inputSha256: `746f27e5e6b29cc693d297b9b97d13c4f150cab8afd6963696d7b5d2a37a238c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), fod-waso-working-time-and-reduction/p-45faf50505d414e8c0bd5190 (context), fod-waso-working-time-and-reduction/p-e0d25d476532a1335b17f056 (cited), fod-waso-working-time-and-reduction/p-bb3104041cc8664ac2316d94 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-b8b08e0a30b6416ccc171901 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-00afad57bd0d2751b223ed30 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-34a058fb3bd2964a419154f7 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-ba5e042e084085cb3b25d937 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-bb4a46d57ffa38260883c5c8 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-6b552064db50ca3d1cee19ac (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-264521b4f463d9654b38b068 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-21d5653731b15e4cadecc643 (cited), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), pc124-cao-2014-06-12-working-time-organisation/p-2688698f0d5fae4f0416e78b (context), pc124-cao-2014-06-12-working-time-organisation/p-9a5624df4e32b292b0ce1e56 (cited), pc124-cao-2014-06-12-working-time-organisation/p-e5922c1906aef793097309e4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-55db2d4e-9368-4791-8cbd-e0f22d61e444","kind":"threshold","title":"Labour Act art. 26bis §§ 1bis and 2bis: internal limit of 143 hours above the average (280 for certain PC 124 road works), and 91 hours a year the worker may ask not to count (raisable to 130 or 143); voluntary overtime is left out of the average","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°."},{"id":"e21","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-e0d25d476532a1335b17f056","quote":"De in de betrokken referteperiode gepresteerde overuren die geen recht doen ontstaan op inhaalrust (bv. vrijwillige overuren) worden niet meegerekend in de interne grens."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e24","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-e0d25d476532a1335b17f056","quote":"(Wekelijkse arbeidsduur (40u of CAO) X Aantal weken verstreken in de referteperiode) + 143 uren"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen."},{"id":"e29","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-00afad57bd0d2751b223ed30","quote":"1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen die hoofdzakelijk wegenwerken uitvoeren (met uitsluiting van het aanleggen van ondergrondse leidingen en -kabels) en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken;"},{"id":"e30","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-ba5e042e084085cb3b25d937","quote":"In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken."},{"id":"e31","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-bb4a46d57ffa38260883c5c8","quote":"Zij treedt in werking op 1 juli 2019."},{"id":"e32","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-21d5653731b15e4cadecc643","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e33","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-b8b08e0a30b6416ccc171901","quote":"Gegeven te Brussel, 6 maart 2020."},{"id":"e34","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-6b552064db50ca3d1cee19ac","quote":"van 1 april 2020"},{"id":"e35","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"arbeider kan kiezen om niet te recupereren bij"},{"id":"e36","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9a5624df4e32b292b0ce1e56","quote":"maximaal 143 uur per jaar gebracht."},{"id":"e37","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983."},{"id":"e38","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar."},{"id":"e39","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e40","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e41","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e44","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e47","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."}],"actor":{"text":"Employer and employee tracking overtime within the art. 26bis reference period, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e3","e7"]},"action":{"text":"At no point in the reference period may total hours worked exceed the permitted average times the weeks elapsed by more than 143 hours (280 hours for certain road works, see exceptions). At the worker's request 91 hours per calendar year of overtime under art. 25 or art. 26, § 1, 3° are not counted for the average or the internal limit. Voluntary overtime (art. 25bis) and overtime under art. 26, § 1, 1° and 2° are left out of the average without any request (art. 26bis, § 1); according to the FPS Employment (guidance, not law), overtime that gives no right to catch-up rest, such as voluntary overtime, does not count for the internal limit either.","evidenceIds":["e1","e3","e4","e20","e21"]},"conditions":[{"text":"The worker asks before the end of the pay period in which the hours were worked.","evidenceIds":["e5"]},{"text":"The permitted average is 40 hours a week or the working time fixed by the collective agreement that applies in the company, even if that agreement is not generally binding (arts. 26bis, § 1, and 28, § 4; the FPS Employment uses the same formula). Public holidays, rest days under a collective agreement and periods of suspension of the employment contract count as working time for the average (art. 26bis, § 1; see lk-cac3c222-329a-44f3-9796-ba332ae18595).","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"exceptions":[{"text":"A generally binding collective agreement may raise the 143-hour limit (§ 1bis), and so may the King where he has set a maximum higher than 65 hours under § 3. The 91 hours can be raised to 130 or 143 by procedures set by the King (§ 2bis).","evidenceIds":["e2","e6","e28"]},{"text":"Construction, road works: the limit is 280 hours for manual workers of companies that mainly carry out road works (not the laying of underground pipes and cables) and whom the authorities require to work at weekends, on public holidays or at night (arts. 1 and 3 of agreement 155213/CO/124 of 30 September 2019, in force from 1 July 2019, made generally binding by the royal decree of 6 March 2020, Gazette of 1 April 2020; see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b).","evidenceIds":["e29","e30","e31","e32","e33","e34"]},{"text":"Construction, hours not to be recovered: a PC 124 employer can raise the 91 hours to at most 143 a year through the accession procedure of agreement 123050/CO/124 of 12 June 2014 (made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015; art. 5, § 1; see lk-ee8be655-010c-4ce4-8927-636e8c204e33). Hours worked under art. 7 of royal decree no. 213 are not part of that quota; combined with overtime under art. 25 or art. 26, § 1, 3° the hours for which the worker may give up catch-up rest are at most 180 a year (art. 5, § 2; see lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455).","evidenceIds":["e35","e36","e37","e38","e39","e40","e41"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have a fixed limit of eight hours a day and forty hours a week, which the King may raise only where art. 26 applies (art. 31; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). They may do overtime only in the cases of art. 26 (art. 32, § 1) and take equal catch-up rest before the end of the following week, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83). The 143 hours give no room above those limits, and art. 33 has no choice to give up the rest.","evidenceIds":["e42","e43","e44","e45","e46","e47"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"Request before the pay period of the hours expires.","evidenceIds":["e5"]}],"quantities":[{"text":"Internal limit 143 hours (280 hours for the PC 124 road works in the exceptions); 91 hours per calendar year (130 or 143 by procedure).","evidenceIds":["e1","e3","e6","e30"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The accession procedure of the PC 124 agreement of 12 June 2014 also names the internal limit, but the Act itself has set that limit at 143 hours since 1 February 2017 (see lk-980fb672-e4d9-44be-a863-e2d8476f7a6a). The Act counts the 91 hours per calendar year; the agreement says \"per year\" without defining it.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; apart from the texts cited in the exceptions they are not covered here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","That voluntary overtime does not count for the 143-hour limit rests on FPS Employment guidance: § 1bis itself speaks of the total duration of the work performed and does not exclude it. The archived texts do not settle whether hours worked under art. 7 of royal decree no. 213 count for the average and the internal limit.","That art. 26bis, § 2bis, gives young workers no choice to give up catch-up rest is read from art. 33, which grants the rest without such a choice; the Act does not say so expressly."]}
```

## lk-78649ed2-bfa6-45ec-8e24-992c787ced06

- inputSha256: `fb966b5471c4108af8bbaef314208c9689547af98d0594e7be88e47faf105617`
- dependencyDigests: `{}`
- passages: joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78649ed2-bfa6-45ec-8e24-992c787ced06","kind":"exception","title":"PC 124 borders: chemical-product know-how, quarry stone-cutting, gardening, metal trusses, wooden coverings, logistics and seagoing dredging staff","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken"},{"id":"e2","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- timmerwerk, met uitzondering van het monteren van metalen gebinten;"},{"id":"e3","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comit"},{"id":"e4","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- steenhouwersarbeid, met uitzondering van die arbeid welke onder het Paritair Comit"},{"id":"e5","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comit"},{"id":"e6","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren."},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- injecteren van gevels en/of wanden, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- aanbrengen van voegen aan bruggen en/of wegen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- betonherstelling en/of betonhars, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- verwerking van scheikundige producten in het bouwproces en/of in het onderhoud of restauratie van gebouwen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;\n- bedekken en/of waterdichtmaken van bouwwerken en kunstwerken, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken;"},{"id":"e10","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;"},{"id":"e11","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"<KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>"},{"id":"e12","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"b) de ondernemingen die zich bezighouden met de fabricage en tevens het plaatsen van alle houten voorwerpen en produkten, die door bestemming onroerend worden, of enkel en alleen met het plaatsen ervan."},{"id":"e13","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"- bodemsaneringswerken, waarvoor geen specifieke chemische procédés worden gebruikt"}],"actor":{"text":"Joint Committee for construction.","evidenceIds":["e1"]},"action":{"text":"Its listed works carry stated exclusions; some of them point to other committees.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Insulation, façade injection, joints, concrete repair, chemical-product processing and waterproofing exclude making the chemical products and their further application where it needs special knowledge of chemical processes or techniques. Soil remediation is listed only where no specific chemical processes are used.","evidenceIds":["e1","e9","e13"]},{"text":"Carpentry excludes assembling metal trusses; wall and floor covering excludes wood. The exclusion of wood does not by itself take a fitter of wooden floors or wall coverings out of this committee: under art. 1, b), it is competent for undertakings that both make and fit, or only fit, wooden objects and products that become immovable by destination (see lk-67e95639-28d3-4660-bd83-c3159f4635fd; for undertakings whose main activity is making such objects see lk-54a13d0e-2324-4465-b1a9-44ce01c4e8c4).","evidenceIds":["e2","e7","e12"]},{"text":"Preparing playgrounds, sports grounds, parks and gardens is excluded when it is the side activity of an undertaking under the committee for horticulture.","evidenceIds":["e3"]},{"text":"Stone-cutting is excluded where it falls under the committee for quarrying.","evidenceIds":["e4"]},{"text":"Since 10 June 2007 undertakings assimilated to those doing only logistics for third parties are excluded, unless the activities are an inseparable part of a trading activity.","evidenceIds":["e5","e10","e11"]},{"text":"Since 1 July 2014 the committee is not competent for seagoing staff of undertakings doing dredging at sea.","evidenceIds":["e6","e8"]}],"limitations":["Research package rq-73709c455b6a78baffa20f52bb4e9ea3; reading of the royal decree of 4 March 1975 setting up the Joint Committee for construction (Gazette 19 April 1975, numac 1975030401), Justel consolidated text updated to 21 August 2014.","Archived metadata: entry into force 29 April 1975; amendments shown up to the royal decree of 4 August 2014 (in force 1 July 2014). Whether art. 1 was amended after August 2014 was not verified; current applicability is unverified.","The committee number 124 does not appear in this text; it comes from other sources.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Art. 1 attaches the committee to undertakings whose 'usual' (gewone) activities are of the listed kind and does not define that term; whether a given company has such an activity cannot be established from this text alone. That a normal activity need not be the main activity rests on FOD WASO guidance (see lk-32ead0a0-8118-493b-ad1b-e234c970064b).","The matching scope of the receiving committees (quarrying, merchant navy, chemicals) is in the royal decrees of 9 February 1971 and 5 July 1978, covered by separate propositions. Art. 1, a), has further exclusions that are not listed here: wholesalers in building materials whose workers fall under another committee because of the materials traded, and certain recovery and processing of plastic, chemical and other waste (see lk-fb23b9fc-6d0e-4ba0-963c-e6f3120c1927).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before relying on them.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","That a fitted wooden floor or wall covering becomes immovable by destination is an application of art. 1, b); the decree does not name floors or wall coverings there."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4

- inputSha256: `6f12a628777f63a2d4c262758e31946c244f268b14932762e29c711ed7ec577b`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), judicial-code-part-5-seizure-1967/p-fc12d8b5553c0fedae2f55b9 (cited), judicial-code-part-5-seizure-1967/p-75a003f886069aa348ad198f (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), judicial-code-part-5-seizure-1967/p-ea95c8ff476fccebdfd841c2 (context), judicial-code-part-5-seizure-1967/p-6f2e0a27b7c1424efe1e5e1f (cited), judicial-code-part-5-seizure-1967/p-af160afe01ed83fa1bec00df (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), attachable-wage-amounts-royal-decree-2025-12-03/p-dd747a73894ef8ca9094cbd9 (context), attachable-wage-amounts-royal-decree-2025-12-03/p-3feac6f7500d37d111cf7ff5 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-c2ed3987868894e8634e2c68 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-3645b60a4be4e93aa2f1beac (context), attachable-wage-amounts-royal-decree-2025-12-03/p-cf088cdd027ef4c683a74bc9 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-428e50feede8e1189a5a54d2 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-0dff0abc44776f6f7b75c740 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-71d6d8441780414e81ba8cf5 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-9bb49e9a79604ba3229b7452 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-475aca67bda4801a7cec0ac1 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-745798df6049aa96cd7e1ff1 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-cf77055152ef42e822494be7 (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4","kind":"threshold","title":"Wages can be assigned or seized only in slices: the net monthly amount up to a protected floor not at all, the next slices up to one fifth, 30% and 40%, above the top ceiling without limit; reduced per dependent child, all employment income aggregated, base amounts indexed yearly; maintenance debts are excepted; seizures and assignments are suspended during a collective debt settlement (Judicial Code arts. 1409-1412, 1675/7 and 1675/9)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal"},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal."},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"verminderd met [2 81 euro]2 per kind ten laste."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"is het aanvangsindexcijfer dat van de maand [2 november 2022]2."},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen"},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410,"},{"id":"e19","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203"},{"id":"e20","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"vindt bovendien toepassing op:"},{"id":"e22","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:"},{"id":"e23","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"81 x 133,07/123,47 = 87,297886 EUR"},{"id":"e24","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.316 x 133,07/123,47 = 1.418, 321212 EUR"},{"id":"e25","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.414 x 133,07/123,47 = 1.523, 940876 EUR"},{"id":"e26","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.560 x 133,07/123,47 = 1.681, 292622 EUR"},{"id":"e27","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.706 x 133,07/123,47 = 1.838, 644367 EUR"},{"id":"e28","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:"},{"id":"e29","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR."},{"id":"e30","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-cf088cdd027ef4c683a74bc9","quote":"van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing."},{"id":"e32","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier"},{"id":"e33","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e34","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"van de bewijsmiddelen bedoeld in artikel 1409quater"},{"id":"e35","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid."},{"id":"e36","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-71d6d8441780414e81ba8cf5","quote":"De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:"},{"id":"e37","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-9bb49e9a79604ba3229b7452","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:\n91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR."},{"id":"e38","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-0dff0abc44776f6f7b75c740","quote":"Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;"},{"id":"e39","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-475aca67bda4801a7cec0ac1","quote":"Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.\nDit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027."},{"id":"e40","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e41","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221,"},{"id":"e42","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.)"},{"id":"e43","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden."},{"id":"e44","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e45","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e46","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e47","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Deze laatste behouden evenwel hun bewarend karakter."},{"id":"e48","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor ov"},{"id":"e49","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor ov"},{"id":"e50","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald"}],"actor":{"text":"An employer (or other payer) that pays wages and receives a notice of assignment or seizure of those wages as third-party debtor (derde-beslagene).","evidenceIds":["e1","e14"]},"action":{"text":"Applies the statutory limits, except during a collective debt settlement (see the exceptions): of a worker’s monthly income from work, the part up to the protected floor is neither assignable nor attachable; the next slices are assignable or attachable only up to one fifth, 30% and 40% in total; the part above the top ceiling without limit.","evidenceIds":["e1","e3","e6","e4","e5","e7","e46"]},"conditions":[{"text":"The protected income of art. 1409 § 1 includes amounts paid under an employment contract, apprenticeship, statute or subscription, work under another’s authority outside an employment contract, and holiday pay. Income from other activities, and the benefits listed in art. 1410 § 1, such as unemployment benefits and payments by funds for subsistence security, follow the scale of art. 1409 § 1bis instead: the same floor and top ceiling, at most one fifth of the first slice and at most two fifths of everything between the second threshold and the top ceiling.","evidenceIds":["e1","e2","e17","e20","e21","e40"]},{"text":"Amounts are counted after deduction of tax and social security withholdings and of deductions under private and collective agreements on supplementary social security benefits, and income from several such sources received by the same person is aggregated to determine the attachable part.","evidenceIds":["e16","e35","e15"]},{"text":"The attachable amount is reduced per dependent child; the reduction applies from the month after the third-party debtor receives the worker’s declaration, if it has ten working days before the usual payment date, the child’s status is established by the form and one of the proofs of art. 1409quater, and the worker declares on honour that the child has no income above the amount set by the King or that its income was part of a joint tax return.","evidenceIds":["e8","e14","e32","e33","e34"]},{"text":"Meal vouchers that meet the conditions of art. 19bis of the royal decree of 28 November 1969 are not attachable or assignable at all.","evidenceIds":["e9"]}],"exceptions":[{"text":"The limits do not apply when the assignment or seizure is made for maintenance obligations under the listed Civil Code articles.","evidenceIds":["e18","e19"]},{"text":"The limits also do not apply when the pay must be paid out to the spouse or another beneficiary under the Civil Code articles listed in art. 1412, 2°, or when the court has applied art. 387ter, second paragraph, of the Civil Code (art. 1412, 3°). Where part of the pay is already taken for one of the reasons of art. 1412, the pay can be assigned or seized for another reason only up to the amount set by the slices, less what was assigned, seized or paid to the spouse or beneficiary for that reason (art. 1412, last paragraph).","evidenceIds":["e18","e41","e42","e50"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, seizures to obtain payment and assignments are suspended, also those made before; earlier seizures keep only their conservatory effect. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6) until the settlement plan ends, is rejected or is revoked. The court registry notifies the worker's debtors concerned, such as the employer; from receipt the employer pays every sum due to the worker into the account that the debt mediator has opened for this, not to the seizing creditor or the assignee, and withholds nothing on the basis of the slices.","evidenceIds":["e43","e44","e45","e46","e47"]},{"text":"The wage of a minor cannot be assigned on the basis of a consumer or mortgage credit agreement, whatever the slice (Code of Economic Law, arts. VII.89 and VII.147/2; lk-e28fad42-2512-4d0b-b508-050150199e3f).","evidenceIds":["e48","e49"]}],"timing":[{"text":"The base amounts are indexed each year on the smoothed health index of November (base index November 2022); new amounts take effect on 1 January of the following year. The King also adjusts them during the year when the index has moved by more than 5% since the last adjustment. The amounts of the royal decree of 3 December 2025 (index of November 2025) apply from 1 January 2026 to 31 December 2026. The amounts of the royal decree of 9 December 2026 (index of November 2026) replace them from 1 January 2027.","evidenceIds":["e10","e11","e12","e13","e31","e22","e30","e36","e38"]}],"quantities":[{"text":"Base amounts in the archived text (index November 2022), per calendar month: not attachable up to EUR 1,316; one fifth of the slice EUR 1,316-1,414; 30% of the slice EUR 1,414-1,560; 40% of the slice EUR 1,560-1,706; no limit above EUR 1,706; reduction EUR 81 per dependent child.","evidenceIds":["e7","e6","e4","e5","e3","e8"]},{"text":"Amounts from 1 January 2026 to 31 December 2026 (royal decree of 3 December 2025, arts. 1 and 2), per calendar month, for the income of art. 1409 § 1: not attachable up to EUR 1,419; one fifth of the slice EUR 1,419-1,524; 30% of the slice EUR 1,524-1,682; 40% of the slice EUR 1,682-1,839; no limit above EUR 1,839; reduction EUR 88 per dependent child. For the income of § 1bis: at most one fifth of the slice EUR 1,419-1,524 and two fifths of the slice EUR 1,524-1,839; the other amounts are the same.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e20","e6","e38"]},{"text":"Amounts from 1 January 2027 (royal decree of 9 December 2026, arts. 1 and 2), per calendar month, for the income of art. 1409 § 1: not attachable up to EUR 1,478; one fifth of the slice EUR 1,478-1,588; 30% of the slice EUR 1,588-1,752; 40% of the slice EUR 1,752-1,916; no limit above EUR 1,916; reduction EUR 91 per dependent child. For the income of § 1bis: at most one fifth of the slice EUR 1,478-1,588 and two fifths of the slice EUR 1,588-1,916; the other amounts are the same.","evidenceIds":["e36","e37","e38","e7","e6","e4","e5","e3","e8","e20","e40"]},{"text":"Income ceilings for a dependent child from 1 January 2027 (notice published with the royal decree of 9 December 2026): EUR 4,167, EUR 6,019 and EUR 7,632. Which ceiling applies to which child is set in art. 1, fourth paragraph, of the royal decree of 27 December 2004, which was not read.","evidenceIds":["e39","e33"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","Some quotes were cut and stop mid-phrase. Read the original before relying on the wording.","The euro amounts in the Judicial Code text are base amounts tied to the November 2022 index; do not apply them directly. The 2026 amounts come from the royal decree of 3 December 2025 (attachable-wage-amounts-royal-decree-2025-12-03, Justel text); their start date of 1 January 2026 comes from the note published with it and from art. 1409 § 2. The 2027 amounts come from the royal decree of 9 December 2026 (Gazette of 17 December 2026, wage-seizure-amounts-royal-decree-2026-12-09). Its articles have no start clause; the date of 1 January 2027 stands in its preamble and follows from art. 1409 § 2. Art. 2 of each decree lists the amounts in the order of art. 1: the reduction per child, then the four thresholds from low to high. The index factors printed in art. 1 of the 2026 decree contain misprints and are not quoted; the rounded amounts of art. 2 were recalculated from the base amounts and agree.","The procedure for the third-party debtor (declarations, payment to the creditor, the central register of notices) is not set out here; see lk-1bfd87fe-7b67-436b-8c60-d93733da988d for the simplified tax garnishment and lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3 for the assignment of wages. Art. 1410 lists further benefits under the same limits and benefits that are never attachable; only those most relevant to construction workers are summarised.","For Flie: Flie does not compute pay or deductions; the company’s payroll provider applies any assignment or seizure. Flie must not compute attachable amounts or present them as correct. This is an interpretation.","Art. 1410 § 1 opens with “Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op:”; the quote starts after the list of paragraphs.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the Wage Protection Act of 12 April 1965 is archived as wage-protection-act-1965 (Justel consolidated text updated to 14 April 2026) and its chapter on assignment of wages (arts. 27 to 35) was read. It does not contradict the claims, which rest on the Judicial Code, and adds the procedure for an assignment: a deed separate from the main obligation, on pain of nullity (art. 27, p-83f398a454ce6fc766591b23); the assignment takes effect only after the assignee has notified the worker of the intention to execute it, sent the employer confirmation of that notice and, after the opposition period, sent the employer its decision to execute (art. 28, p-6599dbc135a0302c7ae14e29), the notice to the worker enclosing the dependent-child declaration form (art. 28bis); the worker may oppose within ten days by informing the employer, who must inform the assignee within five days and may then withhold nothing until the justice of the peace validates the assignment (arts. 29 and 31); notices by registered post or bailiff's writ. For the notices to the employer, art. 30 also allows an electronic procedure, but only after prior agreement between sender and recipient and, where the employer is a private undertaking, only once a royal decree setting the detailed rules is in force (art. 30 § 2, p-888f8acfb006f03cc2aff938); no such royal decree was looked for or found in the archive, so do not assume that electronic notice is valid; the chapter does not apply to an assignment in an authentic deed (art. 34, p-b09b01a7dbd107609bf7238d). The yearly amounts are archived separately (see above). Current force not certified.","Whether an adjustment during 2026 under § 2bis changed the 2026 amounts was not checked in the Belgian Official Gazette; the list of adjustments under art. 1409 in the archived Justel text names none after the royal decree of 3 December 2025. The texts read do not say whether pay for December 2026 that is paid in January 2027 follows the 2026 or the 2027 amounts.","LR7 improvement 2026-12-24: added the amounts that apply from 1 January 2027 from the archived royal decree of 9 December 2026, gave the 2026 amounts their end date, stated the separate scale of § 1bis with its amounts, and replaced the remark that the 2027 amounts were only reported by secondary sources; added the two further cases of art. 1412 and the condition for electronic notices to a private employer."]}
```

## lk-9408cb62-ece6-4817-b360-74149f2fa0da

- inputSha256: `822783db126700e33cf7f4d7b0c26bfcb8b163e1b7bd2a770ddf71ecc006e1b8`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-f0e8a44a011b49a422cf011f (context), fps-employment-posting-sheet-pc124-en/p-453e541c5ea228bed0a9d6d6 (cited), fps-employment-posting-sheet-pc124-en/p-583fee2be53e569af42e5c0c (cited), fps-employment-posting-sheet-pc124-en/p-f83f5e647cffb7f5041aec3d (cited), fps-employment-posting-sheet-pc124-en/p-dfd9a2b9f2ed8378dd703d34 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (cited), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (context), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (cited), fps-employment-posting-sheet-pc124-en/p-fa00ea582478f59b5bb5fa7b (cited), pc124-cao-2005-12-22-working-time/p-dbcdc2276a50940e23cfc77b (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (cited), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (context), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (context), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), fps-employment-posting-sheet-pc124-en/p-d73ecbc01be3663b81e7fd2f (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-51ce779de9f4a93954cf8def (context), labour-act-1971/p-e680b244339027f674172ea0 (cited), labour-act-1971/p-121770d601780853e9c32a7a (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-dee7a943341c21bf9b2efb93 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-9387178d83aa37beedbfe764 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-fc8646689f8f244273a296bb (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-ac6f12ceaa001d121298dc09 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-e0dce4efa31adeb4ff289012 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-85285b7dac88069920fbc1ed (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9408cb62-ece6-4817-b360-74149f2fa0da","kind":"definition","title":"PC 124 working-time organisation CLA (78810): applies to full-time manual workers; normal week of 40 hours over Monday to Friday with compulsory rest on Saturday and Sunday, subject to the derogations of arts. 53 (six-day spread), 53bis (students on Saturday) and 54 (Saturday work in building-materials trade) and to Saturday work of up to 96 hours a year under royal decree no. 213 art. 7 § 2, to the rules for dredging, and to the derogations in the laws on working time and rest days (Act of 6 April 1960 art. 5), such as accidents and urgent work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-453e541c5ea228bed0a9d6d6","quote":"Art. 5. The provisions of this Agreement shall apply to blue collar workers who are full-time employed."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f83f5e647cffb7f5041aec3d","quote":"Art. 8. The normal working week is 40 hours and is spread over the first five days of the week with"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-583fee2be53e569af42e5c0c","quote":"Art. 6. In compliance with the applicable procedures, the employer may adapt the production time, the"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"travail est fixée à 40 heures et est répartie sur les"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"obligatoire le samedi et le dimanche."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fae96c201b46df57eaa899fc","quote":"applicables, l'employeur peut adapter le temps de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"1965 sur le règlement de travail."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5e30c0204028d7a496562ce2","quote":"délai d'avertissement est d'au moins 24 heures à"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-aa030808effcd61b2fe65905","quote":"Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"l'article 8 peut s'effectuer sur les six jours de la"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux subissant l'influence des marées;"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"• les travaux qui, en raison de leur nature"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"spécialisées chargées de procéder à l'entretien"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1cb175964a2c8a4ba378d5e7","quote":"A défaut d'une délégation syndicale, la répartition"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"\"Article 53bis. Par dérogation à l'article 4, 2° de la"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"étudiants le samedi. Cette occupation s'effectue"},{"id":"e18","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"d'en informer par écrit le Président de la"},{"id":"e19","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"\"Article 54. Avec l'accord de l'ouvrier et moyennant"},{"id":"e20","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"du samedi pour l'ouvrier au service de la clientèle ce"},{"id":"e21","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"jour dans les entreprises de négoce de matériaux de"},{"id":"e22","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"compensatoire d'une durée équivalente aux heures"},{"id":"e23","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"le courant de la semaine suivante soit, par tranches"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"aussi être dérogé au repos obligatoire du samedi"},{"id":"e25","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"l'exception de la livraison de béton prêt à"},{"id":"e26","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen."},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa00ea582478f59b5bb5fa7b","quote":"Art. 54. In agreement with the blue collar worker and by authorization of the Joint Bargaining"},{"id":"e28","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2"},{"id":"e29","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider."},{"id":"e30","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De gevallen waarin op zaterdag kan gewerkt worden, zijn :"},{"id":"e31","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;"},{"id":"e32","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;"},{"id":"e33","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"de werken die om technische redenen niet combineerbaar zijn met andere activiteiten."},{"id":"e34","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging."},{"id":"e35","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag"},{"id":"e36","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever."},{"id":"e37","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"staan van het cliënteel op zaterdag en"},{"id":"e38","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"de la clientèle le samedi et qui sont occupés dans"},{"id":"e39","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"effectivement le samedi, doivent recevoir au"},{"id":"e40","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e43","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e44","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>"},{"id":"e45","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen."},{"id":"e46","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e47","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e48","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :"},{"id":"e49","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;\n5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen."},{"id":"e50","sourceId":"labour-act-1971","passageId":"p-e680b244339027f674172ea0","quote":"1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;\n3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging"},{"id":"e51","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze"},{"id":"e52","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken."},{"id":"e53","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e54","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-9387178d83aa37beedbfe764","quote":"met uitzondering voor de baggerwerken die onderhavig zijn aan de invloed van de getijen.\nNochtans, voor de baggerwerken in ploegverband, mag er de zaterdag tot zes uur gewerkt worden en in dit geval wordt het oorspronkelijk weekloon gewaarborgd."},{"id":"e55","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e56","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-e0dce4efa31adeb4ff289012","quote":"niveau nieuwe arbeidsregelingen in te voeren op basis van de"},{"id":"e57","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e58","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e59","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e60","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e61","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e62","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e63","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e64","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e65","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers of full-time PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"The working-time organisation CLA applies to full-time manual workers; the normal working week is 40 hours spread over the first five days of the week with compulsory rest on Saturday and Sunday, subject to the exceptions below.","evidenceIds":["e1","e2","e4","e5","e6"]},"exceptions":[{"text":"Art. 53: the 40-hour week may be spread over the six days of the week by agreement between the employer and the union delegation (without a union delegation, between the employer and the worker) for work influenced by the tides, work that by its nature is subject to interruptions of varying duration, and work by specialised teams maintaining and repairing company equipment.","evidenceIds":["e10","e11","e12","e13","e14","e15"]},{"text":"Art. 53bis (inserted by CLA 123050 and replaced by CLA 181723 from 1 July 2023): by derogation from art. 4, 2° of the Act of 6 April 1960, students may be employed on Saturday under the rules on student employment; a separate CLA (11 September 2014) sets the procedure, including written notice to the chairman of Joint Committee 124.","evidenceIds":["e16","e17","e18"]},{"text":"Art. 54 (as replaced by CLA 96322 from 1 October 2009 and supplemented by CLA 181723): with the worker's agreement and the Joint Committee's authorisation, compulsory Saturday rest may be derogated from for a worker serving customers that day in a building-materials trading firm; the worker gets compensatory rest of equal duration, on a fixed day in the following week or in full days of 8 hours on a Monday. By specific authorisation the same applies to Saturday delivery of building materials (not ready-mixed concrete); workers who serve customers on Saturday and are employed in firms that actually deliver on Saturday get at least the category II wage.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27","e37","e38","e39"]},{"text":"Art. 6-7: in compliance with the applicable procedures the employer may adapt production time, working time and schedules to fluctuations in activity; schedule changes are made under the Act of 8 April 1965 on work rules, with a notice period stated in the work rules of at least 24 hours save exceptional situations.","evidenceIds":["e3","e7","e8","e9"]},{"text":"Royal decree no. 213 of 26 September 1983, art. 7 § 2 (legislation outside this CLA): by derogation from the Saturday-work ban of art. 4, 2° of the Act of 6 April 1960, work may be done on Saturday in PC 124 firms for 96 hours per calendar year per manual worker, only for work that cannot be done at any other time, work where simultaneous construction and other activities at the same place create a risk to the safety or health of workers or third parties, and work that for technical reasons cannot be combined with other activities. It needs the agreement of the majority of the union delegation (without a delegation, a protocol of accession), carries a 50% wage supplement per Saturday hour, and is always voluntary, recorded in a written agreement signed by worker and employer at the latest when the work starts. The full rule, including compensatory rest and the accession procedure, is recorded in lk-de12268b-a577-454e-9707-0dfe146fd270.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36"]},{"text":"Act of 6 April 1960, art. 5 (legislation outside this CLA): the bans on Saturday and Sunday work do not affect the derogations in the laws and decrees on working time and rest days. Under art. 12 of the Labour Act the following may be done on Sunday where normal operation does not allow it on another day: supervision of the premises; cleaning, repair and maintenance needed for regular operation; work to deal with an accident that has happened or threatens; urgent work on machines or equipment and work required by an unforeseen necessity; and work to prevent damage to raw materials or products. Other Sunday derogations, and the narrower rule for young workers, are in lk-5546fcc4-5703-4e5b-9f81-4a9fe4bdd9b1. Art. 26 allows the working-time limits to be exceeded for accidents, urgent work on machines or equipment and, with the prior agreement of the union delegation or, where that cannot be asked, notice afterwards, unforeseen necessity. Unless the schedule is in the work rules, the social inspector of the district is notified in writing at the latest the day before, or within 24 hours after the start where that was not possible (royal decree of 30 May 1960, art. 2; lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb). An employer without work rules available at the place of the works cannot use these derogations. Sunday work gives catch-up rest within the next six days (Labour Act art. 16; lk-1fc2838a-c7e0-4a48-b80e-6456fb6c3ce3).","evidenceIds":["e45","e46","e47","e48","e49","e50","e51","e52","e53"]},{"text":"Dredging firms (agreement 116029/CO/124 of 13 June 2013, art. 13, generally binding by the royal decree of 21 February 2014): the five-day spread does not apply to dredging influenced by the tides, and dredging in shifts may be done on Saturday 'tot zes uur', with the original weekly wage guaranteed. The text does not settle whether this means up to six hours or until six o'clock.","evidenceIds":["e54","e55"]},{"text":"Art. 3 § 2: the CLA does not restrict the possibility for a firm to introduce its own new working arrangements under the Act of 17 March 1987 and National Labour Council agreement no. 42. Which derogations from the weekend rest that Act allows was not verified; its text is not archived.","evidenceIds":["e56"]}],"timing":[{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e57","e58","e59","e60","e61","e62","e63","e64","e65"]}],"limitations":["Research package rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-583fee2be53e569af42e5c0c, p-f83f5e647cffb7f5041aec3d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The CLA text and the royal decree declaring it generally binding are cited separately; check later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","The 38-hour annual average (via rest days) is covered by lk-68bff9be-2200-4e42-b2a7-06fc1e98d246 (batch P1-035, FR); the EN statement in p-7a8c3d24f71275b4942f1c09 says the same and is not repeated. EN p-f83f5e647cffb7f5041aec3d and p-583fee2be53e569af42e5c0c are context.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time) is now cited for arts. 5, 6, 7 and 8, with the derogations of arts. 53, 53bis and 54 from the deposited amending CLAs of 8 October 2009 (96322, pc124-cao-2009-10-08-working-time-amendment) and 26 June 2023 (181723, pc124-cao-2023-06-26-working-time-organisation) and the student CLA of 11 September 2014 (123592, pc124-cao-2014-09-11-student-saturday-work). Without these derogations the Saturday-rest statement would flag lawful work. The art. 6 permission, formerly listed as a condition, is now recorded with art. 7 as an adjustment the CLA allows. The other regimes of the same CLA change the daily or weekly hours, not the Saturday rest: 9 hours a day under royal decree no. 213 art. 7 (art. 9), the sectoral flexible week (arts. 13-28, lk-b18f1288-1abf-4994-9411-b8616a268719, lk-dc71afc9-dcf8-4124-b83e-682be982db41), the 10-hour day (arts. 29-35, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12). Art. 54 and art. 53bis are also recorded in lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and lk-fa755712-94ea-4aa6-a70c-e3400a200bcf.","LR5 improvement 2026-12-11: added the Saturday-work derogation of royal decree no. 213 art. 7 § 2 (archived Justel consolidated text, royal-decree-213-1983 p-20dca576856104e5d0c74265; 96 hours per the Justel note of the Act of 23 April 2015 art. 18, in force 27 April 2015) as an exception, and corrected art. 54: the category II wage is for workers who serve customers on Saturday in firms that actually deliver on Saturday, not for all workers of those firms. The earlier limitation that the other regimes change only daily or weekly hours holds for the CLA's own chapters (art. 9 implements art. 7 of the decree for the 9-hour day) but not for art. 7 § 2 of the decree, which permits Saturday work directly. No graph edge is added here: the exception record lk-de12268b-a577-454e-9707-0dfe146fd270 would carry an EXCEPTION_TO edge to this record, and that record is outside this package."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e40","e41","e42","e43","e44"],"note":"Start of the latest wording quoted here: art. 53bis as replaced and the addition to art. 54, both by the CLA of 26 June 2023. Other parts started earlier: the CLA of 22 December 2005, with the basic hours rules, on 1 January 2006; the replaced art. 54 on 1 October 2009; the student procedure on 1 September 2014; and the 96 Saturday hours of royal decree no. 213 on 27 April 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30

- inputSha256: `963035063ef28d5a622aeaa630937b1fa5508136ef8a1088138f154c33fe0908`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e2e1a4df97b6e1e79fd13dcd (context), fps-employment-posting-sheet-pc124-en/p-37a6eca33d8a2caebf6c1505 (cited), fps-employment-posting-sheet-pc124-en/p-f73262305b26d2200fdbdbfb (cited), fps-employment-posting-sheet-pc124-en/p-eb52ed739533b96a3b4e5b74 (context), fps-employment-posting-sheet-pc124-fr/p-d97cf598863e8beab37bc425 (context), fps-employment-posting-sheet-pc124-fr/p-854acaa8eb7e66ad09e29083 (cited), fps-employment-posting-sheet-pc124-fr/p-7afe4c5e8938c34a84e75191 (cited), fps-employment-posting-sheet-pc124-fr/p-2fe3b97ca0dd7a2b28417be9 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-a8bfbbfc7c06081c7f3e16f7 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-120a449c2c9f4e735430be90 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (context), pc124-dredging-binding-royal-decree-2014-02-21/p-b906e9b405fd296b0b473222 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e1bce366edea9824e1ae2bd4 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-4f766f064a00ed0a02fd4ad1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (context), pc124-worker-categories-cao-binding-2015-04-10/p-2064c8990f5f888ef1f485aa (context), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30","kind":"definition","title":"PC 124 categories IIA and III: above-average category II workers, marble and stone cutters, drivers under 18 t (IIA); skilled tradespeople with three years' practice and drivers of 18 t or more (III); ready-mixed concrete, dredging and category IV functions have their own rules (see exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"• for the workers who are in possession of a final diploma awarded by a vocational training"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-854acaa8eb7e66ad09e29083","quote":"Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e19","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"naar het oordeel van de werkgever blijk geven van een meer dan"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"vak sedert ten minste drie jaar met een normale vaardigheid en een"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"Dit driejarig tijdvak kan naar het oordeel van de werkgever worden"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"- voor de afbrekers en verwijderaars van asbest of van asbest-"},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"van 18 ton en meer worden gelijkgesteld met arbeiders van de"},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e31","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e32","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"asbest of van asbesthoudende materialen, zijn eveneens van toepassing"},{"id":"e33","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e34","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e35","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e36","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e37","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e38","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e39","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"bereiding of het vervoer van stortklaar beton en met het onderhoud"},{"id":"e40","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"nieuwkomers in het beroep van betonmixerchauffeur en pomp-"},{"id":"e41","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"betonmixerchauffeur en pompbedienaar, na 1 jaar"},{"id":"e42","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"ervaring in dit beroep op voorwaarde dat het attest van betonmixer-"},{"id":"e43","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die"},{"id":"e44","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"ingeschreven in de opleiding om het bedoelde attest te halen, gaan"},{"id":"e45","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"automatisch over naar categorie IV;"},{"id":"e46","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"De arbeiders die de onderstaande machines besturen, dienen even-"},{"id":"e47","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e48","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één"},{"id":"e49","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"- dieseldumpers;"},{"id":"e50","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e51","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-6707a7a4d48794e1501d1322","quote":"- de bedienaars van teersproeimachines op vrachtwagen voor"},{"id":"e52","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-a8bfbbfc7c06081c7f3e16f7","quote":"of van asbesthoudende materialen : de arbeiders die zelfstandig de"},{"id":"e53","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-a8bfbbfc7c06081c7f3e16f7","quote":"werkplaats kunnen klaarmaken."},{"id":"e54","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e55","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e56","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"categorie II A (zelfde werkgever). Naar het oordeel van de werkgever"},{"id":"e57","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden"},{"id":"e58","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e59","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel"},{"id":"e60","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Het loon van de arbeiders wordt als volgt vastgesteld :"},{"id":"e61","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-3c723680a539f7f1bf3f34d1","quote":"21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e62","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-58984f4370748d1aac169c9d","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,"},{"id":"e63","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-58984f4370748d1aac169c9d","quote":"geldt de huidige collectieve arbeidsovereenkomst."}],"actor":{"text":"Employer classifying a PC 124 manual worker in category IIA or III.","evidenceIds":["e1","e3"]},"action":{"text":"Category IIA: category II workers with more than average ability in the employer's opinion; category II workers in marble and white/blue stone cutting companies; drivers of company vehicles under 18 t loading capacity. Category III: workers who know their trade thoroughly through serious apprenticeship and have practised it skilfully for at least three years; drivers of motor vehicles of 18 t or more; drivers of other trucks with at least 3 years' experience (all subject to the exceptions below: experienced concrete-mixer drivers, for example, are in category IV).","evidenceIds":["e1","e2","e3","e5","e6","e8","e24","e25","e26","e29","e30","e41","e42"]},"exceptions":[{"text":"The three-year period may be reduced (at the employer's discretion) for holders of a vocational school final diploma and for asbestos demolition and removal workers (also those of art. 11bis, see below).","evidenceIds":["e4","e7","e27","e28","e31","e32","e33","e34"]},{"text":"Asbestos demolition and removal workers who use specific protective equipment and are exposed to the asbestos risk also move up under art. 6 (category II), as replaced from 1 December 2021: their wage rises to at least that of category II A once they have the person's certificate after 32 hours of basic training and two positive evaluations with the same employer, and after a positive evaluation they move to category III after 2 years. New entrants not enrolled in the certificate training within the year after recruitment move to category II A automatically after 1 year.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Since 1 December 2021 the category provisions for asbestos demolition and removal workers, both above, also apply to workers engaged in processing and removing weakly bound asbestos waste (art. 11bis, inserted by art. 4 of agreement 172483/CO/124; see lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e31","e32","e33","e34","e21"]},{"text":"Ready-mixed concrete (art. 11): manual workers who prepare or transport ready-mixed concrete, or do the related maintenance, have their own list of functions, which takes the place of the drivers' rules above. Newcomers to the job of concrete-mixer driver or pump operator are in category III. After one year's experience in that job they are in category IV if they have obtained the attest of concrete-mixer driver and/or pump operator; newcomers who were not enrolled in the training for that attest during their first year move to category IV automatically (see lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44).","evidenceIds":["e39","e40","e41","e42","e43","e44","e45"]},{"text":"Art. 9 places some workers in category IV, even if they also meet a description of category II A or III above. Operators of the machines it lists, among them diesel dumpers, receive the category IV wage when the machine develops at least 50 hp and they have at least two years' practice (one year after certain recognised courses; see lk-d8834d9f-1065-4251-bc28-88b037e5f2a0). Its other cases include operators of lorry-mounted tar-spraying machines and, in asbestos removal undertakings, workers who can prepare the work site independently.","evidenceIds":["e46","e47","e48","e49","e50","e51","e52","e53"]},{"text":"Starters with a construction diploma from full-time education (category I A, art. 5) move to category II A within at most 24 months of recruitment with the same employer, without the test of above-average ability of art. 7. The same applies to workers recruited after an individual vocational training (see lk-8c17c6ec-6ecd-452f-be3b-7c299b071967).","evidenceIds":["e54","e55","e56","e57","e58"]},{"text":"Dredging: for workers on board dredging equipment and certain dump workers of dredging undertakings, art. 4 of the supplementary agreement of 13 June 2013 (116029/CO/124, made generally binding by the royal decree of 21 February 2014) fixes the category for each function, often with a percentage on top. The present agreement applies to them only in cases that the supplementary agreement does not cover (art. 3; see lk-cdf16042-0bae-485c-9609-f7a238c273ed).","evidenceIds":["e59","e60","e61","e62","e63"]}],"timing":[{"text":"Arts. 5, 7, 8, 9 and 11 of agreement 123570/CO/124 are in force from 1 July 2014. The agreement was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), whose annex reproduces them. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 July 2014 is less than a year before 29 April 2015, so they are generally binding from 1 July 2014.","evidenceIds":["e24","e26","e35","e36","e37","e38","e22","e23"]},{"text":"The asbestos rule of art. 6 of agreement 123570/CO/124 was replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021 and made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule and art. 11bis are generally binding from 22 December 2021.","evidenceIds":["e18","e19","e20","e21","e22","e23","e31"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Sources: the royal decree of 10 April 2015 with agreement 123570/CO/124 as annex (pc124-worker-categories-cao-binding-2015-04-10, arts. 3, 5, 7, 8, 9 and 11), the royal decree of 14 October 2022 with agreement 172483/CO/124 as annex, and the FPS Employment posting information sheets for joint committee 124 (English and French versions, latest modification 13/10/2026; official guidance, not law). Art. 8 also lists example functions of category III, which are not set out here. Amendments after 2022 were not searched for.","Category IV (art. 9) and the function list of art. 11 are covered only as far as the exceptions state; art. 9 names more functions, including some that art. 8 does not list.","The asbestos route is set out in full in lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, and category I A (art. 5) in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Art. 8 also names drivers of mixer lorries among its examples of category III functions. The agreement does not say how that relates to art. 11; art. 11 is read here as the special rule for workers who prepare or transport ready-mixed concrete."]}
```

## lk-de12268b-a577-454e-9707-0dfe146fd270

- inputSha256: `aa3cfe03d7d4b4f471e92450c8d677b7056af19e54ee3fcbbc782888f59e92cf`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-6f195a710def9d1c0ab605dd (context), fps-employment-posting-sheet-pc124-en/p-3c1444c69cc4a3119acd70e8 (cited), fps-employment-posting-sheet-pc124-en/p-64807aaa6661ed3ad0e1451c (context), fps-employment-posting-sheet-pc124-fr/p-b2d961c6fef18176a4f06daa (context), fps-employment-posting-sheet-pc124-fr/p-2e11a8c0aefc76448c6aa7ae (cited), fps-employment-posting-sheet-pc124-fr/p-af2ada328570ae84734e66bd (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fps-employment-posting-sheet-pc124-nl/p-90ba00f2f6f4b32fcfee839d (context), fps-employment-posting-sheet-pc124-nl/p-ca8a8336ddb2e8c4c6dbc789 (cited), fps-employment-posting-sheet-pc124-nl/p-d549923fe931176c9fe1d98a (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), construction-works-act-1960/p-fe1d1ca5e81626ec3fc990c0 (cited), construction-works-act-1960/p-66615fc5718399624c7d620f (context), construction-works-royal-decree-1960-05-30/p-9c57da9b23a6f8e43487692d (context), construction-works-royal-decree-1960-05-30/p-786add300069e82447109033 (cited), construction-works-royal-decree-1960-05-30/p-df5fbebc44bc66b44d5a9b63 (context), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-ad623f544f59068205dde56b (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-85285b7dac88069920fbc1ed (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-f4ba973c8d0872ff68229ba0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-728b18771bc62a5ca8288666 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3c19fa6b233ff5f6544c93c9 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-73b58676f3c4ffe6aaa858a0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-6ee3651e4ea4bb73486963ea (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2a2595f501f222615644ea1b (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-70c34d53e1085a923e1f6011 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-bc696f8ead638c1101099069 (cited), pc124-working-time-cao-binding-2010-06-13/p-a9c9b7feef56affab24749b4 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (cited), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de12268b-a577-454e-9707-0dfe146fd270","kind":"obligation","title":"PC 124 Saturday work (royal decree no. 213, art. 7 § 2): up to 96 hours per calendar year per worker in three listed cases, always voluntary, with a 50% supplement per hour and optional compensatory rest; at most 11 hours a day and 50 hours a week in all (Labour Act, art. 27); not as overtime for pregnant or breastfeeding employees (art. 44), and only within their own limits and rest days for young workers (arts. 31 and 32)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"§ 2. Notwithstanding the prohibition of Saturday work referred to in art. 4, 2 °, of the Act of 06/04/1960"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"under national law, allowing Saturday work, work may be performed on Saturday in the companies for"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"were performed, may be granted compensatory days of rest. A wage supplement of 50% is allocated"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"hours specified in § 1, 1st paragraph."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"1. work that cannot be carried at any other time;"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"Working on Saturdays is always done on a voluntary basis."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-2e11a8c0aefc76448c6aa7ae","quote":"vertu d'une loi qui permettent de travailler le samedi, dans les entreprises visées à l'article 1er, il est"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-2e11a8c0aefc76448c6aa7ae","quote":"Le travail du samedi se fait toujours sur base volontaire."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-2e11a8c0aefc76448c6aa7ae","quote":"2. les travaux pour lesquels l'exécution simultanée d'activités de construction et d'autres"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens"},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats."},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-ca8a8336ddb2e8c4c6dbc789","quote":"activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-ca8a8336ddb2e8c4c6dbc789","quote":"Het werken op zaterdag gebeurt steeds op vrijwillige basis."},{"id":"e15","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider."},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>"},{"id":"e17","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e18","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e20","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft."},{"id":"e21","sourceId":"construction-works-act-1960","passageId":"p-fe1d1ca5e81626ec3fc990c0","quote":"De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen."},{"id":"e22","sourceId":"construction-works-royal-decree-1960-05-30","passageId":"p-786add300069e82447109033","quote":"moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"die nog onderworpen is aan de deeltijdse leerplicht"},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"wordt als arbeidsduur beschouwd."},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-f4ba973c8d0872ff68229ba0","quote":"de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld."},{"id":"e40","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-73b58676f3c4ffe6aaa858a0","quote":"De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-73b58676f3c4ffe6aaa858a0","quote":"werken die worden beïnvloed door de getijden;"},{"id":"e43","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-70c34d53e1085a923e1f6011","quote":"is het toegestaan om in de ondernemingen zoals bedoeld in artikel 1 op zaterdag studenten te werk te stellen."},{"id":"e44","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-23b8e09ba284f61f6ec9d16d","quote":"In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen."},{"id":"e45","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-bc696f8ead638c1101099069","quote":"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd)."}],"actor":{"text":"PC 124 companies and their manual workers (royal decree no. 213, arts. 1 and 7 § 2; for young workers and for pregnant or breastfeeding employees, see the exceptions).","evidenceIds":["e1","e7","e17"]},"action":{"text":"By derogation from the Saturday-work ban of the Act of 6 April 1960 (art. 4, 2°), Saturday work is allowed up to 96 hours per calendar year per worker, always on a voluntary basis, subject to the conditions and exceptions below.","evidenceIds":["e1","e2","e6","e7","e8","e14"]},"conditions":[{"text":"Under art. 7 § 2 only for: (1) work that cannot be done at any other time; (2) work where simultaneous construction and other activities at the same place would create a risk to safety or health; (3) work that for technical reasons cannot be combined with other activities.","evidenceIds":["e5","e9","e13"]},{"text":"Not shown on the posting sheet, but in the archived consolidated text of royal decree no. 213, art. 7 § 2 (legislation): Saturday work needs the agreement of the majority of the union delegation; without a union delegation, the employer signs a protocol of accession with at least one worker, co-signed by the regional union secretaries where present. The worker's voluntary choice must be recorded in a written agreement signed by worker and employer at the latest when the work starts, and that agreement is kept on site.","evidenceIds":["e10","e11","e12"]},{"text":"The general ceiling of art. 27, § 1, of the Labour Act stays: working time may never exceed eleven hours a day or fifty hours a week, even when several provisions apply at the same time, for example Saturday work together with the extra hours under art. 7, § 1. The exceptions of art. 27 are in lk-c72c620b-67d4-4732-90b2-9849d7377dd4.","evidenceIds":["e19"]},{"text":"For works covered by the Act of 6 April 1960, art. 5 of that Act limits the use of working-time derogations outside the bounds of art. 4: the social inspector of the district where the works take place is informed by letter at the latest the day before, unless the working arrangement is provided for in the work rules, and an employer without work rules available at the place of the works cannot rely on the derogations (royal decree of 30 May 1960, art. 2; see lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb).","evidenceIds":["e20","e21","e22"]},{"text":"The worker chooses compensatory rest before the end of the pay period in which the Saturday hours were worked.","evidenceIds":["e18"]}],"exceptions":[{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 of the Labour Act (art. 44): no work above nine hours a day or 40 hours a week, or above the lower limits set under art. 28. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime; art. 7 of royal decree no. 213 is not in that list. The ban applies once the employee has informed the employer of her condition, and in the same way to an employee during breastfeeding (art. 41bis). Art. 7, § 2, therefore does not allow Saturday hours that go above those limits for them, for example on top of a full 40-hour week.","evidenceIds":["e23","e24","e25","e26","e27"]},{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limits. (1) At most eight hours a day and forty hours a week; the King may set a higher limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c), and they may do overtime only in the cases of art. 26 (art. 32, § 1). Time at the disposal of other employers counts (art. 30, 3°), and for a young worker still subject to part-time compulsory schooling also time spent in education with a reduced curriculum or in recognised training (art. 19bis). (2) Besides the Sunday rest they get an extra rest day immediately before or after the Sunday, so Saturday or Monday, on which they may work only in the cases of art. 12, 3° and 4° (accidents, urgent work on machines or equipment, unforeseen necessity), with written notice to the designated official within three days (art. 32, § 1; see lk-06622683-8fe8-435f-9497-52d3f0bf22d9). Art. 7, § 2, derogates only from the Saturday ban of the Act of 6 April 1960, not from these rules. A young worker can therefore normally work on Saturday only within eight hours a day and forty hours a week, and only if the following Monday is the extra rest day.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e1"]},{"text":"Other Saturday work under the PC 124 agreement of 22 December 2005 on working time (generally binding; art. 5 limits it to full-time workers) has its own cases and conditions, not those of art. 7 § 2: spreading the 40 hours over six days for tide-dependent work, work with interruptions and maintenance teams (art. 53; lk-ec2e9579-63cc-4886-8a11-073f70136469, which leaves open whether this also lifts the ban of the Act of 6 April 1960), students (art. 53bis; lk-fa755712-94ea-4aa6-a70c-e3400a200bcf), and, with authorisation of the joint committee, customer service in the building-materials trade and delivery of building materials other than ready-mixed concrete (art. 54; lk-beeeaf8e-832c-4e0d-afe2-508c519f9396 and lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0). Art. 7 § 2 leaves other statutory grounds for Saturday work untouched.","evidenceIds":["e39","e40","e41","e42","e43","e44","e45"]}],"quantities":[{"text":"50% wage supplement per Saturday hour regardless of whether compensatory rest is chosen; with compensatory rest, the supplement is paid when the work is done and the normal wage when the rest is taken. Saturday hours count against the 180 hours of § 1.","evidenceIds":["e3","e4"]},{"text":"96 hours per calendar year per worker. Overall ceiling: 11 hours a day and 50 hours a week in all (Labour Act, art. 27, § 1). Pregnant and breastfeeding employees: no overtime (art. 44). Young workers: at most 8 hours a day and 40 hours a week (art. 31).","evidenceIds":["e15","e19","e23","e27","e30"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Royal decree no. 213 is legislation (amended by the Act of 23 April 2015 for § 2). It was read in the archived Dutch consolidation, updated to 10 January 2022; later amendments were not checked. Whether the King has applied the youth provisions of the Labour Act to workers aged 18 to 21 was not checked.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The posting sheet (EN, FR and NL) leaves out the union-delegation agreement or accession protocol and the written, on-site record of voluntariness; these come from the archived text of royal decree no. 213, art. 7 § 2. The protocol procedure (14 days for the regional secretaries, conciliation on refusal, one-year validity with tacit renewal) is in lk-d62da0e5-763b-435a-9863-50f8a1043969.","Language difference in case 2: the French sheet says \"risque important\" (a significant risk); the English sheet says \"a risk\", and the Dutch sheet and the Dutch text of the decree say \"risico's inhoudt\" without a qualifier. The condition follows the text without a qualifier."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-27","evidenceIds":["e15","e16"],"note":"Latest start among the quoted parts of art. 7 of royal decree no. 213: the 96 hours per year apply from 27 April 2015. The rest of § 2 dates from 26 June 2008 and the 180 hours of § 1 from 20 May 2010. The change of 20 January 2022 concerns only the daily maximum and the recovery period of § 1, which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3badd61-a25b-4f29-967c-11da79a2c61d

- inputSha256: `b7130a07c7a1ddab36bcb5c1d0cea5537d12b0ed2c667efc8e194778e144cd82`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-090af73db45f2aab30209eb4 (context), fps-employment-posting-sheet-pc124-en/p-0c1e7e265e534f349cc5da8d (cited), fps-employment-posting-sheet-pc124-en/p-d7f00053dcf7bc9ceb56b3ac (cited), fps-employment-posting-sheet-pc124-en/p-5ea19936b25cfbdd08cf810b (context), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-9d861fa29e7bd017e7260eac (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-a036e4cc44a00f6da7e820a4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c67069f03f4c64ca2eed270d (context), labour-act-1971/p-e680b244339027f674172ea0 (cited), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-34a058fb3bd2964a419154f7 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-ba5e042e084085cb3b25d937 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-bb4a46d57ffa38260883c5c8 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-331e98202154f4e01629c650 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-e0ddf197ba9800c0ac6be6ce (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-fc12b9c569aa799b85f42eb4 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), labour-act-1971/p-51ce779de9f4a93954cf8def (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-abe90738442a7e1dcdafcbee (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-267d9e455235e379c9137f5f (context), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3badd61-a25b-4f29-967c-11da79a2c61d","kind":"deadline","title":"PC 124 catch-up period (CLA 123050 art. 6): the period for recovering exceedances of working time under Labour Act art. 26bis is one year, from 1 April to 31 March; from 1 July to 30 June for firms installing heating, ventilation and air-conditioning or sanitary installations; other periods for flexible schedules (Labour Act art. 20bis), hours under royal decree no. 213 and young workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0c1e7e265e534f349cc5da8d","quote":"The catch-up period of one year is set from 1 April to 31 March."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"• the construction of installations for heating, ventilation and air conditioning;"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0c1e7e265e534f349cc5da8d","quote":"Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"§ 2. In deviation of paragraph 1, the catch-up period of one year is set from 1 July to 30 June for the"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d7f00053dcf7bc9ceb56b3ac","quote":"• the construction of sanitary facilities."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"récupération des dépassements de la durée du"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"travail est portée à une année."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"van 1 april tot 31 maart."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"annuelle de récupération est fixée du 1er juillet au"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• de travaux d'installation de chauffage, de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• de travaux d'installations sanitaires."},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-c5fa099f2a7970b464f2ce6b","quote":"De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart."},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-9d861fa29e7bd017e7260eac","quote":"§ 2. In afwijking van paragraaf 1, wordt de inhaalperiode van één jaar vastgesteld van 1 juli tot 30 juni voor de ondernemingen waarvan de activiteit bestaat uit het uitvoeren van :\n- het aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;\n- het aanleggen van sanitaire installaties."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e18","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e19","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-f193eaf0f2bf28465df842aa","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e24","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-ba5e042e084085cb3b25d937","quote":"In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-e0ddf197ba9800c0ac6be6ce","quote":"De werkgever bepaalt begin en einde van deze periode in zijn L’employeur détermine le début et la fin de cette période dans son\ntoepassingsakte; indien hij dit nalaat, wordt de periode vastgesteld van acte d’application; à défaut, la période est fixée du 1er avril au\n1 april tot 31 maart van het volgende jaar. 31 mars de l’année suivante."},{"id":"e28","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e29","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd)."},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.\nDe werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-e680b244339027f674172ea0","quote":"1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;"},{"id":"e35","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-fdecc95ae80dc6e03d970048","quote":"Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."}],"actor":{"text":"PC 124 employers whose manual workers exceed the working-time limits and must recover the exceedances under Labour Act art. 26bis (for other periods see the exceptions).","evidenceIds":["e3","e6","e22"]},"action":{"text":"In implementation of Labour Act art. 26bis, the recovery (catch-up) period for exceedances of working time is one year, fixed from 1 April to 31 March, subject to the exceptions below.","evidenceIds":["e1","e3","e6","e7","e8","e13"]},"conditions":[{"text":"The rest cannot always wait until the end of the year: at no moment in the reference period may the total working time exceed the permitted average for the weeks already elapsed by more than 143 hours, save a higher limit in a generally binding agreement (art. 26bis, § 1bis, of the Labour Act; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444; 280 hours for certain road works imposed at night, at weekends or on public holidays, see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b).","evidenceIds":["e23","e24"]}],"exceptions":[{"text":"By derogation, the one-year period runs from 1 July to 30 June for firms whose activity consists of installing heating, ventilation and air-conditioning or sanitary installations.","evidenceIds":["e2","e4","e5","e9","e10","e11","e14"]},{"text":"Where the employer applies flexible schedules under art. 20bis of the Labour Act, the period for overtime under arts. 25 and 26 is the one set for those schedules by the collective agreement or the work rules (art. 26bis, § 1): a calendar year, unless another period of twelve consecutive months has been fixed (art. 20bis, § 1).","evidenceIds":["e25","e26"]},{"text":"In the sector regimes of 9 or 10 hours a day (agreement 78810/CO/124), the additional hours are recovered within the uninterrupted period of 12 months of art. 48, whose start and end the employer fixes in its accession document; only if it does not is the period 1 April to 31 March. See lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232.","evidenceIds":["e27"]},{"text":"Additional hours worked under art. 7, § 1, of royal decree no. 213 of 26 September 1983 (up to 180 a year): the rest days are granted by mutual agreement within the twelve months that follow the period in which the limits were exceeded, unless the worker chose the 20% supplement instead of rest. See lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e.","evidenceIds":["e28","e29"]},{"text":"Other statutory periods in art. 26bis of the Labour Act (see lk-6540f0df-2a16-4299-956e-722ddb0b395c): for inventories and balance sheets (art. 22, 3°) the rest is given within thirteen weeks after the overrun (§ 2); for overtime under arts. 25 and 26, § 2, without flexible schedules under art. 20bis, up to 65 hours above the average may still be recovered within three months after the reference period, or a higher number or longer period set by the King (§ 3).","evidenceIds":["e30","e31"]},{"text":"No recovery under this period: voluntary overtime (art. 25bis) and work under art. 26, § 1, 1° and 2° (accidents, urgent work on machines) are left out of the average (art. 26bis, § 1), and so are, at the worker's request made before the end of the pay period, 91 hours a year under art. 25 or art. 26, § 1, 3° (art. 26bis, § 2bis), which a PC 124 company can raise to at most 143 hours by the accession procedure of the agreement of 12 June 2014 (art. 5, § 1).","evidenceIds":["e32","e33","e34","e35"]},{"text":"Young workers (minors aged 15 or over who are no longer in full-time compulsory schooling, art. 2 of the Labour Act) take the catch-up rest at once, before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83).","evidenceIds":["e36","e37"]}],"timing":[{"text":"Reference year 1 April to 31 March; 1 July to 30 June for heating, ventilation, air-conditioning and sanitary installation firms; other periods in the cases listed under the exceptions.","evidenceIds":["e1","e4","e8","e9"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 6. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e15","e16","e17","e13","e14","e18","e19","e20","e21"]}],"limitations":["Sources: deposited bilingual CLA of 12 June 2014 (123050/CO/124, pc124-cao-2014-06-12-working-time-organisation, in force 1 January 2014 per its art. 14 § 1), the royal decree of 10 April 2015 declaring it generally binding (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10, Gazette of 6 May 2015, with the agreement as annex) and the FPS Employment posting sheet for joint committee 124, English version (guidance, INSTRUCTION). Later amendments to arts. 5 and 6 were not found in the archived PC 124 texts but are not certified absent.","The same periods are also recorded in lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a. How exceedances are counted and recovered is governed by Labour Act art. 26bis (see lk-6540f0df-2a16-4299-956e-722ddb0b395c).","LR5 improvement 2026-12-11: split from the compound record lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910, which recorded this period as the timing of the art. 5 § 2 opt-out exception (now lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455). Art. 6 is a separate, independently amendable rule. The deposited CLA 123050 is cited, including its sanitary-installations indent.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d22b522-2a7a-45d4-8a9f-dbdce2109910","evidenceIds":["e6"],"note":"Atomic successor: CLA 123050 art. 6 (one-year catch-up period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fps-employment-posting-sheet-pc124-en p-22b95f25081e7fc30208f2da (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 8. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.5 Overtime and work on Saturday
R.D.213 on working in companies governed by the JBC 124 (R.D. 26/09/1983 – B.O.G. 07/10/1983)
amended by the Law of 28 April 2010 containing various provisions (B..OG. 10/05/2010)
amended by the Law of 23 April 2015 on the promotion of employment (B.O.G. 27/04/2015)
amended by the Law of 12 December 2021 amending R.D.213( B.O.G. 10/01/2022
Art.7 §1 is amended by the Law of 28 April 2010 and by Law of 12 December 2021
Art7 §2 is amended by the Law of23 April 2015.
2.2.5.1 Measures to reduce short-time unemployment
```

### fps-employment-posting-sheet-pc124-en p-6f195a710def9d1c0ab605dd (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 7. § 1. In companies, the working time limits laid down by art.19 of the Labour Act of 16/03/1971,
may be exceeded by 180 hours per calendar year during the summer period or a period of intense
activity, to the extent of up to 1 hour and 30 minutes per day, paid at the normal wage.
For each additional hour compensatory rest days may be allocated or a wage supplement of 20% may
be awarded, at the discretion of the blue-collar worker, before the end of the payment period in which
these hours are performed.
JC 124 15
Latest modification: 13/10/2026
In the absence of choice referred to in the preceding paragraph before the end of the payment period,
compensatory days of rest shall be allocated.
The allocation of compensatory days of rest is done by mutual agreement within the twelve months
following the period in which the limits were exceeded, in proportion to one day of rest per 8 additional
hours worked. If compensatory days of rest are granted, the additional hours worked, notwithstanding
the provisions of art. 9 of the Act of 12/04/1965 on the protection of the wages of blue collar workers,
are paid at the time that compensatory rest is granted.
```

### fps-employment-posting-sheet-pc124-en p-3c1444c69cc4a3119acd70e8 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
§ 2. Notwithstanding the prohibition of Saturday work referred to in art. 4, 2 °, of the Act of 06/04/1960
concerning the execution of building activities and without prejudice to other provisions adopted
under national law, allowing Saturday work, work may be performed on Saturday in the companies for
96 hours per calendar year and per blue collar worker.
At the discretion of the worker before the end of the payment period in which these hours on Saturday
were performed, may be granted compensatory days of rest. A wage supplement of 50% is allocated
per hour performed on a Saturday, regardless of whether was chosen for the allocation of
compensatory days of rest or not. If the worker chooses the allocation of compensatory days of rest,
the wage allowance is paid at the time of the performance of the work and the normal wage,
notwithstanding the provisions of art. 9 of the Act of 12/04/1965, at the moment of taking the
compensatory rest. The number of hours worked on Saturday shall be deducted of the number of
hours specified in § 1, 1st paragraph.
The cases in which may be worked on Saturday are :
1. work that cannot be carried at any other time;
2. work for which the simultaneous execution of construction activities and other activities in the
same place may constitute a risk to the safety and / or health of the workers or third parties;
3. work which for technical reasons cannot be combined with other activities.
Working on Saturdays is always done on a voluntary basis.
2.2.5.2 Final provisions
Art.15. This order comes into effect on 1 January 1983.
```

### fps-employment-posting-sheet-pc124-fr p-564f3c452a33c68f9761aa2c (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
2.2.5 Heures supplémentaires et travail du samedi
AR n° 213 relatif à la durée du temps de travail dans les entreprises ressortissant à la compétence de la CP de
la construction (A.R .26/09/1983 – M.B. 07/10/1983)
modifié par la loi du 28 avril 2010 portant des dispositions diverses – (M.B. 10/05/2010)
et par la loi du 23 avril 2015 concernant la promotion de l'emploi (M.B. 27/04/2015)
par la loi du 12 décembre 2021 modifiant l'arrêté royal n° 213. (M.B. 10/01/2022)
Art.7§1 est modifié par la loi du 28 avril 2010 et par la loi du 12 decembre 2021
Art.7§2 est modifié par la loi du 23 avril 2015
2.2.5.1 Mesures tendant à la diminution du chômage partiel
```

### fps-employment-posting-sheet-pc124-fr p-b2d961c6fef18176a4f06daa (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art 7 § 1er. Dans les entreprises les limites à la durée du temps de travail fixée par l'article 19 de la loi
du 16/03/1971 sur le travail peuvent être dépassées à concurrence de 180 heures par année civile
pendant la période d'été ou pendant une période d'intense activité à raison de maximum une heure
trente minutes par jour, rémunérée au salaire normal.
Au choix du travailleur avant la fin de la période de paie dans laquelle ces heures sont prestées, des
jours de repos compensatoires peuvent être accordés ou un complément de salaire de 20% par heure
complémentaire peut être accordé.
A défaut du choix visé dans l'alinéa précédent avant la fin de la période de paie, des jours de repos
compensatoires sont octroyés.
L'octroi des jours de repos compensatoires se fait en concertation dans les douze mois qui suivent la
période pendant laquelle les limites ont été dépassées, à raison de 1 jour de repos par 8 heures de
prestation complémentaire. Au cas où des jours de repos compensatoires sont accordés, les heures
prestées en complément, sont payées au moment où le repos compensatoire est accordé, par
dérogation aux dispositions de l'article 9 de la loi du 12/04/1965 relative à la protection de la
rémunération des travailleurs.
CP 124 16
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-fr p-2e11a8c0aefc76448c6aa7ae (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
§ 2. Par dérogation à l'interdiction de travailler le samedi visée à l'article 4, 2°, de la loi du 06/04/1960
concernant l'exécution de travaux de construction et sans préjudice des autres dispositions prises en
vertu d'une loi qui permettent de travailler le samedi, dans les entreprises visées à l'article 1er, il est
permis au travailleur de travailler le samedi à concurrence de 96 heures par année civile
Au choix du travailleur, avant la fin de la période de paie pendant laquelle ces heures ont été prestées
le samedi, les jours de repos compensatoires peuvent être accordés. Un sursalaire de 50% est
accordé par heure prestée le samedi, qu'il ait opté pour des jours de repos compensatoires ou non. Si
le travailleur opte pour l'octroi de jours de repos compensatoires, ce sursalaire est payé au moment où
les prestations sont effectuées et le salaire normal, en dérogation aux dispositions de l'article 9 de la
loi du 12/04/1965 relative à la protection de la rémunération des travailleurs, au moment de prendre le
repos compensatoire. Le nombre d'heures prestées le samedi vient en déduction du nombre d'heures
mentionnées au § 1er, alinéa 1er.
Les situations qui permettent de travailler le samedi sont :
1. les travaux qui ne peuvent être exécutés à aucun autre moment ;
2. les travaux pour lesquels l'exécution simultanée d'activités de construction et d'autres
activités au même endroit comporte un risque important pour la sécurité et/ou la santé des
travailleurs ou des tiers;
3. les travaux qui ne sont pas compatibles avec d'autres activités pour des raisons techniques.
Le travail du samedi se fait toujours sur base volontaire.
2.2.5.2 Dispositions finales.
```

### fps-employment-posting-sheet-pc124-en p-9a5c92581bc185db0efa7d86 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 7. Hours worked at night, between 10 pm and 6 a.m., are paid at 125% of the wages. In this case,
there is also a half-hour lunch break granted without loss of pay.
For work undergoing the influence of the tides (such as work on dikes and breakwaters), the hours
worked in the morning between 6 a.m. and 7 a.m. and in the evening between 6 p.m. and 10 p.m. are
paid at 115% of the wages.
2.2.4.1 Validity
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d; excerpt; retrieve the complete passage with source.passages)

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

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### fps-employment-posting-sheet-pc124-en p-64807aaa6661ed3ad0e1451c (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
2.2.6 Bad weather
R.D. of 16 December 1981 (R.D. 16/12/1981 – B.O.G. 16/01/1982)
amended by R.D. of 3 May 1999 (R.D. 03/05/1999 – B.O.G. 23/06/1999)
Art.1bis is added by R.D. of 3 May 1999
Art.1. Companies with the following normal activity:
• Construction of buildings by companies and individuals for their own account or for the sale
of these buildings;
• Renting equipment to building companies;
• Sea and river work, including re-floating of boats and ships, as well as the removal of wrecks;
• Dredging;
• Earthworks, including drilling, deep drilling, digging of wells, drainage and lowering of the
water table;
• Foundation work, including piles, pile planks and land improvement by whatever system;
• Work on roads, work on landing strips, bicycle paths, jointing, paving and road signalling;
JC 124 16
Latest modification: 13/10/2026
• Masonry and concrete work, laying of sewers and building factory chimneys;
• Manufacture and also assembling pre- cast elements, provided these activities are carried out
mainly by the company;
• Assembling pre-cast elements;
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-cfefbe4c84cc587e828a584e (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 44. Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten.
De Koning kan de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, toepasselijk verklaren op de zwangere werkneemsters die niet onder die bepalingen vallen.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### labour-act-1971 p-334bcb8a1bdca3ad7ce53505 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 41. <W 1995-04-03/44, art. 3, 014; Inwerkingtreding : 15-05-1995> Voor alle werkzaamheden waarbij zich een specifiek risico kan voordoen van blootstelling aan agentia, procédés of arbeidsomstandigheden, inzonderheid deze waarvan de lijst is vastgesteld door de Koning, evalueert de werkgever de aard, de mate en de duur van deze blootstelling ten einde ieder risico voor de veiligheid of de gezondheid, alsmede iedere terugslag op de zwangerschap of de lactatie van de werkneemster alsmede de gezondheid van het kind te beoordelen en teneinde vast te stellen welke algemene maatregelen moeten worden genomen.
De diensten waaraan met toepassing van de wet van 10 juni 1952 betreffende de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen opdrachten inzake arbeidsveiligheid en -gezondheid zijn toevertrouwd worden betrokken bij de in het eerste lid bedoelde evaluatie.
De Koning bepaalt de voorwaarden en de nadere regels volgens welke de in dit artikel bedoelde evaluatie gebeurt.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### labour-act-1971 p-9489352f5707f2246a382bf7 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-de12268b-a577-454e-9707-0dfe146fd270, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### pc124-cao-2011-07-01-working-time-organisation p-914bbe914c8d0e05377b1a87 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 2. Deze CAO heeft tot doel de volgende Article 2. Cette CCT a pour objet de modifier les
CAO's te wijzigen: CCT suivantes :
De CAO van 22 december 2005 betreffende de La CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie; l'organisation du temps de travail;
De CAO van 29 september 2005 tot uitvoering La CCT du 29 septembre 2005 portant exécution
van artikel 26bis van de Arbeidswet van 16 de l'article 26bis de la loi du 16 mars 1971 sur le
maart 1971. travail.
```

### pc124-cao-2011-07-01-working-time-organisation p-919eccf3fff6dcfeb8e4deb9 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 3. Artikel 10, § 2 van de voormelde CAO van Article 3. L'article 10, § 2 de la CCT du 22
22 december 2005 wordt aangevuld met het décembre 2005 précitée, est complété avec l'alinéa
volgende lid: suivant:
"De invoering van deze arbeidsregeling is afhankelijk "L'introduction de ce régime de travail dépend de
van het naleven van de toepassingsmodaliteiten l'observation des modalités d'application telles que
zoals de vrijwilligheid voor de werknemer, de l'accord de l'ouvrier, l'application correcte des CCT
correcte toepassing van aile CAO's in het bedrijf, de dans l'entreprise, le règlement de la récupération ou
regeling inzake recuperatie of uitbetaling, de du paiement, l'information sur le suivi de l'AR 213 à
informatie over de opvolging KB 213 aan de la délégation syndicale."
syndicale afvaardig in g ."
```

### pc124-cao-2011-07-01-working-time-organisation p-09e1be44690f30373df69aa8 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 4. Artikel 4, 2 e lid van de voormelde CAO van Article 4. L'article 4, 2 ème alinéa de la CCT du 29
29 september 2005 wordt vervangen door de septembre 2005 est remplacé par les dispositions
volgende bepalingen: suivantes:
"Zijn niet begrepen in dit maximum van 130 uur per' "Ne sont pas comprises dans ce maximum de 130
jaar waarvoor de arbeider kan kiezen om af te zien heures par année que l'ouvrier peut choisir de ne
van inhaalrust, de uren gebaseerd op artikel 7 van pas récupérer, les heures fondées sur l'article 7 de
het KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre l'application
arbeider, naast de toepassing van deze de ce régime de travail, dépasse également les
arbeidsregeling, ook overschrijdingen kent van de limites normales du temps de travail en application
normale arbeidsduurgrenzen in toepassing van de des articles 25 et/ou 26, §1 er, 3° de la loi du 16 mars
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van 197.1 sur le travail, le nombre d'heures que l'ouvrier
Arbeidstijdorganisatie — CAO — 01/07/2011 — CCT — Organisation du temps de travail —1
r.ee.(Ze_effeeMeaVEÉZEMEUMMME:C;MBMEMZfrÉMNEZEMZEÉEMZMeZZ' .../AME.M.MŒOPZ, AMeng:
16 maart 1971, bedraagt het aantal uren waarvoor peut choisir de ne pas récupérer est égal à 180
de arbeider kan kiezen om af te zien van inhaalrust heures maximum par année.
maximaal 180 uur per jaar.
Flet blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la
niet af te zien van inhaalrust voor deze uren." récupération ou non de ces heures".
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-b2ac88b994944e972242086f (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
67684 BELGISCH STAATSBLAD — 13.11.2012 — MONITEUR BELGE
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-1ca1c7aaf755574267429a59 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten du 1er juillet 2011, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, tot wijziging van de paritaire de la construction, modifiant les conventions collectives de
collectieve arbeidsovereenkomsten betreffende de arbeidstijdorganisa- travail relatives à l’organisation du temps de travail.
tie.
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-5daf6a29bdcac9f6052b4145 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 10 oktober 2012. Donné à Bruxelles, le 10 octobre 2012.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 1 juli 2011 Convention collective de travail du 1er juillet 2011
Wijziging van de collectieve arbeidsovereenkomsten betreffende de Modification des conventions collectives de travail relatives à l’organi-
arbeidstijdorganisatie (Overeenkomst geregistreerd op 27 juli 2011 sation du temps de travail (Convention enregistrée le 27 juillet 2011
onder het nummer 104948/CO/124) sous le numéro 104948/CO/124)
```

### fps-employment-posting-sheet-pc124-fr p-2d49c0ced609616351d8ab96 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 15. La présente convention collective de travail entre en vigueur le 1 er juillet 2014. Elle est conclue
pour une durée indéterminée
CP 124 11
Dernière adaptation: 13/10/2026
2.2 Primes/Indemnités
2.2.1 Timbres fidélité
CCT du 12 septembre 2013 (117345) (A.R. 28/04/2014 - M.B. 19/08/2014)
modifiée par la CCT du 14 février 2019 (151099) (A.R. 23/06/2019 –M.B. 11/07/2019)
Art.1§2 est modifié par la CCT 151099
Art.1§3 est ajouté par la CCT 151099
2.2.1.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-fr p-dc807e46c9af2adbd467f22a (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une
entreprise visée à l'alinéa1er, et aux agences d'intérim qui les mettent à disposition.
Conformément à la disposition de l'article 12 de la loi du 24 juillet 1987 sur le travail temporaire, le
travail intérimaire et la mise de travailleurs à la disposition d'utilisateurs, cette convention s'applique
également aux intérimaires occupés chez une entreprise visée à l'alinéa 1, et aux agences d'intérim
qui les mettent à disposition.
La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un
contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de
travail.
```

### fps-employment-posting-sheet-pc124-fr p-e72561bcb6bb98560d00da61 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. Conformément à l'article 5 de la loi du 5 mars 2002 transposant la directive 96/71/CE du
Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs
effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de
documents sociaux par les entreprises qui détachent des travailleurs en Belgique, les timbres fidélité
et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et
de salaire que doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique
et dont l'activité relève de la compétence de la Commission paritaire de la construction.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres fidélité ne s'appliquent toutefois pas à l'employeur étranger établi dans l'un
des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,
lorsque ces ouvriers bénéficient déjà, pour la période de leur occupation, d'avantages comparables
aux timbres fidélité.
Un régime comparable aux timbres fidélité implique que l'employeur est tenu, en application des
régimes en vigueur dans son pays, de payer en plus du salaire normal, une prime (prime de fin
d'année, prime de Noël ou 13ème mois). En général, il s'agit d'une prime qui est octroyée chaque
année et dont le montant correspond environ à un mois de salaire. Les indemnités relatives aux
vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres intempéries ne s'appliquent pas aux employeurs étrangers et aux ouvriers
qu'ils occupent temporairement en Belgique. L'employeur étranger reste tenu de respecter les
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### fps-employment-posting-sheet-pc124-en p-28515294c67895ae608f94b3 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in
paragraph 1 and to the temporary work agencies supplying them.
In accordance with the provision of Article12 of the Act of 24 July 1987 on temporary employment and
the supply of workers for a user, this agreement also applies to temporary workers employed by a
company referred to in paragraph 1 and to the temporary work agencies supplying them.
This CLA is not applicable to people employed with a student employment contract.
```

### fps-employment-posting-sheet-pc124-en p-da8e1e632877f43541dca2b3 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. In accordance with Article 5 of the Act of 5 March 2002 implementing Directive 96/71/EC of the
European Parliament and of the Council of 16 December 1996 concerning the posting of workers in
JC 124 11
Latest modification: 13/10/2026
the framework of the provision of services and establishing a simplified system of social
documentation for undertakings posting workers to Belgium, the fidelity stamps and bad-weather
stamps referred to in this agreement are part of the salary and working conditions to be complied with
by any foreign employer posting workers to Belgium and whose activity falls within the competence of
the Joint Committee for the construction sector
The provisions of this agreement concerning the payment of the contributions and the allocation and
valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the
Member States of the European Union, nor to the workers they temporarily post to Belgium if these
workers are already receiving benefits for their period of employment in Belgium, which are
comparable to the fidelity stamps.
A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is
subject to in his/her country, is obliged to pay a bonus on top of the normal wage (end-of-year bonus,
Christmas bonus or 13th month). Usually this bonus is granted every year and the amount
corresponds approximately to one month's salary. This does not concern allowances with regard to
the workers' annual holidays, nor secondment allowances. The provisions of this agreement
concerning the payment of the contributions and the allocation and valuation of the bad-weather
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-31707deff862c801a993673a (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze overeenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
In overeenstemming met de bepaling van artikel 12 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-stamps-cao-binding-2014-04-28 p-cbbfd004b1bb9fd6d0c72915 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van een Richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de zegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de lidstaten van de Europese Unie, en op de arbeiders die zij tijdelijk in de periode van tewerkstelling in België reeds voordelen genieten, die vergelijkbaar zijn met de weerverlet- en de getrouwheidszegels in toepassing van de regelingen waaraan hun werkgever in zijn land van vestiging is onderworpen.
De buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bepaalde inningsorganisme via het aanmeldingsformulier beschikbaar op de Limosa-website (rubriek "andere verplichtingen waaraan moet voldaan worden") of te verkrijgen bij het voormelde inningsorganisme. De werkgever duidt in het formulier aan of een vergelijkbare regeling al dan niet van toepassing is. Hij bezorgt, in voorkomend geval, alle nodige inlichtingen aan het voormelde inningsorganisme.
Wanneer de buitenlandse werkgevers een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling aan niet vergelijkbaar is. Het deelt zijn bevindingen mee aan de buitenlandse werkgever die slechts gelden onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststelling doet waaruit zou blijken dat zijn arbeiders niet het voordeel ontvangen waarop zij recht hebben.
HOOFDSTUK II. - Bijdragen bestemd voor de toekenning van zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
423 | Audiovisuele sector | Secteur audiovisuel | F.V./F.F. | 0.14000000000000001
430 | Dentaaltechniek | Technique dentaire | 0.5 | 0.5
Notariaat | Notaires | F.V. / F.F. | 2.48
434 - 435 | +
Sectoraal aanvullend pensioen | Pension sectorielle complémentaire | - | 6.5
530 | Makelarij en verzekeringsagentschappen | Entreprises de courtage et agences d'assurances | 0.62 | 0.62
561 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.2 | 0.2
Vlaamse Gemeenschap - commerciële werkgevers | Communauté flamande - employeurs commerciaux | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
562 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.1 | 0.1
Vlaamse Gemeenschap | Communauté flamande | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
597 | Ondernemingen voor buurtwerken of -diensten | Services ou travaux de proximité | 6.99 | 6.99
632 | Vlaamse huisvestingsmaatschappijen | Sociétés de logement social agréées de la Région Flamande | 0.16 | 0.16
662 | Podiumkunsten Franse Gemeenschap | Arts scéniques Communauté française | 0.1 | 0.1
NIEUW DIT KWARTAAL | TERUG | NOUVEAU CE TRIMESTRE | RETOUR
VOLGENDE | SUIVANT
FORFAITAIRE BIJDRAGE – BOUW | COTISATION FORFAITAIRE – CONSTRUCTION
WERKGEVERSCATEGORIEËN 024-026-044-054 | CATÉGORIE EMPLOYEURS 024-026-044-054
Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in. | La commission paritaire du secteur de la construction (CP 124) instaure une nouvelle cotisation forfaitaire réduite à partir du premier trimestre 2027.
```

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63; excerpt; retrieve the complete passage with source.passages)

```text
[... 2254 characters before]
1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Vanaf 1 juli 2026 is het systeem van flexi-jobs uitgebreid naar de gehele private en publieke sector, rekening houdend met de regels voor de toegang tot beschermde beroepen (Wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs BS 2 juli 2026). | À partir du premier juillet 2026, le système des flexi-jobs sera étendu à l'ensemble des secteurs privé et public, en tenant compte des règles pour l'accès aux professions protégées (loi du 28 juin 2026 portant dispositions diverses concernant les flexi-jobs MB 2 juillet 2026).
De RSZ zal op vraag van de sector papier- en kartonbewerking (PC 136 en PC 222) vanaf het eerste kwartaal 2027 de bestaanszekerheidsbijdrage innen voor de flexi werknemers. | À la demande du secteur de la transformation du papier et du carton (CP 136 et CP 222), l'ONSS percevra, à partir du premier trimestre 2027, la cotisation de sécurité d'existence pour les travailleurs flexi.
Op de DmfA zal voor het werknemerskengetal 050 (arbeiders) de bestaanszekerheidsbijdrage onder bijdragecode “820” en voor het werknemerskengetal 450 (bedienden) de bestaanszekerheidsbijdrage onder de bijdragecode “830” verschuldigd zijn. | Dans le DmfA, la cotisation de sécurité d'existence sera due sous le code de cotisation « 820 » pour le code de travailleur 050 (ouvriers) et sous le code de cotisation « 830 » pour le code de travailleur 450 (employés).
De bijdrage voor de flexi werknemers zal berekend worden op alle brutolonen aan 100% aangegeven onder de looncodes 22 en 23. | La cotisation pour les travailleurs flexi sera calculée sur tous les salaires brut déclarés à 100% sous les codes de rémunération 22 et 23.
GEWIJZIGDE BIJDRAGEN | TERUG | COTISATIONS MODIFIEES | RETOUR
Met onderstaande tabel worden enkel de werkgeverscategorieën weergegeven waarvoor wijzigingen optreden. Onder de werkgeverscategorie bevindt zich een cijfer dat aangeeft of de bijdragen van toepassing zijn op handarbeiders (1), bedienden (2) of beiden (3). | Le tableau ci-dessous reprend uniquement les catégories d'employeurs pour lesquelles des modifications ont été apportées. Sous la catégorie employeur se trouve un chiffre qui indique si les cotisations sont d'application pour: les ouvriers (1), les employés (2) ou les deux (3).
S.F. = Sociaal Fonds van het Aanvullend Nationaal Paritair Comité voor de bedienden (PC 200) | F.S. = Fonds Social de la Commission paritaire nationale auxilliaire pour les employés (CP 200)
S.F. 201 = Sociaal Fonds voor de Zelfstandige Kleinhandel (PC 201) | F.S. 201 = Fonds Social pour le Commerce de détail indépendant (CP 201)
F.V. ARB. = Fonds voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (PC 100) | F.F. OUV = Fonds pour la formation des ouvriers dans la commission paritaire auxilliaire des ouvriers (CP 100)
Werkgeverscategorie | 024 | Catégorie employeur | 024
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
F.V. | F.F.
vierde kwartaal 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444 | 4° trimestre 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444
eerste kwartaal 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444 | 1° trimestre 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444
Werkgeverscategorie | 026 | Catégorie employeur | 026
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

### labour-act-1971 p-e680b244339027f674172ea0 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### fod-waso-working-time-and-reduction p-45faf50505d414e8c0bd5190 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren).
De referteperiode is in principe een trimester, maar zij kan op ten hoogste één jaar (annualisering van de arbeidsduur) worden gebracht bij koninklijk besluit (art. 26bis) (PDF, 424.6 KB) of bij collectieve arbeidsovereenkomst, evenals bij eenvoudige wijziging van het arbeidsreglement in de ondernemingen die niet genieten van de bepalingen van een koninklijk besluit of een collectieve arbeidsovereenkomst.
Gaat het om een arbeidsregeling met nachtprestaties, dan kan de referteperiode enkel verlengd worden via een koninklijk besluit of een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst (en dus per definitie gesloten in een paritair orgaan).
De overuren gepresteerd ten gevolge van een geval van overmacht, moeten niet worden ingehaald. Hetzelfde geldt voor de vrijwillige overuren.
```

### fod-waso-working-time-and-reduction p-e0d25d476532a1335b17f056 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### fod-waso-working-time-and-reduction p-bb3104041cc8664ac2316d94 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Het in te halen krediet
De inhaling van de overschrijdingen van de normale arbeidsduurgrenzen moet worden toegekend vóór het einde van de referteperiode.
In sommige gevallen kunnen de overschrijdingen volledig onvoorzien zijn en is het niet mogelijk de inhaalrust toe te kennen vóór het einde van de referteperiode.
Vandaar dat in geval van een buitengewone vermeerdering van werk en van arbeid die vereist is ingevolge een ongeval of een dringende herstelling aan machines en materieel de gemiddelde arbeidsduur over de referteperiode mag worden overschreden ten belope van maximum 65 uren.
Die 65 uren moeten worden ingehaald binnen 3 maanden volgend op het einde van de referteperiode.
Een koninklijk besluit kan, na raadpleging van het paritair comité :
het krediet van 65 uren opvoeren;
de periode waarin het krediet moet worden ingehaald, verlengen.
Wanneer inhaalrust wordt toegekend na het einde van de referteperiode maar binnen de grenzen van het krediet van 65 uren, moet dit gebeuren volgens onderstaande modaliteiten :
per volledige dag : een krediet van 24 uren wordt ingehaald in de vorm van 3 dagen van 8 uren;
op een normale arbeidsdag : de inhaalrust moet effectief zijn en moet dus samenvallen met een dag waarop de werknemer normaal zou zijn tewerkgesteld.
Ingeval de inhaalrust niet kan worden toegekend binnen de periode van 3 maanden (of een langere periode bepaald bij K.B.), wegens schorsing van de uitvoering van de arbeidsovereenkomst, moet hij worden toegekend binnen 3 maanden volgend op het einde van die schorsingsperiode. Wanneer de duur van die schorsingsperiode 6 maanden overschrijdt, wordt de rust niet meer toegekend en moet het loon dat daarop betrekking heeft, worden uitbetaald.
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-b8b08e0a30b6416ccc171901 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 maart 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 14 november 2019 onder het nummer 155213/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-00afad57bd0d2751b223ed30 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen die hoofdzakelijk wegenwerken uitvoeren (met uitsluiting van het aanleggen van ondergrondse leidingen en -kabels) en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° tewerkstellen.
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-34a058fb3bd2964a419154f7 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel artikel 26bis van de arbeidswet van 16 maart 1971 uit te voeren in de ondernemingen bedoeld in artikel 1.
HOOFDSTUK II. - Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-ba5e042e084085cb3b25d937 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 3. In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken.
De referteperiode wordt bepaald conform artikel 5 van de collectieve arbeidsovereenkomst van 29 september 2005 - uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (registratienummer 77062/CO/124).
HOOFDSTUK III. - Slotbepalingen
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-bb4a46d57ffa38260883c5c8 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor een onbepaalde tijd. Zij treedt in werking op 1 juli 2019. Zij kan worden opgezegd door één der partijen met een opzegtermijn van zes maanden betekend bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 maart 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-6b552064db50ca3d1cee19ac (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-04-01&lg_txt=n&numac_search=2020200819 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 april 2020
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

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-264521b4f463d9654b38b068 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 MAART 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-21d5653731b15e4cadecc643 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-7d5aaa3f1ac2f5173032ec19 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 5. §1. Zijn de overuren gebaseerd op artikel Article 5. §ler. Lorsque les heures supplémen-
25 (buitengewone vermeerdering van werk) of taires sont fondées sur l'article 25 (surcroît
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### pc124-cao-2014-06-12-working-time-organisation p-2688698f0d5fae4f0416e78b (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 3. Deze overeenkomst heeft tot doel:
1. artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 ten uitvoer te leqqen
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens van 91 uur verhoogd tot maximaal 143 uur op jaarbasis.
2. artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 ten uitvoer te leqqen
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens van 91 uur verhoogd tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-9a5624df4e32b292b0ce1e56 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
§1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
```

### pc124-cao-2014-06-12-working-time-organisation p-e5922c1906aef793097309e4 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 4. Deze toetredingsovereenkomst, goedgekeurd door het Beperkt Comité van
het Paritair Comité voor het Bouwbedrijf, wordt bij het arbeidsreglement van de
onderneming gevoegd.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c5fa099f2a7970b464f2ce6b (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 6. § 1. In uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971, wordt de inhaalperiode voor de overschrijdingen van de arbeidsduur op één jaar gebracht.
De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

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

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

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

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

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

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-78649ed2-bfa6-45ec-8e24-992c787ced06)

```text
Tekst
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van die bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een in Ministerraad overlegd koninklijk besluit] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 2°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004 wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Voor 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die voor 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
[1 § 1ter . De maaltijdcheques bedoeld in artikel 19bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
```

### judicial-code-part-5-seizure-1967 p-fc12d8b5553c0fedae2f55b9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409ter.<W 2006-07-20/39, art. 16, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De beslagen schuldenaar die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de derde-beslagene en, in afschrift, aan de beslaglegger of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
Per procedure is evenwel één enkele verklaring van kind ten laste vereist, ongeacht het aantal erbij betrokken schuldeisers in elk stadium ervan.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater en de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de beslaglegger of de beslagen schuldenaar aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De beslaglegger en de beslagen schuldenaar worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De derde-beslagene wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de beslagen schuldenaar en de beslaglegger loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de beslaglegger, van de beslagen schuldenaar en van de derde-beslagene.
Indien de vermeerdering niet werd toegepast door de derde-beslagene, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze voor zover hij beschikt over een termijn van tien werkdagen vóor de gewone datum van de betaling.
Indien de vermeerdering werd toegepast door de derde-beslagene en in overeenstemming met het tweede lid in zijn handen onbeschikbaar werd gemaakt, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval gestort aan de beslagen schuldenaar of aan de beslaglegger.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast overeenkomstig de paragrafen 2 en 3.
Indien de beslagen schuldenaar onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig paragraaf 3, zonder enige beperking gereïntegreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### judicial-code-part-5-seizure-1967 p-75a003f886069aa348ad198f (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quater.<Ingevoegd bij KB 2004-12-27/41, art. 2; Inwerkingtreding : 30-01-2007> Onverminderd andere mogelijks in te roepen bewijsmiddelen wordt de hoedanigheid van kind ten laste aangetoond ten genoege van recht op een of meer van de volgende wijzen :
een verklaring afgeleverd door een verzekeringsinstelling in het kader van de ziektekostenverzekering, waarin bepaald wordt dat het kind ten laste is van de titularis van de beslagen of overgedragen inkomsten, in de zin van de wetgeving inzake de ziektekostenverzekering;
het attest van gezinssamenstelling die de verblijfplaats van het kind vaststelt op de woonplaats van de genieter van de beslagen of overgedragen inkomsten;
de gerechtelijke beslissing of de overeenkomst die de gedeelde materiële bewaring vastelt, alsook een verklaring op erewoord dat de gerechtelijke beslissing of de overeenkomst wordt nagekomen;
de rekeninguittreksels die een geregelde storting aantonen van een bijdrage in het onderhoud voor een bedrag hoger dan de gevraagde verhoging van het niet voor beslag vatbare bedrag.
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-ea95c8ff476fccebdfd841c2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quinquies.(Opgeheven) <W 2006-07-20/39, art. 17, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
```

### judicial-code-part-5-seizure-1967 p-6f2e0a27b7c1424efe1e5e1f (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1410.§ 1. Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op: <W 2000-03-24/50, art. 4, 034; Inwerkingtreding : 14-05-2000>
1° (de al dan niet provisionele uitkeringen tot onderhoud, door de rechter toegewezen, alsmede de uitkeringen die na echtscheiding aan de niet schuldige echtgenoot worden toegekend; <W 09-07-1975, art. 3>
2° de (pensioenen, aanpassingsuitkeringen, [2 overgangsuitkeringen,]2 renten, rentebijslagen) of als pensioen geldende voordelen betaald krachtens een wet, een statuut of een overeenkomst; <W 12-05-1971, art. 9,1°>
(2°bis. het vakantiegeld en de aanvullende toeslag bij het vakantiegeld betaald krachtens de wetgeving betreffende het rust- en overlevingspensioen voor werknemers;) <W 2004-07-09/30, art. 300, 046; Inwerkingtreding : 25-07-2004>
3° de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;
4° de uitkeringen wegens arbeidsongeschiktheid en de invaliditeitsuitkeringen betaald krachtens de wetgeving op de ziekte- en invaliditeitsverzekering of de wet van 16 juni 1960 die onder meer de maatschappelijke prestaties waarborgt ten gunste van de gewezen werknemers van Belgisch-Congo en Ruanda-Urundi en de wetgeving betreffende de overzeese sociale zekerheid;
5° de (uitkeringen, renten en toelagen) betaald krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen of beroepsziekten, of de genoemde wet van 16 juni 1960 of verzekeringsovereenkomsten aangegaan bij toepassing van de wetgeving op de overzeese sociale zekerheid, met uitzondering van het gedeelte van de uitkering bedoeld in § 2, 4°, van dit artikel; <W 12-05-1971, art.9,2°>
6° (...) <W 2005-12-27/31, art. 3, 054; Inwerkingtreding : 09-01-2006>
7° de militievergoedingen bedoeld bij de wet van 9 juli 1951;
(8° de uitkering toegekend bij onderbreking van de beroepsloopbaan.) <W 1993-01-14/34, art. 9, 1°, 011; Inwerkingtreding : 1993-03-02>
§ 2. (De volgende schuldvorderingen zijn niet vatbaar voor overdracht of beslag ten laste van de rechthebbende :) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
1° (de gezinsbijslagen, met inbegrip van deze betaald krachtens de wetgeving betreffende de soldijtrekkende militairen;) <W 12-05-1971, art.9,3°>
2° de wezenpensioenen of -renten betaald krachtens een wet, een statuut of een overeenkomst;
3° (de tegemoetkomingen aan minder-validen;) <W 27-06-1969, art. 31, §1>
4° het gedeelte van de vergoedingen uitgekeerd krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen die 100 pct. overschrijdt en toegekend wordt aan zwaar verminkten wier toestand de hulp van een andere persoon volstrekt en (normaal vergt, evenals de bedragen toegekend voor de behoefte aan andermans hulp krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994); <W 1999-12-24/36, art. 95, 033; Inwerkingtreding : 10-01-2000>
5° (de bedragen uit te keren :
1. aan de rechthebbende van geneeskundige verstrekkingen als tegemoetkoming ten laste van de verzekering voor geneeskundige verzorging en uitkeringen of krachtens de wet van 16 juni 1960 of de wetgeving betreffende de overzeese sociale zekerheid;
2. als kosten voor geneeskundige, heelkundige, farmaceutische en verplegingszorgen of als kosten voor prothesen en orthopedische toestellen aan een door een arbeidsongeval of een beroepsziekte getroffen persoon krachtens de wetgeving betreffende de arbeidsongevallen of de beroepsziekten.) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
(6° de bedragen uitgekeerd als gewaarborgd inkomen voor bejaarden of als inkomensgarantie voor ouderen.) <W 2001-03-22/31, art. 3, 038; Inwerkingtreding : 01-06-2001>
7° (de bedragen uitgekeerd als bestaansminimum;) <W 07-08-1974, art. 21, §2>
```

### judicial-code-part-5-seizure-1967 p-af160afe01ed83fa1bec00df (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4; excerpt; retrieve the complete passage with source.passages)

```text
(8° de bedragen uitgekeerd als maatschappelijke dienstverlening door de openbare centra voor maatschappelijk welzijn.) <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02>
9° [11 de financiële uitkering voorzien in hoofdstuk 3 van titel 9 van de programmawet van 26 december 2022]11;
(10° de al dan niet provisionele vergoedingen voor prothesen, medische hulpmiddelen en implantaten.) <W 2003-04-22/42, art. 2, 042; Inwerkingtreding : 29-05-2003>
(11° de bedragen bepaald in artikel 120 van de programmawet (I) van 27 december 2006 uitgekeerd als tussenkomst van het Schadeloosstellingsfonds voor asbestslachtoffers;) <W 2006-12-27/30, art. 130, 060; Inwerkingtreding : 01-04-2007>
[8 12° de kostenvergoedingen bedoeld in artikel 10 van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;]8
[10 13° de bedragen bepaald in de artikelen 15 en 16 van het koninklijk besluit nr. 22 van 4 juni 2020 tot oprichting van een Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers uitgekeerd als tussenkomst van het Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers;]10
[12 14° de terugbetalingen van medische zorg en de herstelpensioenen bedoeld in de wet van 18 juli 2017 betreffende de oprichting van het statuut van nationale solidariteit, de toekenning van een herstelpensioen en de terugbetaling van medische zorg ingevolge daden van terrorisme.]12
[8 De begunstigde van de in de bepaling onder 12° bedoelde kostenvergoedingen kan afstand doen van de onvatbaarheid voor beslag en van de onoverdraagbaarheid van de kostenvergoedingen.]8
§ 3. In afwijking van § 1, kan twee derde van het pensioen en van de sociale uitkeringen der personen in een ziekenhuis opgenomen op kosten van de commissies van openbare onderstand en van het speciaal onderstandsfonds, aan die instellingen worden overgedragen.
(De Koning kan de in het eerste lid bepaalde verhouding wijzigen.) <W 12-05-1971, art. 9, 5°>
§ 4. (In afwijking van de bepalingen van de §§ 1 en 2, kunnen de prestaties die ten onrechte uitgekeerd zijn uit de middelen van [9 de Rijksdienst voor Sociale Zekerheid, het Federaal agentschap voor beroepsrisico's, of van openbare of particuliere instellingen belast met de toepassing van de wetgeving betreffende het sociaal statuut van de zelfstandigen, hetzij uit de middelen die ingeschreven zijn in de begroting van de Federale Overheidsdienst Sociale Zekerheid of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van de Programmatorische federale Overheidsdienst Maatschappelijke Integratie, Armoedebestrijding en Sociale Economie ]9 of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van het ministerie van Sociale Zaken en uit die ingeschreven in de begrotingen van de openbare centra voor maatschappelijk welzijn, [3 hetzij uit de financiële middelen die aan de gemeenschappen en de gemeenschappelijke gemeenschapscommissie ter beschikking staan voor de betaling van de gezinsbijslag vanaf 1 januari 2015]3 ambtshalve teruggevorderd worden ten belope van 10 % van iedere latere prestatie die aan de debiteur van het onverschuldigde bedrag of aan zijn rechthebbenden wordt uitgekeerd. [1 Hetzelfde geldt voor de intresten op die prestaties ingeval de onterechte betaling frauduleus werd uitgekeerd.]1
Voor het bepalen van deze 10 % wordt het bedrag van die prestatie desgevallend verhoogd met de overeenkomstige prestatie die krachtens één of meerdere buitenlandse regelingen wordt genoten.
Wanneer de in het eerste, derde en vierde lid, bedoelde terugvordering, niet meer kan worden uitgevoerd door de instelling of door de uitbetalingsdienst bij gebrek aan nog te betalen prestaties, kan die terugvordering op haar verzoek ambtshalve worden uitgevoerd door een instelling of dienst die één der prestaties bedoeld in § 1, 2°, 3°, 4°, 5° en 8° verschuldigd is, ten belope van 10 % van dat bedrag.
Werd de betaling ten onrechte bedrieglijk verkregen, dan kan de ambtshalve terugvordering [1 van de onverschuldigd betaalde prestaties en intresten op die bedragen]1 slaan op het geheel van de latere prestaties van éénzelfde aard of die door dezelfde instelling of dienst worden uitgekeerd.
Werden de gezinsbijslagen ten onrechte verkregen ingevolge een nalatigheid of een verzuim van de rechthebbende of van de bijslagtrekkende, dan kan de terugvordering slaan op het geheel van de gezinsbijslag die later verschuldigd is aan dezelfde bijslagtrekkende.
Indien de debiteur of zijn rechthebbenden het bewijs leveren dat het inkomen, zoals berekend volgens de principes vastgelegd in de wet van 7 augustus 1974 tot instelling van het recht op een bestaansminimum, lager ligt of komt te liggen ingevolge de ambtshalve terugvordering dan het bedrag van het bestaansminimum naargelang de onderscheiden categorieën vastgelegd in dezelfde wet, wordt de terugvordering naargelang het geval geschorst of beperkt.
Ter verificatie van de voorgelegde stukken beschikken de instellingen over de bevoegdheid om een onderzoek naar de bestaansmiddelen te voeren.
Alle federale overheidsdiensten, alle instellingen die belast zijn met de toepassing van een wetgeving betreffende de sociale zekerheid, de arbeidsongevallen en de beroepsziekten, de openbare centra voor maatschappelijk welzijn, alsook de gerechtigden, hun lasthebbers, hun erfgenamen of rechtverkrijgenden zijn verplicht aan de instellingen en uitbetalingsdiensten, op eenvoudig verzoek, alle dienstige stukken voor te leggen.
De instelling of dienst die een voordeel uitbetaalt, voorzien in §§ 1 en 2, en met terugwerkende kracht verkregen, kan van de vervallen en nog niet uitb
[... 719 more characters]
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-dd747a73894ef8ca9094cbd9 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Tekst
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3feac6f7500d37d111cf7ff5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:
1.81 x 133,07/123,47 = 87,297886 EUR
2.1.316 x 133,07/123,47 = 1.418, 321212 EUR
3.1.414 x 133,07/123,47 = 1.523, 940876 EUR
4.1.560 x 133,07/123,47 = 1.681, 292622 EUR
5.1.706 x 133,07/123,47 = 1.838, 644367 EUR
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-c2ed3987868894e8634e2c68 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3645b60a4be4e93aa2f1beac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-cf088cdd027ef4c683a74bc9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Parlementaire werkzaamheden
Nota{BR}(1) Overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-428e50feede8e1189a5a54d2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Handtekening
Gegeven te Brussel, 3 december 2025.
FILIP
Van Koningswege :
De Minister van Justitie
A. VERLINDEN
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-0dff0abc44776f6f7b75c740 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Federale Overheidsdienst Justitie
9 DECEMBER 2026. - Koninklijk besluit tot uitvoering van artikel 1409, § 2, van het Gerechtelijk Wetboek
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen bij de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026, een formule voorschrijft voor de jaarlijkse aanpassing van de bedragen die niet voor beslag vatbaar zijn aan de afgevlakte gezondheidsindex;
Overwegende dat de formule de afgevlakte gezondheidsindex vermeldt van de maand november van het jaar waarin de aanpassing wordt verricht;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand november 2022 (basisjaar 2013=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd op 27 november 2026 door de Federale overheidsdienst Economie;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek voorschrijft dat de aangepaste bedragen die niet in beslag mogen worden genomen voor 31 december van elk jaar in het Belgisch Staatsblad worden bekendgemaakt;
Overwegende derhalve dat dit besluit zo spoedig mogelijk moet worden genomen en bekendgemaakt;
Overwegende de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, inzonderheid op artikel 14, § 1;
Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;
Op de voordracht van de Minister van Justitie,
Hebben Wij besloten en besluiten Wij :
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-71d6d8441780414e81ba8cf5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:
1. 81 x 138,62/123;47 = 90,938852 EUR
2. 1.316 x 138,62/123,47 = 1.477,475662 EUR
3. 1.414 x 138,62/123,47 = 1.587,500445 EUR
4. 1.560 x 138,62/123,47 = 1.751,414919 EUR
5. 1.706 x 136,62/123,47 = 1.915,329392 EUR
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-9bb49e9a79604ba3229b7452 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-475aca67bda4801a7cec0ac1 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 9 december 2026.
FILIP
Van Koningswege :
De Minister van Justitie,
A.VERLINDEN
Bericht over de indexering van de bedragen vermeld in artikel 1, vierde lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn
Overeenkomstig artikel 1, vijfde tot achtste lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn, vervangen bij het koninklijk besluit van 23 november 2006, worden de bedragen vermeld in artikel 1, vierde lid, van voormeld koninklijk besluit aangepast met de volgende formule, rekening houdend met de prijsindex die daartoe berekend en benoemd wordt van de maand oktober 2026;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand oktober 2006 (basisjaar 2004=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd door de Federale overheidsdienst Economie;
a) 2,610 x 166,55/104,32 = 4.166,943060 EUR
b) 3.770 x 166,55/104,32 = 6.018,917753 EUR
c) 4.780 x 166,55/104,32 = 7.631,412960 EUR
Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.
Dit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-745798df6049aa96cd7e1ff1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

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
Inhoudstafel van 17 december 2026
Numac : 2026009383
2026009383
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-cf77055152ef42e822494be7 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/12/09/2026009383/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 17 december 2026
JUSTEL - Geconsolideerde wetgeving
```

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/6.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [2 De rechter onderzoekt de vordering. Hij kan te dien einde de verzoeker in raadkamer oproepen.
Binnen de acht dagen na de neerlegging van het verzoekschrift, na de zitting in raadkamer, of na neerlegging van het vervolledigde verzoekschrift overeenkomstig artikel 1675/4, § 3, doet de rechter uitspraak over de toelaatbaarheid van de vordering.]2
§ 2 Als de rechter het verzoek toelaatbaar acht, stelt hij in zijn beschikking, met diens akkoord, een schuldbemiddelaar aan en, in voorkomend geval, een gerechtsdeurwaarder en/of een notaris.
§ 3. In zijn beschikking doet de rechter ambtshalve uitspraak over de eventuele toekenning van volledige of gedeeltelijke rechtsbijstand.
§ 4. [1 [2 De griffie voert de beschikking van toelaatbaarheid in het register bedoeld in artikel 1675/20 in, en deelt deze beschikking mee aan de griffies [3 van de rechtbanken en van de hoven]3 waarbij de in artikel 1675/5 bedoelde procedures aanhangig zijn gemaakt.]2]1
----------
(1)<W 2010-04-06/20, art. 3, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2019-05-05/19, art. 36, 117; Inwerkingtreding : 01-01-2023>
(3)<W 2023-12-19/05, art. 65, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/7.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. Onverminderd de toepassing van § 3, doet de beschikking van toelaatbaarheid een toestand van samenloop ontstaan tussen de schuldeisers en heeft de opschorting van de loop van de interesten en de onbeschikbaarheid van het vermogen van de verzoeker tot gevolg.
Tot de boedel behoren alle goederen van de verzoeker op het ogenblik van de beschikking, alsmede de goederen die hij tijdens de uitvoering van de collectieve aanzuiveringsregeling verkrijgt.
(De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling. Op dezelfde wijze, behalve in geval van tegeldemaking van het vermogen, worden de gevolgen van de zakelijke zekerheden en van de voorrechten geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling.) <W 2005-12-13/35, art. 7, 051; Inwerkingtreding : 31-12-2005>
§ 2. [2 Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden. Deze laatste behouden evenwel hun bewarend karakter.
Echter, indien de dag van de gedwongen verkoop van de in beslag genomen roerende goederen reeds vóór de beschikking van toelaatbaarheid was bepaald en door aanplakking bekendgemaakt, geschiedt deze verkoop voor rekening van de boedel. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan deze beschikking van toelaatbaarheid, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling en na oproeping van de ingeschreven hypothecaire [4 schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4, ten minste acht dagen voor de zitting bij gerechtsbrief, uitstel of afstel van de verkoop toestaan. De schuldenaar of de schuldbemiddelaar dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na aanmaning aan de schuldenaar die plaatsvindt overeenkomstig artikel 1582.
In geval van beslag gevoerd tegen meerdere schuldenaars waarvan slechts één tot de collectieve schuldenregeling werd toegelaten, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort de notaris desgevallend het saldo van het gedeelte van de verkoopprijs dat aan de schuldenaar toekomt, aan de schuldbemiddelaar. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641.
Ten aanzien van personen die zich persoonlijk [4 zeker]4 hebben gesteld voor een schuld van de schuldenaar, worden de middelen van tenuitvoerlegging geschorst tot de homologatie van de minnelijke aanzuiveringsregeling, tot de neerlegging van het in artikel 1675/11, § 1, bedoelde proces-verbaal of tot de verwerping van de aanzuiveringsregeling. Ten aanzien van personen die de in artikel 1675/16bis, § 2, bedoelde verklaring hebben neergelegd, worden de uitvoeringsmaatregelen geschorst tot de rechter uitspraak heeft gedaan over de bevrijding.]2
[3 § 2bis. De beschikking van toelaatbaarheid brengt van rechtswege de schrapping [4 mee]4 van de vorderingen ingediend op basis van de procedure bedoeld in artikel 1675/5.]3
§ 3. De beschikking van toelaatbaarheid houdt voor de verzoeker het verbod in om, behoudens toestemming van de rechter :
- enige daad te stellen die een normaal vermogensbeheer te buiten gaat;
- enige daad te stellen die een schuldeiser zou bevoordelen, behoudens de betaling van een onderhoudsschuld voor zover deze geen achterstallen betreft;
- zijn onvermogen te vergroten.
§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling.
§ 5. Onverminderd de toepassing van artikel 1675/15 is iedere daad gesteld door de schuldenaar in weerwil van de gevolgen verbonden aan de beschikking van toelaatbaarheid niet tegenwerpbaar aan de schuldeisers.
§ 6. De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling bedoeld in [3 1390quater]3.
(NOTA : op een datum vastgesteld door de Koning zal § 6 zo zijn :
§ 6. (De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op de ontvangst in het bestand van berichten van het bericht van collectieve schuldenregeling als bedoeld in artikel 1390quater.) <W 2000-05-29/36, art. 24, 035; Inwerkingtreding : 29-01-2011>)
----------
(1)<W 2017-08-11/14, art. 50, 102; Inwerkingtreding : 01-05-2018>
```

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1675/9.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [7 Uiterlijk vijf dagen na de uitspraak van de beschikking van toelaatbaarheid moet de griffier deze ter kennis brengen van:
1° de verzoeker en zijn echtgenoot of de wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/7 en, in voorkomend geval, aan zijn raadsman;
2° de schuldeisers en de personen die een persoonlijke zekerheid hebben gesteld onder toevoeging van de tekst van paragraaf 2 van dit artikel, alsook van de tekst van artikel 1675/7 en, in voorkomend geval, van een formulier van aangifte van schuldvordering;
3° de schuldbemiddelaar;
4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort. De schuldbemiddelaar stelt de verzoeker in staat doorlopend te worden geïnformeerd over de rekening, de verrichtingen erop en het saldo ervan.
De griffie deelt zowel de nadere regels van inschrijving in het register bedoeld in artikel 1675/20 als de tekst van artikel 1675/15bis, § 1, mee.]7
[4 § 1bis. [7 ...]7]4
§ 2. [4 De aangifte van schuldvordering moet uiterlijk een maand na kennisgeving van de beschikking van toelaatbaarheid aan de schuldbemiddelaar worden meegedeeld [8 ...]8.]4 [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven is deze termijn drie maanden; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is de termijn vijf maanden.]5
Die aangifte omschrijft de aard van de schuldvordering alsmede de verantwoording ervan, het bedrag ervan in hoofdsom, interesten en kosten, de eventuele redenen van voorrang, alsook de procedures waartoe ze aanleiding kan geven.
(§ 3. [4 Wanneer een schuldeiser geen aangifte van schuldvordering doet binnen de termijn bedoeld in paragraaf 2, eerste lid, deelt de schuldbemiddelaar hem mee dat hij over een laatste termijn van vijftien dagen beschikt, te rekenen vanaf ontvangst van deze mededeling, om alsnog aangifte te doen. [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven, is deze termijn dertig dagen; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is deze termijn vijfenvijftig dagen.]5 Wanneer de aangifte niet wordt meegedeeld binnen deze termijn, wordt de betreffende schuldeiser geacht afstand te doen van zijn schuldvordering. In dat geval verliest de schuldeiser zijn recht om zich te verhalen op de schuldenaar en de personen die voor hem een persoonlijke zekerheid hebben gesteld. Hij herwint dit recht in geval van afwijzing of herroeping van de aanzuiveringsregeling.
De tekst van dit artikel en van de [9 kennisgeving bedoeld in paragraaf 1]9 wordt gevoegd bij de mededeling bedoeld in het eerste lid.]4) <W 2005-12-13/35, art. 9, 051; Inwerkingtreding : 31-12-2005>
§ 4. [2 De schuldbemiddelaar stelt, uit de bedragen die hij met toepassing van § 1, 4°, ontvangt, een leefgeld ter beschikking van de verzoeker dat [6 tenminste]6 gelijk is aan het bedrag dat met toepassing van de artikelen [7 1409 tot 1412]7 wordt beschermd. Met de uitdrukkelijke schriftelijke instemming van de verzoeker mag dit leefgeld tijdelijk worden verminderd, maar moet het altijd hoger zijn, zowel in de minnelijke als in de gerechtelijke aanzuiveringsregeling, dan de in artikel 14 van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie bedoelde bedragen, vermeerderd met de som van de in artikel 1410, § 2, 1°, bedoelde bedragen.]2
----------
(1)<W 2010-04-06/20, art. 5, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2012-03-26/01, art. 2, 074; Inwerkingtreding : 23-04-2012>
(3)<W 2013-01-14/16, art. 80, 076; Inwerkingtreding : 01-09-2013>
(4)<W 2019-05-05/19, art. 40, 117; Inwerkingtreding : 01-01-2023>
(5)<W 2022-12-26/05, art. 15, 131; Inwerkingtreding : 09-01-2023>
(6)<W 2023-12-19/05, art. 68, 134; Inwerkingtreding : 06-01-2024>
(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>
```

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.147.[1 � 1. [2 Koppelverkoop is verboden. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om de consument te verplichten in het raam van het sluiten van een kredietovereenkomst, een andere overeenkomst te ondertekenen bij de kredietgever, de kredietbemiddelaar of een door hen aangewezen derde, tenzij het een gebundelde verkoop betreft.]2
[3 � 1/1. De voorwaardelijke vermindering op de kost van het krediet, en in het bijzonder op de debetrentevoet, toegekend in het raam van een gebundelde verkoop is enkel toegestaan voor een van de verzekeringen bedoeld in artikel VII.146, � 1, tweede lid, zonder dat het noodzakelijk een aangehecht contract moet zijn, en voor een betaalrekening als bedoeld in artikel I.9, 8�.
De voorwaardelijke vermindering wordt voor elke voorwaarde afzonderlijk aangeboden en in de kredietovereenkomst vastgelegd.
De kredietgever of, in voorkomend geval, de kredietbemiddelaar mag de consument geen bemiddelaar voor de aangeduide dienstverlener opleggen om de voorwaardelijke vermindering van een gebundelde verkoop bij het sluiten van de kredietovereenkomst te kunnen behouden.
In het raam van een voorwaardelijke vermindering is de kredietgever verplicht het verlaagde tarief van de kredietovereenkomst zonder extra kosten te handhaven indien de consument gebruik maakt van zijn recht om te veranderen naar een dienstverlener van zijn keuze:
1� na het eerste derde deel van de duur van de kredietovereenkomst;
2� voor het eerste derde deel van de duur van de kredietovereenkomst, indien gedurende die periode:
a) de verzekeraar een tariefverhoging toepast, met dien verstande dat de toepassing van de ABEX-index op de verzekerde waarde geen tariefverhoging vormt in de betekenis van deze bepaling;
b) de verzekering bedoeld in het eerste lid is opgezegd nadat een schadegeval is ontstaan;
c) de consument de kaderovereenkomst van zijn betaalrekening, die deel uitmaakt van de gebundelde verkoop die recht geeft op een voorwaardelijke vermindering, be�indigt in het raam van een overstapdienst betaalrekeningen als bepaald in boek VII, titel 3, hoofdstuk 9/1.
De duur van de kredietovereenkomst in het vierde lid betreft de oorspronkelijk overeengekomen duur vanaf de ondertekening van de kredietovereenkomst.
De consument handhaaft de domicili�ring die de betaling van de termijnbedragen op de vervaldata van zijn kredietovereenkomst waarborgt indien dit een voorwaarde is van de kredietovereenkomst.
De kredietovereenkomst vermeldt vanaf wanneer de consument kan veranderen van dienstverlener van elke verzekering en van de betaalrekening die deel uitmaakt van de gebundelde verkoop bedoeld in het vierde lid, met behoud van het verlaagde tarief.
De kredietgever is gehouden de consument tijdens de duur van de kredietovereenkomst de exacte datum van het eerste derde deel van de duur van de kredietovereenkomst bedoeld in het vierde lid mee te delen op diens eenvoudig verzoek.
De vermelding in het zevende lid en de plicht van de kredietgever in het achtste lid staan duidelijk en beknopt in de buurt van het verlaagde tarief bedoeld in het vierde lid.]3
[2 � 1/2. Indien de kredietgever, of, in voorkomend geval, de kredietbemiddelaar, het afsluiten van een nevendienst of een aangehecht contract bedingt, is hij gehouden de door de consument voorgestelde dienstverlener, die verschillend is van de dienstverlener die werd verkozen door de kredietgever, te aanvaarden, indien die een gelijkwaardige nevendienst aanbiedt of, in voorkomend geval, een gelijkwaardig aangehecht contract aanbiedt voor eenzelfde of een lagere prijs. De kredietgever stelt de consument zo spoedig mogelijk en uiterlijk binnen dertig kalenderdagen na ontvangst van het verzoek van de consument op een duurzame drager in kennis van zijn besluit tot aanvaarding of weigering van de dienstverlener, voorgesteld door de consument. Elke beslissing tot weigering door de kredietgever van de dienstverlener, voorgesteld door de consument, is expliciet en omvat de volledige motivering van de weigering alsook, in voorkomend geval, de ontbrekende informatie en garanties. De bewijslast dat de consument de vrije keuze heeft gehad met betrekking tot het sluiten van ieder nevendienstovereenkomst, die bijkomend met de kredietovereenkomst wordt gesloten, komt toe aan de kredietgever en de kredietbemiddelaar.]2
� 2. Het is de kredietgever en de kredietbemiddelaar eveneens verboden om bij het sluiten van een kredietovereenkomst, van de consument te bedingen om het ontleende kapitaal, geheel of gedeeltelijk, in pand te geven, of om het, geheel of gedeeltelijk, te bestemmen als deposito of voor de aankoop van effecten of andere financi�le instrumenten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2023-11-05/07, art. 21, 123; Inwerkingtreding : 01-06-2024>
```

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
(3)<W 2024-05-03/21, art. 18, 135; Inwerkingtreding : 01-06-2024>
Onderafdeling 4. - [1 Ongeoorloofde waarborgen]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/1. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/2.[1 � 1. Elke afstand van rechten betreffende de bedragen bepaald [2 in de artikelen 1409, 1409bis en 1410, � 1, van het Gerechtelijk Wetboek]2, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-07-30/47, art. 15, 065; Inwerkingtreding : 15-09-2018>
Afdeling 6. - [1 Uitvoering van de kredietovereenkomst]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/3. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever, tenzij het schattingskosten betreft.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
```

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Het kredietbedrag noch het kapitaal mag aan een index gekoppeld worden.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, rekening houdend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten van de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/4. [1 De bepalingen van deze onderafdeling hebben betrekking op de hypothecaire kredieten met een roerende bestemming.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
Art. VII.147/5.[1 Wanneer het gefinancierde goed of de gefinancierde dienstverlening in de kredietovereenkomst wordt vermeld, of wanneer het bedrag van de kredietovereenkomst rechtstreeks door de kredietgever aan de verkoper of de dienstverlener wordt gestort, krijgen de verplichtingen van de consument slechts uitwerking vanaf de levering van het goed of de verlening van de dienst, ingeval van een verkoop of dienstverlening met opeenvolgende uitvoeringen, krijgen de verplichtingen uitwerking vanaf de aanvang van de leveringen van het goed of de verlening van de dienst en houden ze op te werken wanneer deze onderbroken worden, tenzij de consument zelf het kredietbedrag ontvangt en de identiteit van de verkoper of de dienstverlener niet gekend is door de kredietgever.
Het kredietbedrag mag pas aan de verkoper of de dienstverlener overgemaakt worden na kennisgeving aan de kredietgever van de levering van het goed of de verlening van de dienst.
De kennisgeving bedoeld in het tweede lid gebeurt op een [2 duurzame gegevensdrager]2, onder meer een leveringsbewijs, dat door de consument gedagtekend en ondertekend moet zijn.
De krachtens de kredietovereenkomst verschuldigde rente gaat eerst in op de dag van deze kennisgeving.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Art. VII.147/6. [1 Indien de consument een contract voor de levering van een goed of de verrichting van een dienst heeft herroepen, is hij niet langer gebonden aan de daarmee gelieerde kredietovereenkomst.
Indien de onder de gelieerde kredietovereenkomst vallende goederen of diensten niet of slechts gedeeltelijk geleverd, respectievelijk verricht worden of niet met de voorwaarden van het contract voor de levering van een goed of het verrichten van een dienst in overeenstemming zijn, heeft de consument het recht om verhaal uit te oefenen bij de kredietgever, indien hij niet de genoegdoening heeft gekregen waarop hij overeenkomstig de wet of het contract voor de levering van een goed of het verrichten van een dienst recht heeft, na zijn rechten te hebben doen gelden jegens de leverancier, respectievelijk de dienstverrichter.
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.89. [1 � 1. Elke afstand van rechten betreffende de bedragen bepaald in artikel 1410, � 1, van het Gerechtelijk Wetboek, gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en kan slechts uitgevoerd en aangewend worden tot beloop van de op de dag van de kennisgeving van de overdracht krachtens de kredietovereenkomst opeisbare bedragen.
� 2. De inkomsten of het loon van de minderjarigen, ontvoogd of niet, zijn niet vatbaar voor overdracht en beslag uit hoofde van kredietovereenkomsten.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Afdeling 5. - [1 Uitvoering van de kredietovereenkomst.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 1. - [1 Terbeschikkingstelling van het kredietbedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. VII.90. [1 � 1. Zolang de kredietovereenkomst niet door alle partijen is ondertekend, mag geen betaling worden gedaan, noch door de kredietgever aan de consument of voor diens rekening, noch door de consument aan de kredietgever.
Behoudens andersluidend beding in de kredietovereenkomst stelt de kredietgever het kredietbedrag met een overschrijving onmiddellijk ter beschikking op de rekening van de consument of op de rekening van een door de consument aangewezen derde of met een cheque.
De terbeschikkingstelling van het kredietbedrag in baar geld of contant kan slechts geschieden in de gevallen aangeduid door de Koning bij een in Ministerraad overlegd besluit, rekeninghoudend met het kredietbedrag, het soort krediet, het oogmerk en het tijdstip van het sluiten de kredietovereenkomst.
� 2. Voor de gelden die de kredietgever aan de kredietbemiddelaar heeft overgemaakt ter uitvoering van de kredietovereenkomst, blijft hij instaan tot deze volledig zijn ter beschikking gesteld van de consument of aan een door de consument aangewezen derde.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
Onderafdeling 2. - [1 Financiering van goederen en diensten]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### fps-employment-posting-sheet-pc124-en p-f0e8a44a011b49a422cf011f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
case-posting-belgium/minimum-paid
4.4 Working hours organization
CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)
amended by the CLA of 8 October 2009 (96322) (R.D.13/06/2010 - B.O.G.20/08/2010)
amended by the CLA of26 June 2023 (181723) (R.D. 25/12/2023 -B.O.G. 23/01/2024)
(Art. 54 is amended by CLA 96322 and CLA 181723)
4.4.1 General principles
```

### fps-employment-posting-sheet-pc124-en p-453e541c5ea228bed0a9d6d6 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 5. The provisions of this Agreement shall apply to blue collar workers who are full-time employed.
```

### fps-employment-posting-sheet-pc124-en p-583fee2be53e569af42e5c0c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 6. In compliance with the applicable procedures, the employer may adapt the production time, the
working hours and the schedules used in the company to the changes in the activity of the company.
4.4.2 Normal work regime 8 hours per day
```

### fps-employment-posting-sheet-pc124-en p-f83f5e647cffb7f5041aec3d (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 8. The normal working week is 40 hours and is spread over the first five days of the week with
compulsory rest on Saturday and Sunday.
4.4.3 9 hours per day – implementation
```

### fps-employment-posting-sheet-pc124-en p-dfd9a2b9f2ed8378dd703d34 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 7 of the R.D. No 213
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-fa00ea582478f59b5bb5fa7b (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 54. In agreement with the blue collar worker and by authorization of the Joint Bargaining
Committee for the Building Sector may be derogated from the compulsory rest on Saturday for the
blue collar worker who is on that day at the service of clients in the companies trading in building
materials.
The blue collar work who is employed on Saturday is entitled to a compensatory rest the duration of
which is equal to the hours worked on Saturday.
With a specific authorization, a derogation from the compulsory Saturday rest period is also possible
for the delivery of building materials (with the exception of the delivery of ready-mix concrete). This
specific authorization is granted through the same procedure and under the same conditions as for
the manual workers who are in customer service on Saturdays.
4.4.8 Pushing the limits of the beginning and end of the working day
```

### pc124-cao-2005-12-22-working-time p-dbcdc2276a50940e23cfc77b (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 52. De werkgever houdt voor elke arbeider Article 52. L'employeur tient, pour chaque ouvrier
die valt onder de toepassing van een flexibele concerné par l'application d'un régime de travail
arbeidsregeling, georganiseerd overeenkomstig de flexible, organisé conformément aux dispositions
bepalingen van hoofdstukken 4 en 5 van deze des chapitres 4 et 5 de cette convention, un état
overeenkomst, een maandelijkse prestatiestaat bij mensuel des prestations comportant notamment
die de volgende vermeldingen bevat: les mentions suivantes:
• de identiteit van de werkgever; • l'identité de l'employeur;
• de identiteit van de werknemer; • l'identité du travailleur;
• het aantal tijdens de maand gepresteerde • le nombre d'heures complémentaires prestées
bijkomende uren; au cours du mois;
• het aantal tijdens de maand ingehaalde • le nombre d'heures complémentaires
bijkomende uren; récupérées au cours du mois;
• het saldo in te halen bijkomende uren; • le solde d'heures complémentaires à
récupérer;
• de data van de tijdens de maand toegekende • la date des jours de repos compensatoire
rustdagen; octroyés au cours du mois;
• de omstandigheden die de toekenning van de • les circonstances qui ont justifié l'octroi du
rustdagen rechtvaardigen. repos compensatoire.
Hoofdstuk 7 - Andere arbeidsregelingen Chapitre 7 - Autres régimes de travail
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre
december 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition
vervangen: suivante:
"Artikel 54. In akkoord met de arbeider en mits "Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire
verplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce
dag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de
ondernemingen voor de handel in bouwmaterialen. construction.
De aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès
bij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la
Bouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation
nisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective
heeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,
ming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.
formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures
is aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une
inhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans
```

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### fps-employment-posting-sheet-pc124-en p-d73ecbc01be3663b81e7fd2f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 55. § 1. In derogation of the Article 4 of the Act of 6 April 1960 on the execution of building
activities, the limits for the beginning and end of the working day for companies, is set at 6 a.m. and 7
p.m.
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-fe1d1ca5e81626ec3fc990c0 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 5. Er wordt geen afbreuk gedaan aan de afwijkende bepalingen, vervat in de wetten en besluiten betreffende de arbeidsduur en de rustdagen.
Wanneer bij toepassing van deze afwijkende bepalingen het werk wordt uitgevoerd buiten de in artikel 4 gestelde perken, moet de Minister tot wiens bevoegdheid de arbeid behoort, op de hoogte worden gebracht op de wijze en binnen de termijn door de Koning vastgesteld, tenzij het een in het (arbeidsreglement) voorziene arbeidsregeling betreft. <KBN5 23-10-1978, art. 24, § 1>
(De werkgever die geen arbeidsreglement ter beschikking heeft op de plaats waar de werken worden uitgevoerd waarop deze wet van toepassing is, kan de afwijkingen bedoeld in het eerste lid niet inroepen.) <KBN5 23-10-1978, art. 24, § 2.>
```

### construction-works-act-1960 p-66615fc5718399624c7d620f (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 6.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 42, 004; Inwerkingtreding : 01-07-2011>
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### construction-works-royal-decree-1960-05-30 p-9c57da9b23a6f8e43487692d (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Artikel 1bis.
<Opgeheven bij W 2026-05-18/10, art. 21, 002; Inwerkingtreding : 01-06-2026>
```

### construction-works-royal-decree-1960-05-30 p-786add300069e82447109033 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 2. In de door artikel 5, 2° lid, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken bepaalde gevallen moet de Minister van Arbeid op de hoogte gebracht worden bij een aan de sociale inspecteur van het distrikt, waar de werken worden uitgevoerd, gericht schrijven ten laatste de dag voor deze waarop van de afwijkende bepalingen, bedoeld in de wetten en besluiten betreffende de arbeidsduur en de rustdagen, gebruik gemaakt wordt.
Wanneer het niet mogelijk is geweest zich te houden aan het bepaalde in vorig lid, inzonderheid in de gevallen voorzien (in de artikelen 24, § 1, 1° en 25 van de arbeidswet van 16 maart 1971) moet de Minister van Arbeid verwittigd worden binnen de vierentwintig uren welke volgen op het begin van uitvoering der werken. <KB 20-05-1980, art. 2>
```

### construction-works-royal-decree-1960-05-30 p-df5fbebc44bc66b44d5a9b63 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 3. Onverminderd de plichten welke de ambtenaren van de gerechtelijke politie zijn opgelegd, worden er mede belast te waken over de naleving van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en de inbreuken er op vast te stellen :
a) de sociale inspekteurs en kontroleurs van het Ministerie van Arbeid;
b) het personeel van de Rijkswacht;
c) de ambtenaren en agenten van de plaatselijke politie.
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-dee7a943341c21bf9b2efb93 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 12. De bepalingen over de arbeidstijdorganisatie, vastgelegd in de collectieve arbeidsovereenkomst van 22 december 2005 gesloten in het Paritair Comité voor het bouwbedrijf, zijn van toepassing.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-9387178d83aa37beedbfe764 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 13. De arbeidsduurverdeling is vastgesteld en wordt gespreid over de eerste vijf dagen van de week, met uitzondering voor de baggerwerken die onderhavig zijn aan de invloed van de getijen.
Nochtans, voor de baggerwerken in ploegverband, mag er de zaterdag tot zes uur gewerkt worden en in dit geval wordt het oorspronkelijk weekloon gewaarborgd.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-fc8646689f8f244273a296bb (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 14. Het werk gedurende een wettelijk betaalde feestdag geeft recht op dubbel loon en op een compensatieverlofdag welke tegen het normaal loon wordt betaald.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-3c723680a539f7f1bf3f34d1 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-2109e81955699d9c951b60e1 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-51baf6717d5dbd4c165b16f4 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 juni 2013
Vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-ac6f12ceaa001d121298dc09 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst is gesloten onder Art. 3. § 1er. Cette convention collective de travail est notamment
meer in toepassing van de bepalingen van : conclue en exécution des dispositions :
— het sectoraal akkoord van 19 mei 2005; — de l’accord sectoriel du 19 mai 2005;
— de arbeidswet van 16 maart 1971; — de la loi du 16 mars 1971 sur le travail;
— de wet van 17 maart 1987 en de collectieve arbeidsovereenkomst — de la loi du 17 mars 1987 et de la convention collective de travail
nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsre- n° 42 du 2 juin 1987 relatives à l’instauration de nouveaux régimes de
gelingen in de ondernemingen. travail dans les entreprises.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-e0dce4efa31adeb4ff289012 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
§ 2. Deze collectieve arbeidsovereenkomst tempert geenszins de § 2. Cette convention collective de travail ne porte pas préjudice à la
mogelijkheid voor de in artikel 1 bedoelde ondernemingen om op hun possibilité pour les entreprises visées à l’article 1er d’instaurer à leur
niveau nieuwe arbeidsregelingen in te voeren op basis van de niveau de nouveaux régimes de travail en application des dispositions
bepalingen van de wet van 17 maart 1987 en van de collectieve de la loi du 17 mars 1987 et de la convention collective de travail n° 42
arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering du 2 juin 1987 relatives à l’instauration de nouveaux régimes de travail
van nieuwe arbeidsregelingen in de ondernemingen. dans les entreprises.
Deze collectieve arbeidsovereenkomst wijzigt niet de nieuwe arbeids- Cette convention collective de travail ne modifie pas les nouveaux
regelingen die opgesteld zijn op basis van de bepalingen bedoeld in régimes de travail établis sur la base des dispositions visées à
alinea 1 en die bestaan in de ondernemingen bedoeld in artikel 1 op de l’alinéa 1er qui existent au niveau des entreprises visées à l’article 1er, à
datum van de inwerkingtreding van deze collectieve arbeidsovereen- la date d’entrée en vigueur de cette convention collective de travail. Ces
komst. Deze nieuwe arbeidsregelingen kunnen worden verlengd of nouveaux régimes de travail peuvent être prolongés ou modifiés
gewijzigd gedurende de termijn waarin deze collectieve arbeidsover- pendant la durée d’application de cette convention collective de travail.
eenkomst van toepassing is.
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72201
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-85285b7dac88069920fbc1ed (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da, lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 4. De bepalingen van deze collectieve arbeidsovereenkomst doen Art. 4. Les dispositions de cette convention collective de travail ne
geen afbreuk aan de beschikbaarheidstijd zoals vastgesteld door het portent pas préjudice au temps de disponibilité tel que défini par
koninklijk besluit van 10 augustus 2005. l’arrêté royal du 10 août 2005.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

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

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-9408cb62-ece6-4817-b360-74149f2fa0da)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### fps-employment-posting-sheet-pc124-en p-e2e1a4df97b6e1e79fd13dcd (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
obtain the relevant person's certificate, automatically move to category II A after one year.
- Various: carter; driver of stationary or mobile steam engines; operator of simple lifting equipment.
2.1.2.5 Category II A
```

### fps-employment-posting-sheet-pc124-en p-37a6eca33d8a2caebf6c1505 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those
workers who demonstrate in the opinion of the employer a more than average ability.
In the marble processing companies and in companies where white and blue stone is cut, the blue
collar workers referred to in Article 6 shall be considered as workers belonging to the category II A.
The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue
collar workers of the category II A.
2.1.2.6 Category III
```

### fps-employment-posting-sheet-pc124-en p-f73262305b26d2200fdbdbfb (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose
knowledge is acquired only through a serious apprenticeship in the workshop, on a construction site
JC 124 9
Latest modification: 13/10/2026
or in a vocational training school, exercising their profession efficiently and skilfully for at least three
years.
This three-year period may be reduced:
• for the workers who are in possession of a final diploma awarded by a vocational training
school;
• for the degraders and removers of asbestos or materials containing asbestos.
The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue
collar workers of the category III. The operators of the other trucks are also assimilated to blue collar
workers of the category III provided they have at least 3 years of experience.
2.1.2.7 Category IV
```

### fps-employment-posting-sheet-pc124-en p-eb52ed739533b96a3b4e5b74 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Under the category IV come the blue collar workers whose professional skills are obviously
higher than those of the blue collar workers of the category III.
Their number, in comparison to the total number of the blue collar workers, may vary depending on the
considered professions, inter alia:
a) in the enterprises engaged in shell construction, the number of blue collar workers of the
category IV may exceed the ratio of one in five employed workers, regardless the professional
qualifications of the latter. The blue collar workers who operate the following machines
should, however, when the machines develop a power of 50 HP, receive the pay of a blue
collar worker of the category IV, provided they practice at least two years (the practice period
is reduced to one year for blue collar workers having successful taken vocational courses or
courses for accelerated training in centres for operators of civil engineering machines
recognized by the Fund for Vocational Training for the Construction Industry,)
b) in the roofing enterprises, the number of blue collar workers of the category IV exceeds the
ratio of one in three employed blue collar workers, regardless the professional qualifications
of the latter;
c) in the companies installing sanitary installations, gas installations, the companies processing
lead and zinc, the number of blue collar workers in the category IV may exceed the ratio of one
in four employed blue collar workers, regardless the professional qualifications of the latter;
• in the tiler companies, all the so-called "tile installers-setters of ceramics";
d) in the companies installing central heating, ventilation and pipes in industry: all the mounters
```

### fps-employment-posting-sheet-pc124-fr p-d97cf598863e8beab37bc425 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
d'évaluation élaboré par Constructiv, le fonds de sécurité d'existence institué pour le secteur de (a
construction.
Les nouveaux entrants qui dans l'année suivant l'engagement n'ont pas été inscrits à une formation
afin d'obtenir le certificat de personne visé, passent automatiquement après 1 ans dans la catégorie
IIA.
Divers: charretiers; chauffeurs de machines à vapeur fixes ou mobiles; préposés aux appareils simples
de levage.
CP 124 9
Dernière adaptation: 13/10/2026
2.1.2.5 Catégorie II A
```

### fps-employment-posting-sheet-pc124-fr p-854acaa8eb7e66ad09e29083 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. Appartiennent à la catégorie II A, les ouvriers visés à l'article 6 qui selon l'appréciation de
l'employeur ont une aptitude supérieure à la moyenne.
Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à
l'article 6 sont considérés comme des ouvriers de la catégorie Il A.
Les chauffeurs de véhicules automobiles utilitaires de moins de 18 tonnes de charge utile sont
considérés comme des ouvriers de la catégorie II A.
2.1.2.6 Catégorie III
```

### fps-employment-posting-sheet-pc124-fr p-7afe4c5e8938c34a84e75191 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. Appartiennent à la catégorie III, les ouvriers qui possèdent la connaissance approfondie d'un
métier qui ne s'acquiert qu'à la faveur d'un apprentissage sérieux, soit à l'atelier ou sur un chantier, soit
dans une école professionnelle et exercent celui-ci depuis trois ans au moins avec une habileté et un
rendement normal.
Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :
• pour les ouvriers porteurs d'un diplôme de fin d'études d'une école professionnelle ;
• pour les ouvriers affectés à la démolition et au retrait de l'asbeste ou de matériaux contenant
de l'asbeste.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de charge utile sont assimilés à des
ouvriers de la catégorie III. Les chauffeurs des autres camions sont également assimilés à des
ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins
2.1.2.7 Catégorie IV
Appartiennent à la catégorie IV, les ouvriers possédant des aptitudes nettement supérieures à celles
des ouvriers de la catégorie III.
```

### fps-employment-posting-sheet-pc124-fr p-2fe3b97ca0dd7a2b28417be9 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Leur nombre par rapport à l'effectif total peut varier suivant les métiers en cause, entre autres :
a. dans les entreprises de gros œuvre, le nombre d'ouvriers de la catégorie IV peut excéder la
pro- portion d'un ouvrier par tranche de cinq ouvriers occupés, quelle que soit la qualification
professionnelle de ceux-ci. Toutefois, les ouvriers qui conduisent les engins mentionnés ci-
après, dès lors que ces engins développent une puissance de 50 CV au moins, ont à recevoir
le salaire de l'ouvrier de la catégorie IV s'ils ont une expérience pratique de deux années au
moins (cette période de pratique est réduite à un an pour les ouvriers ayant terminé avec
succès les cours d'un cycle de formation ou de formation accélérée dans les centres pour
conducteurs d'engins de génie civil agréés par le "Fonds de formation professionnelle de la
construction") :
b. dans les entreprises s'occupant de la couverture des constructions, le nombre d'ouvriers de la
catégorie IV peut excéder la proportion d'un ouvrier par tranche de trois ouvriers occupés,
quelle que soit la qualification professionnelle de ceux-ci ;
c. dans les entreprises s'occupant d'installations sanitaires, d'installations de chauffage au gaz,
de plomberie et de zinguerie, le nombre d'ouvriers de la catégorie IV peut excéder la
proportion d'un ouvrier par tranche de quatre ouvriers occupés, quelle que soit la qualification
professionnelle de ceux-ci ;
d. dans les entreprises de carrelage : tous les ouvriers dénommés "carreleurs-poseurs de
faïence";
e. dans les entreprises s'occupant d'installations de chauffage central, ventilation et tuyauterie
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-a8bfbbfc7c06081c7f3e16f7 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Par ″traceur de moulures″ on entend : l’ouvrier capable de prendre Onder ″afschrijver van lijstwerk″ wordt verstaan : de arbeider die de
toutes les dispositions nécessaires pour tracer et exécuter lui-même des nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te
moulures; voeren en hiertoe al het nodige te doen;
g) dans les entreprises de démolition et/ou de retrait d’asbeste ou de g) in de ondernemingen voor afbraak en/of verwijdering van asbest
matériaux contenant de l’asbeste : les ouvriers qui peuvent préparer le of van asbesthoudende materialen : de arbeiders die zelfstandig de
chantier d’une manière indépendante. werkplaats kunnen klaarmaken.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-120a449c2c9f4e735430be90 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 10. Degré de qualification professionnelle pour les ouvriers Art. 10. Graad van beroepsbekwaamheid van geschoolde arbeiders
qualifiés occupés par les entreprises de menuiserie et charpentes, de die tewerkgesteld zijn in de ondernemingen van schrijn- en timmer-
taille de pierre, de marbrerie, de peinture et décor werk, steenhouwerij, marmerbewerking, schilder- en decorwerk
Dans les entreprises de menuiserie et de charpentes en bois, les In de ondernemingen van schrijn- en timmerwerk kunnen de
ouvriers qualifiés peuvent, selon l’appréciation de l’employeur, obtenir geschoolde arbeiders, volgens de beoordeling van de werkgever,
un supplément de salaire. Ce supplément est calculé sur la base du een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het
salaire de l’ouvrier de la catégorie III et le montant est laissé à loon van de arbeider van de categorie III en de werkgever bepaalt het
l’appréciation de l’employeur. bedrag van deze loonbijslag.
Toutefois, les ouvriers dénommés ″premiers toupieurs″ peuvent De zogenaamde ″eerste frezers″ kunnen evenwel recht hebben op een
avoir droit à un supplément de salaire d’au moins 10 p.c. calculé sur la loonbijslag van ten minste 10 pct. berekend op basis van het loon van
base du salaire de l’ouvrier de la catégorie III. de arbeider van de categorie III.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in diegene waar
blanche, les ouvriers qualifiés ont droit à un supplément de salaire. witte en blauwe steen wordt gehouwen, hebben de geschoolde
Ce supplément est calculé sur la base du salaire de l’ouvrier de la arbeiders recht op een loonbijslag. Deze bijslag wordt berekend op
catégorie III et le montant est laissé à l’appréciation de l’employeur. basis van het loon van de arbeider van de categorie III en de werkgever
bepaalt het bedrag van deze loonbijslag.
Dans les entreprises de peinture et décor, les ouvriers qualifiés In de ondernemingen van schilder- en decorwerk kunnen de
peuvent obtenir, selon l’appréciation de l’employeur, un supplément de geschoolde arbeiders naar de beoordeling van de werkgever een
salaire. Ce supplément est calculé sur la base du salaire de l’ouvrier de loonbijslag ontvangen. Deze bijslag wordt berekend op het loon van
la catégorie III et le montant est laissé à l’appréciation de l’employeur. arbeider van de categorie III en de werkgever bepaalt het bedrag van
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-b906e9b405fd296b0b473222 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Jeugdige arbeiders beneden 16 jaar mogen niet aan boord van baggermaterieel tewerkgesteld worden.
HOOFDSTUK II. - Loon- en arbeidsvoorwaarden
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-1ec3a6c108d4c166b9866019 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd "collectieve overeenkomst", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt. Dit hoofdstuk regelt eveneens de arbeidsvoorwaarden van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van de arbeiders die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-c7221b6ba3eed084566aa24e (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :
Scheepstypes :
- Hopperzuigers :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Bij een tewerkstelling in een ploegensysteem waarbij de functies van kapitein of HWTK uitgeoefend worden door werknemers met een arbeidersstatuut, hebben deze werknemers gedurende deze periode recht op het uurloon van eerste stuurman + 10 pct. (voor de functie van kapitein) of eerste WTK + 10 pct. (voor de functie van HWTK).
- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e1bce366edea9824e1ae2bd4 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutterzuigers van minder dan 1 500 PK en baggermolens van minder dan 600 liter emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Zelfvarende bakken en sleepboten :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Bakkenzuigers :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-4f766f064a00ed0a02fd4ad1 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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
Inhoudstafel van 5 augustus 2014
Numac : 2014012000
2014012000
```

### pc124-worker-categories-cao-binding-2015-04-10 p-2064c8990f5f888ef1f485aa (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Sans préjudice de la compétence des autres commissions Art. 2. Onverminderd de bevoegdheid van de andere paritaire
paritaires, les conditions de travail stipulées dans la présente conven- comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve
tion collective de travail s’appliquent également à la main-d’œuvre arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van
occupée dans les sections des entreprises visées à l’article 1er pour gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken
l’exécution de travaux qui ne relèvent pas de l’industrie de la uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in
construction, mais qui servent essentiellement à la réalisation de l’objet wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van
principal de l’activité de ces entreprises. die ondernemingen.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### fps-employment-posting-sheet-pc124-fr p-af2ada328570ae84734e66bd (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art.15. Le présent arrêté produit ses effets le 1er janvier 1983.
2.2.6 Intempéries
Arrêté royal du 16/12/1981 (A.R. 16/12/1981 – M.B. 16/01/1982)
modifié par AR du 3 mai 1999 (A.R. 03/05/1999 – M.B. 23/06/1999)
Art.1bis est ajouté par AR du 3 mai 1999
Art.1. Entreprises dont l'activité normale est la suivante :
• construction de bâtiments de façon répétée par des entreprises et particuliers pour leur
propre compte ou en vue de la vente de ces bâtiments ;
• location de matériel à des entreprises de construction de bâtiments ;
• travaux maritimes et fluviaux, y compris le renflouage de bateaux et navires ainsi que
l'enlèvement d’épaves ;
• travaux de dragage ;
• travaux de terrassements, y compris les travaux de forage, de sondage, de fonçage de puits,
de drainage et de rabattement de la nappe aquifère ;
• travaux de fondation, y compris pieux, palplanches et travaux de consolidation du sol par tous
systèmes ;
• travaux de routes, de pistes d'aviation, de pistes cyclables, de jointoyage, de pavage et
d'installation de signalisation routière ;
• travaux de maçonnerie et de béton et la construction d'égouts et de cheminées d’usines ;
• la fabrication ainsi que le placement d'éléments préfabriqués lorsque ces activités sont
```

### fps-employment-posting-sheet-pc124-nl p-90ba00f2f6f4b32fcfee839d (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 7§ 1. In de ondernemingen kunnen de grenzen van de arbeidsduur, vastgesteld bij art.19 van de
arbeidswet van 16/03/1971, overschreden worden met 180 uren per kalenderjaar gedurende de
zomerperiode of een periode van intense activiteit, naar rato van max. één uur en dertig minuten per
dag, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd,
kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20% per bijkomend uur
toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden
inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg binnen de twaalf maanden volgend op
de periode waarin deze grenzen werden overschreden, naar rato van 1 rustdag per 8 bijkomend
gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde
uren, in afwijking van de bepalingen van art. 9 van de wet van 12/04/1965 betreffende de bescherming
van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
PC 124 16
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-ca8a8336ddb2e8c4c6dbc789 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in art. 4, 2°, van de wet van 06/04/1960
betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens
een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen op zaterdag gewerkt worden
gedurende 96 uren per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden
gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50% toegekend
per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van
inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze
loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking
van de bepalingen van art. 9 van de wet van 12/04/1965 betreffende de bescherming van het loon der
werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op
zaterdag komt in mindering van het aantal uren bepaald in § 1, 1e lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn:
1. de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2. de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere
activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid
van de werknemers of derden;
3. de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Het werken op zaterdag gebeurt steeds op vrijwillige basis.
2.2.5.2 Slotbepalingen
```

### fps-employment-posting-sheet-pc124-nl p-d549923fe931176c9fe1d98a (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art.15. Dit besluit heeft uitwerking met ingang van 1 januari 1983.
2.2.6 Slecht weer
K.B. van 16 december 1981(K.B .16/12/1981 – B.S. 16/01/1982)
gewijzigd door K.B. van 3 mei 1999 (K.B. 03/05/1999 – B.S. 23/06/1999)
Art.1bis is ingevoegd door K.B. van 3 mei 1999
Art.1.Ondernemingen met de volgende normale activiteit:
• geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening
of voor de verkoop van deze gebouwen;
• verhuren van materieel aan bouwondernemingen;
• zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het
opruimen van wrakken;
• baggerwerken;
• grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen
van de grondwaterstand;
• funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door
welk systeem ook;
• werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbakening;
• metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
• de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk
door de onderneming worden uitgevoerd;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-f4ba973c8d0872ff68229ba0 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 5. De bepalingen van deze overeenkomst zijn van toepassing op Art. 5. Les dispositions de cette convention s’appliquent aux
de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld. travailleurs visés à l’article 1er qui sont occupés dans un régime de
travail à temps plein.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-728b18771bc62a5ca8288666 (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 6. Mits naleving van de toepasselijke procedures kan de Art. 6. Dans le respect des procédures applicables, l’employeur peut
werkgever de productietijd, de werktijd en de in de onderneming adapter le temps de production, la durée du travail et les horaires de
toegepaste uurregelingen aanpassen aan de schommelingen in de travail appliqués dans l’entreprise en fonction des variations dans
activiteit van de onderneming. l’activité de l’entreprise.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3c19fa6b233ff5f6544c93c9 (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 52. De werkgever houdt voor elke arbeider die valt onder de Art. 52. L’employeur tient, pour chaque ouvrier concerné par
toepassing van een flexibele arbeidsregeling, georganiseerd overeen- l’application d’un régime de travail flexible, organisé conformément
komstig de bepalingen van hoofdstukken IV en V van deze overeen- aux dispositions des chapitres IV et V de cette convention, un état
komst, een maandelijkse prestatiestaat bij die de volgende vermeldin- mensuel des prestations comportant notamment les mentions suivan-
gen bevat : tes :
— de identiteit van de werkgever; — l’identité de l’employeur;
— de identiteit van de werknemer; — l’identité du travailleur;
— het aantal tijdens de maand gepresteerde bijkomende uren; — le nombre d’heures complémentaires prestées au cours du mois;
— het aantal tijdens de maand ingehaalde bijkomende uren; — le nombre d’heures complémentaires récupérées au cours du
mois;
— het saldo in te halen bijkomende uren; — le solde d’heures complémentaires à récupérer;
— de data van de tijdens de maand toegekende rustdagen; — la date des jours de repos compensatoire octroyés au cours du
mois;
— de omstandigheden die de toekenning van de rustdagen recht- — les circonstances qui ont justifié l’octroi du repos compensatoire.
vaardigen.
HOOFDSTUK VII. — Andere arbeidsregelingen CHAPITRE VII. — Autres régimes de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-73b58676f3c4ffe6aaa858a0 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 53. De in artikel 8 bedoelde wekelijkse arbeidsduur mag worden Art. 53. La répartition de la durée hebdomadaire des prestations de
gespreid over de zes dagen van de week volgens een akkoord tussen de travail visée à l’article 8 peut s’effectuer sur les six jours de la semaine
werkgever en de vakbondsafvaardiging in de volgende gevallen : de commun accord entre l’employeur et la délégation syndicale dans
les cas suivants :
— werken die worden beïnvloed door de getijden; — les travaux subissant l’influence des marées;
— werken die, wegens hun bijzondere aard, onderhevig zijn aan — les travaux qui, en raison de leur nature particulière, subissent des
onderbrekingen van verschillende duur; interruptions de durée variable;
— werken die worden uitgevoerd door gespecialiseerde ploegen — les travaux effectués par des équipes spécialisées chargées de
voor het onderhoud en de herstelling van bedrijfsmaterieel. procéder à l’entretien et à la réparation du matériel d’entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan de spreiding A défaut d’une délégation syndicale, la répartition visée à l’alinéa 1er
bedoeld in lid 1 gebeuren volgens een akkoord tussen de werkgever en s’effectue de commun accord entre l’employeur et l’ouvrier.
de arbeider.
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72207
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-6ee3651e4ea4bb73486963ea (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 54. In akkoord met de arbeider en mits machtiging van het Art. 54. Avec l’accord de l’ouvrier et moyennant l’autorisation de la
Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van Commission paritaire de la construction, il peut être dérogé au repos
de verplichte rust op zaterdag voor de arbeider die die dag ten dienste obligatoire du samedi pour l’ouvrier au service de la clientèle ce jour
staat van het cliënteel in de ondernemingen voor de handel in dans les entreprises de négoce de matériaux de construction.
bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter La demande d’autorisation doit être introduite auprès du président
van het Paritair Comité voor het bouwbedrijf door toedoen van een de la Commission paritaire de la construction à l’intervention d’une
werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft organisation patronale signataire de cette convention collective de
ondertekend of door de betrokken onderneming rechtstreeks bij middel travail ou directement par l’entreprise intéressée, à l’aide d’un formu-
van een bijzonder formulier. laire spécial.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een L’ouvrier occupé le samedi a droit à un repos compensatoire d’une
inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde durée équivalente aux heures prestées le samedi octroyé un jour fixe
uren die op een vaste dag in de loop van de volgende week wordt dans le courant de la semaine suivante.
toegekend.
HOOFDSTUK VIII. — Verlegging van de grenzen CHAPITRE VIII. — Elargissement des limites de début
van het begin en het einde van de arbeidsdag et de fin de la journée de travail
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2a2595f501f222615644ea1b (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 3. Deze collectieve arbeidsovereenkomst is gesloten onder meer in toepassing van de bepalingen van :
- het sectoraal akkoord van 26 juni 2023;
- de arbeidswet van 16 maart 1971;
- de wet van 17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen.
HOOFDSTUK III. - Wijzigingen van de collectieve arbeidsovereenkomst van 22 december 2005
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-70c34d53e1085a923e1f6011 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 4. Artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), ingevoegd bij de collectieve arbeidsovereenkomst van 12 juni 2014 (Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf) wordt vervangen door de volgende bepaling :
"Art. 53bis. Bij afwijking van artikel 4, 2° van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, is het toegestaan om in de ondernemingen zoals bedoeld in artikel 1 op zaterdag studenten te werk te stellen. Deze tewerkstelling heeft plaats overeenkomstig de regels betreffende de tewerkstelling van studenten, meer bepaald met betrekking tot de veiligheidsreglementering. Een afzonderlijke collectieve arbeidsovereenkomst regelt de procedureregels en de bijzondere voorwaarden voor deze tewerkstelling.".
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-bc696f8ead638c1101099069 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 5. Artikel 54 van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), vervangen bij de collectieve arbeidsovereenkomst van 8 oktober 2009 (wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie - registratienummer 96322/CO/124), wordt aangevuld met het volgende lid :
"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd). De specifieke machtiging wordt verleend via dezelfde procedure en onder dezelfde voorwaarden als voor de arbeiders die op zaterdag ten dienste staan van het cliënteel, zoals bepaald in het 2de en 3de lid van dit artikel. De arbeiders die ten dienste staan van het cliënteel op zaterdag en tewerkgesteld in bedrijven, bedoeld in artikel 1, die effectief op zaterdag leveren, moeten minimaal het loon van categorie II ontvangen.".
HOOFDSTUK IV. - Wijziging van de collectieve arbeidsovereenkomst van 11 september 2014
```

### pc124-working-time-cao-binding-2010-06-13 p-a9c9b7feef56affab24749b4 (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 2. Deze overeenkomst heeft tot doel de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie te wijzigen.
```

### pc124-working-time-cao-binding-2010-06-13 p-23b8e09ba284f61f6ec9d16d (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 3. Artikel 54 van de voormelde collectieve arbeidsovereenkomst van 22 december 2005 wordt door volgende bepaling vervangen :
"Art. 54. In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter van het Paritair Comité voor het bouwbedrijf door toedoen van een werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft ondertekend of door de betrokken onderneming rechtstreeks bij middel van een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde uren. De inhaalrust van gelijke duur wordt toegekend hetzij op een vaste dag in de loop van de volgende week, hetzij, per schijf van 8 uur, in volle dagen op een maandag.".
```

### pc124-working-time-cao-binding-2010-06-13 p-322805a475836fc11b80d51f (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 juni 2010.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### fps-employment-posting-sheet-pc124-en p-090af73db45f2aab30209eb4 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Are not included in this limit of 91 hours (143 hours in case of accession) per year- for which the
worker may choose to opt out of compensatory rest, the hours based on Art. 7 of the R.D.No. 213 of
26 September 1983.
Nevertheless, when the company uses Art. 7 of the aforementioned R.D.No. 213, and the blue collar
worker, in addition to the application of this work regime, also exceeds the normal working hours
limits in application of Articles 25 and / or 26, § 1, 3 ° of the Labour Act of 16 March 1971, the number
or hours for which the blue collar worker may choose to opt out of compensatory rest amounts to a
maximum of 180 hours per year.
The worker is free to opt out or not for these hours.
```

### fps-employment-posting-sheet-pc124-en p-0c1e7e265e534f349cc5da8d (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 6. § 1. Pursuant to Article 26 bis of the Labour Code of March 16, 1971, the catch-up period for
exceedances of the working hours is established at one year.
The catch-up period of one year is set from 1 April to 31 March.
```

### fps-employment-posting-sheet-pc124-en p-d7f00053dcf7bc9ceb56b3ac (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In deviation of paragraph 1, the catch-up period of one year is set from 1 July to 30 June for the
companies whose activity consists in:
• the construction of installations for heating, ventilation and air conditioning;
• the construction of sanitary facilities.
4.4.11.1 Section 1. Accession modalities
```

### fps-employment-posting-sheet-pc124-en p-5ea19936b25cfbdd08cf810b (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 7. § 1. The employer shall, depending on the case, use the accession form bearing the heading
"act of accession" or "joint accession agreement"; the specimens of which are attached to this
agreement.
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-806bca6eb584aedca571d9e1 (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In afwijking van paragraaf 1, wordt de § 2. Par dérogation au paragraphe 1 er, la période
inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au
30 juni vbor de ondernemingen waarvan de 30 juin pour l'es entreprises dont l'activité consiste
activiteit bestaat uit het uitvoeren van: en l'exécution:
• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de
ming, luchtverversing en klimaatregeling; ventilation et de conditionnement d'air;
• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires.
Afdelinq 1. Toetredinqsmodaliteiten Section 1. Modalités d'adhésion
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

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

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-9d861fa29e7bd017e7260eac (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. In afwijking van paragraaf 1, wordt de inhaalperiode van één jaar vastgesteld van 1 juli tot 30 juni voor de ondernemingen waarvan de activiteit bestaat uit het uitvoeren van :
- het aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- het aanleggen van sanitaire installaties.
Afdeling 1. - Toetredingsmodaliteiten
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-a036e4cc44a00f6da7e820a4 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 7. § 1. De werkgever gebruikt, afhankelijk van het geval, het toetredingsformulier met als opschrift "toetredingsakte" of "collectieve toetredingsovereenkomst" waarvan de modellen bij deze overeenkomst zijn gevoegd.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c67069f03f4c64ca2eed270d (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de wet van 17 augustus 2013 over de modernisering van het arbeidsrecht uit te voeren en de volgende collectieve arbeidsovereenkomsten te wijzigen :
- collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie (registratienummer 78810/CO/124);
- collectieve arbeidsovereenkomst van 27 november 2008 tot vaststelling van nadere regels inzake de toepassing van de voorziene beschikbaarheidstijd voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (registratienummer 91407/CO/124).
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur i
[... 4163 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-331e98202154f4e01629c650 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
artikel 16 of 30 bedoelde krediet. l’article 16 ou à l’article 30.
Afdeling 3. — Naleving van de gemiddelde arbeidsduur Section 3. — Respect de la durée moyenne de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-e0ddf197ba9800c0ac6be6ce (cited by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 48. De gemiddelde wekelijkse arbeidsduur van 40 uur moet Art. 48. La durée hebdomadaire moyenne de travail de 40 heures doit
worden nageleefd over een ononderbroken periode van 12 maanden. être respectée sur une période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze periode in zijn L’employeur détermine le début et la fin de cette période dans son
toepassingsakte; indien hij dit nalaat, wordt de periode vastgesteld van acte d’application; à défaut, la période est fixée du 1er avril au
1 april tot 31 maart van het volgende jaar. 31 mars de l’année suivante.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-fc12b9c569aa799b85f42eb4 (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 49. De bijkomende uren van het bij artikel 16 of bij artikel 30 Art. 49. Les heures complémentaires du crédit hebdomadaire visé
bedoelde weekkrediet worden betaald aan het normale tarief van het aux articles 16 ou 30 sont rémunérées au taux normal du salaire horaire
uurloon van de betrokken arbeider. de l’ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald op het ogenblik La rémunération de ces heures complémentaires est payée au
dat de in artikel 17 of 32, §§ 2 en 3 bedoelde volledige rustdagen moment de l’octroi des jours complets de repos visés aux articles 17
worden toegekend. ou 32, § 2 et 3.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-abe90738442a7e1dcdafcbee (context by lk-f3badd61-a25b-4f29-967c-11da79a2c61d)

```text
Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen.
```

