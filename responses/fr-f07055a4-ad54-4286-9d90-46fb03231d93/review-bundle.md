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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 }
]
```

## lk-4842f531-8386-4146-a8c2-76902ec7fce5

- inputSha256: `9214f944c83269b9cde7742f74a0c761fc553d1b7b8655ac73cd7486cfd38963`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-407d00c046de4acd9048f66a (cited), flemish-vlarem-ii-1995/p-b4a8094789e5e467549ffc86 (cited), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995/p-2f1af8e59357e6c27df43349 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-61371e13016bacd8fedfe83b (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4ca230b1b45025fe312cb2ee (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-c58a930106ad01ecd8b01e38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4842f531-8386-4146-a8c2-76902ec7fce5","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 6, fourth paragraph (version from 1 January 2026; § 5 scope, also non-classified fixed installations through art. 6.8.1.2): when the relative leak loss of a refrigeration installation or heat pump with a nominal refrigerant charge of more than 30 kg exceeds 100 % (calendar-year figure L = B/N x 100 % defined in art. 1.1.2), this is notified in writing (letter or e-mail) to the environmental enforcement division within fourteen days of the finding","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-407d00c046de4acd9048f66a","versionStart":"2026-01-01","quote":"§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-407d00c046de4acd9048f66a","versionStart":"2026-01-01","quote":"De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4a8094789e5e467549ffc86","versionStart":"2026-01-01","quote":"Als aan koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van meer dan 30 kg het relatief lekverlies meer dan 100% bedraagt, wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving."},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4ca230b1b45025fe312cb2ee","versionId":"1533300","versionStart":"2026-12-12","quote":"“relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4ca230b1b45025fe312cb2ee","versionId":"1533300","versionStart":"2026-12-12","quote":"L = (B/N) x 100%, waarbij:"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4ca230b1b45025fe312cb2ee","versionId":"1533300","versionStart":"2026-12-12","quote":"2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);"}],"actor":{"text":"Operator of a refrigeration installation or heat pump within the § 5 scope; the paragraph is worded in the passive voice and names no other addressee.","evidenceIds":["e2"]},"action":{"text":"Notify the environmental enforcement division in writing (letter or e-mail) within fourteen days of finding that the relative leak loss exceeds 100 %.","evidenceIds":["e6"]},"conditions":[{"text":"Within the § 5 scope: refrigeration installations or heat pumps with a nominal charge of 3 kg or more of ozone-depleting substances, or containing fluorinated greenhouse gases with a nominal charge of 5 tonnes CO2-equivalent or more.","evidenceIds":["e2"]},{"text":"Art. 6.8.1.2 makes §§ 4 to 8 of art. 5.16.3.3 apply also to fixed non-classified refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances; chapter 6.8 does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less.","evidenceIds":["e4","e5"]},{"text":"Only installations with a nominal refrigerant charge of more than 30 kg; triggered by a relative leak loss above 100 %. Art. 1.1.2 defines relative leak loss as the fraction of the nominal charge lost through emissions over a calendar year, calculated from the quantities of refrigerant added: L = (B/N) x 100 %, with B the sum of all refills during a calendar year (kg) and N the nominal charge (kg).","evidenceIds":["e6","e7","e8","e9"]}],"exceptions":[{"text":"Not applicable to hermetically sealed installations labelled as such holding fluorinated greenhouse gases below 10 tonnes CO2-equivalent or ozone-depleting substances below 6 kg (§ 5, second sentence).","evidenceIds":["e3"]}],"timing":[{"text":"Notification within fourteen days of the finding. Article version from 1 January 2026.","evidenceIds":["e6","e1"]}],"quantities":[{"text":"Nominal charge above 30 kg; relative leak loss above 100 % in a calendar year (L = B/N x 100 %, B = sum of all refills during the calendar year, N = nominal charge; art. 1.1.2).","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.16.3.3 in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 5.16.3.3 still in the version from 1 January 2026 with §§ 5 to 8 word for word the same, and art. 6.8.1.2 unchanged since 26 November 2022. Later amendments and the Belgian Official Gazette text were not verified.","Art. 5.16.3.3 sits in section 5.16.3 of VLAREM II (Part 5, conditions for classified installations); art. 6.8.1.2 (stated in lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd) extends the paragraph to fixed non-classified installations. Whether a given installation is classified was not assessed. The EU F-gas rules (Regulation (EU) 2024/573) apply in parallel and are not restated here.","The period follows from the definition in VLAREM II art. 1.1.2 (archived flemish-vlarem-ii-art-1-1-2-2026-12-12, version from 12 December 2026): relative leak loss is the fraction of the nominal charge lost over a calendar year, computed from refills (L = B/N x 100 %). The same definition already stood in the art. 1.1.2 version from 3 November 2026 in the consolidation flemish-vlarem-ii-1995. When within the calendar year the finding is made, and whether a finding before the end of the year counts, is not stated.","LR5 improvement 2026-12-16: split from the compound record lk-68f85964-85b2-47c2-a1dc-4609a8572c8a, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the notification within fourteen days when the relative leak loss of an installation above 30 kg exceeds 100 % (art. 5.16.3.3, § 6, fourth paragraph). Quotations re-checked against the archived text. The original keeps its text and history.","LR5 improvement 2026-12-16: following two blind Opus final reviews (run-lr5-opus-w16-g2-fa and -fb, package lp-d8b15f629a0b9addb245ffd3), the 100 % trigger is now tied to the art. 1.1.2 definition of relative leak loss (calendar year, L = B/N x 100 %) with quotations from the archived art. 1.1.2 version from 12 December 2026; the limitation that left the period open was replaced.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68f85964-85b2-47c2-a1dc-4609a8572c8a","evidenceIds":["e1"],"note":"Atomic successor: the notification within fourteen days when the relative leak loss of an installation above 30 kg exceeds 100 % (art. 5.16.3.3, § 6, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213

- inputSha256: `56d741470481ca561d675029328dbbb01246aa05ba692963b70033a48d6ebf19`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e814ace53babf3ab080d300e (context), flemish-vlarem-ii-1995/p-e88c1571299869c1bd31f039 (cited), flemish-vlarem-ii-1995/p-43a2c3799b69fe5f7930a825 (cited), flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (context), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (cited), flemish-vlarem-ii-1995/p-881f420ca36d5cf9967370da (context), flemish-vlarem-ii-1995/p-87fd1d1174fb9dab07442b57 (context), flemish-vlarem-ii-1995/p-63fd265cf3468851b75d0c71 (cited), flemish-vlarem-ii-1995/p-ec79adfa2d6eab029f540493 (context), flemish-vlarem-ii-1995/p-11194d7727ae9ec89719b683 (context), flemish-vlarem-ii-1995/p-c657d9c0d8c740a6168f1367 (cited), flemish-vlarem-ii-1995/p-0fd57c8f1d03f7b510aec6c5 (context), flemish-vlarem-ii-1995/p-2f72f30e48cc6f1d362c4c1a (context), flemish-vlarem-ii-1995/p-e7acb5a9e16abe4c3e30b65e (cited), flemish-vlarem-ii-1995/p-d9f99dc4b6340ad835caba28 (context), flemish-vlarem-ii-1995/p-f92ac8ad73022ed2b3e6abe4 (context), flemish-vlarem-ii-1995/p-3d1a4097dbc1ed1ae059a948 (cited), flemish-vlarem-ii-1995/p-471158214a3941d27f9801b2 (cited), flemish-vlarem-ii-1995/p-983117cf1693d035635b77ba (cited), flemish-vlarem-ii-1995/p-0b5dfa668f1ce85dbc741742 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213","kind":"threshold","title":"VLAREM II art. 4.4.7.2.3 (version from 23 February 2017): unless the environmental permit provides otherwise, arts. 4.4.7.2.4 to 4.4.7.2.9 (special dust provisions: maintenance records of dust-emitting and dust-abatement equipment, wetting and screening of open-air stockpiles, dust control during transport, loading and unloading, site traffic, supervision of transshipment, and their start dates) apply to installations with a storage capacity for dusty materials of more than 5,000 m2 of ground area, or an average transshipment of dusty materials over the three previous calendar years, or an expected transshipment in the coming calendar year, of more than 70,000 tonnes a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e88c1571299869c1bd31f039","versionStart":"2017-02-23","quote":"ART. 4.4.7.2.3. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43a2c3799b69fe5f7930a825","versionStart":"2017-02-23","quote":"Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43a2c3799b69fe5f7930a825","versionStart":"2017-02-23","quote":"1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43a2c3799b69fe5f7930a825","versionStart":"2017-02-23","quote":"2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43a2c3799b69fe5f7930a825","versionStart":"2017-02-23","quote":"3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a81824dcea2fa57d8d5fe02","versionStart":"2019-10-01","quote":"ART. 4.4.7.2.4. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a81824dcea2fa57d8d5fe02","versionStart":"2019-10-01","quote":"Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-63fd265cf3468851b75d0c71","versionStart":"2013-04-19","quote":"§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c657d9c0d8c740a6168f1367","versionStart":"2013-04-19","quote":"§ 1. Bij opslag in de open lucht van stuivende stoffen van stuifcategorie SC2 en SC3 wordt stofverspreiding maximaal beperkt door het bevochtigen van de stuivende stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7acb5a9e16abe4c3e30b65e","versionStart":"2013-04-19","quote":"Stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen wordt maximaal voorkomen door :"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d1a4097dbc1ed1ae059a948","versionStart":"2013-04-19","quote":"Stofverspreiding door verkeer op en rond het bedrijfsterrein wordt maximaal voorkomen door :"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-471158214a3941d27f9801b2","versionStart":"2013-04-19","quote":"De exploitant zorgt minstens gedurende de periode dat overslagactiviteiten plaatsvinden voor toezicht op de op- en overslagactiviteiten om stofemissies snel waar te nemen en de oorzaak ervan te achterhalen, zodat de gepaste maatregelen getroffen kunnen worden."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-983117cf1693d035635b77ba","versionStart":"2013-04-19","quote":"De exploitant moet vanaf 1 juli 2015 voldoen aan de verplichtingen, vermeld in artikel 4.4.7.2.2 tot en met artikel 4.4.7.2.8."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c657d9c0d8c740a6168f1367","versionStart":"2013-04-19","quote":"Punt 2° is niet van toepassing op bouw-, sloop- of wegeniswerken."}],"actor":{"text":"The operator of an installation that stores or transships dusty materials (stuivende stoffen).","evidenceIds":["e2"]},"action":{"text":"Is subject to arts. 4.4.7.2.4 to 4.4.7.2.9 when the installation meets one of the listed characteristics.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]},{"text":"The articles referred to still concern dust: art. 4.4.7.2.4 (version from 1 October 2019) requires records of maintenance of the equipment of art. 4.4.7.1.1 § 2, that is equipment that can emit dust and dust-abatement equipment; arts. 4.4.7.2.5 to 4.4.7.2.8 require wetting of open-air stockpiles of dust categories SC2 and SC3, measures during transport, loading and unloading, measures against dust from site traffic and supervision during transshipment; art. 4.4.7.2.9 sets their start dates.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]}],"exceptions":[{"text":"Among the extra stockpile measures of art. 4.4.7.2.5 § 1, the wall or green screen (point 2°) does not apply to construction, demolition or road works.","evidenceIds":["e14"]}],"timing":[{"text":"Art. 4.4.7.2.9: the obligations of arts. 4.4.7.2.2 to 4.4.7.2.8 apply from 1 July 2015 (from 1 January 2014 for procedures and actions that need no change of infrastructure).","evidenceIds":["e13"]}],"quantities":[{"text":"Storage capacity for dusty materials of more than 5,000 m2 of ground area.","evidenceIds":["e3"]},{"text":"Average transshipment of dusty materials over the three previous calendar years of more than 70,000 tonnes a year, or expected transshipment in the coming calendar year of more than 70,000 tonnes a year.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-bf45260833a70bf6d2ea90f31b6c6a84 (flemish-vlarem-ii-1995). Assigned passages p-43a2c3799b69fe5f7930a825, p-e88c1571299869c1bd31f039.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.4.7.2.3 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.4.7.2.3 (from 23 February 2017), art. 4.4.7.2.4 (from 1 October 2019) and arts. 4.4.7.1.1 and 4.4.7.2.5 to 4.4.7.2.9 (from 19 April 2013) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.4.7.1.1 or arts. 4.4.7.2.3 to 4.4.7.2.9. Art. 18 of the industrial-emissions decree amends art. 4.4.7.2.10 (dust report for more than 50,000 m2 of storage or more than 700,000 tonnes a year of transshipment: an adapted report after an increase of 50% or more, and a yearly quantitative estimate of diffuse dust kept for five years); its thresholds are far above those of art. 4.4.7.2.3 and it is not part of this proposition. The version from 23 February 2017 of art. 4.4.7.2.3 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 237 (p-b221ffc3ecde4a378c6f1e7f) only replaces 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit', and states that the article was inserted by the decree of 18 January 2013 and amended by the decree of 16 May 2014. Those decrees and the decree behind the version of art. 4.4.7.2.4 from 1 October 2019 are not archived, so the wording of art. 4.4.7.2.3 apart from that replacement and the versions from 19 April 2013 and 1 October 2019 of the other articles still rest on Codex.","Phase 2 (9 December 2026), cross-reference settled: the passage index labels this text 'Art. 4.4.7.2.4'; it is the body of art. 4.4.7.2.3, whose heading is in p-e88c1571299869c1bd31f039. Arts. 4.4.7.2.4 (version from 1 October 2019, p-2a81824dcea2fa57d8d5fe02) and 4.4.7.2.5 to 4.4.7.2.9 (versions from 19 April 2013, p-c657d9c0d8c740a6168f1367, p-e7acb5a9e16abe4c3e30b65e, p-3d1a4097dbc1ed1ae059a948, p-471158214a3941d27f9801b2, p-983117cf1693d035635b77ba) were read with art. 4.4.7.1.1 § 2 (p-63fd265cf3468851b75d0c71). The range 4.4.7.2.4 to 4.4.7.2.9 still points to dust measures: the 2019 version of art. 4.4.7.2.4 is a maintenance-record duty for the dust-emitting and dust-abatement equipment of art. 4.4.7.1.1 § 2, and the other articles are the stockpile, handling, traffic and supervision measures. The archive does not hold the version of art. 4.4.7.2.4 that applied before 1 October 2019, so whether the 2019 replacement changed its subject was not established. Arts. 4.4.7.2.1, 4.4.7.2.2 (closed or covered storage of SC1 materials) and 4.4.7.2.2bis are outside the range and so not limited by these thresholds. Art. 4.4.7.2.10 (version from 3 November 2026, p-05175897a6276987134173b7) adds a dust report above 50,000 m2 or 700,000 tonnes a year; it is not part of this proposition. Annex 4.4.7.1 (dust categories per material) is present in the archive (version from 1 October 2019) but its rows were not proposed here.","For Flie: relevant only to large aggregate or soil depots; Flie could record a yard's area and tonnage as the office enters them but must not decide the threshold is met. Dust from construction, demolition and infrastructure works carried out by a contractor in the open air is governed by chapter 6.12 of VLAREM II (arts. 6.12.1 to 6.12.3, versions from 5 September 2016), not by this section; chapter 6.12 was seen while checking but not proposed here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.4.7.2.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58

- inputSha256: `6faa229e162736a68cb7f37cc28a26c2b6802dae5b935f766c02273b05173dbe`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context), flemish-vlarem-ii-1995/p-807c9b4f2b37d04fbf5e4f9e (cited), flemish-vlarem-ii-1995/p-e40ba8319afc6f0d3790d8be (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58","kind":"obligation","title":"VLAREM II art. 4.1.5.3 (version from 20 September 2013), failure of treatment equipment or exceeded standards: if an installation's treatment equipment fails through a malfunction or any other cause, or emission or immission standards are exceeded for any other reason, the operator informs the supervisor (toezichthouder, defined in art. 1.1.2) without delay; the same duty is set at decree level by DABM art. 3.7.1 § 3 (lk-badedae7-b018-4624-a48a-2e3dcc9012b4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-807c9b4f2b37d04fbf5e4f9e","versionStart":"2013-09-20","quote":"Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte."},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"\"toezichthouder\" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;"}],"actor":{"text":"The operator of a classified installation in Flanders.","evidenceIds":["e1"]},"action":{"text":"Informs the supervising authority (toezichthouder).","evidenceIds":["e1"]},"conditions":[{"text":"Treatment equipment fails for any reason, or emission or immission standards are exceeded for any other reason.","evidenceIds":["e1"]},{"text":"The supervising authority (toezichthouder) is the person appointed as supervisor under title XVI of the decree of 5 April 1995 on general provisions of environmental policy (DABM) (art. 1.1.2).","evidenceIds":["e2"]}],"timing":[{"text":"Without delay (onverwijld).","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-807c9b4f2b37d04fbf5e4f9e.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.5.3, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","'Toezichthouder' is defined in art. 1.1.2 by reference to title XVI of the DABM (now cited as a condition); who is appointed, and how to reach them, is set under the DABM and its implementing decree, not read. Sectoral chapters may set their own reporting rules (for example art. 5.2.3bis.4.12 for biomass incineration in this batch).","For Flie: example, an oil separator or a settling tank at a depot or wash bay that fails; Flie could hold a contact and a 'reported at' time in an incident record but must not send the report.","Art. 1.1.2 (definitions) is cited in its version from 12 December 2026; the versions for 11 December 2026 only and from 12 December 2026 are now saved, and the follow-up of 10 December 2026 found this definition unchanged in both (last limitation).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Parallel decree-level rule: DABM art. 3.7.1 § 3 (version from 23 February 2017) sets the same duty for installations and activities and is stated in lk-badedae7-b018-4624-a48a-2e3dcc9012b4; that record is the one to use for the duty itself. This record holds only the VLAREM II provision, which repeats it almost word for word ('toezichthouder' instead of 'bevoegde toezichthouder', 'inrichting' without 'of activiteit'), and the art. 1.1.2 definition of 'toezichthouder'. The two provisions can be amended separately; neither text says which prevails, and no conflict between them was found.","LR5 improvement 2026-12-23: title and limitation now name the decree-level duplicate lk-badedae7 (DABM art. 3.7.1 § 3) as the record to use for the duty and narrow this record to the VLAREM II provision and the 'toezichthouder' definition; a merge was not made because lk-badedae7 is outside this package, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502

- inputSha256: `1826eb82913afea353b81c25180491569f410fe720033fde4c3f9aa46a68a0c7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4df04e4cd69152610309d09e (cited), flemish-vlarem-ii-1995/p-38a324f8aa802bc1163b60f1 (cited), flemish-vlarem-ii-1995/p-7058f639a69dc8efcec5e4f7 (cited), flemish-vlarem-ii-1995/p-feecf6cd7d4c7a614dffcf97 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (cited), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (cited), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (cited), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-1995/p-1af4b221f689e8b9c6dcb498 (context), flemish-vlarem-ii-1995/p-0c0d1f93bc57422230b0fa66 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d7e58c62cdddecebd16b2acf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502","kind":"obligation","title":"Flemish VLAREM II arts. 5.2.1.1 and 5.2.1.3 (installations for the processing of waste, rubric 2): the operator has at the start of activities a work plan, by type of installation, covering operation, the organisation of waste supply, processing and removal, a plan of the storage and treatment areas, processing when the installation is out of service, the drainage plan and the measures to deal with malfunctions or undesired side effects and to prevent nuisance; the work plan must bear the approval of the supervising authority, which follows it up; the conditions on acceptance of waste, the work plan and facilities do not apply to storage of waste, pending its regular removal, in the installation where it is produced; the general section does not apply to rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38a324f8aa802bc1163b60f1","versionStart":"2013-09-20","quote":"§ 1. De exploitant beschikt bij de aanvang der activiteiten over een werkplan dat naargelang de aard van de inrichting omvat:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-38a324f8aa802bc1163b60f1","versionStart":"2013-09-20","quote":"1° een overzichtelijke en duidelijke handleiding met betrekking tot de exploitatie van de inrichting;\n2° de organisatie van de aanvoer van de afvalstoffen;\n3° de organisatie van de verwerking van de aangevoerde afvalstoffen;\n4° een plan van de opslag- en behandelingsruimte met aanduiding van de soort en de opslagcapaciteit voor de diverse afvalstoffen.\n5° de organisatie van de afvoer van de afvalstoffen;\n6° de verwerkingswijze van de aangevoerde afvalstoffen indien de inrichting (tijdelijk) buiten werking is;\n7° het afwateringsplan omvattende het schema, de organisatie en de uitvoering van de maatregelen inzake de afwatering van de inrichting en/of het terrein;\n8° de maatregelen voor het opvangen van storingen of ongewenste neveneffecten en het voorkomen van hinder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7058f639a69dc8efcec5e4f7","versionStart":"2013-09-20","quote":"§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4df04e4cd69152610309d09e","versionStart":"2013-09-20","quote":"ART. 5.2.1.3. (vanaf 2013-09-20)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-35ade0d11276f3da02893ce9","versionStart":"2014-10-04","quote":"ART. 5.2.1.1. (vanaf 2014-10-04)"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-d962927103e28698ba772ae8","versionId":"1553161","versionStart":"2026-11-03","quote":"2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:\n2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A\n2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d57f2bcad2753e59ab08f457","versionStart":"2014-10-04","quote":"§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f3a8665f4e0fdefa9d18311","versionStart":"2014-10-04","quote":"§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net)."}],"actor":{"text":"The operator of a waste processing installation classified under rubric 2.","evidenceIds":["e1","e4","e7","e8"]},"action":{"text":"Has a work plan from the start of activities, containing according to the type of installation the eight elements of art. 5.2.1.3, § 1 (operating manual; organisation of supply, processing and removal of waste; plan of the storage and treatment area; processing when the installation is out of service; drainage plan; measures to deal with malfunctions or undesired side effects and to prevent nuisance), and obtains the supervising authority's approval of it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Chapter 5.2 applies to installations under rubric 2 of the classification list; the work plan content depends on the type of installation.","evidenceIds":["e1","e4"]},{"text":"The excluded rubrics are: 2.2.2 h), waste from one specific construction and demolition site or road works, at least 50 % reused after treatment at the place where it arose, the installation operating at most one year and within 1,000 m of the road works or on the site parcel or an adjoining parcel (class 3); and 2.3.2 f) and 2.3.3 b), residual liquids from filling and cleaning pesticide application equipment.","evidenceIds":["e9","e10","e11"]},{"text":"The chapter applies without prejudice to the Materials Decree of 23 December 2011 and its implementing decrees (art. 5.2.1.1, § 2).","evidenceIds":["e13"]},{"text":"The general operating conditions are supplemented, according to the type of installation, by sections 5.2.2 (storage and treatment), 5.2.3 (incineration), 5.2.4 (landfills) and 5.2.5 (mono-landfills for dredging spoil) (art. 5.2.1.1, § 4).","evidenceIds":["e14"]},{"text":"Context: rubric 2.2.2 a) (inert waste) is class 2 up to 1,000 m³ storage capacity and class 1 above; it is quoted only to show how rubric 2 classes installations, not as part of the work-plan rule.","evidenceIds":["e12"]}],"exceptions":[{"text":"The acceptance, work-plan and facility conditions do not apply to storage of waste, pending its regular removal, in the installation where the waste is produced.","evidenceIds":["e5"]},{"text":"The general section 5.2.1 does not apply to installations under rubrics 2.2.2 h), 2.3.2 f) and 2.3.3 b).","evidenceIds":["e6"]}],"timing":[{"text":"The work plan must exist at the start of activities.","evidenceIds":["e1"]}],"limitations":["Research package rq-be9938c633aacf797b491b4f53749297 (art. 5.2.1.3) and rq-8d3da36a5c2f0b91ce9b70406ea19634 (art. 5.2.1.1) (flemish-vlarem-ii-1995). Assigned passages p-4df04e4cd69152610309d09e, p-7058f639a69dc8efcec5e4f7, p-35ade0d11276f3da02893ce9, p-5df3a91da09e0d979d427f31; context passages p-38a324f8aa802bc1163b60f1, p-577faf214a349a9bf2fde6ea, p-516a3862efc1c268a557b9e6.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.2.1.1 (version from 4 October 2014) and art. 5.2.1.3 (version from 20 September 2013) as the current versions, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Related records: art. 5.2.1.8 (notice before the start of operation, insurance, permits and register at the installation) is stated in lk-6dacfecb-7b9b-45d6-9995-9f88e62f2967, lk-1092ff93-de3f-4628-9dae-57cba45d6352, lk-061d26a7-f566-4256-8da1-4f08c1e81c6a, lk-a1c6e7c6-7ac2-4f76-92a3-3de4b7af1b8a and lk-6920ef08-db52-4e52-8b30-ff63560f004e, successors of the split record lk-120df18c-37da-4568-8a69-ca33f7962ca9.","Phase-2 follow-up: rubric 2 (annex 1, Codex article versions 1553161 and 1553162 from 3 November 2026, no later or announced version on 9 December 2026) is now quoted for the excluded sub-rubrics and for inert waste. The general exceptions in the rubric 2 heading (storage at the place of production, including the company seat for producers working at external locations) are proposed in lk-d6c12e1c-9674-46c8-829e-599379e9cec3. Specific sub-sections may restrict the work plan content (see lk-7016b71a-2f4a-42a2-af92-000000000039). Whether a particular crusher or sorting installation is classified is not concluded.","For Flie: the § 3 exclusion means a contractor's own temporary waste storage at the place where the waste arises, pending regular removal, is outside these conditions; a company that runs a classified crushing or sorting installation keeps its approved work plan as its own document, and Flie may hold it as a permit attachment (ADR 0036).","LR5 improvement 2026-12-23: art. 5.2.1.3, § 1, 8° (measures to deal with malfunctions or undesired side effects and to prevent nuisance) added to the title, quotation e2 and action; art. 5.2.1.1, §§ 2 and 4 added as conditions; the rubric 2.2.2 a) classes moved from quantities to context; cross-reference to the split record lk-120df18c replaced by its successors, after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 1 tot 2.3.4.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6dae2550-2efe-4010-974f-b8bb62fc12a2

- inputSha256: `a4c663dc0186b59a4cf40d06fc354cf8b91bb6d14f3ae031f0cfb32a7f74fd32`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (cited), flemish-vlarem-ii-1995/p-2147d7cf2eaaf65aa637389c (cited), flemish-vlarem-ii-1995/p-d1a60f2fc07852e24641927f (cited), flemish-vlarem-ii-1995/p-7101ff7e8ad4340e1dcf302c (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","kind":"obligation","title":"VLAREM II arts. 4.2.3bis.1-4.2.3bis.4: where an environmental permit requires a hydrocarbon (oil) separator, it must be sufficiently sized with an automatic shut-off or equivalent (and a coalescence filter or equivalent when discharging into surface water), be cleaned regularly with the resulting waste collected and removed under VLAREMA, and be inspected by the operator at least every three months with a logbook of inspections, unless it has an alarm system","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d1f5835c5a2a44116480c61","versionStart":"2019-10-01","quote":"De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2147d7cf2eaaf65aa637389c","versionStart":"2019-10-01","quote":"De koolwaterstofafscheider wordt regelmatig gereinigd. De afvalstoffen die daarbij vrijkomen, worden opgehaald en afgevoerd conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d1a60f2fc07852e24641927f","versionStart":"2019-10-01","quote":"Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified installation whose environmental permit imposes a hydrocarbon separator (for example a yard with refuelling, vehicle washing or oil storage).","evidenceIds":["e1"]},"action":{"text":"Size the separator sufficiently with an automatic shut-off, add a coalescence filter for surface-water discharge, clean it regularly and remove the waste under VLAREMA, and inspect it at least every three months with an inspection logbook.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Only separators imposed as a condition in the environmental permit.","evidenceIds":["e1"]},{"text":"The separator also meets annex 5.17.7 (art. 4.2.3bis.5, from 1 January 2025).","evidenceIds":["e5"]}],"exceptions":[{"text":"No three-monthly inspection logbook is required if the separator has an alarm system.","evidenceIds":["e4"]}],"timing":[{"text":"Inspection at least every three months.","evidenceIds":["e4"]}],"limitations":["Annex 5.17.7 itself was not read. 'Regularly' for cleaning is not quantified in the passages read; the permit may set a frequency.","Archived VLAREM II consolidation (Codex Vlaanderen open data) only; passages carry no version ID. The quoted article versions are marked as applying from the date in their heading with no recorded end in the archived table of contents, but force on 9 December 2026, later amendments (several VLAREM II provisions change from 11 December 2026) and the authentic Belgian Official Gazette text were not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish absence of conditions. No executable rule and no legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.2.3bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d

- inputSha256: `ae7c1edabb8fa298e0fdf48ce275b111178b712669fbaef79c7be8316129bc8c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-166c9b961ba257811e573b14 (context), flemish-vlarem-ii-1995/p-f06e35b4504e7e1307015f69 (cited), flemish-vlarem-ii-1995/p-c7e2f59cbedaed342c297ded (cited), flemish-vlarem-ii-1995/p-71a0143a6ca21ae16048acf0 (cited), flemish-vlarem-ii-1995/p-ed1d7e72b8e18afafc2d8b8d (cited), flemish-vlarem-ii-1995/p-2c556eeecbebdf4e631b0135 (context), flemish-vlarem-ii-1995/p-5cfc8b8dba7fcb98c24337a6 (context), flemish-vlarem-ii-1995/p-b4ee10c1565793dd75f466db (cited), flemish-vlarem-ii-1995/p-120de6f30151304b06751eb8 (context), flemish-vlarem-ii-1995/p-dcc5abfed1870279cd6c866b (context), flemish-vlarem-ii-1995/p-c073a1522e039932ae74d02a (cited), flemish-vlarem-ii-1995/p-807547792634a26c2587b41d (context), flemish-vlarem-ii-1995/p-a76736d960b205d6fccc71ea (context), flemish-vlarem-ii-1995/p-b1a32f77de84946d0b901a41 (cited), flemish-vlarem-ii-1995/p-0edc39d8a4e5a0572b2626ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d","kind":"obligation","title":"VLAREM II annex 5.28 (version from 1 October 2019), chapter III, binding through art. 5.28.2.3, § 2, a) and art. 5.28.4.3, § 2, 1°: foil basin and manure bag construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f06e35b4504e7e1307015f69","versionStart":"2019-10-01","quote":"De constructie van een foliebassin en van een mestzak, of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste 10 jaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c7e2f59cbedaed342c297ded","versionStart":"2019-10-01","quote":"De kruinbreedte van een dijklichaam moet tenminste 1,0 m bedragen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c7e2f59cbedaed342c297ded","versionStart":"2019-10-01","quote":"Voordat de foliebekleding wordt aangebracht moeten de bodem en de binnentaluds ontdaan zijn van zoden, puin, wortelresten en andere stoffen of voorwerpen die de folie kunnen aantasten of beschadigen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71a0143a6ca21ae16048acf0","versionStart":"2019-10-01","quote":"1,0 mm voor een onversterkte kunststoffolie;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ed1d7e72b8e18afafc2d8b8d","versionStart":"2019-10-01","quote":"De folie van een foliebassin moet aan de bovenzijde voldoende zijn ingegraven in de kruin van het dijklichaam, over een lengte van tenminste 500 mm."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c7e2f59cbedaed342c297ded","versionStart":"2019-10-01","quote":"Indien zich onder het foliebassin of mestzak bodemgas kan ophopen, moeten voor de afvoer van bodemgas 100 mm onder de bodem van het foliebassin of de mestzak drainagebuizen met een diameter van 50 mm op een onderlinge afstand van 2,5 m zijn aangebracht in zandsleuven."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"Opslagplaatsen voor mengmest moeten voldoen aan volgende"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c073a1522e039932ae74d02a","versionStart":"2019-10-01","quote":"De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b1a32f77de84946d0b901a41","versionStart":"2019-10-01","quote":"de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b4ee10c1565793dd75f466db","versionStart":"2014-10-04","quote":"met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst"}],"actor":{"text":"The operator of a slurry store in a classified animal-manure installation (subrubric 28.2) or of a store for other liquid fertilisers (rubric 28.4), who must have the store built to these rules of good workmanship; the designer and builder carry them out.","evidenceIds":["e7","e9","e11"]},"action":{"text":"Prepare the subsoil free of turf, rubble and roots, build embankments with a crest of at least 1.0 m, use foil of the minimum thickness and anchor it in the crest, and provide soil-gas drainage where gas can accumulate.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The rules bind through art. 5.28.2.3, § 2, a) for slurry stores of installations in subrubric 28.2, and through art. 5.28.4.3, § 2, 1° for stores of other liquid fertilisers (rubric 28.4), which are built under the control of an architect or one of the listed engineers.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Soil-gas drainage only where soil gas can accumulate under the basin or bag.","evidenceIds":["e6"]}],"exceptions":[{"text":"Section 5.28.2 does not apply to animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 of the classification list (art. 5.28.2.1, § 1), so art. 5.28.2.3 does not make the annex binding for those stores.","evidenceIds":["e12"]}],"quantities":[{"text":"Minimum service life 10 years.","evidenceIds":["e1"]},{"text":"Embankment crest at least 1.0 m wide.","evidenceIds":["e2"]},{"text":"Unreinforced plastic foil at least 1.0 mm.","evidenceIds":["e4"]},{"text":"Foil buried at least 500 mm in the crest.","evidenceIds":["e5"]},{"text":"Drainage pipes 50 mm diameter, 100 mm below the bottom, 2.5 m apart.","evidenceIds":["e6"]}],"limitations":["How the annex binds: annex 5.28 has no force of its own. Art. 5.28.2.3, § 2, a) (version from 1 October 2019) requires every slurry store (opslagplaats voor mengmest) of an installation in subrubric 28.2 (storage of animal manure, art. 5.28.2.1, § 1) to be built according to the rules of good workmanship of annex 5.28 (chapter 1 manure cellar, chapter 2 manure silo, chapter 3 foil basin or manure bag); art. 5.28.4.3, § 2, 1° does the same for stores of other liquid fertilisers (rubric 28.4), built under the control of an architect or one of the engineers it lists. Chapters I to III are therefore binding conditions on the operator of those stores, not a recommendation; a) names no alternative code, and departures rest on the annex's own expert-study clauses or on the environmental permit. Art. 5.28.2.3, § 9 applies only § 2, b) to f) to slurry stores that already existed (from 1 January 1998), so a) and the annex do not reach those by that route. A contractor is bound only through the operator's order; the text sets no duty on the builder as such.","Scope gap, added on review: art. 5.28.2.1, § 1 takes animal-manure stores attached to an installation of subrubrics 9.3 to 9.8 (rubric 9, governed by chapter 5.9; the rubric text was not read here) out of section 5.28.2, so art. 5.28.2.3 does not make annex 5.28 binding for them. For those stores art. 5.9.2.3, § 2 (version from 23 February 2017 in the saved copy) still refers to 'bijlage 5.9., hoofdstuk 1 of 2', an annex the saved copy shows as repealed on 1 October 2019. Whether annex 5.28 binds for manure stores attached to such an installation is not settled by the saved texts and is a question for a human.","The same passages also set a maximum embankment slope of 45 degrees, 0.8 mm for reinforced foil, 0.5 mm for protective foil and a 5-year life for UV protective foil; these are not quoted separately.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists annex 5.28 and arts. 5.28.2.1, 5.28.2.3 and 5.28.4.3 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, Art. 5.28.2.3, Art. 5.28.4.3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-714022ba-9dc5-4661-a985-9bb81256b59b

- inputSha256: `0e4382e34f5ddd4f594b2a8a651049751c249008fc3cc0f547b3bd0a286062e7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (context), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context), flemish-vlarem-ii-1995/p-87c546f5f657a7bfbdd5f52d (context), flemish-vlarem-ii-1995/p-0bf3607738fe4984153fafef (cited), flemish-vlarem-ii-1995/p-22135b35a1b520c65918ddbf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-714022ba-9dc5-4661-a985-9bb81256b59b","kind":"threshold","title":"VLAREM II annex 1, classification list, rubrics 17.1.1 and 17.1.2.1 (version from 3 November 2026): a store of aerosols with at least one hazard pictogram is class 3 from 300 to 3000 litres net content, class 2 above 3000 up to 30,000 l and class 1 above; a store of dangerous gases in portable containers (gas cylinders) is class 3 from 300 to 1000 litres water capacity, class 2 above 1000 up to 10,000 l and class 1 above; used (gebruikte) cylinders count, but cylinders connected to mobile consuming appliances do not, nor cylinders connected to fixed appliances where the cylinder or battery holds less than 300 litres","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:\n| 1° | 300 liter tot en met 3000 liter | 3\n2° | meer dan 3000 liter tot en met 30.000 liter | 2 | T\n3° | meer dan 30.000 liter | 1 | T | B | M2"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"1° | 300 liter tot en met 1000 liter | 3\n2° | meer dan 1000 liter tot en met 10.000 liter | 2 | T\n3° | meer dan 10.000 liter | 1 | T | B | M2"}],"actor":{"text":"A contractor storing spray cans (paint, foam, lubricants) or gas cylinders (propane, acetylene, oxygen and similar) at its yard or depot.","evidenceIds":["e3","e4"]},"action":{"text":"Classifies the store of aerosols under rubric 17.1.1 by joint net content and the store of gas cylinders under rubric 17.1.2.1 by joint water capacity, counting the cylinders as the remark prescribes.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"All aerosols carrying at least one hazard pictogram fall under rubric 17, classified only in 17.1.1 and, where applicable, 17.2.","evidenceIds":["e2"]},{"text":"Aerosols: 300 to 3000 l class 3; above 3000 up to 30,000 l class 2; above 30,000 l class 1.","evidenceIds":["e3"]},{"text":"Gas cylinders: 300 to 1000 l class 3; above 1000 up to 10,000 l class 2; above 10,000 l class 1.","evidenceIds":["e5"]}],"exceptions":[{"text":"Stores listed in rubric 48 are excluded; cylinders connected to mobile consuming appliances are not counted; cylinders connected to fixed appliances are not counted where the cylinder or battery holds less than 300 litres. Used cylinders are counted.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"300, 3000 and 30,000 litres net content (aerosols); 300, 1000 and 10,000 litres water capacity (gas cylinders).","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Liquefied commercial propane and butane in fixed tanks fall under 17.1.2.2 and the royal decree of 21 October 1968 (lk-2a2ca13d-80ad-407d-9928-14c72c57f101). Layout rules for cylinder stores are in section 5.17.3.2 (lk-8dbdc1a0-bb51-4252-8787-9b54b655f040). 'Water capacity' (waterinhoudsvermogen) is the cylinder volume, not the gas mass; Flie should not convert kilograms of gas without the cylinder data. The remark says 'gebruikte' (used) containers are counted; that full and empty containers both count follows from the definition of 'opslagcapaciteit' for dangerous gases in art. 1.1.2 ('zowel de volle als de ledige'), which is not quoted here.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd

- inputSha256: `39bae510e876523924a0714801a2f9bcc6c6b1db738bb627332a0d406f188ad8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f4b225703cc9aa0a4195246c (context), flemish-vlarem-ii-1995/p-307d0f253ad09d6c18eb8e82 (cited), flemish-vlarem-ii-1995/p-e8a8efde66e8b64ed8fea2b2 (context), flemish-vlarema-2012/p-98fb1e50655a7731af0e6681 (context), flemish-vlarema-2012/p-a383daa339fd38230e5c47cf (cited), flemish-vlarema-2012/p-5a89774aaa345979d3f1d4cb (context), flemish-vlarema-2012/p-3dcd4af29147fd4b1b79e701 (cited), flemish-vlarema-2012/p-4accab79f9006ea2d638f861 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd","kind":"prohibition","title":"Flemish VLAREM II art. 4.2.8.3.1 (operation and maintenance of individual pretreatment installations for domestic wastewater): discharging removed septic material into the public sewer or collectors is prohibited; septic material must be taken to a public wastewater treatment plant, which may refuse (part of) the load, which must then go to a licensed processor","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-307d0f253ad09d6c18eb8e82","versionStart":"2014-10-04","quote":"De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan volgende algemene bepalingen beantwoorden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-307d0f253ad09d6c18eb8e82","versionStart":"2014-10-04","quote":"1° het lozen van geruimd septisch materiaal in de openbare riolering of in de collectoren is verboden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-307d0f253ad09d6c18eb8e82","versionStart":"2014-10-04","quote":"2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-307d0f253ad09d6c18eb8e82","versionStart":"2014-10-04","quote":"ART. 4.2.8.3.1. (vanaf 2014-10-04)"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-a383daa339fd38230e5c47cf","versionId":"1431627","versionStart":"2021-08-27","quote":"Overeenkomstig artikel 22 van het Materialendecreet worden de volgende afvalstoffen als bijzondere afvalstoffen aangewezen :"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-3dcd4af29147fd4b1b79e701","versionId":"1431627","versionStart":"2021-08-27","quote":"29° slib dat afkomstig is van de drinkwaterproductie, de reiniging van riolen, septische putten en vetvangers, en van waterzuiveringsinstallaties;"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater"}],"actor":{"text":"Whoever operates or maintains an individual pretreatment installation (for example a septic tank) and removes its septic material.","evidenceIds":["e1","e4"]},"action":{"text":"Does not discharge removed septic material into the public sewer or collectors and takes it to a public treatment plant, or to a licensed processor for any refused load.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Sludge from cleaning septic tanks, sewers and grease traps is designated special waste ('bijzondere afvalstoffen') under VLAREMA art. 4.1.2, 29°.","evidenceIds":["e5","e6"]},{"text":"A septic tank belonging to a discharge of domestic wastewater is not itself a classified installation under rubric 3 (annex 1, note 2, f)).","evidenceIds":["e7"]}],"limitations":["Research package rq-8826e021a271aa861ead8cd6de6369e7 (flemish-vlarem-ii-1995). Assigned passage p-307d0f253ad09d6c18eb8e82.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.2.8.3.1 (version from 4 October 2014) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Section 4.2.8 concerns domestic wastewater discharge in a municipality with a final zoning plan; subsection 4.2.8.3 covers operation and maintenance of individual pretreatment installations. Phase-2 follow-up: VLAREMA (flemish-vlarema-2012; art. 4.1.2 in its version from 27 August 2021, current in Codex on 9 December 2026 with no future version) was checked: it names septic-tank sludge as special waste; the special rules for that waste stream, if any, were not found in a text search and were not claimed. The identification form for transporting waste is proposed in lk-aaf59c65-3da7-4d54-8bef-a58dee5325be. The same rule for non-classified discharges is proposed in lk-34725717 (art. 6.2.2.5.1). Part 4 of VLAREM II is headed 'ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN' in the archived table of contents, so art. 4.2.8.3.1 reads as a condition for classified installations; for a discharge that is not classified, such as a dwelling's septic tank, the parallel rule is art. 6.2.2.5.1. A company that empties the tank carries the rule out in practice; the article is worded impersonally and names no addressee.","For Flie: a field-service company emptying septic tanks could record the receiving plant or processor per work order as proof of disposal; Flie must not claim the disposal is lawful.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 2.3.4.2. tot 3.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7

- inputSha256: `1216b6d1f144ecb5f76d397cbf6d4d848d66de2398a815436f9f908788e3839b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-329b06dbff83aec5966ce0bf (cited), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7","kind":"exception","title":"VLAREM II annex 1, classification list, rubrics 12.1 and 12.2 (version from 3 November 2026): mobile generating sets temporarily used to power tools, appliances and installations for actual building, demolition or road works and mobile emergency sets are not classified in rubric 12.1; emergency generators below 400 kVA running fewer than 100 operating hours per calendar year are not classified, but the operator records their operating hours; mobile transformers on a building site for actual building, demolition or road works are not classified in rubric 12.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"- verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"- noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-329b06dbff83aec5966ce0bf","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."}],"actor":{"text":"A contractor that uses mobile generating sets, emergency generators or mobile transformers on its building sites or at its yard.","evidenceIds":["e3","e4","e6"]},"action":{"text":"Treats mobile generating sets used temporarily for actual building, demolition or road works, mobile emergency sets and site transformers as not classified in rubrics 12.1 and 12.2, and records operating hours of small emergency generators it relies on to stay unclassified.","evidenceIds":["e3","e4","e6"]},"conditions":[{"text":"Emergency generators below 400 kVA apparent power are unclassified only while they run fewer than 100 operating hours per calendar year; the operator records the hours they run.","evidenceIds":["e4"]},{"text":"For emergency generators with fewer than 500 operating hours a year only 50 % of their apparent power counts towards the total.","evidenceIds":["e5"]}],"exceptions":[{"text":"Solar-based electricity production is not classified.","evidenceIds":["e2"]},{"text":"Mobile generating sets temporarily deployed for actual building, demolition or road works, and mobile emergency sets, are not classified in 12.1.","evidenceIds":["e3"]},{"text":"Mobile transformers set up on a building site for actual building, demolition or road works are not classified in 12.2.","evidenceIds":["e6"]}],"timing":[{"text":"Operating hours are counted per calendar year.","evidenceIds":["e4","e5"]},{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"400 kVA, 100 and 500 operating hours a year, 50 % counting.","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Fixed generators at a yard are classified under 12.1.1 or 12.1.2 from 150 kVA or 150 kW (thresholds by area, read but not claimed). Mobile site transformers of 100 kVA or more remain subject to chapter 6.13 (lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9); the combustion engine of a generator is dealt with separately in rubric 31.1 (lk-0c880dab-98e3-4a7c-b154-4a04db9b43ff). The extraction shows the 12.2 1° row as '...'.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-884aad15-ff50-404b-8458-feae6782ebc2

- inputSha256: `e15dfa2734f02c79649538b8986f47b46d0bebda5734995d5264179e8605aaeb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e10a6638b9145b4ea0bf1c5c (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (cited), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (context), flemish-vlarem-ii-1995/p-798f11a8784aabc0e5ac34fc (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (cited), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (cited), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-884aad15-ff50-404b-8458-feae6782ebc2","kind":"threshold","title":"VLAREM II annex 1 classification list, rubric 43.1 (version shown from 3 November 2026): combustion installations other than stationary engines and gas turbines are class 3 from 300 kW total nominal thermal input up to 2000 kW (fully in industrial area on liquid fuel, natural gas or LPG, or elsewhere on natural gas) or up to 500 kW in other cases, class 2 above those limits up to 5000 kW, and class 1 above 5000 kW","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-865393b7d344774e52d9f749","versionStart":"2026-11-03","quote":"3° | meer dan 5000 kW | 1 | M | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4bee0f9e7e53cc4cea14e48","versionStart":"2026-11-03","quote":"De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4bee0f9e7e53cc4cea14e48","versionStart":"2026-11-03","quote":"Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4bee0f9e7e53cc4cea14e48","versionStart":"2026-11-03","quote":"M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9d2ac2e18bdd79802a42e4","versionStart":"2026-11-03","quote":"A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar"}],"actor":{"text":"Operators of combustion installations (boilers and similar heating plant, excluding stationary engines and gas turbines), such as large building heating plant installed or operated by a contractor.","evidenceIds":["e2"]},"action":{"text":"Classifies the combustion installation by total nominal thermal input: class 3 from 300 kW, class 2 above 2000 kW (or 500 kW in other cases), class 1 above 5000 kW.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The 2000 kW class-3 ceiling applies where the installation is fully in an industrial area and fired with liquid fuels, natural gas or liquefied gas, or (partly) outside an industrial area and fired with natural gas; otherwise the ceiling is 500 kW.","evidenceIds":["e3","e4","e5"]},{"text":"Combustion installations that process or burn waste are classified under both rubric 2.3.4 and rubric 43.","evidenceIds":["e1"]},{"text":"Where one operator carries out several installations or activities of the same rubric at one location within the same classified installation, their capacities are added together (explanatory note to annex 1).","evidenceIds":["e10"]},{"text":"For class 1 (3°, more than 5000 kW) the further columns read, under the explanatory note to annex 1: M = the Flemish Environment Agency gives advice (waste water or air); B = an environmental coordinator of the second level must be appointed; M2 = an environmental management system must be applied; A = an exploratory soil investigation is required on transfer, closure and bankruptcy and every twenty years.","evidenceIds":["e8","e11","e12","e13","e14"]}],"quantities":[{"text":"300 kW, 500 kW, 2000 kW and 5000 kW total nominal thermal input.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the classification list is shown in the version 'vanaf 2026-11-03', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Extraction anomaly: the passage is mechanically labelled 'Art. 2.17.1' in the passage index and lacks the table's column headers. The explanatory note to annex 1 in the same source ('Art. Toelichting (vanaf 2026-11-03)', passages p-c4bee0f9e7e53cc4cea14e48, p-37b7a3974f7eb33e52dd0c1d and p-fb9d2ac2e18bdd79802a42e4, mechanically labelled 'Art. 5.59.1.2') gives the meaning of columns 3 to 7 and is quoted here for 3°; the rows for classes 3 and 2 show no symbols in the extraction, and because the flattening drops empty cells this was not confirmed against the authentic table. The remarks announced by 'opmerkingen:' after rubric 43.1 are not in the extracted text. Class 3 usually means a notification and classes 1-2 an environmental permit, but that mapping is outside these passages.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 2.17.1, Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8ce55791-65c4-4ce2-883a-cf9347aef064

- inputSha256: `1e7b5d6a3f9f5b29b3a7694d3c8595fa44ea4393a0895463aa297e527fb1e80c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (context), flemish-vlarem-ii-1995/p-c80de41d10af3293dd2dcbae (cited), flemish-vlarem-ii-1995/p-4aeaca627ce4744b4b4277bc (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ce55791-65c4-4ce2-883a-cf9347aef064","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.12 (storage of flammable liquids, rubric 6.4, version from 1 June 2015): the operator holds certificates for the construction proofs, inspections and tests prescribed by section 5.6.1, stating clearly the codes of good practice used, the checks made and the relevant findings, and keeps them available to the supervisor at all times","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.12. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c80de41d10af3293dd2dcbae","versionStart":"2015-06-01","quote":"Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator of a store of flammable liquids within section 5.6.1.","evidenceIds":["e2","e4"]},"action":{"text":"Holds certificates on the construction proofs, inspections and tests that the section prescribes, stating clearly the codes of good practice used, the checks made and the relevant findings, and keeps them available to the supervisor.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The certificates concern the construction proofs, inspections and tests that section 5.6.1 prescribes.","evidenceIds":["e2"]},{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e4"]},{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels without GHS02 are classified under rubric 6.4 instead of rubric 17.3, so GHS02-labelled liquid fuels fall under rubric 17.3.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer between modes in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for regular short-term storage of such liquids remain subject to it.","evidenceIds":["e7","e8"]}],"timing":[{"text":"The certificates are kept available to the supervisor at all times.","evidenceIds":["e3"]}],"limitations":["Classification: rubric 6.4 and its classes are stated in lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and rubric 17.3.2.1.1 in lk-220d70e6-d147-496a-839b-95f0be4b5c32; the class thresholds are not repeated here. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of brandbare vloeistoffen sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300); the earlier follow-up of 10 December 2026 compared these definitions word for word with the versions to 10 December and for 11 December 2026.","The 2025 versions of arts. 5.6.1.2.6 and 5.6.1.3.3 (report of the construction check, or a declaration of conformity per series-built tank, under annex 5.17.2) and 5.6.1.2.7 and 5.6.1.3.4 (checks before placement and before first use under a recognised expert) were read in the phase-2 follow-up; the inspection certificates and the filling label are proposed in lk-6fdadc6a-677f-4814-8051-e6d010cd6126. The periodic inspections and their intervals (arts. 5.6.1.2.8 and 5.6.1.3.14) were not claimed. The rubric 17 counterpart is art. 5.17.4.1.19 (lk-234cf32d-6df9-4ffc-9756-0b7076994f6b).","Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.1.12 and art. 5.6.1.1.1 in their versions from 1 June 2015 with no end date and holds the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","For Flie: an installer that places or connects a tank could attach the certificates and test reports to the work order so the client receives them at handover; Flie does not judge whether they are complete.","LR5 improvement 2026-12-23 (Opus, claude-w25-imp): split from the compound record lk-1552a91d-9974-4626-a675-616905e223b6, which two Opus initial reviews (claude-w25-rev-a and -b) found joined separate rules; this record states art. 5.6.1.1.12 only; the rubric 6.4 and 17.3.2.1.1 thresholds formerly copied as quantities are left to the classification records. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1552a91d-9974-4626-a675-616905e223b6","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d

- inputSha256: `f9ded154815835eb90ce3a4027063a2bf7162eeff52a1229f6cd96c820da2b48`
- dependencyDigests: `{"lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213": "56d741470481ca561d675029328dbbb01246aa05ba692963b70033a48d6ebf19"}`
- passages: flemish-vlarem-ii-1995/p-4a670db8708e3fb17d08efb8 (context), flemish-vlarem-ii-1995/p-2a81824dcea2fa57d8d5fe02 (cited), flemish-vlarem-ii-1995/p-881f420ca36d5cf9967370da (context), flemish-vlarem-ii-1995/p-e88c1571299869c1bd31f039 (context), flemish-vlarem-ii-1995/p-43a2c3799b69fe5f7930a825 (cited), flemish-vlarem-ii-1995/p-9394f3dcd2d465bc22b58fdc (context), flemish-vlarem-ii-1995/p-87fd1d1174fb9dab07442b57 (context), flemish-vlarem-ii-1995/p-63fd265cf3468851b75d0c71 (cited), flemish-vlarem-ii-1995/p-ec79adfa2d6eab029f540493 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d","kind":"obligation","title":"VLAREM II art. 4.4.7.2.4 (version from 1 October 2019), which art. 4.4.7.2.3 applies, unless the environmental permit provides otherwise, only to installations with a storage capacity for dusty substances of more than 5,000 m² of ground area or a transshipment of dusty substances of more than 70,000 tonnes a year (average of the three previous calendar years, or expected in the coming calendar year): information on the maintenance of the technical installations referred to in art. 4.4.7.1.1, § 2 (installations that can cause dust emissions and dust-reduction installations) is kept and made available for inspection by the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a81824dcea2fa57d8d5fe02","versionStart":"2019-10-01","quote":"Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43a2c3799b69fe5f7930a825","versionStart":"2017-02-23","quote":"Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :\n1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;\n2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;\n3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-63fd265cf3468851b75d0c71","versionStart":"2013-04-19","quote":"§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren."}],"actor":{"text":"Operator of a classified installation covered by section 4.4.7 (non-ducted dust emissions) that has one of the characteristics of art. 4.4.7.2.3, unless its environmental permit provides otherwise.","evidenceIds":["e1","e2"]},"action":{"text":"Keep information on maintenance of the technical installations referred to in art. 4.4.7.1.1, § 2 (technical installations that can cause dust emissions and installations for the reduction of dust emissions) and hold it available for inspection by the supervising authority.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Art. 4.4.7.2.4 applies only to installations with a storage capacity for dusty substances of more than 5,000 m² of ground area, or an average transshipment over the three previous calendar years, or an expected transshipment in the coming calendar year, of more than 70,000 tonnes a year (art. 4.4.7.2.3).","evidenceIds":["e2"]},{"text":"The installations concerned are those of art. 4.4.7.1.1, § 2: technical installations that can cause dust emissions and installations for the reduction of dust emissions, which are maintained and checked in time to minimise dust emissions.","evidenceIds":["e3"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 5,000 m² storage ground area; more than 70,000 tonnes of transshipment a year.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995). Force: the archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 4.4.7.2.4 (from 1 October 2019), art. 4.4.7.2.3 (from 23 February 2017) and art. 4.4.7.1.1 (from 19 April 2013) with an open end and the quoted wording; the Official Gazette texts of the amending decrees were not read, and force on 23 December 2026 was not verified.","The size thresholds of art. 4.4.7.2.3 are the subject of proposition lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, which also quotes art. 4.4.7.2.4; a small contractor depot below the thresholds is not bound by this record duty.","Art. 4.4.7.1.1 § 2 (now quoted as e3) covers technical installations that can cause dust emissions and dust-reduction installations, which must be maintained and checked in time and whose dust filters are replaced in time; neither art. 4.4.7.1.1 § 2 nor art. 4.4.7.2.4 sets a retention period or format for the information.","Applicability to a contractor's depot, crusher or screening installation depends on classification and permit conditions, which were not checked.","LR5 improvement 2026-12-23: following a GPT-6.2 initial review (chatgpt-p1020-20261214-2105) and a blind Opus initial review (claude-w25-rev-b), the title now states the conditional scope of art. 4.4.7.2.3 and the permit proviso, art. 4.4.7.1.1, § 2 is quoted directly (e3), the record depends on the threshold record lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, and the force check cites the Codex copy of 13 December 2026. No retention period was added: none is in the text.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213","evidenceIds":["e2"],"note":"Art. 4.4.7.2.3 makes art. 4.4.7.2.4 applicable only to installations above its thresholds, unless the permit provides otherwise; lk-5123126d states that scope rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.4.7.2.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa

- inputSha256: `40f3b00ad76d8fa266d20344b5496092125c605ef5c3b54601754a5403d41083`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-05035ba20d5f3d780bacf3c3 (context), flemish-vlarem-ii-1995/p-e1004deaeefa816ccda1115d (cited), flemish-vlarem-ii-1995/p-c769a6de78f6bb3fcec50797 (context), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-1995/p-1f2955f6e9808199007d67f4 (cited), flemish-vlarem-ii-1995/p-c60aaf3b2fd71ce3a2b100e8 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-b1bbb00b1d1c3d048d63f800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa","kind":"prohibition","title":"VLAREM II art. 5.63.5.2 (version from 1 April 2019), rubric 63 installations for the storage and dewatering of dredging or clearing spoil: mixing batches of dredging or clearing spoil to dilute the contamination is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1004deaeefa816ccda1115d","versionStart":"2019-04-01","quote":"Het is verboden partijen bagger- of ruimingsspecie te mengen om de verontreiniging te verdunnen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f2955f6e9808199007d67f4","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"| 1° opslag in afwachting van ontwatering | | | | 2 | O,T"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ee0280d08b9e5c6b36bd2608","versionId":"1553172","versionStart":"2026-11-03","quote":"| 2° opslag en ontwatering | | | | 2 | O,T"}],"actor":{"text":"Anyone operating, or working at, an installation classified under rubric 63 for the storage and dewatering of dredging or clearing spoil.","evidenceIds":["e1","e2"]},"action":{"text":"Does not mix batches of dredging or clearing spoil to dilute the contamination.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.63 of VLAREM II applies only to installations classified under rubric 63 (art. 5.63.1.1).","evidenceIds":["e2"]},{"text":"Rubric 63 (version from 3 November 2026) covers the storage and dewatering of dredging or clearing spoil that meets the soil-use rules of title III, chapter XIII of the Soil Decree and of VLAREBO; storage awaiting dewatering, and storage and dewatering, are both class 2. The rubric sets no capacity threshold.","evidenceIds":["e3","e5","e6"]}],"exceptions":[{"text":"Not rubric 63 (and so not chapter 5.63): the temporary bank deposit (tijdelijke oeverdeponie) used when dewatering dredging or clearing spoil in accordance with title III, chapter XIII of VLAREBO, which needs no permit and is not classified.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-9d72aac0-a6fe-42ca-a490-4f6dc43bb162 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only art. 5.63.5.2; the rubric 61 prohibition (art. 5.61.4) is held in lk-a822a0e9-4b2e-46be-b800-4b0ae8943289. The article contains no permit reservation.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.63.5.2: passages p-33075cec3a0a5445d028c0e5 and p-bec22daf335e4b20deeae67a; art. 5.63.1.1: passages p-34c50171bb7eeeee9d95be7e and p-0b9eb13f33a157f8a7017714) list art. 5.63.5.2 and art. 5.63.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.63 was inserted by the decree of 21 September 2018, art. 11, in force 1 April 2019 (table of contents passage p-a3791d8623506bd09fb51611). A search of the 13 December 2026 Codex copy for references to chapter 5.63 found no transitional rule for existing installations. VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) was not read for this record.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","The prohibition targets mixing to dilute the contamination; mixing for other purposes is not addressed by the article.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9d72aac0-a6fe-42ca-a490-4f6dc43bb162","evidenceIds":["e1"],"note":"Atomic successor for art. 5.63.5.2 (rubric 63)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c

