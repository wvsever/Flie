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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37

- inputSha256: `7939681a785259d5102851f1b4dffc4b5d59c81ef22d31d264829bed9286007f`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f789aa6de0653c5ac80b3eed (context), economic-law-code-2013/p-fe0d1054f24909ccad882550 (cited), economic-law-code-2013/p-9b50a5c8c465d66b70d22257 (cited), economic-law-code-2013/p-8eb31992a889f98707de504b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37","kind":"obligation","title":"In a transfer of an enterprise under judicial authority the transferee chooses which workers it takes over, for technical, economic and organisational reasons and without prohibited differentiation; worker representatives may not be treated differently because of their mandate, and the court checks the reasons per category of workers (Code of Economic Law art. XX.86)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"verduidelijkt een collectieve arbeidsovereenkomst die gesloten is in de Nationale Arbeidsraad en algemeen verbindend verklaard is door de Koning de nadere regels voor de overdracht van de rechten en verplichtingen van de werknemers"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"De keuze van de werknemers die zullen worden overgenomen, behoort aan de verkrijger."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"De keuze van de verkrijger moet worden bepaald door technische, economische en organisatorische redenen en moet gebeuren zonder verboden differentiatie."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"Indien de motivering niet behoorlijk is, kan de rechtbank de overdracht weigeren."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"Inzonderheid de werknemersvertegenwoordigers in de overgedragen onderneming of het overgedragen gedeelte van de onderneming mogen niet anders worden behandeld, alleen vanwege de activiteit uitgeoefend als werknemersvertegenwoordiger"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"Behoudens bewijs van het tegendeel wordt de afwezigheid van verboden differentiatie geacht bewezen te zijn"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"kan de verkrijger en de overgenomen werknemer toestaan om de individuele arbeidsovereenkomst op het ogenblik van de overdracht onder gerechtelijk gezag te wijzigen, voor zover de aangebrachte wijzigingen hoofdzakelijk verband houden met technische, economische of organisatorische redenen."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"Als de homologatie wordt verleend, kan de verkrijger tot geen andere schulden en verplichtingen worden gehouden dan die welke voorkomen in de overeenkomst waarvan de homologatie is aangevraagd."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-9b50a5c8c465d66b70d22257","quote":"(2)<W 2023-06-07/07, art. 183, 122; Inwerkingtreding : 01-09-2023>"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"controleert de rechtbank de motivering van de keuze van de verkrijger met betrekking tot de verschillende categorie"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-fe0d1054f24909ccad882550","quote":"het lot van de schulden jegens de overgenomen werknemers."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-9b50a5c8c465d66b70d22257","quote":"(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>"}],"actor":{"text":"Transferee (acquirer) of all or part of an enterprise transferred under judicial authority, and the court authorising the transfer.","evidenceIds":["e2","e4"]},"action":{"text":"The transferee chooses the workers it takes over on technical, economic and organisational grounds and without prohibited differentiation; worker representatives may not be treated differently solely because of their mandate; the court checks the transferee's reasons per category of workers and may refuse the transfer if they are not properly reasoned.","evidenceIds":["e2","e3","e10","e4","e5"]},"conditions":[{"text":"Absence of prohibited differentiation is presumed, unless proven otherwise, where the pre-transfer ratio between the workers of the transferred part and their representatives is maintained after the transfer.","evidenceIds":["e6"]},{"text":"The detailed rules on informing workers, maintaining their rights, the choice of workers, the planned-transfer agreement and the fate of debts towards transferred workers are set by a generally binding collective agreement of the National Labour Council.","evidenceIds":["e1","e11"]},{"text":"That collective agreement may allow the transferee and a transferred worker to amend the individual employment contract at the time of transfer, insofar as the changes are mainly linked to technical, economic or organisational reasons.","evidenceIds":["e7"]}],"exceptions":[{"text":"If the labour court homologates the planned-transfer agreement, the transferee is bound only by the debts and obligations stated in that agreement.","evidenceIds":["e8"]}],"timing":[{"text":"The two sentences on the court's check of the transferee's reasons carry amendment note 2: law of 7 June 2023, in force on 1 September 2023. The archived text does not show the wording before that law.","evidenceIds":["e10","e4","e9"]}],"limitations":["Research package rq-6664c2d020b14c8592164929415b3489 (art. XX.86).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The National Labour Council collective agreement referred to is understood to be CAO no. 102, which is archived as nar-cao-102-insolvency-transfer but was not read for this proposition; its information duties and the rules on maintained rights are therefore not covered here. The authorisation article XX.89 was not read.","For Flie, this concerns the employment history and contract data of workers taken over from an enterprise in insolvency; no feature is proposed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e9","e12"],"note":"Start of the sentences on the court's check of the transferee's reasons in Art. XX.86, § 3, of the Code of Economic Law, the latest start among the parts this record states. The other quoted parts of Art. XX.86 apply since 1 May 2018. The transitional rules of the Act of 7 June 2023 for procedures opened earlier are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7

- inputSha256: `05692f0ac2f70342b847a9e8773c80d638684ac9a1f0ff18dce1a272391bb7ef`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4d23906ceec946edee0900ec (cited), employment-contracts-act-1978/p-b1bb079d828144efa40a1912 (cited), employment-contracts-act-1978/p-b501366fff4b81727ff0aaee (context), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (context), employment-contracts-act-1978/p-69fcc97c862d58a29ee90970 (context), employment-contracts-act-1978/p-e03c260d8c67bd2376e3bd1e (cited), employment-contracts-act-1978/p-c14a7f48a2970b475137b222 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7","kind":"financial","title":"Short-contract white-collar employee: seven days' wage after a work accident, commuting accident or occupational disease","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-b1bb079d828144efa40a1912","quote":"De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-b1bb079d828144efa40a1912","quote":"De bepalingen van artikel 54, � 2, eerste en tweede lid, gelden voor dat loon."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-b1bb079d828144efa40a1912","quote":"De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-4d23906ceec946edee0900ec","quote":"(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-e03c260d8c67bd2376e3bd1e","quote":"(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"Employer of a white-collar employee referred to in article 71.","evidenceIds":["e1"]},"action":{"text":"Pays the wage for seven days from the first day of incapacity caused by an occupational disease, work accident or commuting accident; art. 54 § 2 (insurer pays daily allowances to the employer) applies.","evidenceIds":["e1","e2"]},"timing":[{"text":"Seven days from the first day; the interrupted working day paid under art. 27 counts as the first day.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 72. Article 71 (which employees it covers) was not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Second-reader check 2026-12-08: added supporting quote(s) from the cited archived passage for claim details that were stated but not quoted (interrupted working day counts as the first day). No claim text changed. Article 71 is archived in passage p-4d23906ceec946edee0900ec: it covers employees hired for a fixed term or defined job of less than three months.","Review 2026-12-10 (Fable, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns pay kept after a work accident, which is part of the employment and payroll scope of that entry, as for the other propositions on this Act. No claim or quote changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e4","e5"],"note":"Safe date for art. 72 of the Employment Contracts Act read with the articles it refers to: the latest marker on art. 54, § 2, which art. 72 applies, is 1 January 2017 (the name Fedris). The rule itself is older: Justel shows only the Act of 17 July 1985, without a start date, on art. 72, and 1 January 2014 for the words on who falls under art. 71. The 2021 and 2022 changes of art. 71 do not touch that group. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa

- inputSha256: `124d4b18889973914c31d27fc76f29c3cd6f4b9179d90883ab7e6822f342920a`
- dependencyDigests: `{}`
- passages: fedris-accident-form-standard/p-6361546c1807e4fb663aeb8a (context), fedris-accident-form-standard/p-3bbd13bb0220beaab140edbf (cited), fedris-accident-form-standard/p-7a76581d18e06d4ec93d048d (context), fedris-accident-form-a4/p-ee163daed485615bc578b690 (context), fedris-accident-form-a4/p-69233c84a72ee40540117c28 (cited), fedris-accident-form-a4/p-f240d7fa88346e44b6d283af (context), fedris-accident-form-standard/p-1aab744dd6cd721fc27fc925 (cited), fedris-accident-form-standard/p-27d107be8281dbb3f80130e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa","kind":"reference","title":"Fedris declaration form: the employment and wage part asks for the social-insurance worker code or category, joint committee, full-time or part-time contract, days per week, average weekly hours of the victim and of the reference person, pay method and basic pay, end-of-year bonus, other benefits, function change, hours lost on the accident day and the wage lost for them, and the name of the prevention adviser (form, not law)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"49 Werknemerscode van de sociale verzekering:"},{"id":"e2","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"51 Paritair (sub)comité - Benaming:"},{"id":"e3","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"52 Aard van de arbeidsovereenkomst:"},{"id":"e4","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"53 Aantal dagen per week van het arbeidsstelstel:"},{"id":"e5","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"54 Gemiddeld aantal uren per week van de getroffene:"},{"id":"e6","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"55 Gemiddeld aantal uren per week van de maatpersoon:"},{"id":"e7","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"57 Bezoldigingswijze:"},{"id":"e8","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"58 Basisbedrag van de bezoldiging:"},{"id":"e9","sourceId":"fedris-accident-form-a4","passageId":"p-69233c84a72ee40540117c28","quote":"59 Eindejaarspremie?"},{"id":"e10","sourceId":"fedris-accident-form-a4","passageId":"p-69233c84a72ee40540117c28","quote":"60 Andere voordelen niet geviseerd in een andere rubriek:"},{"id":"e11","sourceId":"fedris-accident-form-a4","passageId":"p-69233c84a72ee40540117c28","quote":"61 Is de getroffene van functie veranderd tijdens het jaar dat voorafgaat aan het"},{"id":"e12","sourceId":"fedris-accident-form-a4","passageId":"p-69233c84a72ee40540117c28","quote":"62 Aantal verloren arbeidsuren op de dag van het ongeval:"},{"id":"e13","sourceId":"fedris-accident-form-a4","passageId":"p-69233c84a72ee40540117c28","quote":"Loonverlies voor de verloren arbeidsuren:"},{"id":"e14","sourceId":"fedris-accident-form-a4","passageId":"p-69233c84a72ee40540117c28","quote":"Naam van de preventieadviseur:"},{"id":"e15","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"39 Werden medische zorgen verstrekt bij de werkgever?"},{"id":"e16","sourceId":"fedris-accident-form-standard","passageId":"p-3bbd13bb0220beaab140edbf","quote":"56 Is de getroffene een gepensioneerde die een beroepsactiviteit blijft uitoefenen?"},{"id":"e17","sourceId":"fedris-accident-form-standard","passageId":"p-1aab744dd6cd721fc27fc925","quote":"AANGIFTE VAN ARBEIDSONGEVAL vanaf 1/7/2022"}],"actor":{"text":"Employer completing the accident declaration form.","evidenceIds":["e1","e14"]},"action":{"text":"Provides the victim's social-insurance worker code (or category), joint (sub)committee, type of contract, days per week of the work scheme, average weekly hours of the victim and of the reference person, whether the victim is a working pensioner, pay method and basic pay, end-of-year bonus, other benefits, any function change in the preceding year, hours lost on the day of the accident and the wage lost for them, whether care was given at the employer, and the name of the prevention adviser.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"limitations":["Form, not law: Fedris accident-at-work declaration form for the private sector (fedris-accident-form-standard and fedris-accident-form-a4). The form model is set by the management committee for accidents at work under art. 62 of the Accidents at Work Act and art. 3 of the royal decree of 12 March 2003; field numbering and content may change with a new model. The PDF text extraction interleaves the form's columns, so the archived text does not show field layout or code lists.","Field 50 routes non-NSSO apprentices and trainees past the wage fields; the routing and the full wage definitions were read only in the interleaved extract and were not verified against the PDF layout.","Relevance for Flie: the hours lost on the accident day and the working-time scheme can be drafted from time records, but the wage fields belong to payroll and the social secretariat; this proposition does not establish who must complete which field.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e17"],"note":"Start printed on the Fedris standard form (\"vanaf 1/7/2022\"). This is the start of the form model, not of a rule of law. The archived A4 version, from which some fields are quoted, carries no date; the standard form has the same fields 59 to 62 and the name of the prevention adviser. The same questions may have been on an earlier model."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date on the archived form; a newer form model was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef

- inputSha256: `3078976bc979ffd6e54b1761279f15f524ad386344d6b85effc22389a042c1c1`
- dependencyDigests: `{}`
- passages: fod-withholding-summary/p-39168b501d50d68e112c51c8 (context), fod-withholding-summary/p-59fec9d82d85eaa7892ee225 (cited), fod-withholding-summary/p-b369cdfc92fec052536787f2 (cited), fod-withholding-summary/p-e68feaa3cde47573efd4cb06 (context), income-tax-code-art-393/p-5f13b20ad18091899bc5c935 (cited), income-tax-code-art-393/p-b55a2e2c2d639a2d1ab69421 (context), income-tax-code-art-393/p-356c3025394cc8e9456234bb (cited), recovery-code-art-54/p-1f5aee173bfe0139abf7b3ce (context), recovery-code-art-54/p-aa3280b3d544dc879473d44f (cited), recovery-code-art-54/p-8b1b19126d574efa3707e54d (cited), recovery-code-art-54/p-5998899fe58a59894274c8f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef","kind":"financial","title":"Tax withholding non-compliance: administrative fine equal to double the amount that should have been withheld, and joint liability for the co-contractor's tax debts","actor":{"text":"Principals, contractors and subcontractors who fail to comply with the tax withholding obligation.","evidenceIds":["e1"]},"action":{"text":"Risk an administrative fine equal to twice the amount that should have been withheld and paid, and being held jointly liable (to a certain extent) for the co-contractor's tax and non-tax debts.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"Fine = 2 x the amount that should have been withheld and paid.","evidenceIds":["e1"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financiën web page: administrative guidance, not law. The underlying law is arts. 53 to 55 of the Recovery Code (WMGI) of 13 April 2019, art. 393 of the Income Tax Code 1992 and the royal decree of 27 December 2007; read those texts, archived as recovery-code-art-53 to recovery-code-art-55, income-tax-code-art-393 (version 'inkomsten 2027') and royal-decree-2007-12-27.","Cross-check 2026-12-08: income-tax-code-art-393 § 2 (p-356c3025394cc8e9456234bb, version 'inkomsten 2027') doubles the amount due where the art. 55 WMGI payments were not made and assesses it as an administrative fine on the offender, consistent with the page; recovery-code-art-54 § 4 and § 7 (p-f0ba965b5ddf336a82b0af03, p-2972ee5f2782dd611601d0cd) cap joint liability at 35 percent of the price excluding VAT and exclude it where social joint liability was already applied. Current force not certified.","Note (relabelled from 'Contradiction:' after the Fable review of 2026-12-08: this corrects an earlier note of this proposition and is not a conflict between sources): the first-pass note placed the reduced fine for first to third breaches in the royal decree of 20 December 2019. In the archive it is art. 210 of the royal decree executing the Income Tax Code 1992 (income-tax-decree-art-210, p-5517aa0011f42106a332a01e, in force 01.01.2020 under arts. 38 and 44 of the royal decree of 09.12.2019), which reduces the art. 393 fine to one eighth, one quarter or one half for a first, second or third breach if the contractor had no debts when the contract was concluded and either has none left or the payment was made on the administration's request. royal-decree-2019-12-20 contains no such reduction (its art. 11 is the separate recovery-code fine scale). The earlier version of art. 210 (for art. 404 WIB 92) is in royal-decree-2007-12-27 art. 27 (p-efce68638d8b2517ee5cf7e4, p-ffbb68dc8202299e1a1a0c14)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"fod-withholding-summary","passageId":"p-59fec9d82d85eaa7892ee225","quote":"een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,"},{"id":"e2","sourceId":"fod-withholding-summary","passageId":"p-59fec9d82d85eaa7892ee225","quote":"hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6."},{"id":"e3","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud."},{"id":"e4","sourceId":"fod-withholding-summary","passageId":"p-b369cdfc92fec052536787f2","quote":"6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud."},{"id":"e5","sourceId":"income-tax-code-art-393","passageId":"p-5f13b20ad18091899bc5c935","quote":"Art. 393 treedt in werking op 01.01.2020"},{"id":"e6","sourceId":"income-tax-code-art-393","passageId":"p-356c3025394cc8e9456234bb","quote":"wordt het verschuldigde bedrag verdubbeld"},{"id":"e7","sourceId":"recovery-code-art-54","passageId":"p-aa3280b3d544dc879473d44f","quote":"Art. 54 treedt in werking op 01.01.2020"},{"id":"e8","sourceId":"recovery-code-art-54","passageId":"p-8b1b19126d574efa3707e54d","quote":"Inwerkingtreding: 09.03.2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-09","evidenceIds":["e5","e6","e7","e8"],"note":"The page is guidance and has no start of its own; the date comes from the articles it cites. Art. 393 of the Income Tax Code 1992 (double amount as a fine) and art. 54 of the Recovery Code (joint liability) both start on 1 January 2020. Art. 54 was last changed on 9 March 2026; that change only replaced the references to the Civil Code in § 3, so the rule in this record very probably applied in the same way from 1 January 2020. The later date is used to be safe. Earlier cases fall under the old arts. 402 and 404 of the Income Tax Code 1992."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42394860-7661-4908-887c-4eab4d988112

- inputSha256: `73e2d2e433fd8745c550d23508628780ae064861baddc676d1d65df38cf4665e`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-99aa273b1a89e44f0c314ec5 (context), fps-employment-posting-sheet-pc124-en/p-a22e291fe102061e9a39a9ff (cited), fps-employment-posting-sheet-pc124-en/p-73b71d22e5786f312ac47f5b (context), fps-employment-posting-sheet-pc124-en/p-08b772c65195b9ece2fdfcf2 (context), fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (cited), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (context), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (cited), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42394860-7661-4908-887c-4eab4d988112","kind":"reference","title":"PC 124 travel: distance is the actual kilometres travelled, by a method agreed at company level; train distance from the SNCB map; Google Maps route planner by default or in a dispute","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a22e291fe102061e9a39a9ff","quote":"Art. 3. The amount of the employer's contributions is calculated on the basis of the actual number of"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a22e291fe102061e9a39a9ff","quote":"kilometres travelled. The method and procedures for calculating the actual distance travelled shall be"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a22e291fe102061e9a39a9ff","quote":"In the case of train journeys, the distance actually travelled will always be equal to the number of"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a22e291fe102061e9a39a9ff","quote":"If the method of calculation is not fixed at company level or in the event of a dispute, the number of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-a22e291fe102061e9a39a9ff","quote":"which is available on the Internet (https://www.google.be/maps). When using this route planner, the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-13aec82843a65aa2736c1e24","quote":"Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period."},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"toepassing van de routeplanner Google Maps"}],"actor":{"text":"Employer computing PC 124 travel contributions.","evidenceIds":["e1"]},"action":{"text":"Must base the contributions on the actual number of kilometres travelled, using a calculation method and procedure determined in consultation at company level.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Train distance always equals the kilometres on the train map or SNCB website.","evidenceIds":["e3"]}],"exceptions":[{"text":"If no company method is fixed or in a dispute, kilometres are determined with the Google Maps route planner, taking the journey actually travelled.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-835b074f5a2367847f413d16aacefef8 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Travel CLA of 30 September 2019 (156421), amended by CLA of 26 June 2023 (181686) and by CLA of 5 February 2026 (198496, binding force requested), as summarised on the sheet. The register entry REG-f8914123 records readings of the underlying travel agreements; compare this summary with them.","Naming a commercial route planner is the CLA's wording; whether a company-level method exists must be recorded per company.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e6","e7","e8"],"note":"Start set by art. 12, § 1 of the travel agreement of 30 September 2019 (156421), whose art. 3 holds this rule. The amending agreements of 26 June 2023 and 5 February 2026 in the archive do not change art. 3. An earlier agreement of 12 June 2014 applied before; its wording was not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-449a4d14-898d-4750-8797-4e1ee749b6b7

- inputSha256: `a0de3b355ab7887e53fc549721f647cc8c6e641cb9c1e29099cddc8a61d9dfd4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-891bdc520601501374b692d2 (cited), fps-employment-posting-sheet-pc124-en/p-1451bf3bdfa57e2783cc87ec (cited), fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (context), fps-employment-posting-sheet-pc124-en/p-595a7b41c5c81f32cfa38146 (cited), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (cited), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-d35665891145d7241389b6c1 (context), fps-employment-posting-sheet-pc124-en/p-5a40cd4404e0e2c0dcee2f48 (context), fps-employment-posting-sheet-pc124-nl/p-e32b843d513904262b4b26ab (context), fps-employment-posting-sheet-pc124-nl/p-b8cb2c3db9302475c07b874e (cited), fps-employment-posting-sheet-pc124-nl/p-b1bf62a76edab3db64df4fe8 (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), pc124-cao-2014-06-12-worker-categories/p-1dbf905e94f55dc1a755acb1 (context), pc124-cao-2014-06-12-worker-categories/p-2ecfcfdbc0f61a3e6a642827 (cited), pc124-cao-2014-06-12-worker-categories/p-5949c77240f8785fc55561c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-449a4d14-898d-4750-8797-4e1ee749b6b7","kind":"reference","title":"PC 124 job-classification and special-work CLAs: supplementary agreements govern dredging-equipment and ready-mixed-concrete plant workers; the general CLA applies to cases they do not cover","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-1451bf3bdfa57e2783cc87ec","quote":"Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-1451bf3bdfa57e2783cc87ec","quote":"For the cases not envisaged by these supplementary agreements, the current CLA applies."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-7dea1eff90987b8f87f8804f","quote":"For the cases not envisaged by these supplementary agreements, the current CLA applies"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-891bdc520601501374b692d2","quote":"Art. 2. Without prejudice to the scope of the other joint committees, the working conditions set out in"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-595a7b41c5c81f32cfa38146","quote":"Art. 2 Without prejudice to the scope of the other joint committees, the working conditions set out in"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-1451bf3bdfa57e2783cc87ec","quote":"construction of the dikes, with the exception of those employed in the preparation of the landfill and"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-2ecfcfdbc0f61a3e6a642827","quote":"Voor de bij deze aanvullende overeenkonnsten niet"}],"actor":{"text":"Manual workers on board dredging equipment or employed at the dumping site after the dikes are built (excluding those preparing the dumping site and raising the dikes), and manual workers in concrete plants supplying ready-mixed concrete to third parties.","evidenceIds":["e1","e6","e7","e8"]},"action":{"text":"Certain working conditions of these workers are governed by supplementary agreements; the job-classification CLA and the special-work allowances CLA apply to cases those agreements do not cover.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both CLAs also apply to manual workers in parts of the companies that perform non-construction work substantially contributing to the main activity, without prejudice to other committees.","evidenceIds":["e4","e5"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-71b508a05695838280846127844d2d4f (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-891bdc520601501374b692d2.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","The supplementary agreements themselves are not summarised on the sheet; the ready-mixed concrete provisions on the sheet (section 2.2.8) are covered by separate propositions. EN p-891bdc520601501374b692d2 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: the condition says 'both CLAs' but cited only art. 2 of the job-classification CLA (e4); added e5, the identically worded art. 2 of the special-work CLA 106851 (EN p-595a7b41c5c81f32cfa38146). The French version (FR p-5bec00cb9653836e176d4366) describes the second group as workers 'occupés à la déverse après confection des digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues': workers employed at the dumping site after the dikes are built, excluding those preparing the dumping site and raising the dikes. The English 'employed after the construction of the dikes' drops the dumping-site element, and the actor text here omits the exclusion.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 3 of the job-classification CLA, passage p-b8cb2c3db9302475c07b874e; the special-work CLA has the same text in p-18eebf43e349d77f253fba54) is now archived and was read. It settles the EN/FR difference noted on 8 December: the second group are workers 'die na het aanleggen van de dijken op het stort zijn tewerkgesteld' (employed at the dumping site after the dikes are built), excluding those preparing the dumping site and raising the dikes, as the French says. The actor text now names the dumping site; the English 'employed after the construction of the dikes' drops it. Still open: the supplementary agreements themselves were not read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e9","e10","e11"],"note":"Later of the two starts: the job-classification agreement of 12 June 2014 (123570) applies from 1 July 2014 (art. 15), the agreement of 13 October 2011 (106851) with the special-work allowances from 1 January 2011 (art. 35). The posting sheet lists changes only to arts. 5, 6 and 11bis of the first agreement, not to arts. 2 and 3. Before 1 July 2014 the same wording stood in arts. 2 and 3 of the 2011 agreement. The start of the supplementary agreements themselves was not examined."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e

- inputSha256: `b02fb8939487420730e8383481e838b012d46da3b61ebfc0ce6ab05b83167300`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-714fdb1e8832d7c4d0ae4e2b (context), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (cited), fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-fr/p-d5cc1292d12090ac7c9a2b58 (context), fps-employment-posting-sheet-pc124-fr/p-caed7390d27660204b112ef4 (cited), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e","kind":"definition","title":"PC 124 scope (posting sheet summary): wooden products becoming immovable, and occasional builders for sale limited to the duration of the works; seagoing dredging staff excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"b) Enterprises whose activity is the manufacture and installation or the installation only of all"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"occasionally carry out construction works for their own account, by appealing to construction workers"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"joint committee is restricted to the duration of the works and to the aforementioned workers."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3e6aa8505422bb9cbdec621","quote":"This joint committee is not responsible for the seagoing personnel of enterprises performing activities"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"b. les entreprises dont l'activité est la fabrication ainsi que le placement ou uniquement le placement"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"personnes physiques ou morales, ou les particuliers, qui normalement n'exercent pas d'activités dans"},{"id":"e7","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"[1 Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die baggerwerken op zee uitvoeren.]1"},{"id":"e8","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"(1)<KB 2014-08-04/09, art. 1, 007; Inwerkingtreding : 01-07-2014>"},{"id":"e9","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 1987-10-01/31, art. 1, 002; Inwerkingtreding : 26-10-1987>"}],"actor":{"text":"Joint committee 124 (construction).","evidenceIds":["e1","e5"]},"action":{"text":"Also covers enterprises manufacturing and installing, or only installing, wooden objects and products meant to become immovable by destination, and persons who normally are not in construction but occasionally build for their own account with specially hired construction workers in order to sell the building.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"For occasional builders, competence is limited to the duration of the works and to the workers hired for them.","evidenceIds":["e3"]}],"exceptions":[{"text":"Seagoing personnel of enterprises performing dredging at sea are excluded.","evidenceIds":["e4"]}],"limitations":["Research package rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-d3e6aa8505422bb9cbdec621.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","EN passage p-d3e6aa8505422bb9cbdec621 is outside the assigned packages and cited as context for the FR assigned passage p-caed7390d27660204b112ef4.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e7","e8","e9"],"note":"Latest start among the parts of art. 1 of the royal decree of 4 March 1975 that this record summarises: the exclusion of seagoing dredging staff applies from 1 July 2014. The paragraph on occasional builders is older (26 October 1987), and the part on wooden products carries no amendment marker."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-96069362-7d1c-4c7a-9d15-ae70c24b5855

- inputSha256: `1a413431d90566457ab076741b4efc55c29c8c797ecb910775f1f643d96e4ade`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-04da8b3d83423cf8d15a45d4 (context), fps-employment-posting-sheet-pc124-en/p-47c957955013400e8f33dcfa (cited), fps-employment-posting-sheet-pc124-en/p-2b16c88961bad4436d0d111c (cited), fps-employment-posting-sheet-pc124-en/p-9ec4478a6156c0dbeff9c03f (cited), fps-employment-posting-sheet-pc124-en/p-714fdb1e8832d7c4d0ae4e2b (cited), fps-employment-posting-sheet-pc124-en/p-d3e6aa8505422bb9cbdec621 (context), fps-employment-posting-sheet-pc124-fr/p-b1a28a8a2ad714e296ad38d7 (context), fps-employment-posting-sheet-pc124-fr/p-dff8a330b9fe75ac23da43ba (cited), fps-employment-posting-sheet-pc124-fr/p-cbc2ebb03757a58b682b095e (cited), fps-employment-posting-sheet-pc124-fr/p-830578ca4e5ccb6833532ecc (cited), fps-employment-posting-sheet-pc124-fr/p-d5cc1292d12090ac7c9a2b58 (cited), fps-employment-posting-sheet-pc124-fr/p-caed7390d27660204b112ef4 (cited), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (cited), joint-committee-pc124-royal-decree-1975/p-5091a6aa3e0cc6d2116837ba (cited), joint-committee-pc124-royal-decree-1975/p-8db58eaaf91773b388b60d71 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96069362-7d1c-4c7a-9d15-ae70c24b5855","kind":"definition","title":"PC 124 scope (posting sheet summary): works classed as or assimilated to construction, with the chemical-product, wood, steel-structure, horticulture and quarrying carve-outs","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"The following activities are classified among the works carried out by these enterprises or assimilated"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-47c957955013400e8f33dcfa","quote":"• Excavation and/or earth-moving works, including drilling, boring, well sinking, drainage,"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2b16c88961bad4436d0d111c","quote":"• Demolition and levelling works, including demolition and/or withdrawal of asbestos or"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2b16c88961bad4436d0d111c","quote":"• Tiles and mosaic laying and all kinds of floor and wall covering works except with wood;"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2b16c88961bad4436d0d111c","quote":"• Carpentry works, except the assembly of steel structures;"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Heating, ventilation and air-conditioning installation works;"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Sanitary works, including the installation of water purification plants;"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Adaptation works in order to lay out sport and recreation grounds, parks, gardens, except"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Concrete making in plants specially equipped to that end and/or delivery of concrete to users;"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-9ec4478a6156c0dbeff9c03f","quote":"• Stone cutting works, except those falling within the scope of the Joint committee for the"},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-714fdb1e8832d7c4d0ae4e2b","quote":"• Real estate companies;"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-714fdb1e8832d7c4d0ae4e2b","quote":"• Use of chemical products during the construction process and/or the upkeep and restoration"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-714fdb1e8832d7c4d0ae4e2b","quote":"application provided that the application of these products requires a particular knowledge of"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dff8a330b9fe75ac23da43ba","quote":"Sont rangés parmi les travaux effectués par ces entreprises ou assimilés à de pareils travaux :"},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-830578ca4e5ccb6833532ecc","quote":"• les travaux d'installation de chauffage, de ventilation et de conditionnement d’air ;"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"• les travaux d'assainissement du sol, pour lesquels ne sont pas utilisés des procédés"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-caed7390d27660204b112ef4","quote":"• le traitement de déchets inertes et non-dangereux dans des installations servant"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cbc2ebb03757a58b682b095e","quote":"• les travaux de couverture de constructions ;"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-d5cc1292d12090ac7c9a2b58","quote":"• les entreprises immobilières ;"},{"id":"e20","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-5091a6aa3e0cc6d2116837ba","quote":"<KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>"},{"id":"e21","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-16d4ad7389f19fed11c98005","quote":"<KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>"}],"actor":{"text":"Joint committee 124 (construction).","evidenceIds":["e1","e14"]},"action":{"text":"Classes as construction works, among others: maritime, river and dredging works; excavation and earth-moving; foundations; roads, runways and cycle lanes; masonry and concrete; prefabricated elements; façade restoration and cleaning; demolition including asbestos removal; asphalting; tiling and floor/wall covering; plastering, repointing, stucco; insulation; roofing; carpentry; glazing; painting and wallpapering; marble; HVAC installation; sanitary works; railway works; scaffolding; laying out sports grounds, parks and gardens; underground pipes and cables; ready-mixed concrete and road asphalt plants; ornamental mantelpieces; fences; stone cutting; real estate companies; formwork; swimming pools; façade injections; joints; concrete repair; waterproofing; soil remediation without specific chemical processes; treatment of inert and non-hazardous construction waste.","evidenceIds":["e1","e2","e3","e5","e6","e7","e9","e10","e11","e14","e15","e16","e17","e18","e19"]},"exceptions":[{"text":"Several items (insulation, façade injections, joints on bridges and roads, concrete repair, use of chemical products, waterproofing) exclude the preparation and subsequent application of chemical products where that application requires particular knowledge of chemical processes or techniques.","evidenceIds":["e12","e13"]},{"text":"Floor and wall covering with wood, assembly of steel structures, landscaping that is an ancillary activity of a horticultural enterprise, and stone cutting within the quarrying committee are excluded.","evidenceIds":["e4","e5","e8","e10"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Summary of a long list; the full wording, including passages p-2b16c88961bad4436d0d111c, p-9ec4478a6156c0dbeff9c03f and p-714fdb1e8832d7c4d0ae4e2b (EN) and p-dff8a330b9fe75ac23da43ba, p-cbc2ebb03757a58b682b095e, p-830578ca4e5ccb6833532ecc, p-d5cc1292d12090ac7c9a2b58 (FR), was read and is consistent between the language versions. Electricians, metal joinery and woodworking may fall under other committees: check the scope decree.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-03-16","evidenceIds":["e20","e21"],"note":"Latest start among the listed works in art. 1, a) of the royal decree of 4 March 1975: the royal decree of 13 February 2001 changed or added several of them (among others excavation, insulation, ready-mixed concrete, asphalt plants, formwork, façade injections, waterproofing, soil remediation and treatment of inert waste). Most other works in the list are older; asbestos removal dates from 29 March 1995. The change of 10 June 2007 concerns logistics companies, which this record does not mention."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de12268b-a577-454e-9707-0dfe146fd270

- inputSha256: `9d7463be16e91f5f31d65505cf1c1a6993dd1c5dd43eb83d86e8b42288635e68`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-6f195a710def9d1c0ab605dd (context), fps-employment-posting-sheet-pc124-en/p-3c1444c69cc4a3119acd70e8 (cited), fps-employment-posting-sheet-pc124-en/p-64807aaa6661ed3ad0e1451c (context), fps-employment-posting-sheet-pc124-fr/p-b2d961c6fef18176a4f06daa (context), fps-employment-posting-sheet-pc124-fr/p-2e11a8c0aefc76448c6aa7ae (cited), fps-employment-posting-sheet-pc124-fr/p-af2ada328570ae84734e66bd (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fps-employment-posting-sheet-pc124-nl/p-90ba00f2f6f4b32fcfee839d (context), fps-employment-posting-sheet-pc124-nl/p-ca8a8336ddb2e8c4c6dbc789 (cited), fps-employment-posting-sheet-pc124-nl/p-d549923fe931176c9fe1d98a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de12268b-a577-454e-9707-0dfe146fd270","kind":"obligation","title":"PC 124 Saturday work: up to 96 hours per calendar year per worker in three listed cases, always voluntary, with a 50% supplement per hour and optional compensatory rest","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"§ 2. Notwithstanding the prohibition of Saturday work referred to in art. 4, 2 °, of the Act of 06/04/1960"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"under national law, allowing Saturday work, work may be performed on Saturday in the companies for"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"were performed, may be granted compensatory days of rest. A wage supplement of 50% is allocated"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"hours specified in § 1, 1st paragraph."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"1. work that cannot be carried at any other time;"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"Working on Saturdays is always done on a voluntary basis."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-2e11a8c0aefc76448c6aa7ae","quote":"vertu d'une loi qui permettent de travailler le samedi, dans les entreprises visées à l'article 1er, il est"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-2e11a8c0aefc76448c6aa7ae","quote":"Le travail du samedi se fait toujours sur base volontaire."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-2e11a8c0aefc76448c6aa7ae","quote":"2. les travaux pour lesquels l'exécution simultanée d'activités de construction et d'autres"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens"},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats."},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-ca8a8336ddb2e8c4c6dbc789","quote":"activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-ca8a8336ddb2e8c4c6dbc789","quote":"Het werken op zaterdag gebeurt steeds op vrijwillige basis."},{"id":"e15","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider."},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>"}],"actor":{"text":"PC 124 companies and their manual workers (royal decree no. 213, art. 7 § 2).","evidenceIds":["e1","e7"]},"action":{"text":"By derogation from the Saturday-work ban of the Act of 6 April 1960 (art. 4, 2°), Saturday work is allowed up to 96 hours per calendar year per worker, always on a voluntary basis.","evidenceIds":["e1","e2","e6","e7","e8","e14"]},"conditions":[{"text":"Only for: (1) work that cannot be done at any other time; (2) work where simultaneous construction and other activities at the same place would create a risk to safety or health; (3) work that for technical reasons cannot be combined with other activities.","evidenceIds":["e5","e9","e13"]},{"text":"Not shown on the posting sheet, but in the archived consolidated text of royal decree no. 213, art. 7 § 2 (legislation): Saturday work needs the agreement of the majority of the union delegation; without a union delegation, the employer signs a protocol of accession with at least one worker, co-signed by the regional union secretaries where present. The worker's voluntary choice must be recorded in a written agreement signed by worker and employer at the latest when the work starts, and that agreement is kept on site.","evidenceIds":["e10","e11","e12"]}],"quantities":[{"text":"50% wage supplement per Saturday hour regardless of whether compensatory rest is chosen; with compensatory rest, the supplement is paid when the work is done and the normal wage when the rest is taken. Saturday hours count against the 180 hours of § 1.","evidenceIds":["e3","e4"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Royal decree no. 213 is legislation (amended by the Act of 23 April 2015 for § 2, per the sheet); verify the current text. Other legal grounds for Saturday work are preserved by the decree.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: added a condition and three quotes (e10 to e12) from the archived Justel text of royal decree no. 213, art. 7 § 2 (source royal-decree-213-1983, passage p-20dca576856104e5d0c74265). The posting sheet (EN and FR) leaves out the union-delegation agreement or accession protocol and the written, on-site record of voluntariness, so the proposition read as if the three listed cases and voluntariness were the only conditions. The protocol procedure (14 days for the regional secretaries, conciliation on refusal, one-year validity with tacit renewal) is in the same passage and is not repeated here. The version date of that consolidated text was not checked. Language difference in case 2: FR says \"risque important\" (a significant risk), EN \"a risk\"; the Dutch decree text says \"risico's inhoudt\" without a qualifier.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 7 § 2, passage p-ca8a8336ddb2e8c4c6dbc789) is now archived and was read. In case 2 it says 'risico's inhoudt' without a qualifier, as the English sheet and the Dutch decree text do, so the French 'risque important' is the version that adds a qualifier; the condition ('a risk') stays as written. The 96 hours, the 50% supplement, voluntariness and the deduction from the § 1 hours read the same. The Dutch sheet, like the others, leaves out the union-delegation agreement or accession protocol and the written record of voluntariness (second condition, from the decree)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-27","evidenceIds":["e15","e16"],"note":"Latest start among the quoted parts of art. 7 of royal decree no. 213: the 96 hours per year apply from 27 April 2015. The rest of § 2 dates from 26 June 2008 and the 180 hours of § 1 from 20 May 2010. The change of 20 January 2022 concerns only the daily maximum and the recovery period of § 1, which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1de2e5d6-d16b-4247-a0f5-96386f64244c

- inputSha256: `c50bae01cadc5b7defded1256931166696ace0ba7b73b38db8c3a86f319965a4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-4462aed9ba9c466c0ba3f7fd (context), fps-employment-posting-sheet-pc124-fr/p-ff2699cf7b10db63bdb7535b (cited), fps-employment-posting-sheet-pc124-fr/p-86e484035cf6a1fea02043f5 (cited), fps-employment-posting-sheet-pc124-fr/p-d34c5f948629c56b9d7a4ec4 (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (context), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1de2e5d6-d16b-4247-a0f5-96386f64244c","kind":"financial","title":"PC 124 posting sheet (FR): foreign employers owe the loyalty-stamp contribution of 9.12% unless exempted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"Les timbres fidélité (= prime de fin d’année) appartiennent aux conditions de travail et de salaire que"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique et dont"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"Cet avantage n'est pas directement payé par l'employeur à ses ouvriers. Il est octroyé par le Fonds de"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"sécurité d'existence du secteur et l'employeur paie une cotisation au Fonds pour le financement de"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"Les entreprises qui, conformément à la procédure ci-dessus n’ont pas obtenu une exemption, sont"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"redevables d’une cotisation de 9,12 p.c., dont 9 p.c. sont destinés à l’octroi de timbres fidélité à leurs"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"ouvriers et 0,12 p.c. à couvrir les frais de gestion."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-ff2699cf7b10db63bdb7535b","quote":"CCT du 12 septembre 2013 (117.345),"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e10","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"}],"actor":{"text":"Foreign employer employing foreign workers in Belgium in an activity within the Joint Committee for construction.","evidenceIds":["e1","e2"]},"action":{"text":"Respects the loyalty stamps (end-of-year bonus) as a working and pay condition; the benefit is granted by the sector's subsistence security fund, financed by an employer contribution to the fund.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Legal basis named in the sheet: agreement of 12 September 2013 (117.345), amended by agreement of 14 February 2019 (151.099), binding by royal decrees of 28 April 2014 and 23 June 2019.","evidenceIds":["e8"]}],"exceptions":[{"text":"Exemption possible under the equivalence procedure (separate proposition).","evidenceIds":["e5"]}],"quantities":[{"text":"Contribution of 9.12%: 9% for the loyalty stamps and 0.12% for management costs.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The contribution base (on which pay the 9.12% is computed) is not stated in these passages. For Belgian PC 124 employers loyalty stamps are funded through social-security contributions collected by the NSSO; that route is not in this source and is not verified here.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: no claim changed. The contribution base is not in the cited section 5 but the same sheet gives it in section 2.2.1.2: art. 4, § 1 (FR p-56247a2ebd751fdcb452070c; EN p-b226cfbdc65b440951ee4527) computes the contribution on gross pay at 100% (English: 'total gross salary') of the workers and agency workers on the quarterly DMFA declaration, and § 2 (FR p-c35d50a498a60e1e7bbb00c6; EN p-b4947b76065dcd2c8b7536c4) on the gross pay in a special declaration for employers not subject to DMFA. The English version of section 5 (EN p-e66c9dddfbcc0d09d85398a8) says the same as the French, with 'comparable' for 'équivalents' and 'any foreign employer posting workers to Belgium' for the actor."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e9","e10"],"note":"Start of the agreement of 14 February 2019 (151099, art. 4), which set the current wording for foreign employers and the exemption for comparable benefits. The contribution of 9.12% itself is in art. 2 of the agreement of 12 September 2013 (117345), in force from 1 September 2013. An earlier wording for foreign employers applied before 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2da07e43-376d-4864-9952-ed9a291ede43

- inputSha256: `22f77fcd77e687cf4253e6d610a7ccc160fea2ff49385a9e702745829cda1ce6`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-48e27f37cbe03af5d42046f5 (context), fps-employment-posting-sheet-pc124-fr/p-5051811705a77249da581e06 (cited), fps-employment-posting-sheet-pc124-fr/p-27b5c13eba752d218e1cba94 (context), fps-employment-posting-sheet-pc124-fr/p-1eff2d88249700b155883a44 (context), fps-employment-posting-sheet-pc124-fr/p-274536de03295477ba07d998 (cited), fps-employment-posting-sheet-pc124-fr/p-3385c1e6d37875ec69a7f3c9 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2da07e43-376d-4864-9952-ed9a291ede43","kind":"financial","title":"PC 124 posting sheet (FR): bicycle allowance of EUR 0.32 per km replaces travel refund and mobility allowance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5051811705a77249da581e06","quote":"Article 6. Le travailleur qui se déplace à vélo reçoit une indemnité de déplacement à bicyclette au lieu"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5051811705a77249da581e06","quote":"d'un remboursement des frais de déplacement et de l'indemnité de mobilité visés aux articles 4 et 5 de"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5051811705a77249da581e06","quote":"L'indemnité de déplacement à bicyclette s'élève à 0,32 euros par kilomètre effectivement parcouru."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5051811705a77249da581e06","quote":"montant par kilomètre fixé conformément à l'article 6 de la convention collective de travail n° 164,"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-5051811705a77249da581e06","quote":"montant serait supérieur au montant fixé à l'alinéa précédent."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-274536de03295477ba07d998","quote":"(Art5§4 et art6 sont modifiés par la CCT 181686)\n(Art6 est modifié par la CCT 198496)"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de\ndeze collectieve arbeidsovereenkomst in la présente convention collective de travail entre\nwerking op 1 oktober 2026. en vigueur le t \" octobre 2026."},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"}],"actor":{"text":"Employer of a PC 124 manual worker who travels by bicycle (art. 6 of the travel agreement of 30 September 2019, 156421, as reproduced in the sheet).","evidenceIds":["e1"]},"action":{"text":"Pays a bicycle allowance instead of the travel-cost refund and the mobility allowance of arts. 4 and 5.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The sheet states art. 6 was amended by agreements 181686 (26 June 2023) and 198496 (5 February 2026, binding force requested).","evidenceIds":["e6"]}],"exceptions":[{"text":"Where the per-km amount set under art. 6 of National Labour Council agreement no. 164 of 24 January 2023 (home-work cycling) is higher, that amount applies.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"EUR 0.32 per kilometre actually travelled.","evidenceIds":["e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The regulatory register records EUR 0.24 per km in the 2019 text; EUR 0.32 is the sheet's figure after the 2023 and 2026 amendments. The amending agreement 198496 was not yet binding per the sheet; its effective date and the current NAR CAO 164 amount are not verified.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: no claim changed; effective dates added from the archive. Under the archived agreement 181686 (source pc124-cao-2023-06-26-travel, art. 4, in force 1 September 2023) the bicycle allowance equalled the per-km amount of National Labour Council agreement no. 164, without a fixed figure. The fixed EUR 0.32 with the higher-of rule comes from the archived agreement 198496 (source pc124-cao-2026-02-05-travel, art. 4), whose art. 6 puts that change in force on 1 October 2026 (the rest of 198496 on 1 January 2026); the sheet says its binding force is only requested. The English version (EN p-a6f4b942733390d437ec934c) says the same as the French."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e7","e8"],"note":"Start of the fixed EUR 0.32 per km with the higher-of rule: art. 6 of the agreement of 5 February 2026 (198496) puts its art. 4, which replaces art. 6 of the travel agreement, in force on 1 October 2026. Before that date the allowance was the amount of National Labour Council agreement no. 164. The posting sheet says that binding force has been requested; no royal decree that makes this agreement generally binding is cited here, so its effect on employers outside the signatory organisations is uncertain."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c9b464a-55ea-419a-89fe-e1bffa26a585

- inputSha256: `57f7598f7e38c36dc4043a043c86ac613d51e311722f175caefba1cac3b649a7`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-6ba438682406ab48d0d7db07 (context), fps-employment-posting-sheet-pc124-fr/p-a5222e31f4fe5526e7c20cca (cited), fps-employment-posting-sheet-pc124-fr/p-c4cfd73decb2241a1c13e59a (context), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), fps-employment-posting-sheet-pc124-fr/p-dc271dbe78fc3d3e64dac854 (cited), fps-employment-posting-sheet-pc124-fr/p-30ecc4881ddf991c374898d9 (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c9b464a-55ea-419a-89fe-e1bffa26a585","kind":"obligation","title":"PC 124 posting sheet (FR): flexible working-time regimes only for open-ended or clearly defined work contracts","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a5222e31f4fe5526e7c20cca","quote":"Art. 36. Les ouvriers concernés par l'application d'un régime de travail visé au chapitre IV, section 2 ou"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a5222e31f4fe5526e7c20cca","quote":"chapitre V doivent être occupés dans le cadre d'un contrat de travail à durée indéterminée ou d'un"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a5222e31f4fe5526e7c20cca","quote":"contrat de travail pour un travail nettement défini."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc271dbe78fc3d3e64dac854","quote":"La présente convention collective de travail entre en vigueur le 1 er janvier 2006."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk. défini."}],"actor":{"text":"PC 124 employer applying the sectoral flexible-week regime (chapter IV, section 2) or the 10-hours-a-day regime (chapter V) of the working-time agreement of 22 December 2005 (78810) as reproduced.","evidenceIds":["e1"]},"action":{"text":"Applies the regime only to manual workers employed under a contract of indefinite duration or a contract for clearly defined work.","evidenceIds":["e2","e3"]},"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","Chapter references are to the agreement 78810 as amended (96322 and 181723 per the sheet); the authentic agreement was not read here. Fixed-term workers are therefore outside these regimes per the sheet's wording.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e4","e5"],"note":"Start set by art. 58 of the working-time agreement of 22 December 2005 (78810), which holds this rule in art. 36. The amending agreements of 8 October 2009 and 26 June 2023 in the archive change arts. 53bis and 54, not art. 36. Under art. 57, accessions approved under the earlier agreement of 5 July 2001 could run under the old rules until 31 December 2007 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-75e58ef1-3028-45d7-bb64-027aa2724768

- inputSha256: `082a7f0048e44674da5e5388b9ae612e5a56b91a8edb5e59a024511cb2c74a7e`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-ff2699cf7b10db63bdb7535b (context), fps-employment-posting-sheet-pc124-fr/p-86e484035cf6a1fea02043f5 (cited), fps-employment-posting-sheet-pc124-fr/p-d34c5f948629c56b9d7a4ec4 (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (context), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (context), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-75e58ef1-3028-45d7-bb64-027aa2724768","kind":"obligation","title":"PC 124 posting sheet (FR): foreign employer registers with OPOC through the Limosa declaration and may seek equivalence","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"L'employeur étranger établi dans l'un des Etats membres de l'Union européenne peut être exempté de"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"cette cotisation pour autant qu'il puisse démontrer que les ouvriers détachés bénéficient déjà, pour la"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"période de leur occupation en Belgique, d'avantages équivalents aux timbres fidélité, en application"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"Un employeur étranger est tenu de s'inscrire auprès de l'organisme de perception Office patronal"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"Un employeur étranger satisfait à l'obligation précitée par le biais de la déclaration Limosa, en"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"indique que la \"construction\" est la nature des services effectués dans le cadre du détachement en"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"Belgique et dans laquelle il répond également à la question de savoir si une prime comparable à"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"Lorsque l'employeur étranger sollicite un régime équivalent, l'organisme de perception susmentionné"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-86e484035cf6a1fea02043f5","quote":"juge si le régime est équivalent ou non."},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er\n2019. janvier 2019."},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-1687a4f55f54c881ed9763ce","quote":"Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation"}],"actor":{"text":"Foreign employer posting construction workers to Belgium.","evidenceIds":["e4"]},"action":{"text":"Registers with the collecting body OPOC (Office patronal d'organisation et de contrôle des régimes de sécurité d'existence); this is satisfied through the Limosa declaration under chapter 8 of title IV of the Programme Act (I) of 27 December 2006, by stating 'construction' as the nature of the services and answering whether a bonus comparable to the loyalty stamp is paid.","evidenceIds":["e4","e5","e6","e7"]},"exceptions":[{"text":"An employer established in an EU member state may be exempted from the contribution if it shows that the posted workers already receive equivalent benefits under the schemes of its home country for their period in Belgium; OPOC judges equivalence.","evidenceIds":["e1","e2","e3","e8","e9"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","Flie does not file Limosa declarations; this concerns posting employers, relevant to Flie only for a company that receives posted subcontractor staff. Contact details on the next sheet page (OPOC, Constructiv) were not copied.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e10","e11"],"note":"Start of the agreement of 14 February 2019 (151099, art. 4), which introduced the registration through the Limosa declaration and the assessment of comparable schemes (arts. 2 and 3). Before that date foreign employers had to register separately; that wording is not part of this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-89b35b69-578b-4781-8fc3-a42e423db89c

- inputSha256: `9048516c7a8407af7924f0c4ee8a0557a367b844607583f95260b998950ba8ad`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-a5222e31f4fe5526e7c20cca (context), fps-employment-posting-sheet-pc124-fr/p-c4cfd73decb2241a1c13e59a (cited), fps-employment-posting-sheet-pc124-fr/p-6c8862c65affe5fb580432f6 (context), fps-employment-posting-sheet-pc124-fr/p-b32f6e9e59dd2a628dce8751 (context), fps-employment-posting-sheet-pc124-fr/p-dc271dbe78fc3d3e64dac854 (cited), fps-employment-posting-sheet-pc124-fr/p-30ecc4881ddf991c374898d9 (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89b35b69-578b-4781-8fc3-a42e423db89c","kind":"deadline","title":"PC 124 posting sheet (FR): 40-hour average week respected over 12 months, by default 1 April to 31 March","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c4cfd73decb2241a1c13e59a","quote":"Art. 48. La durée hebdomadaire moyenne de travail de 40 heures doit être respectée sur une période"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c4cfd73decb2241a1c13e59a","quote":"ininterrompue de 12 mois."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c4cfd73decb2241a1c13e59a","quote":"L'employeur détermine le début et la fin de cette période dans son acte d’application ; à défaut, la"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c4cfd73decb2241a1c13e59a","quote":"période est fixée du 1er avril au 31 mars de l'année suivante."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc271dbe78fc3d3e64dac854","quote":"La présente convention collective de travail entre en vigueur le 1 er janvier 2006."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une"}],"actor":{"text":"PC 124 employer applying a flexible regime of the working-time agreement 78810 (section 3, common provisions).","evidenceIds":["e1"]},"action":{"text":"Ensures the average weekly working time of 40 hours over an uninterrupted period of 12 months.","evidenceIds":["e1","e2"]},"timing":[{"text":"The employer sets the start and end of the period in its application act; otherwise 1 April to 31 March of the following year.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"40 hours average per week over 12 months.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","This 12-month reference period for flexible regimes is distinct from the overtime recovery year of agreement 123.050 (1 April to 31 March, or 1 July to 30 June for HVAC and sanitary installers), covered by another proposition.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e5","e6"],"note":"Start set by art. 58 of the working-time agreement of 22 December 2005 (78810), which holds this rule in art. 48. The amending agreements of 8 October 2009 and 26 June 2023 in the archive change arts. 53bis and 54, not art. 48. Under art. 57, accessions approved under the earlier agreement of 5 July 2001 could run under the old rules until 31 December 2007 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2

- inputSha256: `bf0ddbc7c29b7019f35f6e4700b19026c9cd3cfe9e3ff52fc9f5e372579ba228`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-d566fbb70e0aa9732c82c820 (context), fps-employment-posting-sheet-pc124-fr/p-25dd2f3f72d0b5085867531b (cited), fps-employment-posting-sheet-pc124-fr/p-468099ae48adba3c5ff7690e (cited), fps-employment-posting-sheet-pc124-fr/p-8795f01178adfceef4543460 (context), fps-employment-posting-sheet-pc124-fr/p-adea51e604822bf56a09f7c8 (context), fps-employment-posting-sheet-pc124-fr/p-4462aed9ba9c466c0ba3f7fd (cited), fps-employment-posting-sheet-pc124-fr/p-ff2699cf7b10db63bdb7535b (context), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (cited), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2","kind":"definition","title":"PC 124 posting sheet (FR): small firms without union delegation use the 'acte d'adhésion' form","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-25dd2f3f72d0b5085867531b","quote":"§ 2. Les entreprises qui n'ont pas de délégation syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-25dd2f3f72d0b5085867531b","quote":"déclarés à l'O.N.S.S. au 30 juin de l'année qui précède celle de l'adhésion, utilisent le formulaire"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-25dd2f3f72d0b5085867531b","quote":"d'adhésion ad hoc intitulé \"acte d'adhésion\"."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-468099ae48adba3c5ff7690e","quote":"§ 3. Les autres entreprises utilisent le formulaire d'adhésion ad hoc intitulé \"convention collective"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4462aed9ba9c466c0ba3f7fd","quote":"entre en vigueur le 1er janvier 2014."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"vakbondsafvaardiging hebben en op 30 juni van syndicale et qui occupent moins de 50 travailleurs,"}],"actor":{"text":"PC 124 undertakings without a union delegation that employ fewer than 50 workers (art. 7, § 2 of agreement 123.050 as reproduced).","evidenceIds":["e1"]},"action":{"text":"Use the 'acte d'adhésion' (accession act) form to raise the overtime limits; other undertakings use the 'convention collective d'adhésion'.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Headcount is the number of workers declared to the National Social Security Office on 30 June of the year before the accession.","evidenceIds":["e2"]}],"quantities":[{"text":"Fewer than 50 workers.","evidenceIds":["e1"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","The procedure that follows (copy to each worker, 8-day observation register, sending to the committee president) is on the same sheet page but outside this passage; the model forms are annexes to the agreement and not in the sheet.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Second-reader check 2026-12-08: the action's second half ('other undertakings use the convention collective d'adhésion') is art. 7, § 3, which no cited quote covered; added e4 from FR p-468099ae48adba3c5ff7690e. The English version (EN p-218ce7c8a39657b788575a02 and p-60c430b8dc87572d80e72ae3) says the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e5","e6"],"note":"Start set by art. 14, § 1 of the agreement of 12 June 2014 (123050), which holds this rule in art. 7, §§ 2 and 3. The agreement was signed on 12 June 2014 and works back to 1 January 2014, so the procedure could not be used in practice before it was signed. The posting sheet lists no amendment of this agreement."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cf42c986-9290-4051-91f4-b93612c09288

- inputSha256: `b1dc830712c0aebe4871ea3c742b0404a2de6b668dc316a52636b653962af8fe`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-4905507ece6d8312ce79caa9 (context), fps-employment-posting-sheet-pc124-fr/p-453c3f00e7a90ff224ba7dc4 (cited), fps-employment-posting-sheet-pc124-fr/p-1c6c73c43d48822e1b529a03 (context), fps-employment-posting-sheet-pc124-fr/p-939bf664c53bf7f4c8b39508 (cited), fps-employment-posting-sheet-pc124-fr/p-f7f2451942dedfa47cc7a946 (context), fps-employment-posting-sheet-pc124-en/p-08b772c65195b9ece2fdfcf2 (context), fps-employment-posting-sheet-pc124-en/p-13aec82843a65aa2736c1e24 (cited), fps-employment-posting-sheet-pc124-en/p-7a8c3d24f71275b4942f1c09 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf42c986-9290-4051-91f4-b93612c09288","kind":"obligation","title":"PC 124 posting sheet (FR): mobility allowance on the payslip and a monthly written detail of daily kilometres","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-453c3f00e7a90ff224ba7dc4","quote":"Art. 9. La fiche de salaire comprend le montant de l'indemnité de mobilité."},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-453c3f00e7a90ff224ba7dc4","quote":"L'employeur est tenu de délivrer par mois un détail écrit à l'ouvrier."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-453c3f00e7a90ff224ba7dc4","quote":"Le détail comprend par jour le nombre réel de kilomètres parcourus selon le mode de calcul appliqué"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-453c3f00e7a90ff224ba7dc4","quote":"octroyé. Le détail est délivré en même temps que la fiche de salaire."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-453c3f00e7a90ff224ba7dc4","quote":"L'ouvrier individuellement ou la délégation syndicale collectivement peuvent dispenser l'employeur de"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-453c3f00e7a90ff224ba7dc4","quote":"Aucune modification n'est apportée aux dispositions existantes au niveau de l'entreprise et relatives"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"§3. Par dérogation au 1er alinéa, les dispositions des articles 1 et 10 produisent leur effets à partir du"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-939bf664c53bf7f4c8b39508","quote":"1er janvier 2019 et sont conclues pour la même durée de validité et à la même condition qu'au §1 er."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-13aec82843a65aa2736c1e24","quote":"Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period."},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"}],"actor":{"text":"Employer of a PC 124 manual worker who receives the mobility allowance (art. 9 of the travel agreement 156421 as reproduced).","evidenceIds":["e1","e2"]},"action":{"text":"Shows the mobility allowance amount on the payslip and gives the worker each month a written detail with, per day, the actual kilometres travelled (per the calculation method the employer applies under art. 3) and the amount granted, together with the payslip.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The worker individually or the union delegation collectively may release the employer from the written-detail obligation.","evidenceIds":["e5"]},{"text":"Existing company-level arrangements on how the actual distance is calculated are not changed.","evidenceIds":["e6"]}],"timing":[{"text":"Monthly, with the payslip. The sheet gives the agreement's start as 1 December 2019 (art. 12, § 1, on the previous passage), with arts. 1 and 10 effective from 1 January 2019.","evidenceIds":["e2","e4","e7","e8"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","Art. 3 (calculation method) is not in the assigned passages. A Flie mileage export could support the written detail, but Flie computes no allowance.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e9","e10"],"note":"Start set by art. 12, § 1 of the travel agreement of 30 September 2019 (156421), which holds this rule in art. 9. The earlier start of 1 January 2019 in art. 12, § 3 covers only arts. 1 and 10. The amending agreements of 26 June 2023 and 5 February 2026 in the archive do not change art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf

- inputSha256: `77811be5b659543a99694770f1495b02d5427bf3d293515a25acdd9765549f5f`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-c84836f975b370e365faedfe (context), fps-employment-posting-sheet-pc124-fr/p-adea51e604822bf56a09f7c8 (cited), fps-employment-posting-sheet-pc124-fr/p-4462aed9ba9c466c0ba3f7fd (cited), fps-employment-posting-sheet-pc124-fr/p-ff2699cf7b10db63bdb7535b (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf","kind":"deadline","title":"PC 124 posting sheet (FR): accession is deemed approved when the restricted committee does not decide in time","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-adea51e604822bf56a09f7c8","quote":"§ 3. La compétence du Comité restreint est strictement limitée à la vérification de la conformité des"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-adea51e604822bf56a09f7c8","quote":"Art.11. Le président de la Commission paritaire informe l'employeur dans les 8 jours de la décision"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-adea51e604822bf56a09f7c8","quote":"A défaut d'une décision dans le délai visé à l'article 10, la convention d'adhésion ou l'acte d'adhésion"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-adea51e604822bf56a09f7c8","quote":"est considéré comme ayant été approuvé."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-adea51e604822bf56a09f7c8","quote":"En cas de refus motivé d'approbation dans le délai visé à l'article 10, la convention ou l'acte d'adhésion"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-adea51e604822bf56a09f7c8","quote":"ne peuvent être considérés comme ayant été établis en exécution de cette convention."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4462aed9ba9c466c0ba3f7fd","quote":"entre en vigueur le 1er janvier 2014."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion"}],"actor":{"text":"Restricted committee of the Joint Committee for construction and its president (arts. 10 and 11 of agreement 123.050 as reproduced).","evidenceIds":["e1","e2"]},"action":{"text":"The restricted committee only checks that the accession act or agreement conforms to the agreement; the president informs the employer of its decision within 8 days.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without a decision within the art. 10 period the accession is deemed approved; with a reasoned refusal within that period it cannot be treated as made under the agreement.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"President informs within 8 days of the decision. The art. 10 period (six weeks from receipt of a complete file, extendable by two weeks) is on the same sheet page outside this passage.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-47a039915a638966f625d5618acf2aa1; FPS Employment (FOD WASO / SPF ETCS) posting information sheet for joint committee 124, French PDF, page footer 'Dernière adaptation: 13/10/2026'. Official guidance (INSTRUCTION) that reproduces or summarises PC 124 collective agreements for posted workers; not law and not the authentic agreement text.","Current applicability and effective period are unverified: the sheet's own references to agreements, binding royal decrees and pending 'force obligatoire' requests must be checked against the deposited agreements and Gazette publications.","Flie may record the accession and its approval status as entered by the company; it must not assume approval.","Written for foreign employers posting workers to Belgium; the same agreements bind Belgian PC 124 employers only within their scope and once binding. Flie computes no pay.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7","e8"],"note":"Start set by art. 14, § 1 of the agreement of 12 June 2014 (123050), which holds this rule in art. 10, § 3 and 11. The agreement was signed on 12 June 2014 and works back to 1 January 2014, so the procedure could not be used in practice before it was signed. The posting sheet lists no amendment of this agreement."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-54fce78e-6bc2-4c37-9332-48c6ed119245

- inputSha256: `48ae5801846307d94d7a5eb03c679c51005dee62bb955dbefc1c78e7b40c379b`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-4bdc530efbc37f0188fbceea (context), holiday-royal-decree-2023-09-28/p-455d52c16fc22e8f99cfd63a (cited), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (cited), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (context), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54fce78e-6bc2-4c37-9332-48c6ed119245","kind":"reference","title":"Purpose of the 2023 change: settle white-collar departure holiday pay in line with art. 23 of the Wage Protection Act","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-455d52c16fc22e8f99cfd63a","quote":"Gelet op de wetten betreffende de jaarlijkse vakantie van werknemers, geco"},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-455d52c16fc22e8f99cfd63a","quote":"Gelet op de adviezen van de Nationale Arbeidsraad nr. 2.242 en nr. 2.297, respectievelijk gegeven op 28 september 2021 en op 1 juni 2022;"},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"hebben als doel om uitvoering te geven aan de vraag om het voorgenoemd koninklijk besluit in overeenstemming te brengen met de bepalingen van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"De huidige praktijk, waarbij het enkel vakantiegeld in"},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"voorziet twee fasen: een eerste fase waarin de vakantierechten worden bepaald op het ogenblik van de opname van de vakantiedagen en een tweede fase waarin in december een eindverrekening wordt gemaakt van het vertrekvakantiegeld voor het enkel vakantiegeld."},{"id":"e6","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"The King, acting on the coordinated annual holiday laws of 28 June 1971 and National Labour Council advices 2.242 and 2.297.","evidenceIds":["e1","e2"]},"action":{"text":"Amends arts. 46, 48 and 49 of the 1967 decree so that the offsetting of departure holiday pay complies with art. 23 of the Act of 12 April 1965 on the protection of pay; the report states that the former one-off full deduction at the main holiday did not comply.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The new method has two phases: entitlement settled when holiday days are taken, and a final settlement of single holiday pay in December.","evidenceIds":["e5"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","Preamble and report to the King only; the operative rules are in separate propositions on arts. 1 to 3.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Art. 4 of the royal decree of 28 September 2023 gives it effect from 1 January 2023 but applies it for the first time to holiday year 2024 (holiday service year 2023). The new method settles holiday taken in the holiday year, so 1 January 2024 is used, the later of the two."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1dfab1b2-2825-4be3-87a1-200acc7966b2

- inputSha256: `63e13b6e1bb59f4e01d6885ad8fdaed074eff78d3370765d933de83b1751bf35`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-9abccf9af6f20288f620af35 (context), inasti-withholding-fr/p-9d1f1c72098520b1cefc4554 (cited), inasti-withholding-fr/p-278b46abdd0caf6f5a456202 (context), inasti-withholding-fr/p-40ecd8888463131791df2e9e (context), inasti-withholding-fr/p-69dc0b3e271b7290618c9d68 (cited), inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), inasti-withholding-fr/p-551d6bcd68fa861ccea22f46 (context), inasti-withholding-fr/p-f853cdefd53d9341df4379cc (cited), inasti-withholding-fr/p-9b2d92eb8db6204468f5daa9 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (context), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1dfab1b2-2825-4be3-87a1-200acc7966b2","kind":"exception","title":"RSVZ withholding does not apply where the co-contractor is already designated for both RSZ/fund social debts and tax debts","actor":{"text":"Principal or contractor paying a co-contractor already designated for RSZ/fund social debts and tax debts.","evidenceIds":["e1"]},"action":{"text":"Does not apply RSVZ withholding; pays the withheld amounts only to RSZ and FOD Financiën.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Both designations exist at the same time (RSZ and/or funds, and tax).","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"If the co-contractor stops showing red for RSZ and/or tax withholding, the RSVZ withholding can be activated.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5°, last indent (passage p-598ed73ca5f65638c93131da) excludes the self-employed social debts 'voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 ... en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering'. The conjunction 'en' requires both a 30bis/30ter (social) debt and an art. 55 Recovery Code (tax) debt. Current force not certified. This matches the guidance.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-234261845802ecc2b5a7d0f5) says an enterprise is not designated as an RSVZ debtor when it is already designated at the same time for RSZ social debts and for FOD Financiën tax debts, which matches the 'en' reading of royal-decree-38-1967 art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da). Its exception list in the same passage mentions 'RSZ-schulden of fiscale schulden', in which case the combined percentages apply; that describes the combination table, not a wider exclusion.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-98a1ed4953bf72b9bf94de55), citing INASTI, gives a 50% overall cap on all withholdings excluding VAT; the online scenarios 35% (RSZ or fund debts), 15% (self-employed debts) and 50% (both, which implies no tax debts); and the coordination rule that an enterprise already designated for both RSZ (or the funds) and FOD Financiën is not designated for the self-employed status, which can be activated if it stops being red for one of them. OECCBB deduces that tax plus RSVZ debts give 15% + 15% = 30%, a scenario INASTI does not show, subject to the cap and to the percentage the service displays (example: EUR 20,000 invoice, EUR 7,000 RSZ plus EUR 3,000 RSVZ withheld). liantis-rsvz-withholding (p-f5c7e25726db037a69f898c1) gives the same 15/35/50% scenarios. The coordination rule matches royal-decree-38-1967 art. 15/1, § 1, 5°, last indent (p-598ed73ca5f65638c93131da); no archived text states the 50% cap as such, but it follows from the statutory rates (35% under social-security-act-1969 art. 30bis, § 4, p-07a31f6a647d23be01194a45; 15% under recovery-code-art-55, p-0092b24d6492a5a0f04cfbbd; 15% under art. 15/1, § 6) once that indent removes the only combination above 50%; the 30% tax-plus-RSVZ combination is OECCBB's deduction, consistent with the same rates but not shown by INASTI. (corrected after the Fable review of 2026-12-08)"],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-9d1f1c72098520b1cefc4554","quote":"Une entreprise ne peut pas être désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée en même temps comme débitrice de dettes sociales auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et de dettes fiscales auprès du SPF Finances."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-9d1f1c72098520b1cefc4554","quote":"Vous pouvez alors seulement reverser le montant retenu sur facture à l'ONSS et au SPF Finances."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-9d1f1c72098520b1cefc4554","quote":"Si votre cocontractant n'apparait plus en rouge pour l'obligation de retenue auprès de l'ONSS et/ou auprès du SPF Finances, l'obligation de retenue dans le cadre du statut social des travailleurs indépendants peut être activée."},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances."},{"id":"e5","sourceId":"inasti-withholding-fr","passageId":"p-f853cdefd53d9341df4379cc","quote":"L'obligation de retenue dans le statut social des travailleurs indépendants sera d'application à partir du 30 octobre 2026."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-30","evidenceIds":["e5","e6","e7"],"note":"Practical start: RSVZ/INASTI states on the cited page that the withholding applies from 30 October 2026, and this coordination rule has effect only from then. This is guidance; no archived legal instrument sets that date. The legal basis is older: art. 15/1 of royal decree no. 38, with the exclusion in § 1, 5°, is in force from 1 July 2024 according to Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b6baf6f-b67d-4c3b-8cea-d24825e9fd97

- inputSha256: `18096fb193278781c56e9ac6c1b468190efec945bf84cd06d5531b684a0b68a5`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-d9190caa9eae66e3b8b1bee8 (context), labour-act-1971/p-3a095c551bbc51bfe5690552 (cited), labour-act-1971/p-24b8107523ffe4cde0dd8232 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b6baf6f-b67d-4c3b-8cea-d24825e9fd97","kind":"obligation","title":"Labour Act art. 39bis: pregnant employee may be absent with normal pay for pregnancy examinations that cannot take place outside working hours, after informing the employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-3a095c551bbc51bfe5690552","quote":"De zwangere werkneemster, die de werkgever heeft op de hoogte gebracht van haar toestand heeft het recht om van het werk afwezig te zijn, met behoud van haar normaal loon, gedurende de tijd die nodig is om zwangerschapsonderzoeken te kunnen ondergaan, wanneer deze niet kunnen plaatsvinden buiten de arbeidsuren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-3a095c551bbc51bfe5690552","quote":"Om gerechtigd te zijn op het loon, moet de werkneemster de werkgever vooraf op de hoogte stellen van haar afwezigheid."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-3a095c551bbc51bfe5690552","quote":"legt de werkneemster aan deze laatste een geneeskundig getuigschrift voor dat haar afwezigheid rechtvaardigt."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-3a095c551bbc51bfe5690552","quote":"Art. 39bis. <ingevoegd bij W 1995-04-03/44, art. 1, 014; Inwerkingtreding : 10-05-1995>"}],"actor":{"text":"Pregnant employee who has informed the employer of her pregnancy; her employer.","evidenceIds":["e1"]},"action":{"text":"Is entitled to be absent with normal pay for the time needed for pregnancy examinations that cannot take place outside working hours.","evidenceIds":["e1"]},"conditions":[{"text":"She informs the employer in advance of the absence; she provides a medical certificate where a collective agreement or work rules require it or, failing such rule, at the employer's request.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Absence recording in Flie should allow such paid absence without exposing medical details to supervisors (privacy rules not analysed here).","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1995-05-10","evidenceIds":["e4"],"note":"Art. 39bis was inserted in the Labour Act by the Act of 3 April 1995, art. 1, in force on 10 May 1995 according to Justel. The archived text shows no later amendment of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b

- inputSha256: `6d3e461d9455b155f4ee36735d555508121caebd73d159a4c8af774dd01d055d`
- dependencyDigests: `{}`
- passages: labour-act-2026-05-18/p-30d26be42ffcabbbb390ff23 (context), labour-act-2026-05-18/p-8a0f7a3ef613eb49b427f769 (cited), labour-act-2026-05-18/p-7ae0356ddb5dfc79a6e21ecd (context), labour-act-2026-05-18/p-8ed9b49468cac45d1f9fe135 (context), labour-act-2026-05-18/p-f88d9b07a7cb15a3fe5c07a9 (cited), labour-act-2026-05-18/p-c1973d30ccdf5090c9c3b93a (context), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-dd7c00cef21159db5ab67f33 (cited), labour-act-2026-05-18/p-0f811d6387a4941597fc19d6 (cited), labour-act-2026-05-18/p-250ab31043426718e7776434 (context), labour-act-2026-05-18/p-94b09e92752bfb1c2f3c20f0 (cited), labour-act-2026-05-18/p-a47df46bb34311e45e98aa51 (context), labour-act-2026-05-18/p-bd70385da941a05e63650178 (cited), labour-act-2026-05-18/p-43240e3432cbc9d42acc975e (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (context), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (cited), labour-act-2026-05-18/p-ba1bc6233da001780d4fc2d0 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b","kind":"amendment","title":"Act of 18 May 2026 on various labour provisions (arts. 6, 12, 14, 16, 24 and 27): replaces Labour Act arts. 35 (night work 20:00-06:00, 23:00-06:00 for distribution and related sectors including e-commerce, whose definition lists among others the joint subcommittee for electricians: installation and distribution), 36 and paragraphs 1 and 2 of art. 38 (introduction of work regimes with performances between 20:00 and 06:00 and of night-work regimes), inserts Employment Contracts Act art. 37/2 § 1/1 (notice capped at 52 weeks for workers with seventeen years' seniority or more in contracts starting from 1 June 2026) and amends unemployment royal decree art. 29 § 2 to refer to the part-time minimum of Employment Contracts Act art. 11bis; sections 1, 2 and 4 enter into force on 1 June 2026 (art. 27), section 5 with the notice cap on the same day (art. 25), art. 6 with effect from 1 March 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"18 MEI 2026. - Wet houdende diverse arbeidsbepalingen"},{"id":"e2","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"Publicatie: 1 juni 2026"},{"id":"e3","sourceId":"labour-act-2026-05-18","passageId":"p-f88d9b07a7cb15a3fe5c07a9","quote":"worden de woorden \"normaal gemiddeld per week ten minste 12 uren bedraagt"},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f88d9b07a7cb15a3fe5c07a9","quote":"vervangen door de woorden \"beantwoordt aan de bepalingen van artikel 11bis, vijfde en volgende leden van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten\"."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e7","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"het paritair subcomit"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":" voor de elektriciens: installatie en distributie;"},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"de ondernemingen die, cumulatief:"},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-0f811d6387a4941597fc19d6","quote":"een van de volgende activiteiten uitoefenen:"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-0f811d6387a4941597fc19d6","quote":"Vanaf 1 april 2027, maar uiterlijk op 30 september 2027"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-94b09e92752bfb1c2f3c20f0","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-a0babd7ba82737b2e2054fbc","quote":"Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci"},{"id":"e15","sourceId":"labour-act-2026-05-18","passageId":"p-a0babd7ba82737b2e2054fbc","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e16","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e17","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026."},{"id":"e18","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"de paragrafen 1 en 2 worden vervangen als volgt:"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-ba1bc6233da001780d4fc2d0","quote":"Deze afdeling treedt in werking op 1 juni 2026."},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-0f811d6387a4941597fc19d6","quote":"bpost."}],"actor":{"text":"The federal legislator (amending act); employers and workers covered by the amended Labour Act, Employment Contracts Act and unemployment rules.","evidenceIds":["e1"]},"action":{"text":"Replace Labour Act arts. 35 and 36 and paragraphs 1 and 2 of art. 38 (night work), insert the 52-week notice cap and align the unemployment rules with the part-time minimum of art. 11bis.","evidenceIds":["e3","e4","e5","e6","e12","e13","e14","e15","e18"]},"conditions":[{"text":"The 23:00-06:00 definition applies only to undertakings that cumulatively fall under one of the listed joint committees (including the joint subcommittee for electricians: installation and distribution) and carry out retail, wholesale, third-party logistics or e-commerce activities, and to bpost, which the definition names separately.","evidenceIds":["e9","e7","e8","e10","e20"]}],"timing":[{"text":"Sections 1, 2 and 4 (work rules, minimum weekly working time, night work) in force on 1 June 2026; art. 6 with effect from 1 March 2026; section 5 (the notice cap, arts. 24 and 25) in force on 1 June 2026 under its own art. 25; the notice cap applies to contracts whose performance starts from 1 June 2026; evaluation report on the sector definition from 1 April 2027 and at the latest 30 September 2027.","evidenceIds":["e16","e17","e14","e11","e2","e19"]}],"quantities":[{"text":"Notice capped at 52 weeks for seniority of seventeen years or more.","evidenceIds":["e14","e15"]}],"limitations":["Research package rq-e5511ae4a2cdc868f4f7546794d9c8af (labour-act-2026-05-18). Assigned passages p-f88d9b07a7cb15a3fe5c07a9, p-dd7c00cef21159db5ab67f33, p-0f811d6387a4941597fc19d6, p-94b09e92752bfb1c2f3c20f0, p-bd70385da941a05e63650178, p-a0babd7ba82737b2e2054fbc, p-c7941fd8be18b89d8707f501; title passage p-8a0f7a3ef613eb49b427f769 cited for the publication date.","Source: Act of 18 May 2026 on various labour provisions, archived Justel Dutch text as published (Gazette 1 June 2026, 'Inwerkingtreding : 11 juni 2026' in the header, overridden by art. 27 for the cited sections). The archived HTML renders legacy-encoded characters as U+FFFD; quotes 'paritair subcomit', 'anci' are cut at damaged characters.","The substantive rules are already proposed from the consolidated texts: Labour Act art. 35 (lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770), art. 36 (lk-aca334ac), art. 38 (lk-ed91f1e9-eb94-4abc-b344-6aa30b390664), notice periods with the 52-week cap (lk-1a8ff38e-abec-443a-af85-2af7d5816c8f) and the one-tenth part-time minimum (lk-ba3844cf). This proposition only records the amending instrument and its dates. Whether a given installer falls under the distribution definition depends on its joint committee and activities and was not checked; the construction joint committee (PC 124) is not listed.","Art. 27 does not cover the notice cap: art. 24 is in section 5, which art. 25 brings into force on 1 June 2026 (the saved passage of art. 25 holds only that sentence; its place in section 5 was read in the source's headings). Not covered here: art. 15 repeals Labour Act art. 37, art. 16 also repeals art. 38 § 3, fourth paragraph, and amends § 5, and arts. 19 to 21 (section 4, in force on 1 June 2026 under art. 27) repeal art. 4, 1° and art. 4bis of the Act of 6 April 1960 on the execution of construction works and art. 1bis of its royal decree of 30 May 1960. On 10 December 2026 these were read against the saved consolidated 1960 texts, which carry the three repeals with the same date: the remaining weekend and public-holiday ban is in lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, the notice of a derogation in lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb and the Act's scope, which the repeals do not touch, in lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73.","For Flie: no new behaviour; night-work hours for construction stay 20:00-06:00 per the consolidated proposition. A company under the electricians' subcommittee that also sells retail or wholesale should check with its adviser which night window applies.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e16","e19","e17"],"note":"Art. 27 puts sections 1, 2 and 4 in force on 1 June 2026 and art. 25 does the same for the notice cap in section 5. Art. 6 (unemployment rules) already has effect from 1 March 2026; the later date is used for the whole record. The notice cap covers only contracts whose performance starts from 1 June 2026. The date of 11 June 2026 in the Justel header does not apply to these sections."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-f789aa6de0653c5ac80b3eed (context by lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37)

```text
Art. XX.85.[1 [2 Het vonnis dat de overdracht beveelt, wijst een vereffeningsdeskundige aan die wordt gelast met het organiseren en realiseren van de overdracht in naam en voor rekening van de schuldenaar. Het bepaalt of de overdracht betrekking heeft op het geheel van de activa en activiteiten van de schuldenaar dan wel op een deel ervan. In dit laatste geval, preciseert het vonnis het voorwerp van de overdracht of laat die bepaling over aan het oordeel van de vereffeningsdeskundige.]2
Indien de overdracht betrekking heeft op een onderneming bedoeld in artikel I.1.14�, wijst de rechtbank ten minste ��n [2 vereffeningsdeskundige]2 aan die lid is van de Orde of Instituut, op basis van de lijst bedoeld in artikel XX.20, waartoe de beroepsbeoefenaar bij de overdracht betrokken behoort.
De rechtbank kan, in hetzelfde vonnis, een bijkomende opschorting bevelen voor niet meer dan [2 vier]2 maanden te rekenen van haar beslissing, met de gevolgen bepaald in de artikelen XX.50 tot XX.58.
Het vonnis wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad door toedoen van de aangewezen [2 vereffeningsdeskundige]2.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 182, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-fe0d1054f24909ccad882550 (cited by lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37)

```text
Art. XX.86.[1 � 1. Onverminderd de bepalingen van dit boek verduidelijkt een collectieve arbeidsovereenkomst die gesloten is in de Nationale Arbeidsraad en algemeen verbindend verklaard is door de Koning de nadere regels voor de overdracht van de rechten en verplichtingen van de werknemers die betrokken zijn bij een overdracht van onderneming onder gerechtelijk gezag.
� 2. De in paragraaf 1 bedoelde collectieve arbeidsovereenkomst regelt:
1� de informatieverstrekking aan de bij de overdracht onder gerechtelijk gezag betrokken werknemers, indien er in de onderneming noch een ondernemingsraad noch een vakbondsafvaardiging is;
2� de informatie die de [2 vereffeningsdeskundige]2 moet overmaken aan de verkrijger en de betrokken werknemers op basis van de gegevens die de schuldenaar moet verstrekken;
3� het behoud van de rechten en verplichtingen van de bij een overdracht onder gerechtelijk gezag betrokken werknemers, met inbegrip van de afwijkingsmogelijkheden hierop;
4� de keuze van de werknemers die zullen worden overgenomen;
5� de nadere regels voor het sluiten van een overeenkomst van voorgenomen overdracht tussen de schuldenaar of de [2 vereffeningsdeskundige]2 en de verkrijger, alsook de inhoud van deze overeenkomst aangaande de rechten en de verplichtingen van de overgenomen werknemers;
6� het lot van de schulden jegens de overgenomen werknemers.
� 3. De keuze van de werknemers die zullen worden overgenomen, behoort aan de verkrijger.
De keuze van de verkrijger moet worden bepaald door technische, economische en organisatorische redenen en moet gebeuren zonder verboden differentiatie.
[2 Bij het verlenen van de machtiging bedoeld in artikel XX.89 controleert de rechtbank de motivering van de keuze van de verkrijger met betrekking tot de verschillende categorie�n werknemers. Indien de motivering niet behoorlijk is, kan de rechtbank de overdracht weigeren.]2
Inzonderheid de werknemersvertegenwoordigers in de overgedragen onderneming of het overgedragen gedeelte van de onderneming mogen niet anders worden behandeld, alleen vanwege de activiteit uitgeoefend als werknemersvertegenwoordiger in de overgedragen onderneming of het overgedragen gedeelte van de onderneming.
Behoudens bewijs van het tegendeel wordt de afwezigheid van verboden differentiatie geacht bewezen te zijn indien de voor de overdracht onder gerechtelijk gezag bestaande verhouding tussen de werknemers van de overgedragen onderneming of het overgedragen gedeelte van de onderneming en hun vertegenwoordigers in de organen van die onderneming of dat gedeelte van de onderneming na de overdracht behouden blijft.
� 4. De in paragraaf 1 bedoelde collectieve arbeidsovereenkomst kan de verkrijger en de overgenomen werknemer toestaan om de individuele arbeidsovereenkomst op het ogenblik van de overdracht onder gerechtelijk gezag te wijzigen, voor zover de aangebrachte wijzigingen hoofdzakelijk verband houden met technische, economische of organisatorische redenen.
[2 � 4/1. Als de offerte uitgaat van een persoon bedoeld in artikel XX.87, � 2, moet de verkrijger dit feit in de offerte vermelden.]2
� 5. De verkrijger, de schuldenaar of de [2 vereffeningsdeskundige]2 kan, bij verzoekschrift dat wordt gericht aan de arbeidsrechtbank van de [2 ...]2 zetel of de hoofdinrichting van de schuldenaar, de homologatie vragen van de in paragraaf 2, 5�, bedoelde overeenkomst van voorgenomen overdracht.
De arbeidsrechtbank gaat na of de ondertekenende partijen de wettelijke voorwaarden vervuld hebben en of de openbare orde werd nageleefd.
De rechtbank spreekt zich bij hoogdringendheid uit, na de vertegenwoordigers van de werknemers en de verzoeker te hebben gehoord.
� 6. Als de homologatie wordt verleend, kan de verkrijger tot geen andere schulden en verplichtingen worden gehouden dan die welke voorkomen in de overeenkomst waarvan de homologatie is aangevraagd. Het implementeren van de wijzigingen in de arbeidsvoorwaarden die collectief zijn overeengekomen of worden toegepast, is onderworpen aan de opschortende voorwaarde van het sluiten van een collectieve arbeidsovereenkomst die de bewoordingen ervan overneemt.]1
----------
```

### economic-law-code-2013 p-9b50a5c8c465d66b70d22257 (cited by lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37)

```text
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 183, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-8eb31992a889f98707de504b (context by lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37)

```text
Art. XX.87.[1 � 1. [2 De aangewezen vereffeningsdeskundige organiseert en verricht de door de rechtbank bevolen overdracht.]2
Hij zoekt en wint offertes in en waakt bij voorrang over het behoud van het geheel of een gedeelte van de activiteit van de onderneming, rekening houdend met de rechten van de schuldeisers.
Hij kiest voor de verkoop of de overdracht, openbaar of uit de hand, in welk geval hij in zijn offerteaanvraag de door de bieders te volgen procedure vaststelt. Hij bepaalt inzonderheid de uiterste termijn waarbinnen de offertes hem moeten worden bezorgd en waarna geen enkele nieuwe offerte in aanmerking kan worden genomen. Indien hij voornemens is een offerte mee te delen aan andere bieders teneinde ervoor te zorgen dat ��n keer of verschillende keren hoger wordt geboden, maakt hij daarvan melding en verduidelijkt hij de wijze waarop dat opbod zal worden georganiseerd. Hij geeft aan, in voorkomend geval, welke waarborgen inzake werkgelegenheid en betaling van de verkoopprijs, alsook welke financi�le ondernemingsplannen en projecten moeten medegedeeld worden. Opdat een offerte in aanmerking zou kunnen worden genomen, moet de geboden prijs voor alle verkochte of overgedragen activa gelijk zijn aan of hoger zijn dan de vermoedelijke waarde van gedwongen tegeldemaking in geval van faillissement of vereffening.
� 2. Ingeval een offerte uitgaat van personen die controle op de onderneming uitoefenen of hebben uitgeoefend gedurende zes maanden voorafgaand aan de opening van de procedure, en die rechtstreeks of onrechtstreeks de controle hebben over rechten die noodzakelijk zijn voor de voortzetting van haar activiteiten, kan die offerte slechts in aanmerking worden genomen op voorwaarde dat die rechten onder dezelfde voorwaarden toegankelijk zijn voor de andere bieders.
� 3. De kandidaat-bieder kan ��n of meer lopende overeenkomsten aanwijzen die niet intuitu personae zijn gesloten tussen de schuldenaar en ��n of meer medecontractanten die hij integraal wenst over te nemen met inbegrip van uitstaande schulden, indien zijn offerte wordt aanvaard. In dat geval zal, indien de verkoop doorgaat overeenkomstig artikel XX.90, de betrokken bieder van rechtswege in de plaats worden gesteld van de schuldenaar in de door hem aangewezen overeenkomsten, zonder dat de medecontractant zijn toestemming dient te verlenen. Uitstaande schulden voortvloeiend uit de aldus aangewezen overeenkomsten, die de koper ten laste neemt, worden niet beschouwd als onderdeel van de prijs bedoeld in paragraaf 1, derde lid.
� 4. De aangewezen [2 vereffeningsdeskundige]2 stelt een of meer ontwerpen van gelijktijdige of opeenvolgende verkopen op, met vermelding van de stappen die hij heeft ondernomen, de voorwaarden van de voorgenomen verkoop en de rechtvaardiging van zijn ontwerpen, en voegt hij voor elke verkoop een ontwerp van akte bij.
Hij legt de ontwerpen in het register neer en deelt daarenboven zijn ontwerpen mee aan de gedelegeerd rechter en aan de schuldenaar en, bij verzoekschrift op tegenspraak, waarvan minstens acht dagen voor de zitting kennis wordt gegeven aan de schuldenaar, vraagt hij aan de rechtbank de machtiging om te kunnen overgaan tot de uitvoering van de verkoop.
� 5. De rechtbank neemt geen enkele offerte of offertewijziging na dat verzoekschrift in aanmerking.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 184, 122; Inwerkingtreding : 01-09-2023>
```

### employment-contracts-act-1978 p-4d23906ceec946edee0900ec (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 71.De bediende die is aangeworven [1 ...]1 voor een bepaalde tijd van minder dan drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van minder dan drie maanden vergt, heeft recht, in geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte of wegens ongeval ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, op (...) zijn loon voor een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 3, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
De bepalingen van de [3 artikelen 52, � � 1, 6, en 7,]3 en 53 gelden voor dat loon.
----------
(1)<W 2013-12-26/08, art. 42, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2021-06-27/18, art. 8, 100; Inwerkingtreding : 25-07-2021>
(3)<W 2022-03-17/11, art. 7, 102; Inwerkingtreding : 01-01-2022>
```

### employment-contracts-act-1978 p-b1bb079d828144efa40a1912 (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 72. De bediende als bedoeld in artikel 71 heeft, in geval van arbeidsongeschiktheid wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk, recht op zijn (...) loon voor een periode van zeven dagen die aanvangt met de eerste dag van de arbeidsongeschiktheid. <W 1985-07-17/41, art. 12, 010>
De arbeidsdag die onderbroken wordt wegens beroepsziekte, arbeidsongeval of ongeval op de weg naar of van het werk en die aan de bediende wordt uitbetaald krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van die periode.
De bepalingen van artikel 54, � 2, eerste en tweede lid, gelden voor dat loon.
```

### employment-contracts-act-1978 p-b501366fff4b81727ff0aaee (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 73.� 1. In geval van arbeidsongeschiktheid wegens ziekte, ander dan een beroepsziekte, of wegens ongeval, ander dan arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet opnieuw verschuldigd als een nieuwe arbeidsongeschiktheid zich voordoet in de eerste [1 acht weken]1 na het einde van een periode van arbeidsongeschiktheid waarvoor het in de artikelen 70 en 71 bedoelde loon wordt betaald.
Het in de artikelen 70 en 71 bedoelde loon is echter verschuldigd :
1� voor het nog te lopen gedeelte van de periode van dertig of (veertien) dagen, als de eerste periode van arbeidsongeschiktheid geen aanleiding gaf tot betaling van het in de artikelen 70 en 71 bedoelde loon tijdens de periode van dertig of (veertien) dagen; <KB465 1986-10-01/30, art. 4, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2� als de bediende een geneeskundig getuigschrift overlegt waaruit blijkt dat de nieuwe arbeidsongeschiktheid aan een andere ziekte of een ander ongeval is te wijten.
� 2. In geval van arbeidsongeschiktheid wegens ziekte ander dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, is het in de artikelen 70 en 71 bedoelde loon niet verschuldigd aan de bediende :
a) die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
b) wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
----------
(1)<W 2025-12-19/20, art. 38, 118; Inwerkingtreding : 01-01-2026>
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-69fcc97c862d58a29ee90970 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comit� en bij een in Ministerraad overlegd besluit :
1� de anci�nniteit, bepaald bij artikel 52, � 1, laatste lid, wijzigen;
2� de voorwaarde van anci�nniteit in de onderneming door andere voorwaarden vervangen;
3� bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comit� deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978 p-e03c260d8c67bd2376e3bd1e (cited by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 54.� 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
� 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de geco�rdineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde geco�rdineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde geco�rdineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
� 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
� 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in � 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978 p-c14a7f48a2970b475137b222 (context by lk-92c4c905-8d17-4cfe-9291-8d4ade858ed7)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### fedris-accident-form-standard p-6361546c1807e4fb663aeb8a (context by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
Zo ja, het ondernemingsnummer van de gebruikende onderneming:      worden; enz.). Vermeld alle gebeurtenissen EN de voorwerpen die daarbij een rol hebben gespeeld
Naam: …………………….…………………………………….…………………….…………….……. (bijvoorbeeld: gereedschap, machine, uitrusting, materialen, voorwerpen, instrumenten, stoffen, enz.).
Adres …………………….…………………………………….…………………….…………….……… …………………………………….………………………………………………………………………………….
20 Werkt de getroffene op het ogenblik van het ongeval in de inrichting van een andere werkgever in het kader van …………………………………….………………………………………………………………………………….
werkzaamheden van een onderneming van buitenaf (1)?  ja  neen …………………………………….………………………………………………………………………………….
Zo ja, het ondernemingsnummer van deze andere werkgever:      …………………………………….………………………………………………………………………………….
Naam: …………………….…………………………………….………………….….…………………. 31 Laatst afwijkende gebeurtenis die tot het ongeval heeft geleid (3): ……………..…………......… Code (3): 
Adres …………………….…………………………………….……………………..…………………… 32 Voorwerp betrokken bij deze gebeurtenis (3): ………………….……………………… Code (3):  . 
33 Werd er een proces-verbaal opgesteld?  ja  neen  weet niet PREVENTIE
Zo ja, proces-verbaal met identificatienummer ……………………… opgesteld te …………………...…… 45 Welke beschermingsmiddelen droeg de getroffene op het ogenblik van het ongeval?
op -- door …………………………………  geen  helm  handschoenen  veiligheidsbril  aangezichtsscherm
34 Kan een derde aansprakelijk gesteld worden voor het ongeval?:  ja  neen  weet niet  beschermingsvest  signalisatiekledij  gehoorbescherming  veiligheidsschoeisel
Zo ja, naam en adres: …………………………………………………………………………..…………………  ademhalingsmasker met verse luchttoevoer  ademhalingsmasker met filter  gewoon mondmasker
naam en adres van de verzekeraar: ……………………….…….Polisnummer ………………………..  valbeveiliging  andere: ……………………………………………………………………………………
35 Waren er getuigen aanwezig?:  ja  neen  weet niet 46 Getroffen preventiemaatregelen om de herhaling van een dergelijk ongeval te vermijden:
Zo ja: Naam - Straat, nr., bus - Postcode - Gemeente - Land Soort (4) ………………………………………………………………………………….………. Code (3): 
..…………………………………………………..……………………….……..…………………… ……… …………………………………………………………………….……………………. Code (3): 
..…………………………………………………..……………………….……..…………………… ……… 47 Bedrijfseigen risicocodes (6):     
LETSEL VERGOEDING
36 Hoe is de getroffene (fysiek of psychisch) gewond geraakt? Beschrijf in dalende volgorde van 48 Is de getroffene aangesloten bij de RSZ?  ja  neen
```

### fedris-accident-form-standard p-3bbd13bb0220beaab140edbf (cited by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
belangrijkheid alle verschillende contacten die de verwondingen hebben veroorzaakt (bijvoorbeeld: contact met Zo neen, geef de reden: ……………………………………………………………………………………………
elektrische stroom; een warmtebron of gevaarlijke stoffen; verdrinking; bedolven worden; door iets ingesloten worden (gas, vloeistof, 49 Werknemerscode van de sociale verzekering: 
vaste materie); verplettering tegen een voorwerp of stoot door een voorwerp; botsing; contact met snijdende of puntige voorwerpen; Indien niet gekend, vermeld de beroepscategorie:  arbeider  bediende  leerling/stagiair RSZ onderworpen
beknelling of verplettering in, onder of tussen iets; problemen met het bewegingsapparaat; psychische shock; verwonding door dier  leerling/stagiair niet-RSZ onderworpen  dienstbode  andere (te bepalen): …..………………………………………..
of mens; enz.) EN de daarbij betrokken voorwerpen (bijvoorbeeld: gereedschap, machine, uitrusting, materialen, 50 Indien ‘leerling/stagiair niet-RSZ onderworpen’, type van stage of vorming: F1 F2 > ga verder naar vraag 62
voorwerpen, instrumenten, stoffen, enz.) . 51 Paritair (sub)comité - Benaming: ……………..…………………….. Nummer:  .  . 
…………………………………….…………………………………………………………………………………. 52 Aard van de arbeidsovereenkomst:  voltijds  deeltijds
…………………………………….…………………………………………………………………………………. 53 Aantal dagen per week van het arbeidsstelstel:  dagen en  honderdsten
…………………………………….…………………………………………………………………………………. 54 Gemiddeld aantal uren per week van de getroffene:  uren en  honderdsten
…………………………………….…………………………………………………………………………………. 55 Gemiddeld aantal uren per week van de maatpersoon:  uren en  honderdsten
37 Soort letsel (3) : …………………………………...……………………..……..……………….. Code (3):  56 Is de getroffene een gepensioneerde die een beroepsactiviteit blijft uitoefenen?  ja  neen
38 Verwond deel van het lichaam (3) : ……………………………………………………....……… Code (3):  57 Bezoldigingswijze:  vaste bezoldiging (ga verder met vraag 58)
 per stuk, per taak of per opdracht (ga naar vraag 60)
VERZORGING  tegen commissie (volledig of gedeeltelijk) (ga naar vraag 60)
39 Werden medische zorgen verstrekt bij de werkgever?  ja  neen 58 Basisbedrag van de bezoldiging:
Zo ja, datum: -- uur:  min.:  - tijdseenheid:  uur  dag  week  maand  kwartaal  jaar
Hoedanigheid van de verstrekker: …………………………………………………………..…………… - In geval van een variabel loon, cyclus die overeenstemt met de aangegeven tijdseenheid: 
Omschrijving van de verstrekte zorgen: ………………………………….……………………………… - totaal van de bezoldigingen en de voordelen onderworpen aan de RSZ zonder overuren, bijkomend
40 Werden medische zorgen verstrekt door een externe arts?  ja  neen  weet niet vakantiegeld en eindejaarspremie (het vermelde bedrag moet overeenstemmen met de tijdseenheid of met de
Zo ja, datum: -- uur:  min.:  tijdseenheid en de cyclus) : €  , 
```