- inputSha256: `aa103c4d989c36b16004a6e97dec691337ee6f473857fc07cca6d6f1668123eb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9a8256f1287253ae89bd351 (context), flemish-vlarem-ii-1995/p-31a9b1f7cc90ed2b6bcf7077 (cited), flemish-vlarem-ii-1995/p-290828fc9f7061f4ff54a415 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f5d8e3da607c1b7aa02d0740 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1b3baec7ac5ac4e19fad4614 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c1df3e74eae1355ec5fdc61 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fd93bcee6c371474c714f946 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-dffde2ef1225cdc00b7a3de4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3bb15fa879f5f8c67804c15e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-17cf42dd3bf93ad30592b222 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-74a27d9d46563458b224dda1 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4bf4b06b5480e65b89710d1e (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-13f7484cf3f6215e8987e104 (context), flemish-vlarem-ii-1995/p-adc21ca0ac2d4ca8a4fc0c2c (context), flemish-vlarem-ii-1995/p-79763a97e0243d22d1ccc04c (cited), flemish-vlarem-ii-1995/p-c7f5aa1adbf73d8e8e7bd4da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c","kind":"threshold","title":"Environmental quality standards for dust deposition (VLAREM II art. 2.5.1.1, §§ 2 and 4, version from 11 December 2026, with annex 2.5.2, wording from 1 January 2024): deposited non-hazardous dust has a guide value of 350 and a limit value of 650 mg/m2/day as a monthly average; lead a guide value of 175 and a limit value of 2,100 µg/m2/day, cadmium a guide value of 18 µg/m2/day and thallium a guide value of 10 µg/m2/day, as annual averages; the guide and limit values apply in all areas other than protection zones (nature areas of scientific value, nature and forest reserves, nature parks), where art. 2.5.1.2, § 2 makes the guide values the limit values; measured with the NILU jar method of NBN T94-101:1976 (dust) or EN 15841:2009 (lead and cadmium), or an equivalent method; no specific standard method exists for thallium","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Bijlage 2.5.2 Milieukwaliteitsnormen voor stofneerslag\nparameter | eenheid | richtwaarde | grenswaarde\nneergeslagen niet-gevaarlijk stof | mg/m2/dag | 350 | 650\nals maandgemiddelde\nlood | μg Pb/m2/dag | 175 | 2100\nals jaargemiddelde\ncadmium | μg Cd/m2/dag | 18 | -\nals jaargemiddelde\nthallium | μg Tl/m2/dag | 10 | -"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Als staalname en analysemethode voor de bepaling van de neergeslagen niet gevaarlijke stof geldt de methode beschreven in de norm NBN T94-101:1976 (Nilu- kruik)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Elke andere meetmethode volgens een code van goede praktijk die evenwaardig is, is evenwel toegelaten. De vermelde richt- en grenswaarden worden in voorkomend geval omgerekend voor de toepassing van de aangewende meet- en analysemethode."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Als staalname en analysemethode voor de bepaling van lood en cadmium geldt de methode beschreven in de norm EN15841:2009."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1b3baec7ac5ac4e19fad4614","versionStart":"2026-12-11","quote":"§ 2. Als milieukwaliteitsnormen voor stofneerslag gelden de normen, opgenomen in bijlage 2.5.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-fd93bcee6c371474c714f946","versionStart":"2026-12-11","quote":"§ 4. De in bijlage 2.5.1. en 2.5.2. vermelde grens- en richtwaarden zijn van toepassing in alle gebieden, andere dan beschermingszones."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-17cf42dd3bf93ad30592b222","versionStart":"2014-10-04","quote":"§ 2. In de beschermingszones gelden als grenswaarden de richtwaarden vermeld in de bijlagen 2.5.1. en 2.5.2. Voor de parameters waarvoor in deze bijlagen geen richtwaarden zijn vastgesteld gelden als grenswaarden 80 % van de grenswaarden vermeld in deze bijlagen."},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4bf4b06b5480e65b89710d1e","versionId":"1533300","versionStart":"2026-12-12","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:\na) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;\nb) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;\nc) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"thallium | μg Tl/m2/dag | 10 | -\nals jaargemiddelde"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-31a9b1f7cc90ed2b6bcf7077","versionStart":"2024-01-01","quote":"Voor thallium zijn er geen specifieke Europese of Vlaamse normen die de staalname en analysemethode beschrijven."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79763a97e0243d22d1ccc04c","versionStart":"2024-01-01","quote":"De richt- en/of grenswaarden, vermeld in bijlage 2.5.2, gelden voor het rekenkundig gemiddelde van het gewogen jaargemiddelde van alle kruiken volgens de VLAREM II-meetstrategie, vermeld in art. 1 en art. 2, binnen het beoordelingsgebied."}],"actor":{"text":"The text sets environmental quality standards; it names no addressee (the standards are used by authorities and in permit conditions).","evidenceIds":["e1","e5"]},"action":{"text":"Assess deposited dust against the guide and limit values, using NBN T94-101:1976 (NILU jar) for non-hazardous dust and EN 15841:2009 for lead and cadmium, or another equivalent method under a code of good practice with converted values; for thallium no specific European or Flemish standard describes sampling and analysis.","evidenceIds":["e1","e2","e3","e4","e10"]},"conditions":[{"text":"Art. 2.5.1.1, § 2 makes the standards of annex 2.5.2 the environmental quality standards for dust deposition; under § 4 the guide and limit values of annexes 2.5.1 and 2.5.2 apply in all areas other than protection zones.","evidenceIds":["e5","e6"]},{"text":"In protection zones (for air pollution: nature areas of scientific value or nature reserves under the 1972 regional-plan decree, forest reserves and nature reserves and parks) the guide values of annexes 2.5.1 and 2.5.2 apply as limit values, and 80 % of the limit values where an annex sets no guide value (art. 2.5.1.2, § 2).","evidenceIds":["e7","e8"]},{"text":"For a measuring network around an installation under annex 2.5.2.a, the guide and limit values apply to the arithmetic mean of the weighted annual means of all jars in the assessment area (annex 2.5.2.a, art. 3).","evidenceIds":["e11"]}],"quantities":[{"text":"Deposited non-hazardous dust: guide value 350, limit value 650 mg/m2/day (monthly average). Lead: guide 175, limit 2,100 µg Pb/m2/day (annual average). Cadmium: guide 18 µg Cd/m2/day (annual average). Thallium: guide 10 µg Tl/m2/day (annual average).","evidenceIds":["e1","e9"]}],"limitations":["These are ambient quality standards, not emission limits for a construction site; whether and how they are applied to dust from building, demolition or crushing activities (for example through permit conditions or measuring networks under annex 2.5.2.a) was not verified.","The table is flattened in the extracted text (the averaging period line follows each row); the thallium row with its annual-average line is quoted separately as e9. Read the official annex before using any value.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the annex heading gives the start date of the archived wording. The archived Codex copy of the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 2.5.2 still in the version from 1 January 2024, art. 2.5.1.1 in a new version from 11 December 2026 (after the air-quality amendment decree of 1 October 2026) whose §§ 2 and 4 keep the wording of the earlier version, and art. 2.5.1.2 from 4 October 2014. Force on 23 December 2026 and the Official Gazette texts were not verified.","LR5 improvement 2026-12-23: following two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-7c228a4a54846a0abb00b48e), art. 2.5.1.1, §§ 2 and 4 (legal basis and territorial scope), art. 2.5.1.2, § 2 (protection zones) and the definition of protection zone (art. 1.1.2, version from 12 December 2026) were added, with the annex 2.5.2.a assessment rule, the thallium value in the title and the thallium sampling sentence.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cd28853-c75b-4549-afb9-80cfaa43d862

- inputSha256: `4821367c540747de6b873b2f68341c0e3e74c20e145c377524732d56051bfa09`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f9ad4c0e03def92fc80a4129 (context), flemish-vlarem-ii-1995/p-e40b3557afd0d58a870c6e6c (cited), flemish-vlarem-ii-1995/p-db9ae63b00a7360ee7fd3eb8 (cited), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-ff39217d0905ae791997a65a (context), flemish-vlarem-ii-1995/p-33cbefc39387747fd40c7c27 (cited), flemish-vlarem-ii-1995/p-16cd58c776c10ba4dccb326a (context), flemish-vlarem-ii-1995/p-ca933ea9347462e77eff681d (context), flemish-vlarem-ii-1995/p-228c51de6098f1e0fd848cdf (context), flemish-vlarem-ii-1995/p-aedfe179f8a73d4d1123c944 (cited), flemish-vlarem-ii-1995/p-fb3e4cefc34015ef418b0465 (cited), flemish-vlarem-ii-1995/p-baaa61046b65d93ef8cb6dfd (cited), flemish-vlarem-ii-1995/p-9a6a3818e255d324f48c3f76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cd28853-c75b-4549-afb9-80cfaa43d862","kind":"obligation","title":"VLAREM II art. 4.1.2.1 § 1 (version from 23 February 2017): the operator must, as a normally careful person, always apply the best available techniques to protect people and the environment, both in treating emissions and in source measures (production techniques, raw materials, energy), taking into account the criteria of annex 3.3; the duty also covers changes to classified installations and activities that are not themselves subject to a permit or notification; under § 2, compliance with the conditions of VLAREM II and/or the environmental permit for the classified installation or activity is deemed to correspond to that duty","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40b3557afd0d58a870c6e6c","versionStart":"2017-02-23","quote":"Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"BIJLAGE 3.3. (vanaf 2026-11-03)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-33cbefc39387747fd40c7c27","versionStart":"2026-11-03","quote":"3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db9ae63b00a7360ee7fd3eb8","versionStart":"2017-02-23","quote":"§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aedfe179f8a73d4d1123c944","versionStart":"2026-11-03","quote":"ART. 1.2.2.2. (vanaf 2026-11-03)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb3e4cefc34015ef418b0465","versionStart":"2026-11-03","quote":"§1. Met behoud van de toepassing van artikel 3.3.0.3, eerste lid, 3°, kan de Vlaamse minister voor het testen van technieken in opkomst een tijdelijke afwijking toestaan van:\n1° de emissiegrenswaarden die in dit besluit en in titel III van het VLAREM van 16 mei 2014 vastgesteld zijn;\n2° de eisen, vermeld in artikel 3.3.0.3, eerste lid, 2°, en artikel 4.1.2.1, §1, van dit besluit;"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb3e4cefc34015ef418b0465","versionStart":"2026-11-03","quote":"De afwijking wordt verleend voor een bepaalde duur van maximaal dertig maanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb3e4cefc34015ef418b0465","versionStart":"2026-11-03","quote":"Als de bepalingen waarop de afwijking betrekking heeft, zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt de afwijking ook voor die vergunningsvoorwaarden."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baaa61046b65d93ef8cb6dfd","versionStart":"2026-11-03","quote":"§2. Onder voorbehoud van de toepassing van artikel 1.3, 1.4, 1.5 en 1.7 van titel III van het VLAREM van 16 mei 2014 wordt voor de afwijkingsaanvraag, vermeld in paragraaf 1, de procedure voor de individuele afwijkingen die door minister worden toegestaan, vermeld in afdeling 1.2.2ter, op overeenkomstige wijze toegepast."}],"actor":{"text":"The operator (exploitant) of a classified installation or activity.","evidenceIds":["e1","e5"]},"action":{"text":"Always applies the best available techniques (BBT) to protect people and the environment, in emission treatment and in source measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"BAT is determined taking into account the criteria of annex 3.3 (version from 3 November 2026), among them low-waste techniques, less hazardous substances, recovery and recycling, the time needed to switch to a better technique, and the consumption of raw materials, water and resources, re-use and decarbonisation.","evidenceIds":["e3","e6","e7","e8","e9"]},{"text":"The duty also applies to changes to classified installations and to activities that are not themselves subject to a permit or notification.","evidenceIds":["e4"]},{"text":"Under § 2, compliance with the conditions of VLAREM II and/or of the environmental permit for the operation of the classified installation or activity is deemed to correspond to the § 1 duty.","evidenceIds":["e10"]}],"exceptions":[{"text":"Art. 1.2.2.2 (version from 3 November 2026): to test emerging techniques the Flemish minister may grant a temporary deviation from, among others, the requirements of art. 4.1.2.1, § 1, for a fixed period of at most thirty months; where the provisions concerned are imposed in the environmental permit, the deviation also covers those permit conditions; the application follows, by analogy, the procedure for individual deviations granted by the minister in section 1.2.2ter, subject to arts. 1.3, 1.4, 1.5 and 1.7 of title III of VLAREM. The deviation exists only if granted; it is not automatic.","evidenceIds":["e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-e40b3557afd0d58a870c6e6c; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.2.1 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 4.1.2.1 (from 23 February 2017), annex 3.3 (from 3 November 2026) and art. 1.2.2.2 (from 3 November 2026) with an open end date and no later or future version (table of contents, p-18c14cfacdb68cc3b1a6acc3, p-c6ed2e8f673db96cc620f99a and p-1b8727fdec500ac650c1f445), and its text of arts. 4.1.2.1 and 1.2.2.2 is identical to the archived copy quoted here. Earlier, the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), showed the versions quoted here of art. 4.1.2.1 and art. 3.1.1 (both from 23 February 2017) and of annex 3.3 (from 3 November 2026) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.2.1 or art. 3.1.1. Annex 3.3 in the version from 3 November 2026 is the result of art. 43 of the industrial-emissions decree: it replaced point 2° (now 'minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen'), point 9° (now including water, resource efficiency, re-use and decarbonisation) and point 10° (now including biodiversity), inserted digital tools in point 5° and human health in point 11°; quotes e7 and e8 therefore show wording that applies only from 3 November 2026, while point 3° (e9) is unchanged. Art. 3 of the same decree reinserts art. 1.2.2.2, under which the Flemish minister may allow a temporary deviation of at most thirty months from, among others, art. 4.1.2.1 § 1 to test emerging techniques; that exception is now stated with quotations and is unlikely to concern a construction company. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 193 (p-e18544ee845983c37a204d39) replaces 'van bijlage 18 van titel I van het VLAREM' by 'van bijlage 3.3' in art. 4.1.2.1 § 1 (quote e3) and 'milieuvergunning' by 'omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit' in § 2, its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 3.3 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decrees that wrote the rest of art. 4.1.2.1 were not traced in the archive, so that wording still rests on Codex.","Scope follows art. 3.1.1 § 1: parts 3 to 5 apply to classified installations or activities; the phrase 'activities that are not themselves subject to a permit or notification' is read here as activities of such an installation; this reading was not verified. Phase 2 (9 December 2026): annex 3.3 (twelve criteria, p-33cbefc39387747fd40c7c27) was read; its version applies only from 3 November 2026; what changed then is set out in the force limitation (round 3). § 2 of the article (version from 23 February 2017) was read and is stated as a condition: compliance with the conditions of VLAREM II and/or the permit is deemed to correspond to the § 1 duty; what an operator must show beyond those conditions is not settled by the text.","For Flie: an open, general duty; nothing for Flie to compute. It may justify keeping the company's own environmental measures as documents.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) and a GPT-6.2 review (chatgpt-p1020-20261214-2105 f1), added the deeming rule of art. 4.1.2.1, § 2 as a condition and the ministerial deviation of art. 1.2.2.2 as an exception, both quoted from the archived text, and updated the force note to the Codex copy of 13 December 2026. The word 'always' (steeds) in § 1 stays, now read together with § 2.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e7","e8","e9","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, Art. 1.2.2.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2

- inputSha256: `b65f44e02e4bd828ae3c9f5bb56e6a26c9d355015a9e76b122e9e26bc065d92b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-539f358dd18ee0700c8eaf40 (context), flemish-vlarem-ii-1995/p-0b077416676500f4ad1f5524 (cited), flemish-vlarem-ii-1995/p-aba7d88ceab04915097f661e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2","kind":"threshold","title":"VLAREM II annex 1, rubric 61.2 (version from 3 November 2026): an intermediate storage site for excavated soil that meets the soil-use rules of the Soil Decree and VLAREBO, being a permanent installation operated for more than one year where soil lots are stored temporarily, is class 3 from 1,000 m³ up to 10,000 m³ and class 2 above 10,000 m³; limited mechanical activities such as sorting or sieving excavated soil are included and need no permit under rubric 30","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b077416676500f4ad1f5524","versionStart":"2026-11-03","quote":"61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b077416676500f4ad1f5524","versionStart":"2026-11-03","quote":"61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007\n1° | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3\n2° | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O"}],"actor":{"text":"The operator of an intermediate storage site (tussentijdse opslagplaats) for excavated soil, for example a contractor's permanent soil depot.","evidenceIds":["e1","e2"]},"action":{"text":"The site falls in class 3 from 1,000 m³ up to 10,000 m³ and in class 2 above 10,000 m³; whether a class needs a notification or a permit follows from rules outside the quoted row.","evidenceIds":["e2"]},"conditions":[{"text":"The rubric covers permanent installations, operated for more than one year, where lots of excavated soil that meets the soil-use rules of the Soil Decree of 27 October 2006 and VLAREBO are stored temporarily.","evidenceIds":["e1"]},{"text":"Limited mechanical activities such as sorting or sieving excavated soil are included in the rubric and need no permit under rubric 30.","evidenceIds":["e1"]}],"quantities":[{"text":"Capacity from 1,000 m³ up to 10,000 m³: class 3; more than 10,000 m³: class 2.","evidenceIds":["e2"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Shown in the annex 1 version headed 'Rubriek 57 tot 63. (vanaf 2026-11-03)'; whether it is in force on 9 December 2026 was not verified.","Anomaly in the publisher's text, not in the extraction: between the heading of rubric 61 and subrubric 61.2 the Codex table contains a row '61.1. | intensieve aquacultuur' (100 to 500 tonnes class 2, from 500 tonnes class 1). The same row stands in the separately archived Codex JSON of this annex version (flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03), next to a rubric 62.1 on intensive aquaculture with other thresholds (100 to 1,000 tonnes, from 1,000 tonnes), so it looks like a leftover in the consolidation. The reading that 61.2 is the soil-storage subrubric rests on its own wording. Whether a 61.1 exists for soil storage was not established and the Belgian Official Gazette text was not checked.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Not claimed: storage of less than 1,000 m³, temporary storage on the site of the works, and the VLAREBO recognition conditions for intermediate storage sites (see lk-8d250fb8-d433-42bb-ad95-fa8e30f17d01). Rubric 60 (filling of pits) on the same passage is recorded in lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a055e6b9-683b-4583-9f2b-67a887388519

- inputSha256: `db4d878a6a2bab357f3d4e71d49cc0c78af0842c59fe32b46d94a9a5720a9299`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a055e6b9-683b-4583-9f2b-67a887388519","kind":"exception","title":"VLAREM II annex 1, classification list, rubric 1.2 (version from 3 November 2026): a store of more than 5000 kg of bitumen (aardpek), tar, asphalt, pitch and similar substances is a class 2 installation with VLAREBO letter A; temporary storage on a building site (bouwplaats) is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A"}],"actor":{"text":"The operator of a store of bitumen (aardpek), tar, asphalt, pitch or similar substances.","evidenceIds":["e3"]},"action":{"text":"Treats a store of more than 5000 kg of such substances as a class 2 installation (VLAREBO A), but temporary storage on a building site as not classified.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The stored quantity exceeds 5000 kg.","evidenceIds":["e3"]}],"exceptions":[{"text":"Temporary storage on a building site is not classified.","evidenceIds":["e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"More than 5000 kg.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)'. Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the annex 1 block 'Rubriek 1 tot 2.3.4.1.' (from 3 November 2026) with an open end date and no later or future version (table of contents, p-163d5435da6cc55abca26505), and its row for rubric 1.2 is identical to the archived copy quoted here. A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Road-works and roofing contractors that store such substances at a yard are typical operators; the rubric classifies the store whoever operates it.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","'Temporary' is not defined in this rubric; the DABM definition of temporary installations linked to a construction site (at most one year, lk-52700450-…) may guide it but its application here was not verified.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","LR5 improvement 2026-12-23: after a blind Opus initial review (claude-w25-rev-a f1 and f2), the actor is now the operator of the store, with contractors kept as an example, and the force note was updated to the Codex copy of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-407d00c046de4acd9048f66a (cited by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
§ 5. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn van toepassing op koelinstallaties of warmtepompen met een nomi­nale koelmiddelinhoud van 3 kg of meer die gebruik maken van ozon­afbrekende stoffen en op koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van 5 ton CO2-equivalent of meer. De bepalingen van de hiernavolgende paragrafen van dit artikel zijn niet van toepassing op hermetisch afgesloten koelinstallaties of warmtepompen die gefluoreerde broeikasgassen bevatten met een nominale koelmiddelinhoud van minder dan 10 ton CO2-equivalent of ozonlaagafbrekende stoffen bevatten met een nominale koelmiddelinhoud van minder dan 6 kg mits dergelijke installaties als hermetisch afgesloten zijn geëtiketteerd.
```

### flemish-vlarem-ii-1995 p-b4a8094789e5e467549ffc86 (cited by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
§6. Relatief lekverlies
Alle maatregelen die overeenkomstig de beste beschikbare technieken haalbaar zijn, worden genomen om het relatief lekverlies zoveel mogelijk en in elk geval tot maximaal 5% per kalenderjaar te beperken. Het relatief lekverlies wordt na elke bijvulling van een koelinstallatie of warmtepomp berekend en genoteerd in het installatiegebonden logboek.
Bij vaststelling van lekkage worden zo snel mogelijk en uiterlijk binnen de veertien dagen na de vaststelling de nodige maatregelen genomen die overeenkomstig de beste beschikbare technieken haalbaar zijn, om het lek op te sporen en te dichten. Nieuw koelmiddel mag pas bijgevuld worden nadat het defect verholpen is en een bevoegde koeltechnicus een controle op lekdichtheid heeft uitgevoerd. Een nieuwe controle op lekdichtheid wordt uitgevoerd binnen een maand na de herstelling maar niet op de dag van de herstelling zelf.
Als het relatief lekverlies gedurende twee opeenvolgende kalenderjaren telkens meer dan 10% bedraagt, wordt de installatie binnen twaalf maanden na de vaststelling buiten bedrijf gesteld en wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving. Op basis van een gemotiveerde aanvraag kan de afdeling, bevoegd voor milieuhandhaving, een afwijking op de buitenbedrijfstelling van de koelinstallatie of de warmtepomp goedkeuren. Die aanvraag bevat minstens een rapport van een bevoegde koeltechnicus waaruit blijkt dat de lekkage niet te wijten is aan de ouderdom of aan een verkeerde werking van de installatie. In het voormelde rapport worden de maatregelen beschreven die genomen werden om de lekken op te sporen en te dichten. Als om redenen van technische complexiteit die vervanging binnen twaalf maanden niet mogelijk is, wordt de termijn voor vervanging zo kort mogelijk gehouden. De eventuele verlenging van de termijn moet goedgekeurd worden door de afdeling, bevoegd voor milieuhandhaving.
Als aan koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van meer dan 30 kg het relatief lekverlies meer dan 100% bedraagt, wordt dat binnen de veertien dagen na de vaststelling schriftelijk per brief of per e-mail gemeld aan de afdeling, bevoegd voor milieuhandhaving.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-2f1af8e59357e6c27df43349 (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
§ 7. De periodieke lekdichtheidscontrole moet voldoen aan de volgende vereisten :
1° als bij de controles, vermeld in artikel 23 van Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 en Verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat, het vermoeden van lekkage bestaat, moet de controle uitgevoerd worden met lekdetectieapparatuur die geschikt is voor het betreffende koelmiddel en met een detectiegrens van ten minste 5 g per jaar, onder een lichte overdruk ten opzichte van de normale bedrijfsdruk;
2° zowel een gedetailleerde beschrijving als de resultaten en bevindingen van die controles moeten met vermelding van de datum in het logboek worden geregistreerd.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-61371e13016bacd8fedfe83b (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4ca230b1b45025fe312cb2ee (cited by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
- "koelmiddel": fluïdum dat in een koelinstallatie of een warmtepomp wordt gebruikt voor warmtetransport, dat warmte absorbeert bij een lage temperatuur en druk en die warmte afstaat bij een hogere temperatuur en druk waarbij de aggregatietoestand van het fluïdum doorgaans verandert;
- "koelsysteem": geheel van delen die koelmiddel bevatten en die met elkaar verbonden zijn in een gesloten systeem waarin het koelmiddel circuleert met als oogmerk het onttrekken of verwijderen van warmte;
- "nominale koelmiddelinhoud" : de hoeveelheid koelmiddel waarmee een koelsysteem is gevuld om te functioneren onder de voorwaarden waarvoor het is ontworpen en waarbij de hoeveelheid koelmiddel in een buffer- of reservevat dat met de koelinstallatie of een warmtepomp is verbonden, wordt meegerekend; dat is normaliter de hoeveelheid die is ingebracht bij de eerste indienststelling;
- “relatief lekverlies”: de fractie van de nominale koelmiddelinhoud die ten gevolge van emissies over een kalenderjaar in de volledige installatie verloren werd, in verhouding tot de nominale koelmiddelinhoud. Het relatief lekverlies wordt berekend aan de hand van de hoeveelheden koelmiddel die aan een systeem worden toegevoegd. Het relatief lekverlies wordt bepaald via de volgende formule:
L = (B/N) x 100%, waarbij:
1° L: relatief lekverlies;
2° B: som van alle bijvullingen gedurende een kalenderjaar (kg);
3° N: nominale koelmiddelinhoud van de koelinstallatie of een warmtepomp (kg);
- "bevoegde koeltechnicus" : een technicus die is aangewezen om werkzaamheden aan koelinstallaties en warmtepompen op een verantwoorde manier uit te voeren, ofwel rechtstreeks door de exploitant, ofwel door het koeltechnisch bedrijf dat werkzaamheden aan de koelinstallatie of de warmtepomp uitvoert. Bij het uitvoeren van de werkzaamheden aan koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen als vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, en artikel 6.8.1.1, beschikt de bevoegde koeltechnicus bovendien over een erkenning als koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL voor de desbetreffende categorie I, II, III of IV;
- « airconditioningsysteem » : een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling waardoor de temperatuur wordt geregeld of kan worden verlaagd. Een reversibele warmtepomp wordt beschouwd als een airconditioningsysteem;
- nominaal vermogen: het totale opgestelde koelvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald. Als het airconditioningsysteem of het gecombineerde airconditioning- en ventilatiesysteem op gebouwniveau bestaat uit een aantal individuele installaties, worden de vermogens van de verschillende individuele installaties opgeteld;
- « gebouw » : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
- "ton CO2-equivalent" : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
-"aardopwarmingsvermogen" : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van diezelfde verordening.
AARDGASAFLEVERINSTALLATIES (Hoofdstuk 5.16)
1° aardgasopslag : de vaste drukhouders die dienst doen als buffer voor de opslag van aardgas of tot aardgaskwaliteit opgewaardeerd biogas, alsook de vaste drukhouders die dienst doen als aflaatreservoirs voor het aardgas of tot aardgaskwaliteit opgewaardeerd biogas bij aardgasafleverinstallaties;
2° aardgasaflevereenheden (homecompressors) : de traagvullende inrichtingen voor de bevoorrading van motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas, zonder aardgasopslag, bestaande uit één compressor en een of meer afleverslangen;
3° aardgasafleverinstallaties : de inrichtingen voor de bevoorrading van andere motorvoertuigen met samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd biogas dan aardgasaflevereenheden, bestaande uit een of meer compressoren, een eventuele aardgasopslag, en eenn of meer aflevertoestellen.
DEFINITIES GEÏNTEGREERDE PREVENTIE EN BESTRIJDING VAN VERONTREINIGING
1° belangrijke wijziging van een GPBV-installatie : een wijziging van de aard of de werking, of een uitbreiding van de installatie die gevolgen voor het milieu kan hebben en die volgens de vergunningverlenende overheid significante negatieve effecten kan hebben op mens of milieu. In de zin van deze definitie wordt elke wijziging of uitbreiding van een exploitatie geacht belangrijk te zijn, als de wijziging of uitbreiding op zich voldoet aan de drempelwaarden, voor zover deze bestaan, van een rubriek of subrubriek uit de indelingslijst die in de indelingslijst is aangeduid met het symbool X, voor zover deze indelingscriteria bestaan;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-c58a930106ad01ecd8b01e38 (context by lk-4842f531-8386-4146-a8c2-76902ec7fce5)

```text
2° gevaarlijke stoffen : gevaarlijke stoffen : stoffen of mengsels als vermeld in artikel 3 van verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006, met toepassing van artikel 3.3.0.2, 12°, van dit besluit, en ter uitvoering van de voormelde verordening (EG) nr. 1272/2008;
3° GPBV-installatie : een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging.
DEFINITIES GELUID (Hoofdstukken 2.2., 4.5., 5.32 en 6.7)
Algemeen
- "A-weging": weging volgens de A-curve,gedefinieerd in de norm IEC 61672-1";
- "A-gewogen geluidsdrukniveau LpA": het A-gewogen momentane niveau van de geluidsdruk;
- "A-gewogen equivalent continu geluidsdrukniveau LAeq.T": het constante A-gewogen geluidsdrukniveau dat gedurende het tijdsinterval T dezelfde geluidsenergie zou veroorzaken als het werkelijk gemeten A-gewogen geluidsdrukniveau gedurende hetzelfde tijdsinterval T;
- "A-gewogen procentueel niveau LANT": het A-gewogen geluidsdrukniveau dat gedurende N % van het tijdsinterval T wordt overschreden;
- "stabiel geluid": geluid waarvan de niveauschommelingen, gemeten als LAeq,1s niet meer bedragen dan 5 dB(A);
- "intermitterend geluid": geluid waarvan het niveau meerdere keren terugvalt tot dat van het residuele geluid en waarbij het geluidsniveau tijdens de verhoging aanhoudt gedurende een periode in de orde van grootte van 2 seconden; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbe-treffende beoordelingsperiode(n);
- "fluctuerend geluid": geluid waarvan het niveau voortdurend en in belangrijke mate varieert; de variaties kunnen zowel periodisch als niet-periodisch zijn; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "impulsachtig geluid": geluid veroorzaakt door zeer kortstondige gebeurtenissen, korter dan 2 seconden, en waarvan het niveau meerdere keren abrupt terugvalt tot dat van het residuele geluid of het oorspronkelijke omgevingsgeluid; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de desbetreffende beoordelingsperiode(n);
- "incidenteel geluid": geluid waarvan het niveau weinig frequent verhoogt ingevolge gebeurtenissen die langer dan 2 seconden duren; de niveauverhogingen worden gemeten als LAeq,1s en duren in het totaal niet langer dan 10 % van de duur van de desbetreffende beoordelingsperiode(n);
- "tonaal geluid": geluid waarvan het tonale karakter in het frequentiegebied van 50 Hz tot 10.000 Hz wordt aangetoond door:
- ofwel een lineaire tertsbandanalyse (waarde van minstens één tertsband ten minste 5 dB hoger dan waarde van beide aanliggende tertsbanden);
- ofwel hoorbaarheid en een smalbandanalyse in 1/24-octaafbanden;
- "omgevingsgeluid": het geluid op een gegeven plaats en op een gegeven ogenblik; die geldt zowel in open lucht als in een gesloten ruimte;
- "relevante waarde": de getalwaarde van de akoestische grootheid die het geluid van een inrichting, of een deel ervan karakteriseert;
- "specifiek geluid": de relevante waarde die eventueel aangepast wordt met een beoordelingsgetal; tot het specifieke geluid van een inrichting wordt eveneens geluid (lawaai) gerekend, voortgebracht door transport, laad- en losverrichtin-gen, verkeer, het opwarmen en laten draaien van motoren op het terrein van de inrichting, evenals door het in- en uit-gaande verkeer;
- "residueel geluid": geluid dat bestaat na stopzetting of opheffing van één of meer welbepaalde geluidsbronnen van een inrichting die op significante wijze bijdragen tot het omgevingsgeluid;
```

### flemish-vlarem-ii-1995 p-e814ace53babf3ab080d300e (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
161 - 180 | 8
181 - 200 | 9
201 - 220 | 10
221 - 240 | 11
241 - 260 | 12
261 - 280 | 13
281 - 300 | 14
301 - 320 | 15
321 - 340 | 16
341 - 365 | 17
4° bij continue metingen wordt voldaan aan de emissiegrenswaarden als uit de evaluatie van alle beschikbare resultaten voor de bedrijfsduur tijdens een kalenderjaar, en rekening houdende met de meetonnauwkeurigheid, volgt dat:
a) geen daggemiddelde boven de emissiegrenswaarde ligt;
b) 97% van de uur- of halfuurgemiddelden niet hoger ligt dan 6/5 van de emissiegrenswaarde;
c) geen enkel uur- of halfuurgemiddelde hoger ligt dan het dubbele van de emissiegrenswaarde;
5° bij de berekening van de gemiddelde emissiewaarden worden de waarden die zijn gemeten in de periodes van opstarten en stilleggen buiten beschouwing gelaten.
Een dag waarvan meer dan drie uurgemiddelden of meer dan zes halfuurgemiddelden ongeldig zijn wegens storing of onderhoud van het geautomatiseerde meetsysteem, wordt ongeldig verklaard.
Als per jaar meer dan tien dagen ongeldig worden verklaard, treft de exploitant passende maatregelen om de betrouwbaarheid van het geautomatiseerde meetsysteem te verbeteren.
```