### fedris-accident-form-standard p-7a76581d18e06d4ec93d048d (context by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
Identificatienummer bij het RIZIV van de externe arts (5): -- 59 Eindejaarspremie?  ja  neen
Naam en voornaam van de externe arts: ………………………………….………………….. Zo ja, deze bedraagt:   ,  % van het jaarloon
Straat, nummer, bus: …………………………………………………………..…………………………..  forfaitair bedrag van €  , 
Postcode:  Gemeente: ………………………………………..………………………….  het loon voor een aantal uren. Aantal uren: 
41 Werden medische zorgen verstrekt in een ziekenhuis?  ja  neen  weet niet 60 Andere voordelen niet geviseerd in een andere rubriek: €  ,  (uitgedrukt op jaarbasis)
Zo ja, datum: -- uur:  min.:  Aard van de voordelen: ……………………………………………………………………………………………..
Identificatienummer bij het RIZIV van het ziekenhuis (5):  61 Is de getroffene van functie veranderd tijdens het jaar dat voorafgaat aan het
Benaming van het ziekenhuis: ……………………………………………………………………………. arbeidsongeval?  ja  neen Zo ja, datum laatste functiewijziging: --
Straat, nummer, bus: ………………………..…………………………………………....……………….. 62 Aantal verloren arbeidsuren op de dag van het ongeval:  , 
Postcode:  Gemeente: ……………………..…………..………………………………. Loonverlies voor de verloren arbeidsuren: €  , 
GEVOLGEN Aangever (naam en hoedanigheid): Naam van de preventieadviseur:
42 Gevolgen van het ongeval:  geen tijdelijke arbeidsongeschiktheid en geen prothesen te voorzien
 geen tijdelijke arbeidsongeschiktheid, wel prothesen te voorzien …………………………………………………… ……………………………………………………
 tijdelijke tewerkstelling met aangepast werk ( verminderde prestaties of in Datum -- Datum --
een andere functie, zonder loonverlies) vanaf --
 tijdelijke algehele arbeidsongeschiktheid vanaf-- uur ... : … Handtekening: ……………………………….…. Handtekening: ……………………………….….
 blijvende arbeidsongeschiktheid te voorzien (4) noteer “R” voor een rechtstreekse getuige, “O” voor een onrechtstreekse getuige
 overlijden, datum van overlijden: -- (5) in te vullen indien gekend