### flemish-vlarem-ii-1995 p-e88c1571299869c1bd31f039 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.4.7.2.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-43a2c3799b69fe5f7930a825 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
Artikel 4.4.7.2.4 tot en met 4.4.7.2.9 zijn, tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, van toepassing op inrichtingen die een van de volgende kenmerken vertonen :
1° een opslagcapaciteit voor stuivende stoffen van meer dan 5 000 m2 grondoppervlakte;
2° een over de drie voorgaande kalenderjaren gemiddelde overslaghoeveelheid van stuivende stoffen van meer dan 70.000 ton per jaar;
3° een in het komende kalenderjaar verwachte overslaghoeveelheid van stuivende stoffen van meer dan 70 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-9394f3dcd2d465bc22b58fdc (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.5.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-4a670db8708e3fb17d08efb8 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.4.7.2.1. (vanaf 2019-10-01)
Stuivende stoffen worden in bijlage 4.4.7.1 in stuifcategorieën ingedeeld op basis van de stuifgevoeligheid van de stof en de mogelijkheid om de verstuiving al dan niet door bevochtiging tegen te gaan. De verschillende stuifcategorieën zijn :
1° SC1 : stuifgevoelig, niet bevochtigbaar;
2° SC2 : stuifgevoelig, wel bevochtigbaar;
3° SC3 : nauwelijks stuifgevoelig;
De minister kan bijlage 4.4.7.1 aanvullen of wijzigen.
Vanaf 1 januari 2014 bepaalt de exploitant zelf de stuifcategorie op basis van de indeling van vergelijkbare stoffen in bijlage 4.4.7.1 wat betreft de stuifgevoeligheid of op basis van een specifiek daarvoor ontwikkelde test als :
1° een stof ingedeeld is in de tabel van bijlage 4.4.7.1, maar de fysicochemische eigenschappen gedurende haar verblijftijd op het bedrijfsterrein voortdurend van die aard zijn dat ze in een andere stuifcategorie thuishoort. De exploitant houdt de stuifcategorie en de motivatie ervan ter beschikking van de toezichthoudende overheid;
2° de stof niet in de tabel van bijlage 4.4.7.1 is ingedeeld.De exploitant legt de stuifcategorie en de motivatie ervan vast en houdt de informatie ter beschikking van de toezichthouder. Bij ontvangst van goederen moet de stuifcategorie en de motivatie ervan vastgelegd zijn voor die goederen op het terrein worden ontvangen. Als bij de ontvangst van de goederen blijkt dat ze tot een andere stuifcategorie behoren dan wat was verwacht, neemt de exploitant onmiddellijk de nodige maatregelen om de stofemissie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-2a81824dcea2fa57d8d5fe02 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART. 4.4.7.2.4. (vanaf 2019-10-01)
Informatie over onderhoudsbeurten voor de technische installaties, vermeld in artikel 4.4.7.1.1, § 2, wordt bijgehouden en wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-881f420ca36d5cf9967370da (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
ART 4.6.0.5. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-87fd1d1174fb9dab07442b57 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
§ 1. De exploitant neemt maatregelen om de stofemissies die afkomstig zijn van de opslag van stuivende stoffen en van installaties waarbij stuivende stoffen worden getransporteerd of behandeld, zo laag mogelijk te houden.
De maatregelen houden rekening met het type en de eigenschappen van de stuivende stoffen of zijn componenten, de (ont)ladingsinstallatie en -methode, de massastroom, de meteorologische omstandigheden, storingen aan installaties en de locatie van de (ont)laadplaats. Ook veiligheidsaspecten worden in rekening gebracht.
```

### flemish-vlarem-ii-1995 p-63fd265cf3468851b75d0c71 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
§ 2. De technische installaties die stofemissies kunnen veroorzaken, en de installaties voor de reductie van de stofemissies worden tijdig onderhouden en gecontroleerd om stofemissies te minimaliseren. Stoffilters worden tijdig vervangen om de goede werking te verzekeren.
```

### flemish-vlarem-ii-1995 p-ec79adfa2d6eab029f540493 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213, lk-8d1905c8-ea5a-4e4a-84d3-33793b6eac6d)

```text
§ 3. Vanaf 1 januari 2014 moet de exploitant procedures en instructies voor de beheersing van de niet-geleide stofemissies ter beschikking hebben voor het eigen personeel en voor het personeel van derden die op de inrichting activiteiten uitvoeren met een potentiële impact op de stofemissies.
```

### flemish-vlarem-ii-1995 p-11194d7727ae9ec89719b683 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
ART. 4.4.7.2.5. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-c657d9c0d8c740a6168f1367 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
§ 1. Bij opslag in de open lucht van stuivende stoffen van stuifcategorie SC2 en SC3 wordt stofverspreiding maximaal beperkt door het bevochtigen van de stuivende stoffen. Voor zover de karakteristieken van het terrein en de vaste installaties dat toelaten, worden bijkomend de volgende maatregelen genomen :
1° het opslagterrein voorzien van windreductieschermen;
2° een ommuring of een groenscherm;
3° de opgeslagen hoeveelheid in zo weinig mogelijk hopen verzamelen;
4° de hellingsgraad van de hopen zo kiezen dat de toplaag niet afglijdt.
Punt 2° is niet van toepassing op bouw-, sloop- of wegeniswerken.
```

### flemish-vlarem-ii-1995 p-0fd57c8f1d03f7b510aec6c5 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
§ 2. Als droog of winderig weer wordt voorspeld, worden de hopen extra besproeid met water of schuim.
Het besproeien kan worden vervangen door het bespuiten met een vastleggend middel als de goede werking van het middel is gegarandeerd. Kammen en beschadigingen van het vastleggende middel in de opslaghoop worden gecontroleerd en hersteld. De bespuiting wordt herhaald als dat uit het oogpunt van het voorkomen van stofverspreiding noodzakelijk blijkt.
```

### flemish-vlarem-ii-1995 p-2f72f30e48cc6f1d362c4c1a (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
ART. 4.4.7.2.6. (vanaf 2013-04-19)
```

### flemish-vlarem-ii-1995 p-e7acb5a9e16abe4c3e30b65e (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
§ 1. Stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen wordt maximaal voorkomen door :
1° bevochtigbare stoffen van stuifcategorie SC2 afdoende te bevochtigen;
2° aan de operatoren procedures voor het gebruik van de transport- en overslagmiddelen ter beschikking te stellen die minstens de relevante elementen bevatten die worden vermeld in bijlage 4.4.7.2.
Bijlage 4.4.7.2 kan door de minister aangevuld of gewijzigd worden.
```

### flemish-vlarem-ii-1995 p-d9f99dc4b6340ad835caba28 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
§ 2. Stofverspreiding bij het transport, het laden en het lossen van stuivende stoffen via grijpers wordt maximaal voorkomen door :
1° het gebruik van een grijper waarbij de grijperschalen goed aansluiten;
2° het gebruik van een bovenaan semigesloten of gesloten grijper voor stoffen uit stuifcategorie SC1 en SC2, voor zover de behandelde stof dat toelaat.
```

### flemish-vlarem-ii-1995 p-f92ac8ad73022ed2b3e6abe4 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
§ 7. Stofverspreiding bij het laden en het lossen van vrachtwagens en treinwagons met stuivende stoffen wordt maximaal voorkomen door :
1° voor vrachtwagens die het bedrijfsterrein verlaten, een open laadbak, gevuld met stoffen van stuifcategorie SC1, af te dekken met een dekzeil. Dat geldt ook bij stoffen van stuifcategorie SC2 als het vochtgehalte ervan onvoldoende is om stofverspreiding te vermijden;
2° de valputten waarin stuivende stoffen worden gestort, te voorzien van keerschotten.
Als het laden van de laadbak of het transport dat het bedrijfsterrein verlaat, wordt uitgevoerd door derden, zullen aan het personeel van die derden instructies ter beschikking gesteld worden conform punt 1°.
```

### flemish-vlarem-ii-1995 p-3d1a4097dbc1ed1ae059a948 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
ART. 4.4.7.2.7. (vanaf 2013-04-19)
Stofverspreiding door verkeer op en rond het bedrijfsterrein wordt maximaal voorkomen door :
1° de wegen op het terrein regelmatig schoon te maken;
2° de voertuigsnelheid op het terrein te beperken;
3° de wegen van het terrein te besproeien als er kans op stofverspreiding is;
4° de plaatsen waar de op- en overslag plaatsvindt,regelmatig te reinigen;
5° maatregelen te nemen om stofverspreiding op de openbare weg maximaal te voorkomen.
```

### flemish-vlarem-ii-1995 p-471158214a3941d27f9801b2 (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
ART. 4.4.7.2.8. (vanaf 2013-04-19)
De exploitant zorgt minstens gedurende de periode dat overslagactiviteiten plaatsvinden voor toezicht op de op- en overslagactiviteiten om stofemissies snel waar te nemen en de oorzaak ervan te achterhalen, zodat de gepaste maatregelen getroffen kunnen worden.
```

### flemish-vlarem-ii-1995 p-983117cf1693d035635b77ba (cited by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
ART. 4.4.7.2.9. (vanaf 2013-04-19)
De exploitant moet vanaf 1 juli 2015 voldoen aan de verplichtingen, vermeld in artikel 4.4.7.2.2 tot en met artikel 4.4.7.2.8.
In afwijking van het eerste lid moet de exploitant vanaf 1 januari 2014 voldoen aan de verplichtingen, vermeld in artikel 4.4.7.2.2 tot en met artikel 4.4.7.2.8, voor procedures en handelingen die niet leiden tot noodzakelijke wijzigingen van de infrastructuur.
```

### flemish-vlarem-ii-1995 p-0b5dfa668f1ce85dbc741742 (context by lk-5123126d-fcac-4e8b-bc2e-dffc8ee28213)

```text
ART. 5.6.1.1. (vanaf 2013-04-19)
...
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-807c9b4f2b37d04fbf5e4f9e (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.5.3. (vanaf 2013-09-20)
Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte.
```

### flemish-vlarem-ii-1995 p-e40ba8319afc6f0d3790d8be (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.7.3. (vanaf 2013-09-20)
Verwijderen van gemorste verontreinigende stoffen
Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-eabc25d3e1fbb31d3464472f (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-768b93a23df1679a7815870d (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-1995 p-4df04e4cd69152610309d09e (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.1.3. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-38a324f8aa802bc1163b60f1 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 1. De exploitant beschikt bij de aanvang der activiteiten over een werkplan dat naargelang de aard van de inrichting omvat:
1° een overzichtelijke en duidelijke handleiding met betrekking tot de exploitatie van de inrichting;
2° de organisatie van de aanvoer van de afvalstoffen;
3° de organisatie van de verwerking van de aangevoerde afvalstoffen;
4° een plan van de opslag- en behandelingsruimte met aanduiding van de soort en de opslagcapaciteit voor de diverse afvalstoffen.
5° de organisatie van de afvoer van de afvalstoffen;
6° de verwerkingswijze van de aangevoerde afvalstoffen indien de inrichting (tijdelijk) buiten werking is;
7° het afwateringsplan omvattende het schema, de organisatie en de uitvoering van de maatregelen inzake de afwatering van de inrichting en/of het terrein;
8° de maatregelen voor het opvangen van storingen of ongewenste neveneffecten en het voorkomen van hinder.
```

### flemish-vlarem-ii-1995 p-7058f639a69dc8efcec5e4f7 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. Het werkplan dient de goedkeuring van de toezichthoudende overheid te dragen. Het goedgekeurde werkplan wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-feecf6cd7d4c7a614dffcf97 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.2.2.2. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-1af4b221f689e8b9c6dcb498 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 2. De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
```

### flemish-vlarem-ii-1995 p-0c0d1f93bc57422230b0fa66 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
§ 6. De voorwaarden vermeld in deze afdeling worden schematisch weergegeven in de beslissingsschema's 4.5.6.1 en 4.5.6.3 in bijlage 4.5.6 bij dit reglement.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d7e58c62cdddecebd16b2acf (context by lk-64bd4ada-54b1-41f7-bd1d-f1cd6fce5502)

```text
2.1.2. | d) | | | 2° meer dan 100 ton | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | e) | | | meer dan 1 ton asbesthoudend afval (afval waarvan het totaalgehalte aan asbestvezels groter is dan het bepaalde in artikel 2.3.2.1, § 1, 5°, van het VLAREMA), bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.2. | f) | | | meer dan 1 ton afvalstoffen, bestaande uit al dan niet een combinatie van gemengde afvalstoffen, zoals bepaald in rubriek 2.1.1.b), mengsels van afvalstoffen, zoals bepaald in rubriek 2.1.1.b), en gevaarlijke afvalstoffen | | | | | | | | | | 1 | O,T | B | M2 | A
2.1.3. | tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Bijbehorende beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek.
2.1.3. | 1° | | | | met een capaciteit van maximaal 10.000 m³ | | | | | | | | | 2 | O | N | | O
2.1.3. | 2° | | | | met een capaciteit van meer dan 10.000 m³ | | | | | | | | | 1 | O | N | | A
2.2. | opslag en nuttige toepassing van afvalstoffen Alle inrichtingen onder 2.2 zijn inrichtingen waarin handelingen gebeuren waardoor nuttige toepassing van het merendeel van de afvalstoffen mogelijk wordt. Het verbranden en meeverbranden van afvalstoffen, alsook het reinigen van recipiënten door uitbranden, zijn ingedeeld onder rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
2.2.1. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | b) | | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | | | | | | | | | | | 2 | O,T | | | A
2.2.1. | c) | | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
| d) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
| d) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
| d) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
| e) | | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
| e) | | 1° | | | | | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 2° | | | | | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 2 | O,T
| e) | | 3° | | | | | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | A | M2 | B
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-0d1f5835c5a2a44116480c61 (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.2. (vanaf 2019-10-01)
De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
```

### flemish-vlarem-ii-1995 p-2147d7cf2eaaf65aa637389c (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.3. (vanaf 2019-10-01)
De koolwaterstofafscheider wordt regelmatig gereinigd. De afvalstoffen die daarbij vrijkomen, worden opgehaald en afgevoerd conform het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA).
```

### flemish-vlarem-ii-1995 p-d1a60f2fc07852e24641927f (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.4. (vanaf 2019-10-01)
Om de goede werking van de koolwaterstofafscheider op te volgen, inspecteert de exploitant minstens om de drie maanden de koolwaterstofafscheider en houdt hij een logboek van de inspecties bij, tenzij de koolwaterstofafscheider voorzien is van een alarmsysteem.
```

### flemish-vlarem-ii-1995 p-7101ff7e8ad4340e1dcf302c (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART. 4.2.5.2.1. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-715f114a8cfdd6080769c370 (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
§6. Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis.
BIJLAGE 2.10. (vanaf 2024-10-14)
Beheersing van de emissies SOx, NOx, VOS en NH3
Bij artikel 12 van het besluit van de Vlaamse Regering van 6 september 2024 worden de volgende wijzigingen aangebracht:
- in tabel C wordt de rij:
“
geprojecteerde emissies per geaggregeerde NFR | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”
vervangen door de rij:
“
geprojecteerde emissies per NFR’ | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”.
- in deel 2, punt 2, worden de woorden “per bron categorie” vervangen door de woorden “per NFR-broncategorie”.
```

### flemish-vlarem-ii-1995 p-c6c3d3674378628b99850d9e (cited by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.2.3bis.5. (vanaf 2025-01-01)
De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-95627f356b66439df1b67ae2 (context by lk-6dae2550-2efe-4010-974f-b8bb62fc12a2)

```text
ART 4.11.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de ingedeelde inrichtingen of activiteiten waar verlies van kunststof granulaat kan optreden. Deze voorwaarden zijn niet van toepassing op de uitbating van kunstgrasvelden.
```

### flemish-vlarem-ii-1995 p-166c9b961ba257811e573b14 (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§8. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming dient rekening gehouden met het volgende:
De constructie van een mestsilo moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Indien nodig wordt boven aan de silo een afrastering aangebracht.
De mestsilo moet zodanig zijn uitgevoerd dat, rekening houdend met het wisselend vullingsniveau, er geen ruimten boven de meststof kunnen ontstaan die van de buitenlucht volledig zijn afgesloten.
Rondom een mestsilo moeten zodanige voorzieningen zijn aangebracht, dat de constructie op kwetsbare plaatsen niet door langsrijdende of bij de meststofbehandeling in gebruik zijnde voertuigen kan worden aangereden.
HOOFDSTUK III REGELS VAN GOED VAKMANSCHAP VOOR HET BOUWEN VAN FOLIEBASSINS EN MESTZAKKEN
```

### flemish-vlarem-ii-1995 p-f06e35b4504e7e1307015f69 (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§1. Levensduur
De constructie van een foliebassin en van een mestzak, of delen ervan moet, bij normaal gebruik, blijven voldoen aan de hierbij gestelde eisen gedurende ten minste 10 jaar. In afwijking van het voorgaande geldt voor de UV-bestendige beschermfolie een minimale levensduur van 5 jaar.
```

### flemish-vlarem-ii-1995 p-c7e2f59cbedaed342c297ded (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§2. Aanleg
de aanleg van een foliebassin en van een mestzak moet zijn aangepast aan de aard van de ondergrond, eventuele zettingsverschillen en de eventuele vorming van bodemgas.
De helling van het talud van een dijklichaam magten hoogste 45° bedragen.
De kruinbreedte van een dijklichaam moet tenminste 1,0 m bedragen.
Voordat de foliebekleding wordt aangebracht moeten de bodem en de binnentaluds ontdaan zijn van zoden, puin, wortelresten en andere stoffen of voorwerpen die de folie kunnen aantasten of beschadigen.
De los aangebrachte grond voor de dijken moet mechanisch zuiver zijn verdicht of gestabiliseerd en zuiver onder het gewenste profiel worden gebracht. De toplaag van de bodem en van de binnentaluds moet vlak en glad zijn afgewerkt, eventueel met behulp van los uitvulzand.
Indien zich onder het foliebassin of mestzak bodemgas kan ophopen, moeten voor de afvoer van bodemgas 100 mm onder de bodem van het foliebassin of de mestzak drainagebuizen met een diameter van 50 mm op een onderlinge afstand van 2,5 m zijn aangebracht in zandsleuven. Het aangebrachte zand moet voldoende zijn verdicht.
Ten behoeve van de mechanische stabiliteit van dijklichamen moet het regenwater van het buitentalud en het aangrenzende maaiveld afdoende kunnen worden afgevoerd. Het buitentalud moet op doeltreffende wijze tegen erosie zijn beschermd.
Beplanting rondom het foliebassin of de mestzak mag door wortelgroei geen beschadiging aan de folie veroorzaken.
```

### flemish-vlarem-ii-1995 p-71a0143a6ca21ae16048acf0 (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§3. Technische specificaties
De folie mag geen blazen, gaten, scheuren of holten bevatten.
De dikte van de folie moet tenminste bedragen:
1,0 mm voor een onversterkte kunststoffolie;
0. 0,8 mm voor een versterkte kunststoffolie;
0,5 mm voor een beschermfolie.
De folie moet mest- en vloeistofdicht zijn.
In de folie moeten goede lasverbindingen kunnen worden gemaakt.
Deze verbindingen moeten waterdicht zijn en bestand tegen trek.
```

### flemish-vlarem-ii-1995 p-ed1d7e72b8e18afafc2d8b8d (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§4. Plaatsing van de folies
De folie moet vooraf in vorm gelast zijn of ter plaatse in vorm gelast worden en moet zo vlak mogelijk en spanningsloos aangebracht worden.
De folie van een foliebassin moet aan de bovenzijde voldoende zijn ingegraven in de kruin van het dijklichaam, over een lengte van tenminste 500 mm.
Indien voor het foliebassin geen UV-bestendige folie wordt gebruikt, dient deze vanaf de kruin tot op 1/3 van de hoogte vanaf de bodem van het bassin bedekt te worden met een UV-bestendige beschermfolie. Deze beschermfolie moet tegen opwaaien beschermd zijn.
Indien de mengmest of de vloeibare andere meststof in het foliebassin gemengd worden met een mixer, dan moet de folie ter hoogte van de mixeropstelling beschermd zijn tegen het beschadigd raken.
```

### flemish-vlarem-ii-1995 p-2c556eeecbebdf4e631b0135 (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§5. Veiligheid
Onverminderd de voorschriften van het Algemeen reglement voor de arbeidsbescherming moet de constructie van een foliebassin en van een mestzak zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden voorkomen. Het foliebassin dient te worden omringd met een omheining of een gelijkwaardige beveiliging om te voorkomen dat personen in het foliebassin terechtkomen.
```

### flemish-vlarem-ii-1995 p-5cfc8b8dba7fcb98c24337a6 (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
ART. 5.28.2.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-b4ee10c1565793dd75f466db (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubriek 28.2 van de indelingslijst met uitzondering van de opslagplaatsen van dierlijke mest die zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-120de6f30151304b06751eb8 (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§2. De niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten worden als categorie 1-, categorie 2- of categorie 3-materiaal behandeld, verzameld en afgevoerd overeenkomstig de voorschriften, vermeld in de verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-dcc5abfed1870279cd6c866b (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 1. Opslagplaatsen voor vaste dierlijke mest dienen uitgevoerd te worden zoals beschreven is in hoofdstuk 5.9., artikel 5.9.2.2 en artikel 5.9.8.5, § 1, § 2 en § 3.
```

### flemish-vlarem-ii-1995 p-c073a1522e039932ae74d02a (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 2. Opslagplaatsen voor mengmest moeten voldoen aan volgende voor­waarden:
a) de opslagplaats moet zijn vervaardigd van kunststof, hout, metaal, beton of een evenwaardig materiaal of uit een combinatie van deze materialen. De opslagplaats moet worden uitgevoerd overeenkomstig de regels van goed vakman-schap zoals beschreven in bijlage 5.28. bij dit besluit (hoofdstuk 1 voor de mestkelder, hoofdstuk 2 voor de mestsilo of hoofdstuk 3 voor het foliebassin of de mestzak.
b) de opslagplaats dient volledig te worden afgedekt. De afdekking moet bestaan uit, ofwel:
i) een betonnen, stalen of houten afdekking;
ii) een afdekking met vlakke of gegolfde platen van vezelce­ment of van kunststof;
iii) een drijvende afdekking;
iv) een afdekking uit kunststofzeilen;
De afdekking moet worden uitgevoerd overeenkomstig de bepalingen van bijlage 5.28, hoofdstuk 4, of enige andere code van goede praktijk, mits aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen bestemd voor opslag van effluenten met een laag gehalte aan ammoniakale stikstof, zoals bepaald in het meststoffendecreet, afkomstig van mestbe- of mestverwerkingsinstallaties kan hiervan worden afgeweken in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
c) de opslagplaats moet zijn voorzien van een ontluchting met een voldoende grote diameter derwijze dat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
d) de constructie van een mengmestopslagplaats moet zodanig zijn uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden; daartoe moeten de openingen voor het mengen van de mest en/of mangaten worden afge-dekt met een stevig deksel;
e) de opslagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput;
f) ter plaatse van de vul- en zuigleiding moet een mestdichte morsput van tenminste 125 l aanwezig zijn; leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd moeten tegen bevriezen zijn beschermd; in een vul- of aftapleiding die onder druk staat van de inhoud van de mestopslagplaats moeten tenminste twee afsluiters aanwezig zijn; de buitenste afsluiter moet met een veiligheidsslot kunnen worden afgesloten; in leidingen waarin hevelwerking kan optre-den, moeten afsluiters of ontluchtingsvoorzieningen zijn aangebracht;
g) voor mestopslag die bij een mestverwerkingsinstallatie hoort: De aanvoerdarm voor vloeibare mest vanuit de betreffende vrachtwagen beschikt over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt ook in lekbakken voorzien die de mest alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, voldoende dicht is zodat de bodem en het grond- en of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van deze verharding wordt opgevangen. Voor inrichtingen die voor 1 juli 2014 vergund zijn, gelden deze verplichtingen vanaf 1 juli 2017.
```

### flemish-vlarem-ii-1995 p-807547792634a26c2587b41d (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 3. In afwijking van de bepalingen van § 1 mag voor een periode vanaf de datum van inwerkingtreding van dit besluit en verstrijkend op 1 januari 2000 dierlijke mest worden opgeslagen in een open mestsilo of open foliebassin, mits deze opslagplaatsen voldoen aan de volgende voorwaarden:
1° de opslagplaats mag niet zijn gehecht aan een inrichting als bedoeld in de subrubrieken 9.3, 9.4, 9.5, 9.6, 9.7 en 9.8 van de indelingslijst.
2° de opslagplaats:
a) dient volledig te zijn gelegen in een agrarisch gebied;
3° de opslagplaats, dient daarenboven gelegen te zijn op een afstand van tenminste:
a) 1.000 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.1 betreft;
b) 1.500 m van een woongebied en 500 m van een bevaarbare waterloop of een onbevaarbare geklasseerde waterloop en van een groengebied wanneer het een inrichting als bedoeld in subrubriek 28.2.c.2 betreft;
4° de oplagplaats mag niet voorzien zijn van overstorten noch afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een besterfput.
```

### flemish-vlarem-ii-1995 p-a76736d960b205d6fccc71ea (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 1. Opslagplaatsen voor andere vaste meststoffen voldoen aan al de volgende voorwaarden:
1° permanente opslagplaatsen voor andere vaste meststoffen zijn voorzien van een vloer die uitgevoerd is in verhard materiaal. De vloer is mestdicht. Als dat nodig is, wordt de mestdichtheid verzekerd door een mestbestendige afdichtingslaag. De opslagplaatsen zijn aan drie kanten omgeven door mestdichte wanden van voldoende hoogte die aan dezelfde eisen voldoen als de vloer. De vierde kant is zo aangelegd dat afspoeling van het drain- en regenwater uit die permanente opslagplaats niet mogelijk is;
2° de vloer is zo uitgevoerd dat uitloogwater en afvloeiwater worden opgevangen en verzameld in mestdichte, gesloten opslagruimten;
3° de opslagplaatsen worden zo geplaatst dat geurhinder voor de omgeving wordt voorkomen of beperkt tot de normale burenlast;
4° de opslagplaatsen voor andere vaste meststoffen en de bijbehorende opslagruimten zijn niet voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een verliesput.
```

### flemish-vlarem-ii-1995 p-b1a32f77de84946d0b901a41 (cited by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 2. Opslagplaatsen voor andere vloeibare meststoffen voldoen aan al de volgende voorwaarden:
1° de bodem, de wanden en de kanaalverbindingen met andere opslagruimten worden gebouwd uit duurzame en degelijke materialen volgens de regels van goed vakmanschap, vermeld in bijlage 5.28, hoofdstuk 1, 2 of 3, onder de controle van een architect, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde, een landbouwkundig ingenieur of een bio-ingenieur, zodat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast. Binnen een waterwingebied of beschermingszones type I, II of III mogen alleen opslagruimten met bodem en opstaande muren uit gewapend beton, overeenkomstig de huidige Belgische of Europese normen en voorschriften of mestsilo's, worden geëxploiteerd. Als andere materialen worden gebruikt, wordt de degelijkheid van de voorgestelde uitvoering door een deskundige studie aangetoond. Die studie wordt ter beschikking gehouden van de toezichthouder;
2° de opslagplaats wordt volledig afgedekt. De afdekking is op een van de volgende manieren uitgevoerd:
a) een betonnen, stalen of houten afdekking;
b) een afdekking met vlakke of gegolfde platen van vezelcement of van kunststof;
c) een drijvende afdekking;
d) een afdekking uit kunststofzeilen;
3° de opslagplaats is voorzien van een ontluchting met een voldoende grote diameter zodat bij het verladen geen drukveranderingen in de opslagplaats kunnen ontstaan;
4° de constructie van een opslagplaats voor andere vloeibare meststoffen is zo uitgevoerd dat risico's voor de bedienende personen en derden worden vermeden, waardoor de openingen voor het mengen van de andere meststof of mangaten worden afgedekt met een stevig deksel;
5° de opslagplaats is niet voorzien van overstorten, noch van afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of een besterfput;
6° ter hoogte van de vul- en zuigleiding is een mestdichte morsput van ten minste 125 liter aanwezig. De leidingen en afsluiters die niet op vorstvrije diepte zijn aangelegd, zijn beschermd tegen bevriezen. In een vul- of aftapleiding die onder druk staat van de inhoud van de opslagplaats voor andere vloeibare meststoffen zijn ten minste twee afsluiters aanwezig. De buitenste afsluiter kan met een veiligheidsslot worden afgesloten. In de leidingen waarin hevelwerking kan optreden, zijn afsluiters of ontluchtingsvoorzieningen aangebracht;
7° voor de opslag van andere vloeibare meststoffen die bij een mestverwerkingsinstallatie horen, beschikt de aanvoerdarm voor andere vloeibare meststoffen vanuit de betreffende vrachtwagen over een vloeistofdichte snelkoppeling die past op de gesloten voorraadkelder of een gelijkwaardig alternatief. Ter hoogte van de koppelingen wordt in lekbakken voorzien die de andere vloeibare meststoffen alsnog kunnen opvangen. De vrachtwagen staat tijdens het lossen op een verharde vloer, die voldoende dicht is zodat de bodem en het grond- of oppervlaktewater niet verontreinigd kunnen worden. Alle run-off van die verharding wordt opgevangen.
De afdekking, vermeld in het eerste lid, 2°, wordt uitgevoerd conform bijlage 5.28, hoofdstuk 4, of een andere code van goede praktijk, als dat aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. Voor de opslagplaatsen die bestemd zijn voor de opslag van effluenten met een laag gehalte aan ammoniakale stikstof als vermeld in het Meststoffendecreet, afkomstig van mestbewerkings- of mestverwerkingsinstallaties, kan van die verplichting worden afgeweken in een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden deze verplichtingen vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-0edc39d8a4e5a0572b2626ee (context by lk-6fccfac5-2bbe-4162-bfc7-ee06eec6bb9d)