43 Datum van de effectieve werkhervatting in de oorspronkelijke werkpost/functie : -- (6) facultatief veld
44 Indien het werk nog niet volledig is hervat in de oorspronkelijke werkpost/functie
```

### fedris-accident-form-a4 p-ee163daed485615bc578b690 (context by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
48 Is de getroffene aangesloten bij de RSZ?  ja  neen
Zo neen, geef de reden: ……………………………………………………………………………………………
49 Werknemerscode van de sociale verzekering:   
Indien niet gekend, vermeld de beroepscategorie:  arbeider  bediende  leerling/stagiair RSZ onderworpen
 leerling/stagiair niet-RSZ onderworpen  dienstbode  andere (te bepalen):
…..………………………………………..
50 Indien ‘leerling/stagiair niet-RSZ onderworpen’, type van stage of vorming: F1 F2 > ga verder naar vraag 62
51 Paritair (sub)comité - Benaming: ……………..…………………….. Nummer:    .   .  
52 Aard van de arbeidsovereenkomst:  voltijds  deeltijds
53 Aantal dagen per week van het arbeidsstelstel:  dagen en   honderdsten
54 Gemiddeld aantal uren per week van de getroffene:   uren en   honderdsten
55 Gemiddeld aantal uren per week van de maatpersoon:   uren en   honderdsten
56 Is de getroffene een gepensioneerde die een beroepsactiviteit blijft uitoefenen?  ja  neen
57 Bezoldigingswijze:  vaste bezoldiging (ga verder met vraag 58)
 per stuk, per taak of per opdracht (ga naar vraag 60)
 tegen commissie (volledig of gedeeltelijk) (ga naar vraag 60)
58 Basisbedrag van de bezoldiging:
- tijdseenheid:  uur  dag  week  maand  kwartaal  jaar
- In geval van een variabel loon, cyclus die overeenstemt met de aangegeven tijdseenheid:    
- totaal van de bezoldigingen en de voordelen onderworpen aan de RSZ zonder overuren, bijkomend vakantiegeld en
```