```text
§ 3. Exploitatie opslagplaatsen
De exploitant onderhoudt en controleert de mestopslagplaatsen regelmatig.
Bij definitieve buitengebruikstelling van een mestopslagplaats wordt die volledig leeggemaakt. Daarbij worden de nodige maatregelen getroffen voor explosiebeveiliging en om van bodem-, oppervlakte- en grondwaterverontreiniging te voorkomen.
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (context by lk-714022ba-9dc5-4661-a985-9bb81256b59b)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-714022ba-9dc5-4661-a985-9bb81256b59b)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-714022ba-9dc5-4661-a985-9bb81256b59b)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-87c546f5f657a7bfbdd5f52d (context by lk-714022ba-9dc5-4661-a985-9bb81256b59b)

```text
16.9. | aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
3° | van meer dan 10.000 m³ | 1 | | A | M2
b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
1° | tot en met 1000 m3 | 3
2° | van meer dan 1000 m3 tot en met 10.000 m3 | 2
3° | van meer dan 10.000 m3 | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
1° koolstofdioxidestromen afvangen | 1 | N | A | M2
2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
```

### flemish-vlarem-ii-1995 p-0bf3607738fe4984153fafef (cited by lk-714022ba-9dc5-4661-a985-9bb81256b59b)

```text
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | 3
2° | meer dan 3000 liter tot en met 30.000 liter | 2 | T
3° | meer dan 30.000 liter | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
1° | 300 liter tot en met 1000 liter | 3
2° | meer dan 1000 liter tot en met 10.000 liter | 2 | T
3° | meer dan 10.000 liter | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
1° | tot en met 3000 liter | 3
2° | van meer dan 3000 liter tot en met 10.000 liter | 2 | T
3° | van meer dan 10.000 liter | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-22135b35a1b520c65918ddbf (context by lk-714022ba-9dc5-4661-a985-9bb81256b59b)