### fedris-accident-form-a4 p-69233c84a72ee40540117c28 (cited by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
eindejaarspremie (het vermelde bedrag moet overeenstemmen met de tijdseenheid of met de tijdseenheid en de
cyclus) : €         ,    
59 Eindejaarspremie?  ja  neen
Zo ja, deze bedraagt:    ,   % van het jaarloon
 forfaitair bedrag van €         ,  
 het loon voor een aantal uren. Aantal uren:   
60 Andere voordelen niet geviseerd in een andere rubriek: €       ,   (uitgedrukt op jaarbasis)
Aard van de voordelen: ……………………………………………………………………………………………..
61 Is de getroffene van functie veranderd tijdens het jaar dat voorafgaat aan het
arbeidsongeval?  ja  neen Zo ja, datum laatste functiewijziging:   -  -   
62 Aantal verloren arbeidsuren op de dag van het ongeval:   ,  
Loonverlies voor de verloren arbeidsuren: €    ,  
Aangever (naam en hoedanigheid): Naam van de preventieadviseur:
…………………………………………………… ……………………………………………………
Datum   -  -    Datum   -  -   
Handtekening: Handtekening: ……………………………….….
……………………………….….
(4) noteer “R” voor een rechtstreekse getuige, “O” voor een onrechtstreekse getuige
(5) in te vullen indien gekend
(6) facultatief veld
```

### fedris-accident-form-a4 p-f240d7fa88346e44b6d283af (context by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
63 Ziekenfonds – Code of naam :   
………….……………………………….…………………………...
Straat, nummer, bus:
……………………………………….………….………………..……..
Postcode:     Gemeente:
……………………………………….………….……….
Aansluitingsnummer: ……………………………
```

### fedris-accident-form-standard p-1aab744dd6cd721fc27fc925 (cited by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
AANGIFTE VAN ARBEIDSONGEVAL vanaf 1/7/2022
Verzekeringsonderneming
Nummer verzekeringspolis:  Ongevallensteekkaart: jaar  nr. ………..
Bijkomende onderverdeling van het polisnummer:  Nummer ongeval bij de verzekeraar: …………
Tariefcode van de getroffene (zie verzekeringspolis):  ASR-nummer: xxxxxxxxxxxxxxxxxxxxx
Stuur dit formulier, binnen de 8 dagen na het ongeval naar de verzekeraar, samen met het medisch attest ONGEVAL
van eerste verzorging (art. 62 van de arbeidsongevallenwet van 10 april 1971 en het KB van 12 maart 2003 tot 21 Dag van het ongeval: ……………..……….…. datum: --20.... uur:  min.: 
vaststelling van de wijze en van de termijn van aangifte van een arbeidsongeval). 22 Datum van kennisgeving aan de werkgever: -- uur:  min.: 
Hoe en wanneer u Toezicht Welzijn op het Werk (FOD WASO) op de hoogte brengt van een ernstig 23 Aard van het ongeval:  arbeidsongeval  ongeval op de weg naar of van het werk
ongeval, vindt u in het artikel I.6-3 van de Codex over het welzijn op het werk. 24 Werktijdregeling van de getroffene op de dag van het ongeval:
van  u.  tot  u.  en van  u.  tot  u. .
WERKGEVER 25 Plaats van het ongeval:
1 Ondernemingsnummer:     RSZ:  -  -   in de onderneming op het adres vermeld in veld 3
en bij meerdere vestigingen, vestigingseenheidsnummer :      op de telewerkplaats
2 Naam en voornaam of handelsnaam: …………………………………………………………………….………  op de openbare weg. In bevestigend geval, betrof het een verkeersongeval ?:  ja  neen
3 Straat, nummer, bus: …………………………………………………..………………………….………………..  op een andere plaats:
Postcode:  Gemeente: ………………………………………………….…………………………. Indien u één van de drie laatste keuzes hebt aangekruist, vermeldt het adres (in geval van een tijdelijke of mobiele werkplaats kan u het beperken tot de postcode en het werfnummer)
4 Activiteit van de onderneming: ……………………………………………………………………………………. Straat, nummer: ……………….…………………………………………..…….………………..……..
5 Telefoonnummer van de contactpersoon:  Postcode:  Gemeente: …………………………………….………….… land: …..…….
6 Bankrekeningnummer : IBAN          Werfnummer:    
```

### fedris-accident-form-standard p-27d107be8281dbb3f80130e6 (context by lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa)

```text
Fin. instelling: BIC    26 Waar (omgeving of soort plaats) bevond de getroffene zich toen het ongeval zich voordeed (bijvoorbeeld:
onderhoudsruimte; bouwplaats van een tunnel; locatie voor veeteelt; kantoor; school; warenhuis; ziekenhuis; parkeerplaats; sporthal;
GETROFFENE op het dak van een hotel; particuliere woning; riool; tuin; autoweg; aan boord van een aangemeerd schip; onder water; enz.) ?
7 INSZ (identificatienummer sociale zekerheid) : -- …………………………………….………………………………………………………………………………….
8 Naam : ……………………....……………..……. Voornaam: …………….…………………….……………… …………………………………….………………………………………………………………………………….
9 Geboorteplaats: ………………………………… Geboortedatum: -- 27 Bepaal de algemene activiteit (soort werk) of de taak (in de ruime zin) die de getroffene aan het verrichten
10 Geslacht:  man  vrouw Nationaliteit: ……………………………. was toen het ongeval zich voordeed (bijvoorbeeld: verwerking van producten, opslag, grondverzet, nieuwbouw of sloop van
11 Hoofdverblijfplaats – een bouwwerk, werk in de landbouw of bosbouw, werk met levende dieren, verzorging, bijstand aan een persoon of aan personen,
Straat, nummer, bus: …………………….…………………………………….…………………….………….. opleiding, kantoorwerk, inkoop, verkoop, kunst, of de nevenactiviteiten van deze verschillende werkzaamheden, zoals installatie,
Postcode:  Gemeente: …………………………………….…………… Land: …………….. losmaken, onderhoud, reparatie, schoonmaken, enz.).
Correspondentieadres (te vermelden indien verschillend van hoofdverblijfplaats) – …………………………………….………………………………………………………………………………….
Straat, nummer, bus: …………………….…………………………………………………………..………….. …………………………………….………………………………………………………………………………….
Postcode:  Gemeente: ……………………….………………………… Land: …………….. …………………………………….………………………………………………………………………………….
Telefoonnummer: ……………………………………………… 28 Bepaal de specifieke activiteit die de getroffene aan het verrichten was toen het ongeval zich voordeed
(bijvoorbeeld: vullen van de machine, werken met handgereedschap, besturen van een transportmiddel, grijpen, optillen, een
12 Taal van de correspondentie met de getroffene:  Nederlands  Frans  Duits
voorwerp rollen, een last dragen, een doos sluiten, een ladder opgaan, lopen, gaan zitten, enz.) EN de daarbij betrokken
13 Verwantschap met de werkgever:  geen verwantschap  eerste graad (ouders en kinderen)
voorwerpen (bijvoorbeeld: gereedschap, machine, uitrusting, materialen, voorwerpen, instrumenten, stoffen, enz.).
 andere (vb. oom, grootouders)
```

### fod-withholding-summary p-39168b501d50d68e112c51c8 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Hoe schulden nagaan?
Ga na of de aannemer of de onderaannemer fiscale of niet-fiscale (of sociale) schulden heeft via checkinhoudingsplicht.be(externe link).
Voor meer informatie over deze dienst en over het doorstorten van de inhouding kunt u terecht in de FAQ onder deze samenvatting.
```