```text
1° | meer dan1 kg tot en met 100 kg | 3
2° | meer dan 100 kg tot en met 1 ton | 2 | | | | A
3° | meer dan 1 ton | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
1° | a) | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| b) | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | 3
2° | meer dan 20 ton tot en met 500 ton | 2 | | | | A*
3° | meer dan 500 ton | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 10 ton | 3
2° | meer dan 10 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
1° | | 50 kg tot en met 2 ton | 3
2° | a) | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
| c) | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
3° | a) | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-f4b225703cc9aa0a4195246c (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
ART. 4.1.10.1. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-1995 p-307d0f253ad09d6c18eb8e82 (cited by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
ART. 4.2.8.3.1. (vanaf 2014-10-04)
De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan volgende algemene bepalingen beantwoorden :
1° het lozen van geruimd septisch materiaal in de openbare riolering of in de collectoren is verboden.
2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.
```

### flemish-vlarem-ii-1995 p-e8a8efde66e8b64ed8fea2b2 (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
ART. 4.4.1.1. (vanaf 2014-10-04)
...
```

### flemish-vlarema-2012 p-98fb1e50655a7731af0e6681 (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
Straat- en veegvuil, afval van straatvuilnisbakjes in beheer door een gemeente of intergemeentelijk samenwerkingsverband en afval van het opruimen van sluikstorten worden gelijkgesteld aan huishoudelijke afvalstoffen.
```

### flemish-vlarema-2012 p-a383daa339fd38230e5c47cf (cited by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
Overeenkomstig artikel 22 van het Materialendecreet worden de volgende afvalstoffen als bijzondere afvalstoffen aangewezen :
1° drukwerkafval;
2° afgedankte voertuigen;
3° afvalbanden;
4° afgedankte elektrische en elektronische apparatuur;
5° afgedankte batterijen en accu's;
6° andere afvalolie dan de olie, vermeld in 16°, g);
7° oude en vervallen geneesmiddelen;
8° gebruikte dierlijke en plantaardige vetten en oliën;
9° gebruikte wegwerpluiers;
10° fvallandbouwfolies;
11° zwerfvuil;
12° afval van schepen van de zee- en binnenvaart;
13° gebruikte injectienaalden;
14° afgedankte fotovoltaïsche zonnepanelen;
15° bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, voor bouwkundig bodemgebruik of in een vormvast product in het kader van titel III, hoofdstuk XIII, van het VLAREBO;
16° de volgende afvalstoffen die ontstaan bij het onderhouden, herstellen of slopen van motorvoertuigen, motorvaartuigen, motorvliegtuigen en hun toebehoren :
a) stof dat vrije asbestvezels bevat;
b) remschoenen, remschijven, remplaten, remblokken en koppelingsplaten die asbest bevatten;
c) afgedankte batterijen en accu's;
```

### flemish-vlarema-2012 p-5a89774aaa345979d3f1d4cb (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
d) vervuilde of onbruikbare solventen;
e) destillatieresidu's van solventrecuperatie, resten van verf, lak en vernis, slib van spuitcabines;
f) synthetische remvloeistof;
g) afvalolie;
h) vervuilde of onbruikbare brandstoffen;
i) koelvloeistoffen;
j) koelmiddelen die ozonafbrekende stoffen of gefluoreerde broeikasgassen bevatten;
k) vervuilde filters van spuitcabines, spuitbussen, verpakkingen die gevaarlijke stoffen, met uitzondering van olie, hebben bevat of die door die stoffen werden verontreinigd en niet meer gebruikt worden;
l) oliehoudende stoffen, zoals oliefilters, brandstoffilters, gebruikt absorptiemateriaal, afvalstoffen uit de olie-waterafscheider, oliehoudende schokdempers, verpakkingen die olie hebben bevat of die door olie werden verontreinigd en niet meer gebruikt worden;
m) katalysatoren;
n) patronen van airbags, die chemicaliën bevatten;
17° klein gevaarlijk afval;
18° papier- en kartonafval;
19° asbesthoudend afval;
20° pvc-afval;
21° afgedankte apparatuur en recipiënten die ozonafbrekende stoffen of gefluoreerde broeikasgassen bevatten;
22° gebruikte pcb's;
23° medisch afval;
24. bouw- en sloopafval;
25° dierlijke bijproducten die voldoen aan de definitie van afvalstof;
```

### flemish-vlarema-2012 p-3dcd4af29147fd4b1b79e701 (cited by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
26° afvalstoffen van de titaandioxide-industrie;
27° landbouwafvalstoffen;
28° mijnbouwafvalstoffen;
29° slib dat afkomstig is van de drinkwaterproductie, de reiniging van riolen, septische putten en vetvangers, en van waterzuiveringsinstallaties;
30° afgedankte matrassen;
31° met fipronil verontreinigde pluimveemest: de mest, afkomstig van een pluimveebedrijf in het Vlaamse Gewest dat naar aanleiding van de fipronilcrisis geblokkeerd is, die op basis van een analyserapport van een laboratorium dat de Vlaamse overheid daarvoor erkend heeft, een totaal gehalte aan fipronil van meer dan 0,01 mg per kg verse stof bevat.
```

### flemish-vlarema-2012 p-4accab79f9006ea2d638f861 (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
Onder handelingen voor de nuttige toepassing van afvalstoffen als vermeld in artikel 3, 23°, van het Materialendecreet, worden de volgende handelingen verstaan :
EU-code
handelingen
R1
hoofdgebruik als brandstof of als ander middel voor energieopwekking (*)
R2
terugwinning/regeneratie van oplosmiddelen
R3
recyclage/terugwinning van organische stoffen die niet als oplosmiddel worden gebruikt (met inbegrip van compostering en andere biologische omzettingsprocessen) (**)
R4
recyclage/terugwinning van metalen en metaalverbindingen (******)
R5
recyclage/terugwinning van andere anorganische materialen (***)
R6
regeneratie van zuren of basen
R7
terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan
R8
terugwinning van bestanddelen uit katalysatoren
R9
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (context by lk-77ed87eb-b8d3-45a0-8154-7973da98b7fd)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-1995 p-febb129f11bede889110a7f2 (context by lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7)

```text
c) | in een agrarisch gebied :
1° met plaatsen voor 50 tot en met 400 gespeende dieren | 2
2° met plaatsen voor meer dan 400 gespeende dieren | 1 | | N
9.7. | Kleine zoogdieren Inrichtingen waarin konijnen, knaagdieren, katten, en dergelijke, andere dan deze ingedeeld in rubriek 9.1, 9.8 en 9.9, gefokt of gehouden worden: met inbegrip van: - de installatie(s) voor de bewerking of verwerking van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de installatie(s) voor de compostering van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest met groenafval afkomstig van de eigen inrichting en de bij de inrichting horende gronden.
a) | in een gebied ander dan woongebieden met landelijk karakter en agrarische gebieden:
1° | met plaatsen voor 20 tot en met 50 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 50 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | met plaatsen voor 20 tot en met 100 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 100 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
c) | in een agrarisch gebied:
1° | met plaatsen voor 20 tot en met 150 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 150 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
9.8. | Inrichtingen waarin pelsdieren worden gehouden, andere dan deze vermeld in rubriek 9.1 en 9.7 (vossen, marterachtigen, beverachtigen, chinchilla's en dergelijke): met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | 20 tot en met 300 dieren | 3
b) | meer dan 300 tot en met 5.000 dieren | 2 | | N
c) | meer dan 5000 dieren | 1 | | N
```

### flemish-vlarem-ii-1995 p-d5c6d60db8ebe82314cea22c (cited by lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7)

```text
9.9. | honden: inrichtingen waarin honden worden gehouden, inrichtingen voor het africhten van honden, hondenkennels en dergelijke:
1° | 5 tot en met 10 volwassen dieren | 3
2° | meer dan 10 volwassen dieren | 2 | | N
Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)
10. | Dranken
10.1. | mouterijen, bierbrouwerijen, alsook inrichtingen voor het bereiden van spuitwaters, frisdranken, alcoholische dranken of likeuren, cider, vruchtenwijn, schuimwijn, enzovoort, alsook drankconditioneringsbedrijven en bottelarijen, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.2. | spiritus- en gistfabrieken, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1 000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.3. | [...]
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-329b06dbff83aec5966ce0bf (cited by lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7)

```text
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
12. | Elektriciteit
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
| b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
3° | meer dan 10.000 kVA | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | 3 | | | | O
b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3 | | | | O
2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | 2 | T | | | A
| b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | T | | | A
| 3° | meer dan 10.000 kW | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
1° | ...
2° | meer dan 1000 kVA | 2 | T
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-831591eb-6f3d-4ff7-a21b-da9c95de48c7)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-1995 p-e10a6638b9145b4ea0bf1c5c (context by lk-884aad15-ff50-404b-8458-feae6782ebc2)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | B
41.5. | opslagplaats voor textiel en voor textielwaren met een capaciteit van meer dan 10 ton | 3
41.6. | inrichtingen voor het vervaardigen van tapijten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
41.7. | inrichtingen voor het aanbrengen van een kunststofonderlaag bij tapijten, met uitzondering van de precoat voor de poolverankering en de secundaire backing van textiel | 1 | M | B | M2 | O
41.8. | inrichtingen voor het roten van vlas, hennep en dergelijke vezelstoffen | 2
41.9. | productie van viscose (cellulosenatriumxanthogenaat) voor vezels, filamentgaren, film, sponsen, kunstdarmen, enzovoort, alsook installaties voor het produceren en bewerken van celstof met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting [RP1] volledig is gelegen in een industriegebied | 3 | | | | A
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | A
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | B
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | B
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | A | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | A | M2 | B
41.10. | de voorbehandeling (zoals wassen, bleken, merceriseren) of het verven of afwerken van textielvezels of textiel met een verwerkingscapaciteit van meer dan 10 ton per dag opmerking: Er kan overlapping zijn met andere rubrieken van hoofdrubriek 41. | 1 | M,X | A | M2 | B,S
41.11. | [...]
42. | Transportmiddelenfabrieken
```

### flemish-vlarem-ii-1995 p-865393b7d344774e52d9f749 (cited by lk-884aad15-ff50-404b-8458-feae6782ebc2)

```text
42.1. | automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals personenwagens, autobussen, tractoren, opleggers) | 1 | M | B | M2 | A
42.2. | Scheepswerven
42.2.1. | Scheepswerven | 1 | M | B | M2 | A
42.2.2. | inrichtingen voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer opmerking: Er kan een overlapping zijn met subrubriek 42.2.1. | 1 | M | A | M1 | A
42.3. | inrichtingen voor de bouw en reparatie van luchtvaartuigen | 1 | | B | | A
42.4. | inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
42.5. | Spoorwegmaterieelfabrieken | 1 | | B | M2 | A
43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43.
43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:
1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3
b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3
c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2
b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2
3° | meer dan 5000 kW | 1 | M | B | M2 | A
43.2. | […]
```

### flemish-vlarem-ii-1995 p-e1fe4bcb45eb84aa382d5bc3 (context by lk-884aad15-ff50-404b-8458-feae6782ebc2)

```text
43.3. | het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1 en 43.4.
1° | meer dan 20 MW tot 50 MW | 1 | M,E | B | M2 | A
2° | 50 MW of meer | 1 | M,E,X | B | M1 | A,S
43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A
44. | Vetten, wassen, oliën, paraffine, glycerine, stearine, harsen en andere niet voor voeding bestemde soortgelijke producten (zie ook rubriek 2.1.1)
44.1. | vetsmelterijen met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | M | B | M2 | A
44.2. | andere inrichtingen voor het vervaardigen of behandelen van plantaardige of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen dan de inrichtingen, vermeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
44.3. | opslagplaatsen voor vetten, wassen, oliën of andere niet-eetbare vetstoffen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T
45. | Voedings- en genotmiddelenindustrie (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1. | De exploitatie van slachthuizen:
a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
```