### fod-withholding-summary p-59fec9d82d85eaa7892ee225 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Wat gebeurt er bij het niet naleven van de inhoudingsplicht?
De opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve geldboete gelijk aan het dubbel van het bedrag dat had moeten worden ingehouden en doorgestort5,
hoofdelijk aansprakelijk gesteld te worden (in zekere mate) voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant6.
Voor meer informatie: MyMinfin(externe link) (pagina 'Interactievediensten').
```

### fod-withholding-summary p-b369cdfc92fec052536787f2 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Voetnoten
1 Artikel 20, §2 van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de btw.
2 Artikel 1 van het koninklijk besluit van 27 december 2007 tot uitvoering van artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, hierna WMGI, en/of de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992, hierna WIB 92, oud, en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, zoals gewijzigd bij het koninklijk besluit van 20.12.2019 tot uitvoering van het WMGI, en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
3 Artikel 2 van het voornoemde koninklijk besluit van 27 december 2007.
4 Artikel 55 WMGI en/of het artikel 403 WIB 92, oud.
5 Artikel 393, §1 en 2 WIB 92 en/of artikel 404 WIB 92, oud.
6 Artikel 54 WMGI en/of artikel 402 WIB 92, oud.
```

### fod-withholding-summary p-e68feaa3cde47573efd4cb06 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Bouwsector
Lees Meer
```

### income-tax-code-art-393 p-5f13b20ad18091899bc5c935 (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Art. 393 treedt in werking op 01.01.2020 (art. 46 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### income-tax-code-art-393 p-b55a2e2c2d639a2d1ab69421 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 1. De ambtenaren van de administratie van de Federale Overheidsdienst Financiën belast met de vestiging van de inkomstenbelastingen gaan na of de inhoudings- en stortingsplicht bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen wordt nageleefd door de opdrachtgever en de aannemer.
```

### income-tax-code-art-393 p-356c3025394cc8e9456234bb (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 2. Wanneer de stortingen bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen niet werden verricht, wordt het verschuldigde bedrag verdubbeld en binnen de in artikel 354 bedoelde termijn als administratieve geldboete ingekohierd lastens de overtreder.
De Koning kan bepalen onder welke voorwaarden de geldboete kan worden verminderd.
```

### recovery-code-art-54 p-1f5aee173bfe0139abf7b3ce (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Artikel 54, Wetboek Invordering
```

### recovery-code-art-54 p-aa3280b3d544dc879473d44f (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Art. 54 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-54 p-8b1b19126d574efa3707e54d (cited by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
Artikel 54 gewijzigd door artikel 35 van de wet d.d. 10.02.2026 (B.S.: 27.02.2026; Numac: 2026001286). Inwerkingtreding: 09.03.2026
```

### recovery-code-art-54 p-5998899fe58a59894274c8f7 (context by lk-90c1b646-8b68-4bd7-acd9-5011f1ee2bef)

```text
§ 1. De opdrachtgever die, voor de in artikel 53, eerste lid, 1°, vermelde werken een beroep doet op een aannemer die fiscale en niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de schulden van zijn medecontractant.
```

### fps-employment-posting-sheet-pc124-en p-99aa273b1a89e44f0c314ec5 (context by lk-42394860-7661-4908-887c-4eab4d988112)

```text
§ 2. The employer is obliged to contribute to the costs incurred by the manual worker. Such
intervention shall take the form of reimbursement of travel expenses, calculated on the basis of
railway fares, where the manual worker travels by their own means. It is supplemented by a mobility
allowance, which the manual worker also receives when they travel with a vehicle provided by the
employer.
A worker who travels by bicycle shall receive a bicycle travel allowance instead of reimbursement of
travel expenses and the mobility allowance.
Where the employer makes a vehicle available for travel, workers shall be reimbursed travel expenses
as provided for below for any journey between their home and the place of collection and shall receive
a mobility allowance for the entire journey. The "place of collection" is: the place agreed at company
level from which and to which the worker may use the vehicle provided by the employer.
```

### fps-employment-posting-sheet-pc124-en p-a22e291fe102061e9a39a9ff (cited by lk-42394860-7661-4908-887c-4eab4d988112)

```text
Art. 3. The amount of the employer's contributions is calculated on the basis of the actual number of
kilometres travelled. The method and procedures for calculating the actual distance travelled shall be
determined in consultation at company level.
In the case of train journeys, the distance actually travelled will always be equal to the number of
kilometres mentioned on the train map or on the SNCB's website (distance to be consulted via the
“zoek biljetten en abonnementen/Recherche billets et abonnements" module under
“vervoersbewijzen/titres de transport" on www.belgiantrain.be).
JC 124 24
Latest modification: 13/10/2026
If the method of calculation is not fixed at company level or in the event of a dispute, the number of
kilometres to be compensated is then determined with the help of the Google Maps route planner,
which is available on the Internet (https://www.google.be/maps). When using this route planner, the
actually travelled journey must be taken into account.
```

### fps-employment-posting-sheet-pc124-en p-73b71d22e5786f312ac47f5b (context by lk-42394860-7661-4908-887c-4eab4d988112)

```text
Art. 4. The reimbursement of travel expenses is effective from the first kilometre.
For manual workers who travel by train, the amount of the reimbursement of travel expenses is set out
in scale A. This scale determines the weekly amount due for the distance in kilometres mentioned on
the train card or on the SNCB website.
For manual workers who use a means of transport other than rail, the travel expense reimbursement
amount is taken from pay scale B. This scale determines the weekly amount due for the total distance
actually travelled per day.
The amount of the reimbursement of travel expenses mentioned in scales A and B shall be adjusted
each time the railway fares are changed. The new scales shall each time be the subject of a document
which, with the agreement of the signatory parties to this agreement, shall be deposited at the
Registry of the Administration of Collective Labour Relations of the Federal Public Service
Employment, Labour and Social Dialogue.
If the manual worker uses several means of transport (train, bus, private vehicle, etc.) for their journey,
the contribution must be calculated separately for the journey for which the worker uses the train
(scale A) and for the journey for which they use other means of transport (scale B), and the amounts
thus obtained are then added together.
```

### fps-employment-posting-sheet-pc124-en p-08b772c65195b9ece2fdfcf2 (context by lk-42394860-7661-4908-887c-4eab4d988112, lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Art. 8. Payment of the mobility allowance shall be made at the same time as the reimbursement of
travel expenses, thus supplementing the latter.
```

### fps-employment-posting-sheet-pc124-en p-13aec82843a65aa2736c1e24 (cited by lk-42394860-7661-4908-887c-4eab4d988112, lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Art. 9. The pay slip shall include the amount of the mobility allowance.
The employer is required to issue a written breakdown to the worker every month.
The breakdown shall include per day the actual number of kilometres travelled according to the
method of calculation applied by the employer in accordance with Article 3 of this collective labour
agreement and the amount granted. The detail shall be issued at the same time as the pay slip.
JC 124 26
Latest modification: 13/10/2026
The manual worker individually or the trade union delegation collectively may exempt the employer
from this obligation.
No changes shall be made to the existing provisions at company level relating to the method and
procedures for calculating the distance actually travelled.
Art.12. §1. This CLA comes into effect on 1 December 2019 and is concluded for an indefinite period.
Art.1 comes into effect on 1 January 2019.
```

### fps-employment-posting-sheet-pc124-en p-7a8c3d24f71275b4942f1c09 (context by lk-42394860-7661-4908-887c-4eab4d988112, lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
§3. By way of derogation from the first paragraph, the provisions of Articles 1 and 10 shall take effect
from January 1st, 2019 and shall be concluded for the same period of validity and subject to the same
conditions as those set out in §1.
4 Working hours
4.1 Working hours
Working hours on an annual basis: 38 hours.
* CLA of 22 December 2005 (78810) (R.D. 24/09/2006 – B.O.G. 15/12/2006)
This CLA comes into effect on 1 January 2006 for an indefinite period.
* CLA of 10 February 2022 (172954) (R.D. 08/01/2023- B.O.G. 30/03/2023), amended by CLA of 28 Oktober
2025 (196413) (he universal applicability of the CLA is requested)
This CLA comes into effect on 1 January 2023 and and ceases to be in force on 31 December 2026
* R.D. of 18 May 2022 setting the rest days granted to blue-collar workers employed by employers belonging to
the Joint Committee for Construction as a reduction in working hours (B.O.G. 13/06/2022)
4.2 Public Holidays
10 Public Holidays (R.D.18 April 1974 art.1) :
• New Year's Day (1/1)
• Easter Monday
• Labour Day (1/5)
• Ascension
• Whit Monday
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-42394860-7661-4908-887c-4eab4d988112, lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-42394860-7661-4908-887c-4eab4d988112, lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-42394860-7661-4908-887c-4eab4d988112, lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-c2ba45ddbf2eeb0f0158a3b2 (context by lk-42394860-7661-4908-887c-4eab4d988112)

```text
het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit
verstaan de op ondernemingsniveau afgesproken convenu au niveau de l'entreprise à partir duquel et
plaats van waaruit en tot waar de arbeider gebruik jusqu'où l'ouvrier peut utiliser le véhicule mis à
maakt van het voertuig dat de werkgever ter disposition par l'employeur.
beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (cited by lk-42394860-7661-4908-887c-4eab4d988112)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (context by lk-42394860-7661-4908-887c-4eab4d988112)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

### fps-employment-posting-sheet-pc124-en p-891bdc520601501374b692d2 (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 2. Without prejudice to the scope of the other joint committees, the working conditions set out in
this CLA also apply to the blue collar workers employed by portions of companies referred to in Article
1, performing work not covered by the building sector, but which substantially contribute to the
achievement of the main activity of those companies.
```

### fps-employment-posting-sheet-pc124-en p-1451bf3bdfa57e2783cc87ec (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies.
2.1.2.2 Category I
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### fps-employment-posting-sheet-pc124-en p-595a7b41c5c81f32cfa38146 (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 2 Without prejudice to the scope of the other joint committees, the working conditions set out in
this CLA also apply to the blue collar workers employed by portions of companies referred to in Article
1, performing work not covered by the building sector, but which substantially contribute to the
achievement of the main activity of those companies.
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-d35665891145d7241389b6c1 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 1. Under "blue collar workers" are to be understood: the male and female blue collar workers
employed under a contract for blue collar workers referred to in Article 2 of the Act of 3 July 1978 on
the employment contracts.
```

### fps-employment-posting-sheet-pc124-en p-5a40cd4404e0e2c0dcee2f48 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 1. Under "blue collar workers" are to be understood: the male and female blue collar workers
employed under a contract for blue collar workers referred to in Article 2 of the Act of 3 July 1978 on
the employment contracts.
```

### fps-employment-posting-sheet-pc124-nl p-e32b843d513904262b4b26ab (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden
bepaald in deze CAO ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen,
zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die
in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### fps-employment-posting-sheet-pc124-nl p-b8cb2c3db9302475c07b874e (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO.
2.1.2.2 Categorie I
Art.4. Tot de categorie I behoren:
• de arbeiders die instaan voor de uitvoering van zeer eenvoudige werken, zoals de opruiming
van de bouwplaats, het reinigen van de gebouwen en van de keet, alsmede de uitvoering van
werken waarvoor geen enkele specialisatie vereist is, zoals voor het verplaatsen van materieel
en materialen;
• de arbeiders die hun beroepsloopbaan beginnen en die geen bouwdiploma na voltijds
onderwijs hebben behaald, alsook diegenen die een opleiding gevolgd hebben met vrucht in
het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze
arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid
en verhoogt, in geval van gunstige evaluatie, het loon tot minimaal dat van categorie I A.
PC 124 8
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-b1bf62a76edab3db64df4fe8 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
2.1.2.3 Categorie I A
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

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

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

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

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### pc124-cao-2014-06-12-worker-categories p-1dbf905e94f55dc1a755acb1 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Artikel 2. Onverminderd de bevoegdheid van de an- Article 2. Sans préjudice de la compétence des au-
dere paritaire comités, zijn de arbeidsvoorwaarden tres commissions paritaires, les conditions de travail
bepaald in deze CAO ook van toepassing op de ar- stipulées dans la présente convention collective de
beiders in dienst van gedeelten van ondernemingen, travail s'appliquent également à la main-d'œuvre oc-
zoals bedoeld in artikel 1, die werken uitvoeren die cupée dans les sections des entreprises visées à
niet gerekend worden tot het bouwbedrijf, maar die in l'article 1 er pour l'exécution de travaux qui ne relèvent
wezen bijdragen tot de verwezenlijking van de hoofd- pas de l'industrie de la construction, mais qui servent
bedrijvigheid van die ondernemingen. essentiellement à la réalisation de l'objet principal de
l'activité de ces entreprises.
```

### pc124-cao-2014-06-12-worker-categories p-2ecfcfdbc0f61a3e6a642827 (cited by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Artikel 3. Een aanvullende overeenkomst regelt be- Article 3. Une convention complémentaire régit cer-
paalde arbeidsvoorwaarden van de aan boord van taines des conditions de travail des ouvriers occupés
het baggermaterieel tewerkgestelde arbeiders, als- à bord du matériel de dragage, ainsi que des ouvriers
mede van de arbeiders die na het aanleggen van de occupés à la déverse après confection des digues, à
deen op het stort zijn tewerkgesteld, met uitzonde- l'exclusion de ceux occupés à la préparation de la
ring van diegenen die tewerkgesteld zijn aan de voor- déverse et au surhaussement des digues.
bereiding van het stort en aan het ophogen van de
dijken.
Een andere aanvullende overeenkomst regelt be- Une autre convention complémentaire régit certaines
paalde arbeidsvoorwaarden van de arbeiders tewerk- des conditions de travail des ouvriers occupés dans
gesteld in de betoncentrales die stortklaar beton pro- les centrales à béton qui produisent et fournissent du
duceren en leveren aan derden. béton préparé à des tiers.
Voor de bij deze aanvullende overeenkonnsten niet Les cas non visés par ces conventions complémen-
beoogde gevallen, geldt de huidige CAO. taires tombent sous l'application de la présente con-
vention collective de travail.
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers — 1
Hoofdstuk 2 — Categorieén van arbeiders: Chapitre 2 — Catégories d'ouvriers:
definities définitions
```

### pc124-cao-2014-06-12-worker-categories p-5949c77240f8785fc55561c2 (context by lk-449a4d14-898d-4750-8797-4e1ee749b6b7)

```text
Artikel 4. Categorie I Article 4. Catégorie I
Tot de categorie I behoren de arbeiders: Appartiennent à la catégorie I:
de arbeiders die instaan voor de uitvoering van les ouvriers qui sont chargés de l'exécution de tra-
zeer eenvoudige werken, zoals de opruiming van vaux très simples, tels que le déblai du chantier,
de bouwplaats, het reinigen van de gebouwen en le nettoyage des bâtiments et des baraques, ainsi
van de keet, alsmede de uitvoering van werken que de l'exécution de travaux ne nécessitant au-
waarvoor geen enkele specialisatie vereist is, zo- cune spécialisation, tels que la manutention du
als voor het verplaatsen van materieel en materi- matériel et des matériaux;
alen;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profession-
en die geen bouwdiploma na voltijds onderwijs nelle et qui ne disposent pas d'un diplôme cons-
hebben behaeld, alsook diegenen die een oplei- truction après avoir suivi l'enseignement à temps
ding gevolgd hebben met vrucht in het kader van plein, ainsi que ceux qui ont suivi avec fruit une
het industrieel leerlingenwezen en de elterneren- formation dans le cadre de l'apprentissage indus-
de bouwopleiding. Voor deze arbeiders evalueert triel et l'apprentissage construction. Après 9 mois
de werkgever uiterlijk na 9 maanden de graad van tout au plus, l'employeur évalue le degré de com-
beroepsbekwaamheid en verhoogt, in geval van pétence professionnelle qu'ont atteint ces ouvriers
gunstige evaluatie, het loon tot minimaal dat van et augmente leur salaire dans le cas d'une éva-
categorie I A. luation positive, jusqu'au moins celui de la catégo-
rie I A.
```

### fps-employment-posting-sheet-pc124-en p-714fdb1e8832d7c4d0ae4e2b (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
another joint committee;
• Real estate companies;
• Production of asphalt to be used only for the construction of roads, in plants specially
equipped to that end;
• Formwork and/or concrete release works;
• Swimming pools installation;
• Injections in façades and/or walls, except the preparation of the necessary chemical products
and their subsequent application provided that the application of these products requires a
particular knowledge of chemical processes or techniques;
• Pointing works on bridges and/or roads, except the preparation of the necessary chemical
products and their subsequent application provided that the application of these products
requires a particular knowledge of chemical processes or techniques;
• Concrete and/or concrete resin repair works, except the preparation of the necessary
chemical products and their subsequent application provided that the application of these
products requires a particular knowledge of chemical processes or techniques;
• Use of chemical products during the construction process and/or the upkeep and restoration
of buildings, except the preparation of the necessary chemical products and their subsequent
application provided that the application of these products requires a particular knowledge of
chemical processes or techniques;
• Covering and/or watertight making of buildings and structures, except the preparation of the
```

### fps-employment-posting-sheet-pc124-en p-d3e6aa8505422bb9cbdec621 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
necessary chemical products and their subsequent application provided that the application
of these products requires a particular knowledge of chemical processes or techniques;
• Soil remediation works, which do not imply the use of specific chemical processes, including
ex situ and in situ cleaning, the storage and/or treatment of the removed and transported
earth;
• Treatment of inert and non-hazardous waste in plants especially used for the treatment of
waste resulting from construction works;
b) Enterprises whose activity is the manufacture and installation or the installation only of all
kinds of wooden objects and products meant to become immovable by their intended use.
Also fall within the scope of this joint committee: the enterprises (in other words, natural or legal
persons or individuals) which usually do not perform any activity in the construction sector but
occasionally carry out construction works for their own account, by appealing to construction workers
specially hired for that purpose, in order to sell the building, in full or in part. The competence of the
joint committee is restricted to the duration of the works and to the aforementioned workers.
This joint committee is not responsible for the seagoing personnel of enterprises performing activities
of dredging at sea.
JC 124 6
Latest modification: 13/10/2026
2 Remuneration
2.1 Wage scale (gross)
```

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-fr p-d5cc1292d12090ac7c9a2b58 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• la pose de clôtures ;
• les travaux de taille de pierre, à l'exclusion de ceux relevant de la Commission paritaire de
l'industrie des carrières ;
• le transport par eau éventuellement effectué par une des entreprises visées ci-dessus pour la
réalisation de l'objet normal de cette entreprise ;
• les entreprises d'investigation marine et fluviale, pour autant que celles-ci ne relèvent pas
d'une autre commission paritaire ;
• les entreprises immobilières ;
• la préparation d'asphalte exclusivement pour la construction de routes dans des centrales
spécialement équipées à cette fin ;
• les travaux de coffrage et/ou de décoffrage ;
• les travaux d'installation de piscines ;
• l'injection de façades et/ou de parois, à l'exception de la préparation des produits chimiques y
nécessaires et leur application subséquente pour autant que l'application de ces produits
nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• la confection de joints à des ponts et/ou des routes, à l'exception de la préparation des
produits chimiques y nécessaires et leur application subséquente pour autant que
l'application de ces produits nécessite une connaissance particulière de procédés ou de
techniques chimiques ;
• la réparation du béton et/ou de résine de béton, à l'exception de la préparation des produits
```

### fps-employment-posting-sheet-pc124-fr p-caed7390d27660204b112ef4 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• la mise en œuvre de produits chimiques dans le procédé de construction et/ou dans
l'entretien ou la restauration de bâtiments, à l'exception de la préparation des produits
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• la couverture et/ou l'étanchéité à l'eau de constructions et d'ouvrages d'art, à l'exception de la
préparation des produits chimiques y nécessaires et leur application subséquente pour autant
que l'application de ces produits nécessite une connaissance particulière de procédés ou de
techniques chimiques ;
• les travaux d'assainissement du sol, pour lesquels ne sont pas utilisés des procédés
chimiques spécifiques, y compris le nettoyage ex situ et in situ, le stockage et/ou le traitement
de terre enlevée et transportée ;
• le traitement de déchets inertes et non-dangereux dans des installations servant
particulièrement aux déchets provenant de travaux de construction ;
b. les entreprises dont l'activité est la fabrication ainsi que le placement ou uniquement le placement
de tous objets et produits en bois destinés à devenir immeubles par destination.
Relèvent également de la compétence de la commission paritaire, les entreprises à savoir les
personnes physiques ou morales, ou les particuliers, qui normalement n'exercent pas d'activités dans
le secteur de la construction, mais qui exécutent occasionnellement des travaux de construction pour
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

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

### joint-committee-pc124-royal-decree-1975 p-5091a6aa3e0cc6d2116837ba (cited by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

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

### joint-committee-pc124-royal-decree-1975 p-8db58eaaf91773b388b60d71 (context by lk-80446ba7-47fb-4f5b-8dea-d57a375f5a8e, lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Art. 2. Het Paritair Comité voor het bouwbedrijf bestaat uit (vierendertig) gewone en (vierendertig) plaatsvervangende leden. <KB 07-05-1975>
```

### fps-employment-posting-sheet-pc124-en p-04da8b3d83423cf8d15a45d4 (context by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Article 1. The joint committee is responsible for the workers whose occupation is mostly of a manual
nature and for their employers, and this for:
a) Enterprises whose normal purpose is to execute construction, alteration, completion, upkeep,
repairing and demolition works of buildings;
• Enterprises and individuals constructing buildings repeatedly for their own account or in order
to sell these buildings;
• Enterprises whose normal purpose is to hire equipment to the aforementioned enterprises;
• Enterprises whose normal purpose is the wholesale trade of new or recycled building
materials, except the enterprises whose workers fall within the remit of another joint
committee because of the specific nature of the sold equipment.
• “Wholesale trade of building materials” shall refer to the purchase, sale, transport, storage,
packaging and all the other activities related to the trade of building materials.
• “Building materials” shall refer to the raw materials, finished materials and the material used
for the construction, upkeep or repair of buildings.
The joint committee is not responsible for the enterprises classified in the same category as
enterprises performing exclusively logistics activities on behalf of third parties as defined in the scope
of the Joint committee for Transport and Logistics, except if these activities are an integral part of a
trading activity;
• Enterprises whose normal purpose is to treat, store, sort and transform the waste, other debris
and earth resulting from these activities during the works, whatever the used techniques and
```