### flemish-vlarem-ii-1995 p-798f11a8784aabc0e5ac34fc (context by lk-884aad15-ff50-404b-8458-feae6782ebc2)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (cited by lk-884aad15-ff50-404b-8458-feae6782ebc2)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-884aad15-ff50-404b-8458-feae6782ebc2)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (cited by lk-884aad15-ff50-404b-8458-feae6782ebc2, lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-884aad15-ff50-404b-8458-feae6782ebc2, lk-a055e6b9-683b-4583-9f2b-67a887388519)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c80de41d10af3293dd2dcbae (cited by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
ART. 5.6.1.1.12. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-4aeaca627ce4744b4b4277bc (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
ART. 5.6.1.1.13. (vanaf 2015-06-01)
Met behoud van de toepassing van dit hoofdstuk, gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-8ce55791-65c4-4ce2-883a-cf9347aef064)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-05035ba20d5f3d780bacf3c3 (context by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
ART 5.63.5.1. (vanaf 2019-04-01)
De bagger- of ruimingsspecie mag niet worden opgeslagen buiten de behandelings- of opslagruimte die daarvoor bestemd is. De hoeveelheid bagger- en ruimingsspecie die in de inrichting opgeslagen is, mag niet meer bedragen dan toegestaan is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. Als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geen hoeveelheden zijn vermeld, gelden de hoeveelheden, vermeld in de aanvraag.
```

### flemish-vlarem-ii-1995 p-e1004deaeefa816ccda1115d (cited by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
ART 5.63.5.2. (vanaf 2019-04-01)
Het is verboden partijen bagger- of ruimingsspecie te mengen om de verontreiniging te verdunnen.
```

### flemish-vlarem-ii-1995 p-c769a6de78f6bb3fcec50797 (context by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
ART 5.63.5.3. (vanaf 2019-04-01)
Tenzij het anders bepaald is in de omgevingsvergunning voor de ingedeelde inrichting of activiteit, wordt de bagger- of ruimingsspecie gelost, opgeslagen en ontwaterd op een vloeistofdichte vloer of ondergrond met een lekdicht afwateringssysteem, waarbij het ontwateringswater en het hemelwater wordt opgevangen.
Bij gebruik van aan- en afvoerdarmen wordt gebruikgemaakt van vloeistofdichte snelkoppelingen.
Het afvalwater wordt zo nodig op een aangepaste wijze behandeld om, waar dat mogelijk is, opnieuw te worden benut of om, in het andere geval, te worden geloosd. Iedere rechtstreekse verbinding tussen een plaats waar nog te behandelen afvalwater wordt opgevangen, en een oppervlaktewater of een riool is verboden.
```

### flemish-vlarem-ii-1995 p-b3b0d39011865907aed60ac5 (context by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
ART. 5.61.4. (vanaf 2019-04-01)
Het mengen van partijen uitgegraven bodem met het oog op verdunnen van verontreiniging is verboden.
```

### flemish-vlarem-ii-1995 p-1f2955f6e9808199007d67f4 (cited by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
ART 5.63.1.1. (vanaf 2019-04-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c60aaf3b2fd71ce3a2b100e8 (context by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
ART 5.63.2.1. (vanaf 2019-04-01)
De aanvoer, de aanvaarding, de opslag, de verwerking en de afvoer van bagger- of ruimingsspecie zijn alleen toegelaten met toezicht van de exploitant of zijn bevoegde afgevaardigde. De exploitant deelt de naam van de bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (cited by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-b1bbb00b1d1c3d048d63f800 (context by lk-8e3a4117-1aab-44d1-a20f-28f3ee5fd9fa)

```text
g) | primers | WG | 50 | 30
g) | primers | SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
h) | hechtprimers | SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
i) | performante eencomponentscoatings | SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
k) | meerkleurige coatings | SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
l) | coatings met decoratief effect | SG | 500 | 200
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
a) | voorbehandeling en reiniging | oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
c) | primers | washprimers | 780
```

### flemish-vlarem-ii-1995 p-f9a8256f1287253ae89bd351 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
afmetingen zwevende stoffen mm | 10,0
zwevende stoffen | 300,0
petroleumether extraheerbare stoffen | 500,0
totaal koper | 0,15 met een gemiddelde van 0,075 (**)
totaal nikkel | 0,09 met een gemiddelde van 0,060 (**)
totaal lood | 0,1 met een gemiddelde van 0,075 (**)
totaal zink | 1,4 met een gemiddelde van 0,8 (**)
barium | 0,210 met een gemiddelde van 0,105 (**)
boor | 3,5 met een gemiddelde van 2,1 (**)
fenantreen | 0,002 met een gemiddelde van 0,0008 (**)
fluoranteen | 0,002 met een gemiddelde van 0,0008 (**)
benzo(a)antraceen | 0,0006 met een gemiddelde van 0,0003 (**)
som benzo(b+k)fluoranteen | 0,0024 met een gemiddelde van 0,0004 (**)
benzo(a)pyreen | 0,0005 met een gemiddelde van 0,00025 (**)
som benzo(ghi)peryleen + ideno (1,2,3-c,d)pyreen | 0,0024 met een gemiddelde van 0,0003 (**)
acenafteen | 0,0006 met een gemiddelde van 0,0003 (**)
antraceen | 0,0005 met een gemiddelde van 0,0002 (**)
pyreen | 0,002 met een gemiddelde van 0,0006 (**)
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben de voorwaarden voorrang op de bijzondere voorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de op die datum lopende vergunning verder gelden. Dat is conform artikel 5.4.7 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
(**) Het gemiddelde betreft het voortschrijdende rekenkundige jaargemiddelde per lozingspunt van minimaal een maandelijkse debietsproportionele 24 uurmonstername en analyse, uitgevoerd conform subafdeling 4.2.5.3 (twaalf keer per jaar volgens programma: 1° lozingsdag van de maand).
```

### flemish-vlarem-ii-1995 p-31a9b1f7cc90ed2b6bcf7077 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
BIJLAGE 2.5.2. (vanaf 2024-01-01)
Bijlage 2.5.2 Milieukwaliteitsnormen voor stofneerslag
parameter | eenheid | richtwaarde | grenswaarde
neergeslagen niet-gevaarlijk stof | mg/m2/dag | 350 | 650
als maandgemiddelde
lood | μg Pb/m2/dag | 175 | 2100
als jaargemiddelde
cadmium | μg Cd/m2/dag | 18 | -
als jaargemiddelde
thallium | μg Tl/m2/dag | 10 | -
als jaargemiddelde
Als staalname en analysemethode voor de bepaling van de neergeslagen niet gevaarlijke stof geldt de methode beschreven in de norm NBN T94-101:1976 (Nilu- kruik).
Als staalname en analysemethode voor de bepaling van lood en cadmium geldt de methode beschreven in de norm EN15841:2009.
Voor thallium zijn er geen specifieke Europese of Vlaamse normen die de staalname en analysemethode beschrijven.
In bijlage 2.5.2.a. is een standaardmethode bepaald voor de uitbouw van een immissiemeetraster inzake stofuitval.
Elke andere meetmethode volgens een code van goede praktijk die evenwaardig is, is evenwel toegelaten. De vermelde richt- en grenswaarden worden in voorkomend geval omgerekend voor de toepassing van de aangewende meet- en analysemethode.
BIJLAGE 2.5.2.a) (vanaf 2024-01-01)
Bijlage 2.5.2.a. bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.2.a. Uitbouw van een meetnet ter bepaling van stofuitval
```

### flemish-vlarem-ii-1995 p-290828fc9f7061f4ff54a415 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 1. Oriënterend onderzoek
Er worden vier kruiken geplaatst in de richting die onder invloed is van de meest voorkomende windrichtingen en in de richting van de mogelijke risicozones.
De kruiken worden geplaatst op een afstand van respectievelijk 100 m, 250 m, 500 m en 1.000 m van de grens van het bedrijf.
Als plaatselijke omstandigheden het vereisen, wordt de minimumafstand eventueel aangepast.
Voor bedrijven met een oppervlakte < 0,04 km2 (4 ha) kan geopteerd worden voor 2 kruiken, geplaatst op 250 m en 500 m van de grens van de inrichting.
De bemonsteringsduur bedraagt minimaal 1 week en maximaal 1 maand.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f5d8e3da607c1b7aa02d0740 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 1. Als milieukwaliteitsnormen voor de lucht gelden de normen, opgenomen in bijlage 2.5.1 en 2.5.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1b3baec7ac5ac4e19fad4614 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 2. Als milieukwaliteitsnormen voor stofneerslag gelden de normen, opgenomen in bijlage 2.5.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c1df3e74eae1355ec5fdc61 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fd93bcee6c371474c714f946 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 4. De in bijlage 2.5.1. en 2.5.2. vermelde grens- en richtwaarden zijn van toepassing in alle gebieden, andere dan beschermingszones.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dffde2ef1225cdc00b7a3de4 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 5. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3bb15fa879f5f8c67804c15e (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 1....
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-17cf42dd3bf93ad30592b222 (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
§ 2. In de beschermingszones gelden als grenswaarden de richtwaarden vermeld in de bijlagen 2.5.1. en 2.5.2. Voor de parameters waarvoor in deze bijlagen geen richtwaarden zijn vastgesteld gelden als grenswaarden 80 % van de grenswaarden vermeld in deze bijlagen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-74a27d9d46563458b224dda1 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
ART. 2.14.3.3. (vanaf 2014-10-04)
...
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4bf4b06b5480e65b89710d1e (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-13f7484cf3f6215e8987e104 (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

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

### flemish-vlarem-ii-1995 p-adc21ca0ac2d4ca8a4fc0c2c (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 2. Uitbouw van een uitgebreid meetnet
Omdat in Vlaanderen de som van de windrichtingen uit het ZZO, Z, ZZW, ZW en WZW voor 50% of meer van de tijd voorkomt, wordt het neerslagkruikenmeetnet uitgebouwd in de sector die beïnvloed wordt door die windrichtingen.
Als er voor bepaalde inrichtingen afwijkingen optreden ten opzichte van de voormelde sector of risicozone, wordt de oriëntatie van het meetnet eventueel op een gemotiveerde wijze aangepast.
Als er alleen puntbronnen zijn met een hoogte > 30 m, ligt het beoordelingsgebied binnen de sector die wordt begrensd door de hoofdwindrichtingen, de grenzen van de inrichting en de cirkels met een straal van 15 maal de hoogte van de bronnen en als middelpunt de bron zelf (met een maximumafstand van 1.000 m).
Binnen die cirkels worden roosters getekend met mazen van 100 m, 250 m, 500 m en maximum 1.000 m, evenwijdig aan en op dezelfde afstanden van de terreingrenzen van de inrichting. Op de snijpunten wordt een meetkruik geplaatst.
Als een zijde van het meetrooster voor meer dan 50% binnen de cirkels ligt, wordt die volledig als beoordelingsgebied beschouwd; anders vervalt die zijde van het rooster.
Als er alleen puntbronnen met een hoogte < 30 m of oppervlaktebronnen voorkomen, ligt het beoordelingsgebied binnen de sector die wordt begrensd door de hoofdwindrichtingen, de grenzen van de inrichting en een rooster met mazen van 100 m, 250 m, 500 m en maximum 1.000 m, evenwijdig aan en op dezelfde afstanden van de terreingrenzen van de inrichting. Op de snijpunten wordt een meetkruik geplaatst.
Als er zowel puntbronnen met een hoogte < 30 m, > 30 m en/of oppervlaktebronnen voorkomen, wordt het beoordelingsgebied bepaald volgens de beide criteria die hiervoor vermeld worden.
De begrenzing wordt gevormd door de maximale omlijning van het gecombineerde gebied dat ligt binnen de sector die wordt begrensd door de hoofdwindrichtingen en de grenzen van de inrichting. Daarbinnen wordt dan een rooster getekend met mazen van 100 m, 250 m, 500 m en maximum 1.000 m, evenwijdig aan en op dezelfde afstanden van de terreingrenzen van de inrichting. Op de snijpunten wordt een meetkruik geplaatst.
Als plaatselijke omstandigheden het vereisen, wordt eventueel de minimumafstand en het totale aantal meetkruiken aangepast op basis van een gemotiveerd voorstel van de exploitant. Dat kan onder meer het geval zijn door praktische problemen bij de plaatsing van kruiken, zoals bestaande bebouwing en privéterreinen.
Als meerdere bedrijven in elkaars buurt gelegen zijn, kunnen de onderscheiden beoordelingsgebieden deels overlappend zijn; in die zone hoeft maar één gemeenschappelijk meetnet te worden geïnstalleerd.
Bij overschrijding van de grenswaarde in de overlappingszone, wordt de bijdrage per bedrijf tot de gemeten waarde bepaald door bijkomend onderzoek, op kosten van de betrokken exploitanten en in overleg met de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-79763a97e0243d22d1ccc04c (cited by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 3. Beoordeling van de meetresultaten
Elke kruik wordt minimaal op maandbasis geanalyseerd. Voor elke kruik wordt jaarlijks het jaargemiddelde berekend (dit is het gewogen gemiddelde van de laatste twaalf maanden).
Het gewogen gemiddelde wordt bepaald door van iedere bemonsteringsperiode het product te nemen van de meetwaarde (in µg/(m².dag)) en het aantal dagen van de bemonsteringsperiode. Het quotiënt van de som van die producten met het totaal aantal dagen geeft de waarde van het gewogen gemiddelde (uitgedrukt als µg/(m².dag)).
De richt- en/of grenswaarden, vermeld in bijlage 2.5.2, gelden voor het rekenkundig gemiddelde van het gewogen jaargemiddelde van alle kruiken volgens de VLAREM II-meetstrategie, vermeld in art. 1 en art. 2, binnen het beoordelingsgebied.
In zoverre het afgelopen jaar als voldoende representatief beschouwd kan worden voor de bedrijfsvoering, wordt elk jaar een evaluatie gemaakt over het al dan niet behouden van het volledige meetnet, in overeenstemming met de hieronder vermelde criteria:
rekenkundig gemiddelde van de kruiken die zijn geplaatst volgens de VLAREM II-meetstrategie ≤ richtwaarde: bij dezelfde bedrijfsvoering geen metingen meer;
rekenkundig gemiddelde van de kruiken die zijn geplaatst volgens de VLAREM II-meetstrategie > richtwaarden en ≤ grenswaarde: bij dezelfde bedrijfsvoering wordt het oriënterend meetnet behouden;
rekenkundig gemiddelde van de kruiken die zijn geplaatst volgens de VLAREM II-meetstrategie > grenswaarde: bij dezelfde bedrijfsvoering wordt een uitgebreid meetnet uitgebouwd conform de bepalingen, vermeld in artikel 2.
Als meer dan één van de voormelde evaluatiecriteria voorkomen, wordt de meest uitgebreide opvolging uitgevoerd.
```

### flemish-vlarem-ii-1995 p-c7f5aa1adbf73d8e8e7bd4da (context by lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c)

```text
Art. 4. Herziening van het meetnet
Als de emissies (potentieel) gewijzigd worden door veranderingen binnen de inrichting, wordt de opbouw van het meetnet opnieuw geëvalueerd, conform de voormelde procedure.
```

### flemish-vlarem-ii-1995 p-f9ad4c0e03def92fc80a4129 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 4.1.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-e40b3557afd0d58a870c6e6c (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De exploitant moet als normaal zorgvuldig persoon steeds de beste beschikbare technieken toepassen ter bescherming van mens en milieu, en dit zowel bij de keuze van behandelingsmethodes op het niveau van de emissies, als bij de keuze van bronbeperkende maatregelen (aangepaste produktietechnieken en -methoden, grondstoffenbeheersing, energie en dergelijke meer). Bij de bepaling van de BBT moeten de criteria van bijlage 3.3 in aanmerking worden genomen. Deze verplichting geldt eveneens voor wijzigingen aan ingedeelde inrichtingen, alsook voor activiteiten die op zichzelf niet vergunnings- of meldingsplichtig zijn.
```

### flemish-vlarem-ii-1995 p-db9ae63b00a7360ee7fd3eb8 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. De naleving van de voorwaarden in dit besluit en/of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit wordt geacht overeen te stemmen met de verplichting uit § 1.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-ff39217d0905ae791997a65a (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
SG | 700 | 700
g) | primers | WG | 50 | 30
SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
SG | 500 | 200
```

### flemish-vlarem-ii-1995 p-33cbefc39387747fd40c7c27 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
washprimers | 780
d) | aflakken | alle types | 420
e) | apeciale aflakken | alle types | 840
(*) Met uitzondering van subcategorie a) moet het watergehalte van het gebruiksklare product buiten beschouwing worden gelaten.
noot C:
(niet opgenomen: grafiek)
BIJLAGE 1.1.2. (vanaf 2026-11-03)
...
BIJLAGE 3.3. (vanaf 2026-11-03)
BIJLAGE 3.3. - Criteria voor de bepaling van de beste beschikbare technieken
Bij de bepaling van de beste beschikbare technieken, vermeld in artikel 1.1.2, moeten de volgende punten speciaal in aanmerking worden genomen: 1° | de toepassing van technieken die weinig afval veroorzaken; 2° | de toepassing van minder gevaarlijke stoffen waaronder minder gebruik van zorgwekkende stoffen; 3° | de ontwikkeling, waar mogelijk, van technieken voor de terugwinning en recycling van de in het proces uitgestoten en gebruikte stoffen en van afval; 4° | vergelijkbare processen, apparaten of exploitatiemethoden die met succes op industriële schaal zijn beproefd; 5° | de vooruitgang van de techniek en de ontwikkeling, met inbegrip van digitale hulpmiddelen, van de wetenschappelijke kennis; 6° | de aard, de effecten en de omvang van de emissies in kwestie; 7° | de data van ingebruikneming van de nieuwe of bestaande installaties of inrichtingen; 8° | de tijd die nodig is om om te schakelen naar een betere beschikbare techniek; 9° | het verbruik en de aard van de grondstoffen, met inbegrip van water en hulpbronnenefficiëntie en hergebruik en decarbonisatie; 10° | de noodzaak de gevolgen van de emissies en de risico's voor het milieu, met inbegrip van de biodiversiteit, te voorkomen of tot een minimum te beperken; 11° | de noodzaak om ongevallen te voorkomen en de gevolgen daarvan voor het milieu en de menselijke gezondheid te beperken; 12° | informatie die gepubliceerd is door publiekrechtelijke internationale organisaties.
BIJLAGE 5.3.2. 4 (vanaf 2026-11-03)
4. Chloor (fabricatie van, door elektrolyse, door het kwik- of het diafragmaprocedé, met inbegrip van de voorbereiding en de zuivering van de pekel voor de fabricatie van chloor) (inrichtingen, vermeld in rubriek 7.11 van de indelingslijst): a) lozing in oppervlaktewater:
```

### flemish-vlarem-ii-1995 p-16cd58c776c10ba4dccb326a (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ondergrens pH | 6,0 | pH-eenheid
bovengrens pH | 9,0 | pH-eenheid
temperatuur | 30,0 | ° C
zwevende stoffen | 150,0 | mg/l
bezinkbare stoffen | 0,5 | ml/l
perchloorethyleenextraheerbare apolaire stoffen | 3,0 | mg/l
som van anionische, niet-ianogene en kationische oppervlakteactieve stoffen | 3,0 | mg/l
BZV | 25,0 | mg O2/l
vrije chloor | 1,0 | mg/l
AOX | 2,0 | mg Cl/l
hexachloorbenzeen (HCB):
maandgemiddelde | 1,5 | mg/l
daggemiddelde | 3,0 | mg/l
kwik
- in de pekelstroom:
- totaal kwik als daggemiddelde | 0,50 | g/ton geïnstalleerde Cl-productiecapaciteit
- in het totaal afvalwater
- bestaande bedrijven:
- maandgemiddelde | 0,05 | mg/l
- daggemiddelde | 0,20 | mg/l
```

### flemish-vlarem-ii-1995 p-ca933ea9347462e77eff681d (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 4.1.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-228c51de6098f1e0fd848cdf (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### flemish-vlarem-ii-1995 p-aedfe179f8a73d4d1123c944 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART. 1.2.2.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-fb3e4cefc34015ef418b0465 (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§1. Met behoud van de toepassing van artikel 3.3.0.3, eerste lid, 3°, kan de Vlaamse minister voor het testen van technieken in opkomst een tijdelijke afwijking toestaan van:
1° de emissiegrenswaarden die in dit besluit en in titel III van het VLAREM van 16 mei 2014 vastgesteld zijn;
2° de eisen, vermeld in artikel 3.3.0.3, eerste lid, 2°, en artikel 4.1.2.1, §1, van dit besluit;
3° artikel 1.8, 4°, 1.9, 5°, en 2.1.1, 1° en 2°, van titel III van het VLAREM van 16 mei 2014.
De afwijking wordt verleend voor een bepaalde duur van maximaal dertig maanden.
Als de bepalingen waarop de afwijking betrekking heeft, zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt de afwijking ook voor die vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995 p-baaa61046b65d93ef8cb6dfd (cited by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
§2. Onder voorbehoud van de toepassing van artikel 1.3, 1.4, 1.5 en 1.7 van titel III van het VLAREM van 16 mei 2014 wordt voor de afwijkingsaanvraag, vermeld in paragraaf 1, de procedure voor de individuele afwijkingen die door minister worden toegestaan, vermeld in afdeling 1.2.2ter, op overeenkomstige wijze toegepast.
```

### flemish-vlarem-ii-1995 p-9a6a3818e255d324f48c3f76 (context by lk-9cd28853-c75b-4549-afb9-80cfaa43d862)

```text
ART 1.2.3bis.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-539f358dd18ee0700c8eaf40 (context by lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2)

```text
1° | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
2° | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.6. | coating van wikkeldraad elke coatingactiviteit van metalen geleiders die worden gebruikt om spoelen voor transformatoren, motoren enzovoort mee te wikkelen
1° | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.7. | coating van houten oppervlakken. Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
1° | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | B
2° | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.8. | chemisch reinigen alle industriële of commerciële activiteiten waarbij VOS worden gebruikt in een installatie voor het schoonmaken van kleren, meubelstoffen en soortgelijke consumptiegoederen, met uitzondering van het handmatig verwijderen van vlekken in de textiel- en de kledingindustrie | 3 | | | | A
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
1° | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
1° | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
2° | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
1° | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
1° | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
1° | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
2° | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
```

### flemish-vlarem-ii-1995 p-0b077416676500f4ad1f5524 (cited by lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2)

```text
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
1° | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
2° | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
1° | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
1° | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
1° | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
1° | met een capaciteit van 1000 tot en met 10.000 m³ | 2 | N,O,W
2° | met een capaciteit van meer dan 10.000 m³ | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | 2 | M
2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
1° | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
2° | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
```

### flemish-vlarem-ii-1995 p-aba7d88ceab04915097f661e (context by lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2)

```text
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
1° | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | 2 | M
2° | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
1° | in gesloten aquacultuurvoorziening | 2 | M
2° | in open aquacultuurvoorziening | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | 2 | O,T
| 2° opslag en ontwatering | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
1° een droogleggingsproject via regelbare constructie van 50 ha of meer | 1 | | N
2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
SG | 400 | 100
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-a055e6b9-683b-4583-9f2b-67a887388519; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