### fps-employment-posting-sheet-pc124-en p-47c957955013400e8f33dcfa (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
products are, except the recycling or/and transformation of synthetic or chemical products
waste, as well as the industrial exploitation, treatment and recycling of waste, by-products and
remnants through physics-chemical and/or chemical processes;
• Consultancy offices for soil analysis and stability studies.
The following activities are classified among the works carried out by these enterprises or assimilated
to such works:
• Maritime and fluvial works, including the refloating of ships and boats and wrecks removal;
• Dredging works;
JC 124 4
Latest modification: 13/10/2026
• Excavation and/or earth-moving works, including drilling, boring, well sinking, drainage,
groundwater level lowering, groundwater purification resulting from excavating and
earthmoving works;
• Foundation works, including piles, sheet piling and ground consolidation works through all
kinds of systems;
• Works related to roads, airplane runways, bicycle lanes; pointing, cobbling and installation of
roadsigns and markings;
• Masonry and concrete works, boiler masonry, industrial furnaces and similar structures, as
well as factory chimneys and sewers construction;
• Production and installation of prefabricated products when these activities are performed by
```

### fps-employment-posting-sheet-pc124-en p-2b16c88961bad4436d0d111c (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
the enterprise as a main activity;
• Installation of prefabricated products;
• Restoration, cleaning and washing of façades and monuments;
• Demolition and levelling works, including demolition and/or withdrawal of asbestos or
asbestos-containing materials;
• Asphalting and tarring works;
• Tiles and mosaic laying and all kinds of floor and wall covering works except with wood;
• Plastering and coating works;
• Repointing works;
• Stucco and staff works;
• Thermal and/or sound insulation work, except the preparation of the necessary chemical
products and their subsequent application provided that the application of these products
requires a particular knowledge of chemical processes or techniques;
• Roofing works;
• Carpentry works, except the assembly of steel structures;
• Glazing, mirror and stained-glass windows works and implementation of all kinds of
transparent or translucent materials (including, besides the fixing of window panes, glass,
mirrors, stained-glass windows and all kinds of transparent or translucent materials and the
construction of transparent concrete walls and coating, the preparatory and ancillary works
for the execution of these activities);
```

### fps-employment-posting-sheet-pc124-en p-9ec4478a6156c0dbeff9c03f (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• Painting, decoration and wallpapers works;
• Marble works;
• Heating, ventilation and air-conditioning installation works;
• Sanitary works, including the installation of water purification plants;
• Railways construction and maintenance;
• Scaffolding installation works;
• Adaptation works in order to lay out sport and recreation grounds, parks, gardens, except
when these works constitute the ancillary activity of an enterprise falling within the remit of
the Joint committee for horticultural enterprises;
• Laying of various types of underground pipes, such as water supply system or electric cables;
• Concrete making in plants specially equipped to that end and/or delivery of concrete to users;
JC 124 5
Latest modification: 13/10/2026
• Manufacture and installation of ornamental mantelpieces;
• Fences installation;
• Stone cutting works, except those falling within the scope of the Joint committee for the
quarrying industry;
• Waterborne transport, carried out if necessary by one of the aforementioned enterprises in
order to achieve the normal purpose of this enterprise;
• River and sea investigation enterprises, provided that they do not fall within the scope of
```

### fps-employment-posting-sheet-pc124-fr p-b1a28a8a2ad714e296ad38d7 (context by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
Article 1er compétente pour les travailleurs dont l'occupation est de caractère principalement manuel
et leurs employeurs, et ce pour :
a. les entreprises qui ont pour objet normal l'exécution de travaux d'édification, de transformation,
d'achèvement, d'entretien, de réparation ou de démolition de constructions :
• les entreprises et particuliers qui construisent de façon répétée des bâtiments pour leur
propre compte ou en vue de la vente de ces bâtiments ;
• les entreprises qui ont pour objet normal la location aux entreprises mentionnées ci-avant de
matériel ;
• les entreprises qui ont pour objet normal le commerce de gros de matériaux de construction
neufs ou de récupération, à l'exception des entreprises dont les ouvriers qui, de par la nature
spécifique des matériaux vendus, ressortissent sous une autre commission paritaire.
Par commerce de gros de matériaux de construction, on entend : l'achat, la vente, le transport, le
stockage, l'emballage et toutes les autres activités qui sont liées au commerce de matériaux de
construction.
On entend par matériaux de construction : les matières premières, les matériaux finis et le matériel
pour l'édification, l'entretien ou la réparation de constructions.
La commission paritaire n'est pas compétente pour les entreprises assimilées aux entreprises qui
exercent pour le compte de tiers exclusivement des activités logistiques tel que défini dans le champ
de compétence de la Commission paritaire du transport et de la logistique, sauf si ces activités
constituent un élément indissociable d'une activité de commerce :
```

### fps-employment-posting-sheet-pc124-fr p-dff8a330b9fe75ac23da43ba (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• les entreprises qui ont pour objet normal le traitement, le stockage, le triage et la
transformation de déchets, d'autres résidus et de terre qui en résultent pendant ces travaux,
quels que soient les techniques et produits appliqués, à l'exception de la récupération et/ou
de la transformation de déchets de produits synthétiques ou autres produits chimiques, ainsi
que l'exploitation, le traitement et la récupération industriels de déchets, sous-produits et
résidus par des procédés physico-chimiques et/ou chimiques;
• les bureaux d'étude pour l'analyse du sol et les études de stabilité.
Sont rangés parmi les travaux effectués par ces entreprises ou assimilés à de pareils travaux :
• les travaux maritimes et fluviaux, y compris le renflouage de bateaux et navires ainsi que
l'enlèvement d’épaves ;
• les travaux de dragage ;
• les travaux de terrassements et/ou de déblai, y compris les travaux de forage, de sondage, de
fonçage de puits, de drainage et de rabattement de la nappe aquifère et d'épuration des eaux
souterraines résultant des travaux de terrassement et/ou de fouille ;
CP 124 4
Dernière adaptation: 13/10/2026
• les travaux de fondation, y compris pieux, palplanches et travaux de consolidation du sol par
tous systèmes ;
• les travaux de route, de piste d'aviation, de pistes cyclables, de jointoyage, de pavage et
d'installation de signalisation routière ;
```

### fps-employment-posting-sheet-pc124-fr p-cbc2ebb03757a58b682b095e (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
• les travaux de maçonnerie et de béton, ainsi que les maçonneries de chaudières, fours
industriels et autres ouvrages analogues et la construction d'égouts et de cheminées d’usines;
• la fabrication ainsi que le placement d'éléments préfabriqués lorsque ces activités sont
exercées en ordre principal par l’entreprise ;
• le placement d'éléments préfabriqués ;
• les travaux de restauration, de nettoyage et de lavage des façades et monuments ;
• les travaux de démolition et d'arasement y compris la démolition et/ou le retrait d'asbeste ou
de matériaux contenant de l’asbeste ;
• les travaux d'asphaltage et de bitumage ;
• les travaux de carrelage et de mosaïque et tous autres travaux de revêtement des murs et du
sol, le bois excepté ;
• les travaux de plafonnage et d’enduits ;
• les travaux de rejointoyage ;
• les travaux de stuc et de staff ;
• les travaux d'isolation thermique et/ou acoustique, à l'exception de la préparation des produits
chimiques y nécessaires et leur application subséquente pour autant que l'application de ces
produits nécessite une connaissance particulière de procédés ou de techniques chimiques ;
• les travaux de couverture de constructions ;
• les travaux de charpenterie, à l'exception du montage de charpentes métalliques ;
• les travaux de vitrerie, de miroiterie, de vitraux et la mise en œuvre de tous les matériaux
```

### fps-employment-posting-sheet-pc124-fr p-830578ca4e5ccb6833532ecc (cited by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

```text
translucides ou transparents (comprennent outre les travaux de pose de vitrerie, de glace, de
miroiterie, de vitraux, de toutes autres matières translucides ou transparentes et la
construction de parois et couvertures en béton transparent, les travaux préparatoires et
accessoires à leur exécution);
• les travaux de peinture, décors et tapissage ;
• les travaux de marbrerie ;
• les travaux d'installation de chauffage, de ventilation et de conditionnement d’air ;
• les travaux d'installations sanitaires y compris les installations d'épuration des eaux ;
• les travaux d'installation et d'entretien de voies ferrées ;
• les travaux d'installation d’échafaudages ;
• les travaux d'appropriation en vue de la création de plaines de jeux, de sports, de parcs et de
jardins, sauf lorsque ces travaux constituent l'activité accessoire d'une entreprise
ressortissant à la Commission paritaire pour les entreprises horticoles ;
• les travaux de pose de canalisations souterraines diverses, telles que distribution d'eau,
câbles électriques ;
CP 124 5
Dernière adaptation: 13/10/2026
• la confection du béton dans des centrales spécialement équipées à cette fin et/ou la livraison
de béton aux utilisateurs ;
• la fabrication et/ou le placement de cheminées ornementales ;
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (context by lk-96069362-7d1c-4c7a-9d15-ae70c24b5855)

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

### fps-employment-posting-sheet-pc124-en p-6f195a710def9d1c0ab605dd (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### fps-employment-posting-sheet-pc124-en p-3c1444c69cc4a3119acd70e8 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### fps-employment-posting-sheet-pc124-en p-64807aaa6661ed3ad0e1451c (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### fps-employment-posting-sheet-pc124-fr p-b2d961c6fef18176a4f06daa (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### fps-employment-posting-sheet-pc124-fr p-2e11a8c0aefc76448c6aa7ae (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-de12268b-a577-454e-9707-0dfe146fd270; excerpt; retrieve the complete passage with source.passages)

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

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-de12268b-a577-454e-9707-0dfe146fd270)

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

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-de12268b-a577-454e-9707-0dfe146fd270)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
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

### fps-employment-posting-sheet-pc124-fr p-4462aed9ba9c466c0ba3f7fd (cited by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c, lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2, lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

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

### fps-employment-posting-sheet-pc124-fr p-ff2699cf7b10db63bdb7535b (cited by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c, lk-75e58ef1-3028-45d7-bb64-027aa2724768, lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2, lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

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

### fps-employment-posting-sheet-pc124-fr p-86e484035cf6a1fea02043f5 (cited by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c, lk-75e58ef1-3028-45d7-bb64-027aa2724768)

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

### fps-employment-posting-sheet-pc124-fr p-d34c5f948629c56b9d7a4ec4 (context by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c, lk-75e58ef1-3028-45d7-bb64-027aa2724768)

```text
CP 124 35
Dernière adaptation: 13/10/2026
• Office patronal d’organisation et de contrôle des régimes de sécurité d’existence (en abrégé
OPOC)
Rue du Lombard, 34-42
1000 BRUXELLES
Tél.: +32 (0) 2 54.55.639
Fax: +32 (0) 2 54.55.903
foreign@opoc-pdok.be
• Fonds de sécurité d'existence des ouvriers de la construction (fbz-fse Constructiv)
Rue Royale, 132 boîte 1
1000 BRUXELLES
Tél.: +32 (0) 2 20.96.565
Fax: +32 (0) 2 20.96.500
fbz@constructiv.be
http://www.constructiv.be
CP 124 36
```

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (context by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c, lk-75e58ef1-3028-45d7-bb64-027aa2724768)

```text
niet vergelijkbaar is overeenkomstig het non conformément à l'alinéa précédent, et
voorgaande lid, en deelt zijn bevindingen mee aan communique ses constatations à l'employeur
de buitenlandse werkgever. In voorkomend geval étranger. Le cas échéant, l'employeur étranger
bezorgt de buitenlandse werkgever aan het fournit des informations nécessaires
voormelde inningsorganisme, op verzoek van deze complémentaires à l'organisme de perception
laatste, de nodige bijkomende inlichtingen. susmentionné, à la demande de ce dernier.
De bevinding van het voormelde inningsorganisme La constatation de l'organisme de perception
dat de bepalingen van deze overeenkomst over de susmentionné que les dispositions de la présente
betaling van de bijdragen en de uitgifte en de convention concernant le paiement des cotisations
valorisatie van de getrouwheidszegels niet van et l'émission et la valorisation des timbres fidélité
toepassing zijn op een buitenlandse werkgever, ne s'appliquent pas à un employeur étranger, vaut
geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat die buitenlandse werkgever lesquelles cet employeur étranger ne verse malgré
toch geen vergelijkbare premie betaalt." tout pas de prime comparable."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c, lk-75e58ef1-3028-45d7-bb64-027aa2724768)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c)

```text
Artikel 25. De Patronale Dienst voor Organisatie Article 25. Dans les conditions prévues à l'article
en Kontrole van de Bestaanszekerheidsstelsels, 23 des statuts du Fonds de sécurité d'existence
vereniging zonder winstbejag, is onder de bij artikel des ouvriers de la construction, l'Office patronal
23 van de statuten van het Fonds voor d'organisation et de contrôle des régimes de
Bestaanszekerheid van de Werklieden uit het sécurité d'existence, association sans but lucratif,
Bouwbedrijf gestelde voorwaarden, belast met de est chargé de l'organisation administrative,
administratieve, boekhoudkundige en financiôle comptable et financière des opérations résultant de
organisatie van de verrichtingen welke voortvloeien l'application de la présente convention collective
uit de toepassing van deze collectieve de travail.
arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde Il se fait notamment remettre par les organismes
betalingsinstellingen, de nodige rechtvaardigings- de paiement visés à l'article 21 les états justificatifs
staten met het oog op de toekenning van de nécessaires en vue de leur faire attribuer les
bedragen die deze instellingen nodig hebben om sommes dont ces organismes ont besoin pour faire
hun verplichtingen na te komen. face à leurs obligations.
Hoofdstuk 8 — Geldigheidsduur Chapitre 8 — Durée de validité
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c)

```text
Artikel 24. Deze collectieve arbeidsovereenkomst Article 24. La présente convention collective de
treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les
bepalingen over het opmaken en verzenden van nouvelles dispositions concernant l'élaboration et
de documenten van de zegels zijn van toepassing l'envoi des documents des timbres s'appliquent à
voor elke uitgifte van zegels vanaf die datum, ook toutes les émissions de timbres à partir de cette
met betrekking tot voorbije dienstjaren. date, y compris celles relatives aux exercices
précédents.
Deze overeenkomst vervangt de collectieve La présente convention remplace la convention
arbeidsovereenkomst van 13 september 2007 collective de travail du 13 septembre 2007 relative
betreffende de toekenning van getrouwheidszegels à l'octroi des timbres fidélité et intempéries
en weerverletzegels (registratienummer: (numéro d'enregistrement: 87528/C0/1240000).
87528/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 9
cI
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-1de2e5d6-d16b-4247-a0f5-96386f64244c)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### fps-employment-posting-sheet-pc124-fr p-48e27f37cbe03af5d42046f5 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
§ 6. Le chauffeur qui ne conduit pas de personnel et qui ne répond pas aux conditions fixées au § 4,
reçoit l'indemnité "passager", comme fixée au § 3.
```

### fps-employment-posting-sheet-pc124-fr p-5051811705a77249da581e06 (cited by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
Article 6. Le travailleur qui se déplace à vélo reçoit une indemnité de déplacement à bicyclette au lieu
d'un remboursement des frais de déplacement et de l'indemnité de mobilité visés aux articles 4 et 5 de
cette convention collective de travail.
L'indemnité de déplacement à bicyclette s'élève à 0,32 euros par kilomètre effectivement parcouru.
Par dérogation à l'alinéa précédent, le montant de l'indemnité de déplacement à bicyclette est égal au
montant par kilomètre fixé conformément à l'article 6 de la convention collective de travail n° 164,
conclu par le Conseil national du Travail le 24 janvier 2023, concernant l'intervention de l'employeur
pour les déplacements effectués à vélo par le travailleur entre son domicile et son lieu de travail, si ce
montant serait supérieur au montant fixé à l'alinéa précédent.
```

### fps-employment-posting-sheet-pc124-fr p-27b5c13eba752d218e1cba94 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
Art. 7. L'intervention patronale est scindée pour sa comptabilisation en deux parties. La première
concerne le déplacement normal courant entre le domicile et le siège social ou l'endroit de prise en
charge. La deuxième concerne le déplacement excédentaire jusqu'au chantier.
```

### fps-employment-posting-sheet-pc124-fr p-1eff2d88249700b155883a44 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
Art. 5. L'employeur peut se soustraire à l'obligation prévue à l'article 4, moyennant paiement, par jour
ouvrable, d'une indemnité de logement et d'une indemnité de nourriture.
Le montant des indemnités valables à partir du 1er juillet 2014 s'élève à :
• Indemnité de logement : 12,47 EUR ;
• Indemnité de nourriture : 26,11 EUR.
Ces montants sont adaptés au début de chaque trimestre à l'évolution de l’indice des prix à la
consommation. Les nouveaux montants des indemnités sont égaux aux montants de base, multipliés
par le nouvel indice et divisés par l’indice de départ
Pour l'application de l'alinéa 3, il faut entendre par :
• montants de base : les montants en vigueur au 1er juillet 2014 ;
• le nouvel indice : la moyenne des indices des prix à la consommation des deux premiers mois
du trimestre qui précède le trimestre au cours duquel l'adaptation a lieu;
• l'indice de départ : 100,355.
Toutefois, le montant de ces indemnités n'est modifié que lorsque l'incidence de la liaison à l'indice
implique les changements suivants :
a. une augmentation ou diminution de 0,02 EUR pour l'indemnité de logement ;
b. une augmentation ou diminution de 0,05 EUR pour l'indemnité de nourriture.
3.1.2 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-274536de03295477ba07d998 (cited by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
CP 124 25
Dernière adaptation: 13/10/2026
3.2 Frais de déplacement
CCT du 30 septembre 2019 (156421) (A.R. 06/09/2020 -M.B. 07/10/2020)
modifié par la CCT du 5 février 2026 (198496) (La force obligatoire est demandée.)
modifiée par la CCT du 26 juin 2023 (181686) (A.R. 01/09/2024 – M.B. 07/01/2025
(Art5§4 et art6 sont modifiés par la CCT 181686)
(Art6 est modifié par la CCT 198496)
```

### fps-employment-posting-sheet-pc124-fr p-3385c1e6d37875ec69a7f3c9 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
Article 1er. Les dispositions de cette convention collective de travail relatives à l'octroi d'une
indemnité de mobilité sont également d'application aux jeunes occupés avec un contrat dans le cadre
d'un régime d'alternance.
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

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

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-2da07e43-376d-4864-9952-ed9a291ede43)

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

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-2da07e43-376d-4864-9952-ed9a291ede43)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-2da07e43-376d-4864-9952-ed9a291ede43)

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

### fps-employment-posting-sheet-pc124-fr p-6ba438682406ab48d0d7db07 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Art. 31. Le respect de la durée hebdomadaire fixée à l'article 8 de cette convention s'opère :
• par l'introduction d'horaires de travail d'une durée inférieure à la durée hebdomadaire fixée à
l'article 8;
• et/ou par l'octroi de jours complets de repos rémunérés.
4.4.6 Dispositions communes aux régimes de travail flexibles
4.4.6.1 Section 1ère. Principes
```

### fps-employment-posting-sheet-pc124-fr p-a5222e31f4fe5526e7c20cca (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
Art. 36. Les ouvriers concernés par l'application d'un régime de travail visé au chapitre IV, section 2 ou
chapitre V doivent être occupés dans le cadre d'un contrat de travail à durée indéterminée ou d'un
contrat de travail pour un travail nettement défini.
4.4.6.2 Section 3. Respect de la durée moyenne de travail
```

### fps-employment-posting-sheet-pc124-fr p-c4cfd73decb2241a1c13e59a (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
Art. 48. La durée hebdomadaire moyenne de travail de 40 heures doit être respectée sur une période
ininterrompue de 12 mois.
L'employeur détermine le début et la fin de cette période dans son acte d’application ; à défaut, la
période est fixée du 1er avril au 31 mars de l'année suivante.
```

### fps-employment-posting-sheet-pc124-fr p-b32f6e9e59dd2a628dce8751 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
§ 2. Par dérogation au § 1er, les limites de début et de fin de la journée de travail dans les entreprises
du négoce des matériaux de construction, sont fixées, pendant la période allant du 1er avril au 31
octobre inclus, à 5 heures et 19 heures 30 pour les ouvriers préposés à la livraison des matériaux de
construction. Ce régime ne peut cependant être appliqué que si l'employeur en a introduit la demande
auprès de la Commission paritaire124.
4.4.9 Dispositions finales
```

### fps-employment-posting-sheet-pc124-fr p-dc271dbe78fc3d3e64dac854 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
Art. 58. La présente convention collective de travail entre en vigueur le 1 er janvier 2006. Elle est
conclue pour une durée indéterminée. (art.54 est modifié à partir du 1er octobre 2009)
CCT du 12 juin 2014 (123.050) (A.R. 10/04/2015 - M.B. 06/05/2015)
4.4.10 Objet de la CCT
```

### fps-employment-posting-sheet-pc124-fr p-30ecc4881ddf991c374898d9 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585, lk-89b35b69-578b-4781-8fc3-a42e423db89c)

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

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-4c9b464a-55ea-419a-89fe-e1bffa26a585)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (context by lk-75e58ef1-3028-45d7-bb64-027aa2724768)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (cited by lk-75e58ef1-3028-45d7-bb64-027aa2724768)

```text
Artikel 3. Artikelivan de voormelde cao van 12 Article 3. L'article 1er de la CCT précitée du 12
september 2013 wordt aangevuld met een § 3 die septembre 2013, est complété avec un § 3 rédigé
als volgt luidt: comme suit:
"Een buitenlandse werkgever is gehouden zich in "Un employeur étranger est tenu de s'inscrire
te schrijven bij het in artikel 6 bedoelde auprès de l'organisme de perception visé à l'article
inningsorganisme. 6.
Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation
aan voormelde verplichting door het verrichten van précitée par le biais de la déclaration Limosa, en
de Limosa-aangifte, in toepassing van Hoofdstuk 8 application du Chapitre 8 du Titre IV de la Loi-
van Titel IV van de Programmawet (I) van 27 programme (I) du 27 décembre 2006, dans
december 2006, waarin "bouw" is aangeduid als laquelle il indique que la "construction" est la
aard van de diensten verricht in het kader van de nature des services effectués dans le cadre du
detachering in België en de vraag beantwoord is of détachement en Belgique et dans laquelle il
aan de arbeider een premie betaald wordt die répond également à la question de savoir si une
vergelijkbaar is met het in deze cao bedoelde prime comparable à l'avantage du timbre fidélité
voordeel van de getrouwheidszegel. visé par la présente CCT est versée à l'ouvrier.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 2
Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime
vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
```

### fps-employment-posting-sheet-pc124-fr p-6c8862c65affe5fb580432f6 (context by lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
Art. 49. Les heures complémentaires ou crédit hebdomadaire visé aux articles 16 ou 30 sont
rémunérées au taux normal du salaire horaire de l'ouvrier concerné.
La rémunération de ces heures complémentaires est payée au moment de l'octroi des jours complets
de repos.
4.4.7 Autres régimes de travail
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (context by lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (context by lk-89b35b69-578b-4781-8fc3-a42e423db89c)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### fps-employment-posting-sheet-pc124-fr p-d566fbb70e0aa9732c82c820 (context by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
Art 7.§ 1'. L'employeur utilise, selon le cas, le formulaire d'adhésion intitulé "acte d'adhésion" ou
"convention collective d'adhésion", dont les modèles sont joints en annexe à cette CCT.
```

### fps-employment-posting-sheet-pc124-fr p-25dd2f3f72d0b5085867531b (cited by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
§ 2. Les entreprises qui n'ont pas de délégation syndicale et qui occupent moins de 50 travailleurs,
déclarés à l'O.N.S.S. au 30 juin de l'année qui précède celle de l'adhésion, utilisent le formulaire
d'adhésion ad hoc intitulé "acte d'adhésion".
```

### fps-employment-posting-sheet-pc124-fr p-468099ae48adba3c5ff7690e (cited by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
§ 3. Les autres entreprises utilisent le formulaire d'adhésion ad hoc intitulé "convention collective
d'adhésion".
```

### fps-employment-posting-sheet-pc124-fr p-8795f01178adfceef4543460 (context by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
Art. 8. Pour les entreprises visées à l'article 7, paragraphe 2, l'employeur communique à chacun de ses
ouvriers une copie de l'acte d'adhésion dûment complété.
Pendant 8 jours à dater de la communication visée à l'alinéa 1, l'employeur tient à la disposition des
ouvriers un registre où ceux-ci peuvent consigner leurs observations.
Pendant ce même délai de 8 jours, l'ouvrier ou son représentant peut également communiquer les
observations au chef de district de l'Inspection des lois sociales du lieu d'établissement de 'entreprise.
Le nom de l'ouvrier ne peut être ni communiqué, ni divulgué.
Au terme du délai de 8 jours visé au paragraphe 2, l’employeur :
• signe et date l'acte d’adhésion ;
• communique cet acte d'adhésion ainsi que le registre d'observations, visé au même alinéa, au
Président de la Commission paritaire de la construction.
La communication des documents visés à l'alinéa 1 er se fait en double exemplaire, la copie étant
certifiée conforme à l'original par l'employeur.
```

### fps-employment-posting-sheet-pc124-fr p-adea51e604822bf56a09f7c8 (cited by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2, lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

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

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### pc124-cao-2014-06-12-working-time-organisation p-acc7bbf57f64b7e2fda1c1e9 (cited by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation
vakbondsafvaardiging hebben en op 30 juni van syndicale et qui occupent moins de 50 travailleurs,
het aan de toetreding voorafgaande jaar minder déclarés à l'O.N.S.S. au 30 juin de l'année qui
dan 50 aan de R.S.Z. aangegeven werknemers précède celle de l'adhésion, utilisent le formulaire
fewerkstellen, gebruiken het ad hoc- d'adhésion ad hoc intitulé "acte d'adhésion".
toetredingsformulier met het opsc h rift
"toetredingsakte".
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (context by lk-c95c3716-090a-4efb-ac3f-c7b6f0e69bf2)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### fps-employment-posting-sheet-pc124-fr p-4905507ece6d8312ce79caa9 (context by lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Art. 8. Le paiement de l'indemnité de mobilité a lieu en même temps que le remboursement des frais
de déplacement, celui-ci étant ainsi complété.
```

### fps-employment-posting-sheet-pc124-fr p-453c3f00e7a90ff224ba7dc4 (cited by lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Art. 9. La fiche de salaire comprend le montant de l'indemnité de mobilité.
L'employeur est tenu de délivrer par mois un détail écrit à l'ouvrier.
Le détail comprend par jour le nombre réel de kilomètres parcourus selon le mode de calcul appliqué
par l'employeur conformément à l'article 3 de cette convention collective de travail et le montant
octroyé. Le détail est délivré en même temps que la fiche de salaire.
L'ouvrier individuellement ou la délégation syndicale collectivement peuvent dispenser l'employeur de
cette obligation.
Aucune modification n'est apportée aux dispositions existantes au niveau de l'entreprise et relatives
au mode et modalités de calcul de la distance réellement parcourue.
```

### fps-employment-posting-sheet-pc124-fr p-1c6c73c43d48822e1b529a03 (context by lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
Art. 12. § 1er. Cette convention collective de travail entre en vigueur le 1er décembre 2019 et est
conclue pour une durée indéterminée.
```

### fps-employment-posting-sheet-pc124-fr p-939bf664c53bf7f4c8b39508 (cited by lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
§3. Par dérogation au 1er alinéa, les dispositions des articles 1 et 10 produisent leur effets à partir du
1er janvier 2019 et sont conclues pour la même durée de validité et à la même condition qu'au §1 er.
4 Durée du travail
4.1 Durée du travail
Durée du travail hebdomadaire sur base annuelle : 38 h.
* CCT du 22 décembre 2005 (78.810) AR 24/09/2006 - MB 15/12/2006
Cette CCT entre en vigueur le 1er janvier 2006 pour une durée indéterminée.
CP 124 28
Dernière adaptation: 13/10/2026
* CCT du 10 février 2022 (172.954) AR 08/01/2023- MB 30/03/2023, modifiée par la CCT du 28 octobre 2025
(196413) (La force obligatoire de la CCT est demandée)
Cette CCT entre en vigueur le 1er janvier 2023 et prend fin le 31 décembre 2026
*Arrêté royal du 18 mai 2022 fixant les jours de repos accordés aux ouvriers occupés par les employeurs
ressortissant à la Commission paritaire de la construction à titre de réduction de la durée du travail (M.B.
13/06/2022)
4.2 10 Jours fériés légaux
(art.1 A.R. 18/04/1974) :
• Jour de l’an (1/1),
• Lundi de Pâques,
• Fête du Travail (1/5),
```

### fps-employment-posting-sheet-pc124-fr p-f7f2451942dedfa47cc7a946 (context by lk-cf42c986-9290-4051-91f4-b93612c09288)

```text
• Ascension,
• Lundi de Pentecôte,
• Fête nationale (21/7),
• Assomption (15/8),
• Toussaint (1/11),
• Armistice (11/11),
• Noël (25/12).
Décision du 10/02/2022 concernant le remplacement des jours fériés dans la période 2023-2026 (A.R.
01/04/2020- M.B. 02/05/2020)
Arrêté royal modifiant l'arrêté royal du 1er avril 2022 relative au remplacement des jours fériés dans la période
2023-2026 (A.R. 30/10/2025 -M.B. 10/11/2025)
Plus d’information sur notre site web :
https://emploi.belgique.be/fr/themes/international/detachement/conditions-de-travail-respecter-en-
cas-de-detachement-en-3
4.3 20 Jours de vacances légaux
Le nombre de jours de vacances légales auxquels le travailleur a droit est calculé annuellement en
fonction de la somme des jours de travail effectivement prestés et des jours de travail assimilés
pendant l'exercice de vacances.
Plus d’information sur notre site web :
https://emploi.belgique.be/fr/themes/international/detachement/conditions-de-travail-respecter-en-
```

### fps-employment-posting-sheet-pc124-fr p-c84836f975b370e365faedfe (context by lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

```text
§ 2. Le dossier est complet lorsqu'il comporte tous les documents et éléments déterminés par cette
convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (cited by lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

```text
Artikel 11. De Voorzitter van het Paritair comité Article 11. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 10 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion
toetredingsovereenkomst of -akte ais goedgekeurd est considéré comme ayant été approuvé.
beschouwd.
In geval van een gemotiveerde weigering tot En cas de refus motivé d'approbation dans le délai
goedkeuring binnen de in artikel 10 bedoelde visé à l'article 10, la convention ou l'acte
termijn, kan de toetredingsovereenkomst of -akte d'adhésion ne peuvent être considérés comme
niet worden beschouwd ais opgesteld in uitvoering ayant été établis en exécution de cette convention.
van deze overeenkomst.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -5
Areme 7 4t 41/ .1e/A eeid:
Hoofdstuk 4 — Wijziging van de CAO van 22 Chapitre 4— Modification à la CCT du 22
december 2005 décembre 2005
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (context by lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### holiday-royal-decree-2023-09-28 p-4bdc530efbc37f0188fbceea (context by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Handtekening
Gegeven te Brussel, 28 september 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
```

### holiday-royal-decree-2023-09-28 p-455d52c16fc22e8f99cfd63a (cited by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van werknemers, gecoördineerd op 28 juni 1971, artikel 9, § 1, tweede lid, laatstelijk gewijzigd bij de wet van 25 april 2014;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op de adviezen van de Nationale Arbeidsraad nr. 2.242 en nr. 2.297, respectievelijk gegeven op 28 september 2021 en op 1 juni 2022;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 7 juli 2023;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, 20 juli 2023;
Gelet op de adviesaanvraag binnen de 30 dagen die op 25 juli 2023 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2 van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-09-28 p-6820c2ee390f9b19f28d8d95 (cited by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan artikel 9, § 1, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 46, 48 en 49 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doel om uitvoering te geven aan de vraag om het voorgenoemd koninklijk besluit in overeenstemming te brengen met de bepalingen van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De huidige praktijk, waarbij het enkel vakantiegeld in één keer en volledig wordt afgetrokken op het ogenblik dat de bediende zijn hoofdvakantie neemt, is immers niet in overeenstemming met de voorgenoemde wet van 12 wet 1965.
De sociale partners hebben zich over deze problematiek gebogen en in het advies nr. 2.242 van 28 september 2021 van de Nationale Arbeidsraad (NAR) er zich toe verbonden om tot een voorstel van oplossing te komen.
In zijn advies nr. 2.297 van 1 juni 2022 heeft de NAR de problematiek geanalyseerd en een voorstel van oplossing uitgewerkt. Deze nieuwe oplossing tot verrekening van het vertrekvakantiegeld van de vorige werkgever(s) en het vakantiegeld bij de overgang van arbeider naar bediende, voorziet twee fasen: een eerste fase waarin de vakantierechten worden bepaald op het ogenblik van de opname van de vakantiedagen en een tweede fase waarin in december een eindverrekening wordt gemaakt van het vertrekvakantiegeld voor het enkel vakantiegeld.
In de eerste fase betaalt de werkgever, op het ogenblik dat de bediende zijn op basis van een vakantieattest verworven vakantiedagen opneemt, die dagen met aftrek van een forfaitair bedrag van het bruto dagloon voor de maand waarin de bediende zijn vakantiedagen opneemt.
Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst. In deze tweede fase worden eventueel correcties aangebracht die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10% dat tijdens het jaar bij de nieuwe werkgever werd betaald, de bij de vroegere werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of door het vakantiefonds betaalde enkel vertrekvakantiegeld werd afgetrokken.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de bovengenoemde wet van 12 april 1965.
De door de sociale partners ontwikkelde oplossing is in overeenstemming met artikel 23 van de bovengenoemde wet van 12 april 1965. Dit artikel bepaalt op limitatieve wijze de gevallen waarin de werkgever eenzijdig bepaalde sommen op het loon van de werknemer in mindering mag brengen. Op het loon van de werknemer mogen onder meer in mindering worden gebracht: de voorschotten in geld verstrekt door de werkgever waarvan het totaal van de inhoudingen niet meer dan één vijfde mag bedragen van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
De voorgestelde regeling doet ook geen afbreuk aan het feit dat een effectieve verrekening per opgenomen vakantiedag mogelijk is.
De sociale partners hechten ook veel belang aan het transparant informeren en communiceren van de vakantierechten van de bedienden aan zowel de werkgevers als aan de werknemers.
Het vakantieattest zal dan ook zo worden aangevuld zodat dit sociaal document op een begrijpelijke manier vermeldt dat het vertrekvakantiegeld een vooruitbetaling is voor bij een andere werkgever op te nemen vakantie en dat de op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen bij de nieuwe werkgever zullen betaald worden, met aftrek van een forfaitair bedrag van 90% van het bruto dagloon van de bediende voor de maand waarin hij zijn vakantiedagen opneemt.
ARTIKELSGEWIJZE BESPREKING
```

### holiday-royal-decree-2023-09-28 p-bd1f6f19fab35994cfa9c27f (context by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Artikel 1
In dit artikel wordt artikel 46, § 2, van het voorgenoemd koninklijk besluit van 30 maart 1967 aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of de vakantiekas betaalde enkel vakantiegeld werd afgetrokken.
De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van de ingehouden en uitbetaalde bedragen.
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (context by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-54fce78e-6bc2-4c37-9332-48c6ed119245)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### inasti-withholding-fr p-9abccf9af6f20288f620af35 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Des sanctions sont-elles prévues en cas de non-respect de cette obligation de retenue ?
L'INASTI est chargé de veiller au respect de cette nouvelle obligation.
En cas de non-respect de l'obligation de retenue, une amende administrative d'un montant équivalent à 15% du montant total de la facture peut être infligée au donneur d'ordre, entrepreneur ou sous-traitant n'ayant pas effectué la retenue sur facture avec un maximum de 10.578,23 euros pour 2026 (à indexer chaque année).
Cette amende peut avoir pour conséquence que votre société apparaitra en rouge sur le site web www.checkobligationderetenue.be.
```

### inasti-withholding-fr p-9d1f1c72098520b1cefc4554 (cited by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Que dois-je faire si mon cocontractant a déjà des dettes sociales auprès de l'ONSS et / ou des dettes fiscales auprès du SPF Finances ?
Une entreprise ne peut pas être désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée en même temps comme débitrice de dettes sociales auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et de dettes fiscales auprès du SPF Finances.
Si une obligation de retenue est déjà due auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et du SPF Finances, l'obligation de retenue dans le statut social des travailleurs indépendant ne s'appliquera pas. Vous pouvez alors seulement reverser le montant retenu sur facture à l'ONSS et au SPF Finances.
Attention ! Si votre cocontractant n'apparait plus en rouge pour l'obligation de retenue auprès de l'ONSS et/ou auprès du SPF Finances, l'obligation de retenue dans le cadre du statut social des travailleurs indépendants peut être activée.
```

### inasti-withholding-fr p-278b46abdd0caf6f5a456202 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Je suis entrepreneur / sous-traitant
```

### inasti-withholding-fr p-40ecd8888463131791df2e9e (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Je suis donneur d'ordre
```

### inasti-withholding-fr p-69dc0b3e271b7290618c9d68 (cited by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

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

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### inasti-withholding-fr p-551d6bcd68fa861ccea22f46 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Obligation de retenue dans le statut social des travailleurs indépendants
```

### inasti-withholding-fr p-f853cdefd53d9341df4379cc (cited by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Obligation de retenue à partir du 30 octobre 2026
L'obligation de retenue dans le statut social des travailleurs indépendants sera d'application à partir du 30 octobre 2026.
L’obligation de retenue est une obligation pour les donneurs d’ordre et entrepreneurs qui exécutent (ou font exécuter) des activités dans les secteurs de la construction et du nettoyage de retenir, au moment du paiement, 15% du montant de la facture (hors TVA) émise par l’entrepreneur ou sous-traitant auquel ils font appel, s’il s’avère que ce dernier a des dettes sociales dans le cadre du statut social des travailleurs indépendants.
Attention ! Une obligation de retenue existe aussi pour l'ONSS et le SPF Finances.
```

### inasti-withholding-fr p-9b2d92eb8db6204468f5daa9 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Qu’est-ce que l’obligation de retenue ?
L'obligation de retenue dans le statut social des travailleurs indépendants s'applique à tout donneur d'ordre, entrepreneur ou sous-traitant qui :
exécute ou fait exécuter des travaux immobiliers, tels que visés à l'article 30bis, §1er, 1°, a), de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs (secteurs de la construction et du nettoyage) et;
dont le cocontractant a des dettes sociales dans le statut social des travailleurs indépendants.
Attention ! L'obligation de retenue ne s'applique pas aux particuliers qui font réaliser des travaux à des fins strictement privées.
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-1dfab1b2-2825-4be3-87a1-200acc7966b2)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### labour-act-1971 p-d9190caa9eae66e3b8b1bee8 (context by lk-4b6baf6f-b67d-4c3b-8cea-d24825e9fd97)

```text
(6)<W 2020-06-12/06, art. 3, 043; Inwerkingtreding : 01-03-2020>
(7)<W 2022-10-07/08, art. 3, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-1971 p-3a095c551bbc51bfe5690552 (cited by lk-4b6baf6f-b67d-4c3b-8cea-d24825e9fd97)

```text
Art. 39bis. <ingevoegd bij W 1995-04-03/44, art. 1, 014; Inwerkingtreding : 10-05-1995> De zwangere werkneemster, die de werkgever heeft op de hoogte gebracht van haar toestand heeft het recht om van het werk afwezig te zijn, met behoud van haar normaal loon, gedurende de tijd die nodig is om zwangerschapsonderzoeken te kunnen ondergaan, wanneer deze niet kunnen plaatsvinden buiten de arbeidsuren. Om gerechtigd te zijn op het loon, moet de werkneemster de werkgever vooraf op de hoogte stellen van haar afwezigheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement zulks voorschrijft, of bij ontstentenis van zodanig voorschrift, op verzoek van de werkgever, legt de werkneemster aan deze laatste een geneeskundig getuigschrift voor dat haar afwezigheid rechtvaardigt.
```

### labour-act-1971 p-24b8107523ffe4cde0dd8232 (context by lk-4b6baf6f-b67d-4c3b-8cea-d24825e9fd97)

```text
Art. 40.(Behalve om redenen die vreemd zijn aan de lichamelijke toestand als gevolg van de zwangerschap of van de bevalling, mag een werkgever die een zwangere werkneemster tewerkstelt, geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking vanaf het ogenblik waarop hij werd ingelicht omtrent de zwangerschap tot een maand na het einde van de postnatale rustperiode, de periode van acht weken gedurende dewelke de werkneemster in voorkomend geval haar verlofdagen van postnatale rust moet opnemen inbegrepen.) <W 2008-12-22/32, art. 130, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn. (Op verzoek van de werkneemster stelt de werkgever haar er schriftelijk van in kennis.) <W 1995-04-03/44, art. 2, 014; Inwerkingtreding : 10-05-1995>
(Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, zal de werkgever aan de werkneemster een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen aan de werkneemster verschuldigd in geval van verbreking van de arbeidsovereenkomst.) <W 1995-04-03/45, art. 1, 013; Inwerkingtreding : 20-05-1995>
[1 Voor de toepassing van dit artikel wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het eerste lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]1
----------
(1)<W 2022-10-07/08, art. 4, 046; Inwerkingtreding : 10-11-2022>
```

### labour-act-2026-05-18 p-30d26be42ffcabbbb390ff23 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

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
Dossiernummer : 2026051810
Naar boven
Naar boven
```

### labour-act-2026-05-18 p-8a0f7a3ef613eb49b427f769 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Titel
2026201467
18 MEI 2026. - Wet houdende diverse arbeidsbepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201467
bladzijde: 29770
Dossiernummer: 2026-05-18/10
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1960040602 1960053001 1965040816 1971031602 1987012264 1987012597 1992012943 1998012225 2007012809 2022206360 1978070303 2001012803 2002022559
```

### labour-act-2026-05-18 p-7ae0356ddb5dfc79a6e21ecd (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### labour-act-2026-05-18 p-8ed9b49468cac45d1f9fe135 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 5. In artikel 11bis, vijfde en zesde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 22 december 1989, wordt het woord "derde" telkens vervangen door het woord "tiende".
```

### labour-act-2026-05-18 p-f88d9b07a7cb15a3fe5c07a9 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 6. In de inleidende zin van artikel 29, § 2, van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, vervangen bij koninklijk besluit van 22 november 1995 en gewijzigd bij de programmawet van 18 juli 2025, worden de woorden "normaal gemiddeld per week ten minste 12 uren bedraagt of ten minste één derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de maatpersoon" vervangen door de woorden "beantwoordt aan de bepalingen van artikel 11bis, vijfde en volgende leden van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten".
```

### labour-act-2026-05-18 p-c1973d30ccdf5090c9c3b93a (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 7. In artikel 7octies van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij de wet van 22 december 2003 en vervangen bij de wet van 22 december 2008, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt de zin "Er kan worden afgeweken van de verplichting om een arbeidsovereenkomst voor deeltijdse arbeid te sluiten met een wekelijkse arbeidsduur van ten minste een derde van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemer zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten." opgeheven;
2° in het derde lid worden de woorden "zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten" opgeheven.
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-dd7c00cef21159db5ab67f33 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 12. Artikel 35 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 4 december 1998, wordt vervangen als volgt:
"Art. 35. § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
```

### labour-act-2026-05-18 p-0f811d6387a4941597fc19d6 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan.
```

### labour-act-2026-05-18 p-250ab31043426718e7776434 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 13. In hoofdstuk III, afdeling 4, van dezelfde wet wordt het opschrift van onderafdeling 2, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 2. Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4".
```

### labour-act-2026-05-18 p-94b09e92752bfb1c2f3c20f0 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 14. Artikel 36 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
"Art. 36. Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.".
```

### labour-act-2026-05-18 p-a47df46bb34311e45e98aa51 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 15. Artikel 37 van dezelfde wet, vervangen bij de wet van 17 februari 1997, wordt opgeheven.
```

### labour-act-2026-05-18 p-bd70385da941a05e63650178 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 16. In artikel 38 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de paragrafen 1 en 2 worden vervangen als volgt:
"Art. 38. § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.";
2° in paragraaf 3 wordt het vierde lid opgeheven;
3° in paragraaf 5 worden de woorden "bepalingen van de § § 1 en 2, of van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen" vervangen door de woorden "bepalingen van de paragrafen 1 en 2".
Onderafdeling 2. - Wijziging van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid
```

### labour-act-2026-05-18 p-43240e3432cbc9d42acc975e (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 17. In artikel 3 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid wordt paragraaf 1 opgeheven.
Onderafdeling 3. - Wijzigingen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

