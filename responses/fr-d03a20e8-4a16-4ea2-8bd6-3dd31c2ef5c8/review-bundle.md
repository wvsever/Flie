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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3

- inputSha256: `fc3bd04c75cd50ab1e84abf89ac3a3556c8a2bc38f8250cc3d33588bd32b5dfb`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-6ed197da2adc8ccb9e20bcd7 (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (cited), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), wage-protection-act-1965/p-fa4067b01e59c94cc7e9b746 (cited), wage-protection-act-1965/p-888f8acfb006f03cc2aff938 (cited), wage-protection-act-1965/p-703d214a04f4b17b473f04c5 (cited), wage-protection-act-1965/p-1251dd991f9396df77d8b6ff (context), wage-protection-act-1965/p-e754293551c4721f3e247df9 (context), wage-protection-act-1965/p-b09b01a7dbd107609bf7238d (cited), wage-protection-act-1965/p-9dd0517f45301911b01584a9 (context), economic-law-code-2013/p-27baa1cffeed00317cdfa227 (context), economic-law-code-2013/p-fcc6e0a24c80aca99337e212 (cited), economic-law-code-2013/p-11ed90fade99ee01dc70fd89 (context), economic-law-code-2013/p-ea6425a92b9d4a2cb480f259 (context), economic-law-code-2013/p-d05ad117aced2a9a4cbf50f9 (cited), economic-law-code-2013/p-fe15cea126f232f9e1b5f95e (cited), economic-law-code-2013/p-aa3518853be798493d58d31c (context), economic-law-code-2013/p-70470f4fbc7fa899e3ac5861 (cited), economic-law-code-2013/p-378b5a1e4e41743313023759 (context), wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), economic-law-code-2013/p-58e4bcff87d3125e364f9e8a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3","kind":"deadline","title":"Wage Protection Act arts. 27 to 30: wage assignment needs a separate deed; the employer as ceded debtor withholds nothing after the worker's opposition within 10 days and informs the assignee within 5 days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-83f398a454ce6fc766591b23","quote":"De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid."},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen tien dagen na de verzending van de in artikel 28,"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"kan de overdrager zich verzetten tegen het voornemen tot uitvoering van de overdracht, mits hij daarvan kennis geeft aan de gecedeerde schuldenaar."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"Binnen vijf dagen na de verzending van de brief van de overdrager moet de gecedeerde schuldenaar de overnemer daarvan in kennis stellen."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-fa4067b01e59c94cc7e9b746","quote":"In geval van verzet mag de gecedeerde schuldenaar niets inhouden van het loon ter uitvoering van de overdracht, zolang deze niet bekrachtigd is overeenkomstig artikel 31."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"Op straffe van nietigheid geschieden alle in de artikelen 28,"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"bij aangetekende zending, bij deurwaardersexploot"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-703d214a04f4b17b473f04c5","quote":"In geval van verzet roept de overnemer de overdrager bij aangetekende brief"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"gedaan in het raam van een kredietovereenkomst beheerst door dit boek, is onderworpen aan de bepalingen van de artikelen 27 tot 35, met uitzondering van artikel 34, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-d05ad117aced2a9a4cbf50f9","quote":"Hoofdstuk 2 van titel 4 is enkel van toepassing op het hypothecair krediet."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"is onderworpen aan de bepalingen van de artikelen 27 tot 35 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-fcc6e0a24c80aca99337e212","quote":"(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-888f8acfb006f03cc2aff938","quote":"<W 2016-03-07/08, art. 3, 026; Inwerkingtreding : 31-03-2016>"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-b09b01a7dbd107609bf7238d","quote":"<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-fe15cea126f232f9e1b5f95e","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-70470f4fbc7fa899e3ac5861","quote":"<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>"}],"actor":{"text":"The employer as ceded debtor (gecedeerde schuldenaar) of an assigned wage.","evidenceIds":["e5","e6"]},"action":{"text":"Executes a wage assignment only after the assignee's notices; if the worker opposes, informs the assignee and withholds nothing until a justice of the peace validates the assignment.","evidenceIds":["e3","e6","e7","e10"]},"conditions":[{"text":"The assignment must be in a deed separate from the main obligation, on pain of nullity; notices go by registered post or bailiff (some also by an agreed electronic procedure).","evidenceIds":["e1","e2","e8","e9"]}],"exceptions":[{"text":"The chapter does not apply (except arts. 34, second paragraph, and 34bis) when the assignment is made in an authentic deed.","evidenceIds":["e11"]},{"text":"This authentic-deed exception does not apply to an assignment made in the framework of a mortgage credit agreement governed by Book VII of the Code of Economic Law: art. VII.147/2, para. 1 (Title 4, Chapter 2, which applies only to mortgage credit) subjects it to arts. 27 to 35 except art. 34, so the separate-deed, opposition and no-withholding rules apply even when the assignment is in an authentic deed. For consumer credit, art. VII.89, para. 1 refers to arts. 27 to 35 without excluding art. 34.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"The worker may oppose within 10 days after dispatch of the assignee's notice under art. 28, 1°; the employer informs the assignee within 5 days after dispatch of the worker's letter.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5, p-83f398a454ce6fc766591b23, p-888f8acfb006f03cc2aff938, p-b09b01a7dbd107609bf7238d, p-fa4067b01e59c94cc7e9b746; p-6599dbc135a0302c7ae14e29 and p-703d214a04f4b17b473f04c5 are context.","Arts. 28 and 31 (p-6599dbc135a0302c7ae14e29, p-703d214a04f4b17b473f04c5) are context.","Out of Flie's scope (payroll); recorded because the employer has duties as ceded debtor.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: both periods of art. 29 run from dispatch ('na de verzending'), now stated in the timing. Coverage gap: the ceded debtor's further duties are not recorded in this or any other proposition: art. 32 (p-95214bec1a16b8573d9308c1; when the employment ends before the deductions reach the amount of a validated assignment, send the notice of art. 31, second paragraph, to the assignee with the total withheld) and art. 33 (p-e754293551c4721f3e247df9; when the employment ends before the amount is reached or when it is reached, give the worker a statement of the periodic deductions and the total).","LR5 improvement 2026-12-15: added the carve-out of Code of Economic Law art. VII.147/2, para. 1 (mortgage credit; arts. 27 to 35 apply except art. 34, so the authentic-deed exception does not) and the contrast with art. VII.89, para. 1 (consumer credit; art. 34 not excluded), with evidence e12 to e14; both articles are recorded in lk-e28fad42-2512-4d0b-b508-050150199e3f. Whether a given credit agreement is mortgage or consumer credit, and the form in which a particular assignment was made, are facts this record does not decide. Related provision not used as evidence: Civil Code art. 5.183 (civil-code-book-5-obligations-2022, p-5d96c4b317ced013d2f01e8e) applies to an assignment of income 'onverminderd' arts. 27 to 35 and requires a notice to the assignor with the dependent-child declaration form."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-01","evidenceIds":["e15","e16","e17","e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VII.147/2, Art. 27, Art. 28, Art. 29, Art. 30, Art. 31, Art. 34, Art. VII.2, Art. VII.89. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0dae53ba-b891-4acc-917a-91bb5adc9269

- inputSha256: `44ca3788ea2cfece9bf1bd4074fa0d07af005089c554c8be10f3a9cf54802c86`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (cited), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (cited), subcontracting-act-2024-05-15/p-84a7113fb4adee4aa17f1235 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-security-act-1969-fr/p-6cd5947d41e9a1da4ce445b7 (context), social-security-act-1969-fr/p-f2ded16eb03950c166f3d38f (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), subcontracting-act-2024-05-15/p-585b03addb79fc83d8697dbf (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0dae53ba-b891-4acc-917a-91bb5adc9269","kind":"financial","title":"Art. 30quinquies § 6: surcharge equal to the unpaid withholding, reduction and appeal (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1740c7a92813cfe8a93dec38","quote":"dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant"},{"id":"e7","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e8","sourceId":"social-security-act-1969-fr","passageId":"p-f2ded16eb03950c166f3d38f","quote":"20 pourcent du montant originel de la majorations"},{"id":"e9","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"art. 201, 092; En vigueur : 01-01-2027"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e12","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-995d9c210ad6d865ec04df83","quote":"opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e14","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e15","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e16","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"Principal or contractor that failed to make the § 5 payment to RSZ. A principal is anyone who orders works to be carried out for a price (§ 1, 2°), so a construction company that commissions removal activities is itself a principal.","evidenceIds":["e1","e13"]},"action":{"text":"Owes, besides the amount to be paid, a surcharge equal to that amount; joint-liability claims plus surcharges may not exceed the co-contractor's debt.","evidenceIds":["e1","e6"]},"exceptions":[{"text":"RSZ may, on the elements of the file, grant 'een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag' (French text of art. 30quinquies, § 6: 'jusqu'à 20 pourcent du montant originel de la majorations'), wording that can be read as a reduction down to 20% of the original surcharge or as a reduction of at most 20% of it; no saved text (law, decree or RSZ instruction) says which, and register Q-e694eb3e conflict 38 records both readings (documentation only; Flie computes no surcharge). RSZ may waive the surcharge fully for force majeure or where the parties had no social debts when the surcharge was applied.","evidenceIds":["e3","e4","e8"]}],"timing":[{"text":"Defences within 30 days of notification; appeal within three months of notification on pain of forfeiture; chapter 12 in force at the latest 1 January 2027.","evidenceIds":["e2","e5","e7"]},{"text":"Justel's list of implementing decrees of the Act of 15 May 2024 (SECONDARY, a listing, not law) names two decrees only: the royal decree of 7 January 2025 fixing the start of sections 2 to 4 of chapter 11 and of art. 178, and a royal decree of 27 November 2024 on the SIOD scientific committee. None sets the start of chapter 12 or implements art. 30quinquies; on the saved texts chapter 12 therefore enters into force under art. 204 on 1 January 2027, its latest date. Justel's French consolidation annotates art. 30quinquies as inserted by art. 201 of the Act, in force 1 January 2027 (an annotation, not law).","evidenceIds":["e10","e11","e12","e7","e9"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts; the surcharge of this record sanctions a failure to make that withholding. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e14","e15","e16"]}],"quantities":[{"text":"Surcharge 100% of the amount due; RSZ may grant a reduction 'tot 20 procent' of the original amount (two readings, see the exception).","evidenceIds":["e1","e3"]}],"limitations":["Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. Relevant to Flie by analogy, for companies that also perform removals, and for a construction company that commissions removal activities, which is then itself a principal (§ 1, 2°) bound by § 5 and exposed to this surcharge.","Chapter 12 enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Justel's list of implementing decrees of the Act (`social-penal-code-act-2024-05-15-implementing-decrees-list`, SECONDARY, a listing and not law, archived in December 2026) shows no such decree, so on the saved texts the statutory latest date of 1 January 2027 applies, unless a decree published after that listing sets an earlier date. A listing cannot prove that no decree exists: check the Official Gazette before relying on the date.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the French art. 30quinquies, § 6 (`social-security-act-1969-fr`, Justel, LEGISLATION, inserted with a future date) was read now: same surcharge and the same reduction wording 'jusqu'à 20 pourcent' as arts. 30bis and 30ter [LR5 improvement 2026-12-11: this follow-up read the wording as 'down to 20%'; the Dutch and French texts each admit a reduction down to 20% or of at most 20%, see the exception]. The limitation that said the start decree 'was not read' is corrected: Justel's list shows no decree for chapter 12 or for art. 30quinquies, and the French consolidation annotates the article 'En vigueur : 01-01-2027'. Claims unchanged apart from the added evidence and timing claim.","LR5 improvement 2026-12-11: the exception and the quantity stated the RSZ reduction as settled ('to 20%', 'down to 20%'); they now quote 'vermindering tot 20 procent' / 'jusqu'à 20 pourcent' and give both readings, as register Q-e694eb3e conflict 38 does (documentation only). The actor and the first limitation now note that a construction company commissioning removal activities is itself a principal under § 1, 2°."]}
```

## lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4

- inputSha256: `a561deea0ae9f340b3c3feed9337b7aab20b03131884cd6ac8b163a8a55a2201`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-995d9c210ad6d865ec04df83 (context), subcontracting-act-2024-05-15/p-3474fdf43876c74eaf8a053b (cited), subcontracting-act-2024-05-15/p-1740c7a92813cfe8a93dec38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4","kind":"threshold","title":"Art. 30quinquies § 4: when an employer is not a social-debt debtor (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"aan de genoemde Rijksdienst alle ge"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"iste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3474fdf43876c74eaf8a053b","quote":"niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e8","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e9","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e10","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e11","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"Employer assessed for the purposes of § 2, seventh paragraph (RSZ debtor status).","evidenceIds":["e1"]},"action":{"text":"Is not considered a debtor towards RSZ if it has sent all required declarations up to the penultimate expired quarter and owes no more than EUR 2,500.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Declarations up to and including the penultimate expired quarter.","evidenceIds":["e2"]},{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts, for which the debtor test of this record is used. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Not more than EUR 2,500 in contributions, surcharges, fixed indemnities, late interest or court costs.","evidenceIds":["e3"]}],"limitations":["Mirrors art. 30bis, § 3/1 for construction (where PC 124 fund conditions differ per register notes). Debtor status must come from RSZ, not be computed by Flie.","Art. 30quinquies concerns removals activities (by reference to art. 4/2 of the royal decree of 22 January 2010), not construction; it mirrors art. 30bis for construction. Relevant to Flie by analogy or for companies that also perform removals.","Art. 201 sits in chapter 12, which enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). No such decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary); a listing cannot exclude a decree published after it was saved, so re-check before relying on 1 January 2027.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments and royal decrees made under art. 30quinquies itself were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged."]}
```

## lk-1a8dd339-ff40-47c9-9824-77aeb099ac62

- inputSha256: `15356d31559755e64339ca6dbcf44947d1cbb167963b2e61dea8e51b75ad2624`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987/p-5e6dd55c3438e9e5ac0e2235 (context), temporary-work-act-1987/p-d048651c742be8156407bc54 (cited), temporary-work-act-1987/p-3c05ae97a4d6be648e8c1bcb (context), temporary-work-act-1987/p-eddad8ff3baf7756a324d0fa (cited), temporary-work-act-1987/p-0bd06f56040565c07efd725f (context), nar-cao-108-temporary-work-coordinated/p-a18cd34f3949bfd235a7ad80 (context), nar-cao-108-temporary-work-coordinated/p-6bb8afec6307f1b31b379a9b (cited), nar-cao-108-temporary-work-coordinated/p-054acb0e74e41511bdc10c13 (context), nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (cited), nar-cao-108-temporary-work-coordinated/p-697e132e7c3bb0be7991295f (context), nar-cao-108-temporary-work-coordinated/p-53600d6e6dfbd82210da08f9 (context), nar-cao-108-temporary-work-coordinated/p-bad5a13b0c4fa487853a39fe (cited), nar-cao-108-temporary-work-coordinated/p-9ce80c73366a236fcae2029c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (context), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (context), nar-cao-108-temporary-work-coordinated/p-d781be73cd923d2bff0ec3e9 (context), nar-cao-108-temporary-work-coordinated/p-15dfbb64c4fc9bdc94e334cb (cited), nar-cao-108-temporary-work-coordinated/p-94ecfe6e9944522d82898b76 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a8dd339-ff40-47c9-9824-77aeb099ac62","kind":"obligation","title":"Temporary Work Act art. 4: a contract for temporary work must be in writing by the start of work and state reason, duration, replacement reason and trial period; otherwise open-ended rules apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de werknemer in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De reden, alsmede in voorkomend geval, de duur van de overeenkomst en de reden van de vervanging moeten in de bij het eerste lid bedoelde overeenkomst worden opgenomen."},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Deze overeenkomst vermeldt ook de duur en de nadere regels betreffende de proeftijd."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"gelden voor deze overeenkomst uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten."},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"In dat geval kan de werknemer echter binnen zeven dagen na de indiensttreding zonder opzegging noch vergoeding een einde maken aan de overeenkomst."},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De werkgever kan niet worden verplicht om het elektronisch afsluiten van arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in te voeren."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het eindigen van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid is verstreken."},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>"},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-eddad8ff3baf7756a324d0fa","quote":"wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten."},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"ondertekend met behulp van de elektronische handtekening die wordt gecre"},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6bb8afec6307f1b31b379a9b","quote":"§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende"},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij"},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-fe61edf3c28bb0671d044d90","quote":"dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-"},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-"},{"id":"e16","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar."},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-15dfbb64c4fc9bdc94e334cb","quote":"§ 2. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen en de onder artikel 3, § 3 bedoelde verlenging van de\nvervanging kunnen maar gebeuren met de voorafgaande instemming van de vakbondsafvaardiging. Binnen\ndrie werkdagen na de ontvangst van die instemming moet de werkgever de bevoegde inspecteur-\ndistrictshoofd van de administratie van de arbeidsbetrekkingen en -reglementering of, in voorkomend geval,\nde bevoegde mijningenieur op de hoogte brengen."},{"id":"e19","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de\nbij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen."},{"id":"e20","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-bad5a13b0c4fa487853a39fe","quote":"De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-"},{"id":"e21","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"De werknemer kan niet worden verplicht om een arbeidsovereenkomst voor uitvoering van tijdelijke arbeid door middel van een elektronische handtekening aan te gaan."},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-d048651c742be8156407bc54","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitvoering van tijdelijke arbeid wordt eveneens bij een verlener van een elektronische archiveringsdienst opgeslagen. Deze elektronische opslag is kosteloos in hoofde van de werknemer"}],"actor":{"text":"Employer concluding a contract for the performance of temporary work directly with a worker (chapter I).","evidenceIds":["e1"]},"action":{"text":"Records the contract in writing at the latest when the worker starts, stating the reason and, where applicable, the duration and the reason for replacement, and the duration and rules of the trial period.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Without such a writing the contract is governed only by the rules for open-ended contracts, but the worker may end it within seven days after starting without notice or indemnity.","evidenceIds":["e4","e5"]},{"text":"A contract signed with the eID electronic signature (or an equivalent one) equals a handwritten paper contract; the employer cannot be forced to introduce electronic contracts and the worker cannot be forced to conclude the contract with an electronic signature; a copy of the electronically signed contract must also be stored with an electronic archiving service provider, free of charge for the worker, for at least five years after the contract ends.","evidenceIds":["e10","e6","e7","e21","e22"]},{"text":"The reason and duration stated in the contract are bound by National Labour Council agreement no. 108 (coordinated with no. 108/2 of 24 July 2018), chapter II, for temporary work without an agency: replacing a worker dismissed with notice at most three months, and a worker dismissed for urgent reason at most six months, from the end of that contract (art. 3 §§ 1 and 2), and these replacements need the prior consent of the union delegation, after which the employer informs the competent inspector (or mining engineer) within three working days of receiving it (art. 4 § 2); a temporary increase in work only with the prior consent of the union delegation, on a request stating the number of workers concerned and the period, never covering more than one calendar month and renewable, with notice to the art. 4 § 2 official within three working days of receiving the consent (art. 5 § 1); exceptional work at most three months (art. 6 § 2).","evidenceIds":["e11","e12","e13","e18","e14","e19","e20","e15","e16","e17"]}],"exceptions":[{"text":"Chapter I does not apply when the parties agree to apply the general rules of other employment-contract laws (art. 6).","evidenceIds":["e9"]}],"timing":[{"text":"The trial-period statement requirement applies from 10 November 2022.","evidenceIds":["e3","e8"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-d048651c742be8156407bc54, p-eddad8ff3baf7756a324d0fa).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Flie does not draft contracts; this informs the onboarding checklist of a directly hired temporary worker.","9 December 2026, archived texts: National Labour Council agreement no. 108, coordinated with no. 108/2 (source nar-cao-108-temporary-work-coordinated), was read and the durations and consent of its arts. 3, 5 and 6 are recorded. Not recorded: the consent procedure of arts. 4 §§ 3 and 4 and 5 § 2 where there is no union delegation (unions in the joint committee, seven days, notice to the inspector within three working days), the extension of art. 3 § 3 and the list of exceptional works in art. 6 § 1. The saved file is the Council's coordinated text, not the Gazette publication of the binding royal decree.","LR5 improvement 2026-12-11: added from the archived coordinated text of agreement no. 108 that the replacements of art. 3 §§ 1 and 2 need the prior consent of the union delegation with notice to the inspector within three working days of receiving it (art. 4 § 2), and that for a temporary increase in work the request states the number of workers and the period and the art. 4 § 2 official is informed within three working days of the consent (art. 5 § 1). The royal decrees making agreements no. 108 and 108/2 generally binding are not archived; their publication wording is unknown.","9 December 2026, later saved texts: National Labour Council agreement no. 108/3 of 29 November 2022 is archived (source nar-cao-108-3-temporary-agency-work-2022) and was read in full. It changes only art. 34 § 1, 2° of agreement no. 108 (information on successive daily contracts) from 1 January 2023, so the provisions recorded here from the coordinated text up to no. 108/2 (arts. 1, 3, 5 and 6) are not affected by it. The royal decree making no. 108/3 generally binding is not archived.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a

- inputSha256: `1e6d6656a6806f37ab64c1a310be242179b2489e1fcf855f2c20170203dad399`
- dependencyDigests: `{"lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af": "123ac94d2864ca32900e9a37aea3fd6c1a87830b22b070fe81f4aff76d3cfdd8"}`
- passages: various-fiscal-provisions-act-2024-05-12/p-02ad4c95f890cf73374f1ce0 (context), various-fiscal-provisions-act-2024-05-12/p-669bc7eac53eb13a42f1e380 (cited), various-fiscal-provisions-act-2024-05-12/p-ce7a91921537576f1d789f95 (cited), various-fiscal-provisions-act-2024-05-12/p-6c93b481944861e8ddfd25b8 (cited), various-fiscal-provisions-act-2024-05-12/p-fb7f7468de9a91c314bde179 (cited), various-fiscal-provisions-act-2024-05-12/p-d63e7a5d0687b55d01687ccd (context), various-fiscal-provisions-act-2024-05-12/p-f569f5b9083047b408544d26 (context), various-fiscal-provisions-act-2024-05-12/p-2e52c0e755d75f1cb22e805e (cited), various-fiscal-provisions-act-2024-05-12/p-9f30eebd9ceed97e322bcf61 (context), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context), income-tax-code-art-275-5-income-2026/p-29315a0fe98fff43446d9474 (cited), income-tax-code-art-275-5-income-2026/p-943d61f6c2fe23976457d5ad (context), income-tax-code-art-275-5-income-2025/p-729ab7c24610479472b812b7 (context), income-tax-code-art-275-5-income-2025/p-6930b21064ceb01fa18d0ae1 (cited), income-tax-code-art-275-5-income-2025/p-1c54750abdbe317b99fc03bf (context), programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (context), programme-act-2026/p-c413117258a104c27d2b409b (cited), programme-act-2026/p-7909b514d3e8858d6b7fedfb (cited), programme-act-2026/p-82f7bd926ac983d912eac507 (context), income-tax-code-art-275-5-income-2027/p-e708ee3c0dc9ad5bb8633cef (context), income-tax-code-art-275-5-income-2027/p-984ae1230d80c9093816ac1c (cited), income-tax-code-art-275-5-income-2027/p-f34896eaaf494faac37ad699 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a","kind":"financial","title":"Second shift-work exemption from paying over payroll withholding tax (Income Tax Code art. 275/5, § 1/1 and § 3/1, Act of 12 May 2024): 22.8% of taxable pay of category-1 shift workers (plus 2.2 points for full-continuous systems), reduced by a correction for unequal shifts; at least one third of working time in shift work; only for pay up to 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid,"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die qua inhoud hetzelfde werk doen, en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"een bedrag vastgesteld van 22,8 pct. van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen"},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk."},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast."},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-ce7a91921537576f1d789f95","quote":"moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen"},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-ce7a91921537576f1d789f95","quote":"Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-ce7a91921537576f1d789f95","quote":"bedoelde bedrag wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem."},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-fb7f7468de9a91c314bde179","quote":"Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2021."},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-6c93b481944861e8ddfd25b8","quote":"In het jaar 2026, 2027 en 2028 wordt de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid ge"},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2e52c0e755d75f1cb22e805e","quote":"1 januari 2021 (Art.68-Art.69)"},{"id":"e14","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden."},{"id":"e15","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:"},{"id":"e16","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e17","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid."},{"id":"e18","sourceId":"income-tax-code-art-275-5-income-2025","passageId":"p-6930b21064ceb01fa18d0ae1","quote":"wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid of nachtarbeid en die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegen- of nachtarbeid gepresteerd uur ten minste 2 % doet toenemen."},{"id":"e19","sourceId":"income-tax-code-art-275-5-income-2025","passageId":"p-6930b21064ceb01fa18d0ae1","quote":"Een premie die vanaf 1 april 2024 wordt betaald of toegekend, kan bovendien voor de toepassing van deze paragraaf enkel als ploegenpremie worden aangemerkt indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd."},{"id":"e20","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"paragraaf 1, zevende lid, wordt vervangen als volgt:"},{"id":"e21","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd."},{"id":"e22","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt."},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-7909b514d3e8858d6b7fedfb","quote":"Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend."},{"id":"e24","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-984ae1230d80c9093816ac1c","quote":"Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend."},{"id":"e25","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-669bc7eac53eb13a42f1e380","quote":"Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen."},{"id":"e26","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-ce7a91921537576f1d789f95","quote":"in minstens vier ploegen van minstens 2 werknemers, die qua inhoud hetzelfde werk doen, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen en, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis."},{"id":"e27","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-ce7a91921537576f1d789f95","quote":"de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002"},{"id":"e28","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-ce7a91921537576f1d789f95","quote":"Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen."}],"actor":{"text":"Undertaking with shift work that pays shift premiums and owes the withholding tax on them.","evidenceIds":["e1"]},"action":{"text":"Need not pay over to the Treasury part of the withholding tax withheld on the pay of its shift workers, provided the withholding was fully deducted from that pay.","evidenceIds":["e1","e4","e14"]},"conditions":[{"text":"Shift work: at least two teams of at least two workers doing the same work, following each other during the day without interruption (an interruption of 15 minutes or less between successive teams is disregarded) and with overlap of at most a quarter of their daily task; all shift workers receive a shift premium; private-sector category-1 workers (or listed public companies).","evidenceIds":["e2","e3","e15","e25"]},{"text":"Shift premium: for § 1/1 it is the premium of art. 275/5, § 1, seventh paragraph. For pay paid or granted from 1 June 2026 (paragraph replaced by the Programme Act of 30 May 2026, arts. 34 and 35): a premium granted for shift work that raises the pay for an hour worked in shift work by at least 2% and is laid down in a collective agreement, the work rules or an employment contract between employer and worker; the replaced paragraph scopes this definition and the sentence that a night premium under § 2, sixth paragraph, also counts as a shift premium to 'voor de toepassing van deze paragraaf en paragraaf 3' (§§ 1 and 3). § 1/1 itself only refers to 'de premie verstaan bedoeld in paragraaf 1, zevende lid'; that the night-premium assimilation also reaches § 1/1 through that reference is an inference, not stated in the archived text. Before 1 June 2026 (FisconetPlus version for income 2025): a premium granted for shift or night work that raises the pay for an hour of such work by at least 2%; a premium paid or granted from 1 April 2024 counts only if laid down in a collective agreement, the work rules or an employment contract.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]},{"text":"Only for workers with at least one third of their working time in shift work in the month; the employer proves shift work and premiums in its withholding tax return.","evidenceIds":["e6","e8"]},{"text":"Full-continuous system (§ 3/1, for the 2.2-point increase): category-1 workers in at least four teams of at least two workers doing the same work, who guarantee continuous staffing during the whole week and the weekend, follow each other without interruption (15 minutes or less is disregarded) and with overlap of at most a quarter of their daily task, and all receive a shift premium; the undertaking operates at least 160 hours a week.","evidenceIds":["e26","e27","e28"]}],"exceptions":[{"text":"Not combinable on the same pay with the exemptions of art. 275/5, §§ 1 to 5 (including the classic shift-work and construction team-work exemptions).","evidenceIds":["e7"]}],"timing":[{"text":"Applies to pay paid or granted from 1 January 2021 and only up to 31 December 2026; to be evaluated in 2026, 2027 and 2028.","evidenceIds":["e9","e11","e12","e13"]},{"text":"The replaced shift-premium definition of § 1, seventh paragraph, applies to pay paid or granted from 1 June 2026; the FisconetPlus version for income 2027 still ends § 1/1 on 31 December 2026.","evidenceIds":["e23","e24"]}],"quantities":[{"text":"22.8% of the taxable pay including shift premiums, raised by 2.2 percentage points for full-continuous systems as defined in § 3/1 (at least four teams and at least 160 operating hours a week, see the conditions); the resulting amount is reduced in proportion to the monthly deviation in workload between successive teams. The taxable pay excludes double holiday pay, the year-end premium and arrears.","evidenceIds":["e4","e5","e10","e16","e26"]}],"limitations":["Research package rq-645dcf00dcd4ad09db88966566de31fb.","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The consolidated FisconetPlus versions of art. 275/5 for income 2025, 2026 and 2027 are archived (income-tax-code-art-275-5-income-2025/-2026/-2027) and were read for the shift-premium definition and the end date; they are compiled by the tax administration and their in-force dates are not recorded in the archive.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Duplicates checked: lk-61d6d575-5b25-4439-83be-042bcd66f683 (correction factor under the royal decree of 20 December 2024) and lk-703937d2-a775-46f2-aa61-334dafdd7dab (non-cumulation with the construction team-work exemption) cover related points from other sources; this proposition records the statutory § 1/1 and § 3/1 text and their end date. The archived FisconetPlus versions of art. 275/5 for income 2026 and 2027 (income-tax-code-art-275-5-income-2026/-2027) still show 'tot 31 december 2026'; no act extending the regime is archived. Reported by secondary sources (payroll-service news items read on 24 December 2026), not verified in the archive: a bill of December 2026 would extend the regime to 31 December 2027 and was approved in committee in the Chamber; its adoption and publication were not found, so check the Official Gazette before applying or stopping the exemption for pay from 1 January 2027.","The stated application from 1 January 2021 (art. 70 and the Justel commencement list) is retroactive and was not cross-checked against the parliamentary documents.","For Flie: shift and team schedules and shift premiums in time records could support the employer's proof; no product rule.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the shift-premium definition that § 1/1 takes from § 1, seventh paragraph (e17), in its version before 1 June 2026 (income 2025 FisconetPlus text, e18-e19) and as replaced by the Programme Act of 30 May 2026, arts. 34-35, for pay from 1 June 2026 (e20-e23), with a DEPENDS_ON link to lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af, which records that replaced definition and the night premium; replaced the stale note that the Income Tax Code is not archived. Whether the 1 April 2024 condition of the income 2025 text binds § 1/1 through the reference was not checked against the amending act or guidance.","LR5 improvement 2026-12-11: the replaced § 1, seventh paragraph (Programme Act of 30 May 2026, art. 34, 1°, p-c413117258a104c27d2b409b) applies its definition and the night-premium assimilation 'voor de toepassing van deze paragraaf en paragraaf 3'; the condition now quotes that scope and marks the application of the night-premium assimilation to § 1/1, through the cross-reference in § 1/1 (e17), as an inference rather than text."],"relationships":[{"type":"DEPENDS_ON","target":"lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af","evidenceIds":["e17","e20"],"note":"§ 1/1 defines the shift premium as 'de premie verstaan bedoeld in paragraaf 1, zevende lid'; the target records that paragraph as replaced by the Programme Act of 30 May 2026, art. 34, for pay from 1 June 2026."}]}
```

## lk-3dcb2224-a729-4056-852f-fdc1c60917f0

- inputSha256: `3fa1d6b6fdbcd1602c2042840fc9b0bd3d9c87a752d9559f8f4ea064852f11c7`
- dependencyDigests: `{"lk-7368c528-355c-4fa9-8f98-f4a73e8753d5": "dd34f7cf5679b0ced071aacc76085fddedf22eafa6fe612b8d1d9ef80b7f66b8", "lk-9f3491da-311e-4b14-8f67-4bf316ce87b3": "2510ec1cd7d432854be0cfe350b17e68f110acc67c2a96920483264c131b424f", "lk-d82a33bc-7b72-448f-a085-2f9567c19907": "43fe1c32267b7ebc57615b87de4f724c214dc092da391161c8c9f9a18298ce35"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (cited), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context), royal-decree-2007-12-27/p-50922e6c6af405d324353960 (context), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), rsz-catena-chain-declaration-faq/p-b6db50a680cb8d09b84670a7 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (cited), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3dcb2224-a729-4056-852f-fdc1c60917f0","kind":"financial","title":"5% of the works not declared to RSZ, excl. VAT, owed by a contractor (or person treated as such) that does not comply with art. 30bis, § 7, first paragraph (art. 30bis, § 8, first paragraph), reduced by what its subcontractor actually paid","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die zich niet schikt naar de verplichtingen van "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"van die wet toegepaste som kan tot 50 pct. worden"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"kan worden verminderd of vrijstelling van betaling kan worden verleend"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing"},{"id":"e11","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut"},{"id":"e12","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"},{"id":"e13","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e14","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"geldt niet voor onderhouds- en/of reinigingsactiviteiten."},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever"},{"id":"e19","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren."},{"id":"e20","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969"}],"actor":{"text":"The contractor, or the person treated as such, that does not comply with the obligations of art. 30bis, § 7, first paragraph (declaration of the works to RSZ).","evidenceIds":["e1"]},"action":{"text":"Owes RSZ a sum equal to 5% of the total amount of the works, excluding VAT, that were not declared to RSZ.","evidenceIds":["e2"]},"conditions":[{"text":"The sum claimed from the contractor is reduced by the amount actually paid to RSZ by the subcontractor under the second paragraph of § 8 (the subcontractor's own sum, held in lk-7368c528-355c-4fa9-8f98-f4a73e8753d5).","evidenceIds":["e3"]}],"exceptions":[{"text":"Relief: the King may set the conditions under which the sum owed under § 8 is reduced or waived (§ 9, fourth paragraph), and under royal decree of 27 December 2007 art. 29 RSZ may waive the sum where justified force majeure made timely compliance impossible, or for a first offence without a related infringement of social legislation, and may reduce it where the non-compliance is exceptional and the other obligations are met. The extent of that reduction is read differently: the French text says the sum 'peut être diminuée de 50 p.c.' (reduced by 50%); the Dutch 'kan tot 50 pct. worden verminderd' can be read either as 'to 50%' (the same amount as the French) or as 'by up to 50%' (a range). Both language versions are authentic and the texts do not settle which; the relief is a discretionary RSZ decision that Flie does not compute, so no behaviour depends on it (documentation only). An appeal against the decision must be brought within three months of its notification, on pain of forfeiture. The relief is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"No sum is owed where § 7 does not apply: contractors without a subcontractor for works below EUR 30,000.00 excluding VAT, and contractors with one single subcontractor for works below EUR 5,000.00 excluding VAT (royal decree art. 31), except the works of § 1, 1°, b) that require a prior safety notice under the Act of 4 August 1996 (§ 9, third paragraph): the thresholds do not apply to those works, which are declared whatever their amount. Once art. 49 of the Programme Act of 26 December 2022 is in force, the archived future-law text of § 9 also makes the limitation inapplicable to maintenance and/or cleaning activities; its in-force date is not determined in the archive and is unknown here.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Art. 30bis, § 10: the article does not apply to a natural-person client who has the works carried out exclusively for private purposes. On its wording this exempts the client, not the contractor. RSZ's FAQ on the declaration of works (INSTRUCTION, not law) says that the contractor must also declare works ordered by such a client and must indicate in the declaration that the client is a natural person acting for private purposes. On that reading the § 8 sum can also be owed for such works when they are not declared, unless art. 31 of the royal decree exempts them.","evidenceIds":["e18","e19","e20"]}],"quantities":[{"text":"5% of the total amount of the undeclared works excluding VAT. The future-law version repeats this.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1. The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The extent of the reduction under royal decree art. 29 is read differently in the two language versions (French 'peut être diminuée de 50 p.c.'; Dutch 'kan tot 50 pct. worden verminderd'): reduction by 50%, or by up to 50%. The texts read do not settle which; lk-d47495fe-b508-4f65-9416-4c7abe7e7631 reads it as a reduction by 50%, and the consolidated text archived for lk-d82a33bc-7b72-448f-a085-2f9567c19907 is Dutch only. The decision is RSZ's and Flie computes none, so this changes no behaviour.","Art. 30bis, § 10 (the article does not apply to a natural-person client who has the works carried out exclusively for private purposes) names only that client. That the contractor's § 7 duty remains for such works is RSZ's stated position (rsz-catena-chain-declaration-faq, guidance); no archived legal text or judgment says so expressly, and the FAQ does not mention the § 8 sum or the subcontractor's duty.","LR5 improvement 2026-12-10: split from lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1 (the record combined the contractor's and the subcontractor's sums, which have different actors, breaches and bases). This record holds the contractor's sum of § 8, first paragraph; the subcontractor's sum of § 8, second paragraph is in lk-7368c528-355c-4fa9-8f98-f4a73e8753d5. The two are linked by the deduction clause in the conditions. The exception for the works requiring a prior safety notice, the future-law maintenance and cleaning sentence and the appeal wording were reviewed in the same round.","The thresholds of royal decree art. 31 are written for contractors and § 7 as a whole; whether art. 31 covers persons treated as contractors is not stated in the text read."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1","evidenceIds":["e1","e2"],"note":"Atomic successor for the contractor's sum of art. 30bis, § 8, first paragraph (5% of the works not declared to RSZ, reduced by the subcontractor's payment)."},{"type":"DEPENDS_ON","target":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","evidenceIds":["e1"],"note":"The contractor's sum is owed for failing to comply with § 7, first paragraph, which is held in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3."},{"type":"DEPENDS_ON","target":"lk-7368c528-355c-4fa9-8f98-f4a73e8753d5","evidenceIds":["e3"],"note":"The sum claimed from the contractor is reduced by what the subcontractor actually paid under § 8, second paragraph (the subcontractor's sum, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)."},{"type":"DEPENDS_ON","target":"lk-d82a33bc-7b72-448f-a085-2f9567c19907","evidenceIds":["e5","e8","e9"],"note":"The amount owed can be waived or reduced by RSZ under royal decree of 27 December 2007 art. 29 (lk-d82a33bc-7b72-448f-a085-2f9567c19907); read the two records together."}]}
```

## lk-41d3e82c-e754-44c3-b43d-2d1fee09b066

- inputSha256: `b5d14e6d43dc668227b348b58a102ac2c27398a615d209ac7dd6e356932d7df1`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-a4f71a00949df3e8773d7344 (context), wage-protection-act-1965/p-3bcb2e46fb15c55c31980f3d (cited), wage-protection-act-1965/p-fc55ceb9bf0a226d98a5a442 (context), wage-protection-act-1965/p-74540d749d13c9d6b77479ad (context), wage-protection-act-1965/p-cd63b65f0760819b5cfcb918 (cited), wage-protection-act-1965/p-8028c64d5405b5cfab566411 (cited), wage-protection-act-1965/p-76b530951cd02bd6b9601b7e (cited), wage-protection-act-1965/p-108b51f52b5063f881e7e644 (context), association-work-act-2020-12-24/p-0bd272afcd481055e8b3e118 (context), association-work-act-2020-12-24/p-082d03eff04406c129fa0396 (cited), association-work-act-2020-12-24/p-b104184fe21b7ce18a03fd18 (context), association-work-act-2020-12-24/p-3945f685b62929a9bd8a72cf (context), association-work-act-2020-12-24/p-e54550060ba14eee90adb94c (cited), association-work-act-2020-12-24/p-dfb0d78a200c88573eedf6fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41d3e82c-e754-44c3-b43d-2d1fee09b066","kind":"definition","title":"Wage Protection Act arts. 1, 1bis and 2: scope (workers, apprentices and persons paid under another's authority) and the meaning of 'wage', with holiday pay and social-security supplements excluded","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"12 APRIL 1965. - Wet betreffende de bescherming van het loon der werknemers."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"Deze wet is van toepassing op de werknemers en op de werkgevers."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"met werknemers: de leerlingen, alsook de personen, die, anders dan krachtens een arbeidsovereenkomst, tegen loon arbeid verrichten onder het gezag van een ander persoon;"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-cd63b65f0760819b5cfcb918","quote":"Deze wet doet geen afbreuk aan gunstiger bijzondere regelingen"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"Deze wet is niet van toepassing op de werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"noch op de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"het loon in geld waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever;"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"de in geld waardeerbare voordelen waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"moeten evenwel niet als loon worden beschouwd :"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"a) als vakantiegeld;"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"die moeten worden beschouwd als een aanvulling van de vergoedingen verschuldigd tengevolge van een arbeidsongeval of een beroepsziekte;"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-76b530951cd02bd6b9601b7e","quote":"die moeten worden beschouwd als een aanvulling van de voordelen toegekend voor de verschillende takken van de sociale zekerheid;"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"<W 2020-12-24/08, art. 47, 032; Inwerkingtreding : 01-01-2021>"},{"id":"e15","sourceId":"wage-protection-act-1965","passageId":"p-3bcb2e46fb15c55c31980f3d","quote":"Inwerkingtreding : 1 augustus 1965"},{"id":"e16","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"noch op de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992"},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-8028c64d5405b5cfab566411","quote":"(1)<W 2018-07-18/03, art. 31, 030; Inwerkingtreding : 20-02-2018>"},{"id":"e18","sourceId":"association-work-act-2020-12-24","passageId":"p-082d03eff04406c129fa0396","quote":"ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof"},{"id":"e19","sourceId":"association-work-act-2020-12-24","passageId":"p-e54550060ba14eee90adb94c","quote":"Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021."}],"actor":{"text":"Employers and workers, including apprentices and persons who work for pay under another person's authority other than under an employment contract.","evidenceIds":["e3","e4"]},"action":{"text":"The Act's protection applies to the 'wage': cash pay to which the worker is entitled from the employer under the employment, tips or service charges, and benefits valued in money at the employer's expense.","evidenceIds":["e3","e8","e9"]},"exceptions":[{"text":"Not wage for this Act: holiday pay, supplements to work-accident or occupational-disease compensation and supplements to social-security benefits paid directly or indirectly by the employer, and shares or profit premiums under the Act of 22 May 2001 (subject to a royal-decree exception for social-security supplements).","evidenceIds":["e10","e11","e12","e13"]},{"text":"Art. 1bis: the Act does not apply to workers engaged under a PWA employment contract.","evidenceIds":["e6"]},{"text":"Exclusions of art. 1bis that must not be relied on for current periods: (1) the consolidated text still prints an exclusion for persons performing services within chapters 1 and 2 of title 2 of the Act of 18 July 2018 where the conditions of its article 26 are met, and for persons providing services for the allowance under article 90, first paragraph, 1°bis of the Income Tax Code 1992 (footnote: Act of 18 July 2018, in force 20 February 2018), but the Constitutional Court annulled provisions of that Act by judgment 53/2020 (its extent and effect in time are in the limitations); (2) the exclusion for association work under the Act of 24 December 2020, where the conditions of its article 42 are met, has no practical effect for work after 31 December 2021, when that Act ceased to have effect (its art. 72).","evidenceIds":["e16","e17","e18","e7","e14","e19"]},{"text":"More favourable special rules for categories of workers under other laws remain unaffected.","evidenceIds":["e5"]}],"timing":[{"text":"Act of 12 April 1965, in force 1 August 1965 per the Justel header.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-3bcb2e46fb15c55c31980f3d, p-76b530951cd02bd6b9601b7e, p-8028c64d5405b5cfab566411, p-cd63b65f0760819b5cfcb918.","The royal decrees extending or narrowing 'wage' (art. 2, second and fourth paragraphs) were not read.","For Flie: PC 124 temporary-unemployment supplements paid by the employer may be social-security supplements outside 'wage' for this Act; this was not analysed.","Judgment 53/2020 of the Constitutional Court of 23 April 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 18 July 2018 as a whole, so also its article 31, which inserted the first group of art. 1bis exclusions, and keeps the effects of the annulled provisions for activities performed up to and including 31 December 2020. The archived Act of 24 December 2020 confirms only that provisions inserted by the 2018 Act were annulled by that judgment; Justel's text of art. 1bis does not mark the annulment.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 1bis, Art. 1, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-47955aa1-8f2f-41ad-8941-36955ab1ab04

- inputSha256: `d8a785d5a376be3d9525cc811dc6290195de1e378a44dbde2e6437eb96bfac50`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (context), subcontracting-act-2024-05-15/p-54e582109b981e4c1ed91ad2 (cited), subcontracting-act-2024-05-15/p-3d8208a517e8d0226602b717 (cited), subcontracting-act-2024-05-15/p-159be62291c5d2c48b943b8f (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context), wage-protection-act-1965/p-e628128c617d74346879ad0d (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47955aa1-8f2f-41ad-8941-36955ab1ab04","kind":"financial","title":"Wage Protection Act art. 35/6/8 §§ 3-5: contractor and intermediate contractor joint wage liability and withholding for listed removals subcontractor","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"De aannemer en de intermediaire aannemer die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doen op een onderaannemer waarvan de identificatiegegevens v"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"De aannemer en de intermediaire aannemer moeten de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze rechtstreekse of onrechtstreekse onderaannemer"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"65 procent van het factuurbedrag"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e11","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969"},{"id":"e12","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e13","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e14","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e15","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e16","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."},{"id":"e17","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e19","sourceId":"wage-protection-act-1965","passageId":"p-e628128c617d74346879ad0d","quote":"Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke personen uitgevoerd werden sinds het begin van de voormelde werkzaamheden."},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke personen uitgevoerd werden sinds de datum van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek."},{"id":"e22","sourceId":"subcontracting-act-2024-05-15","passageId":"p-54e582109b981e4c1ed91ad2","quote":"zijn de aannemer en de intermediaire aannemer verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van hun rechtstreekse onderaannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden"},{"id":"e23","sourceId":"subcontracting-act-2024-05-15","passageId":"p-3d8208a517e8d0226602b717","quote":"zijn de aannemer en de intermediaire aannemer verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van hun rechtstreekse onderaannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden"}],"actor":{"text":"Contractor and intermediate contractor that directly or indirectly engage a removals subcontractor listed in the wage-debt database.","evidenceIds":["e1"]},"action":{"text":"Are jointly liable for the unpaid wages of the subcontractor's workers, but only for the wages that correspond to work those workers performed for the benefit of the liable contractor or intermediate contractor; where the direct subcontractor is listed, must withhold from its unpaid and future invoices that relate to works or services performed after the start of the work, and pay the amounts to the FSO fund; for the cited Wage Protection Act articles they are assimilated to the employer.","evidenceIds":["e2","e3","e5","e20","e21","e22","e23"]},"conditions":[{"text":"Listing before the start of the work: liability for the work performed since that start (§ 3); listing after the start: liability for the work performed since the date of the written art. 49/4 notice (§ 4).","evidenceIds":["e1","e3","e20","e21"]}],"exceptions":[{"text":"Art. 35/6/8, § 7: section 1/2 does not apply to a principal who is a natural person having removals work carried out exclusively for private purposes. The text excludes the principal only; whether the liability and withholding of contractors and intermediate contractors in a chain under such a principal still apply is not settled by the text and stays unknown.","evidenceIds":["e18","e19"]}],"timing":[{"text":"Entry into force: art. 152 of the Act of 15 May 2024, which inserts art. 35/6/8 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/8 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"From 1 January 2027 at the latest (the default under D-047877e9) the 50% rate can apply. Conflicting official guidance, not law: RSZ news items of 23 October 2026 say the invoice withholding for social debts for removal activities is temporarily suspended; read that way no art. 30quinquies withholding obligation would arise and the rate would stay 65%. The notice cites no instrument; the company decides which reading it applies with its own advisor.","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Withholding from the direct subcontractor's unpaid and future invoices that relate to works or services performed after the start of the work (§ 3, applied by § 4): 65% of the invoice amount where no withholding obligation for social debts within the meaning of art. 30quinquies of the Act of 27 June 1969 exists towards the subcontractor, 50% where such an obligation exists. Art. 30quinquies (removals, not the construction art. 30bis) is inserted by chapter 12 of the Act of 15 May 2024, in force on a date set by royal decree and at the latest on 1 January 2027 (art. 204); before it applies no such obligation can exist, so the rate is 65% (inference from the two texts). An art. 30bis or 30ter withholding status does not trigger the 50% rate.","evidenceIds":["e4","e11","e12","e22","e23"]}],"limitations":["§ 5 assimilates jointly liable persons to the employer for arts. 3 to 6, 10, 13 to 15, 16, 18 and 23 of the Wage Protection Act; § 6 applies Civil Code arts. 5.160 to 5.165; not analysed further.","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition read against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/8 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: the royal decrees on the transfer of the withheld sums, their imputation and refund under art. 35/6/8, if any exist. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","LR5 improvement 2026-12-12: the quantity dropped the 'within the meaning of art. 30quinquies' qualifier of the 50% rate; it is now quoted, with the consequence that 65% applies until art. 30quinquies applies (1 January 2027 at the latest, art. 204) and the RSZ suspension notice of 23 October 2026 shown as conflicting guidance (not law; row 69 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d). The § 7 exclusion for a private natural-person principal is added as an exception with its effect on this record's actors marked unknown."]}
```

## lk-576853eb-7578-416a-82ce-6e3451c8f949

- inputSha256: `726ae76d1694821786da561c02e001be0856ebcc4649669dc3894308e217a1a1`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-576853eb-7578-416a-82ce-6e3451c8f949","kind":"obligation","title":"Cascade joint liability up the chain when a subcontractor does not pay sums claimed (art. 30bis, § 3/2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"de aannemer bedoeld in "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren."}],"actor":{"text":"The principal, the contractor of § 7 (first paragraph) and every intervening subcontractor in a chain of art. 30bis works.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Are jointly liable when sums claimed from a subcontractor under § 3 joint liability are not or not fully paid.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Liability applies first to the contractor that engaged the defaulting subcontractor, then in cascade to contractors at earlier stages and last to the principal; the future-law version repeats the cascade.","evidenceIds":["e4","e5","e7"]}],"exceptions":[{"text":"The article does not apply to a natural-person principal having the works carried out exclusively for private purposes (§ 10), so the cascade does not reach such a principal.","evidenceIds":["e9"]}],"timing":[{"text":"The cascade moves up when the contractor first targeted fails to settle within thirty days after a registered formal notice is sent.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The future-law version repeats the cascade (cited); the order of recourse was read from the text, not from case law or RSZ practice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4

- inputSha256: `113db774002e04ba487ef4665e22d43651d4b42060b2a37a4429c80bf0daf837`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-9fbbfac2e3d19a669c82167e (cited), social-penal-code-2010/p-bcb6faac0c1685fa6c54b2fb (cited), social-penal-code-2010/p-3131339ad727fd1b9b81e856 (context), social-penal-code-2010/p-e4c41570ac6046f041091d11 (context), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (cited), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4","kind":"deadline","title":"Social Penal Code, article 202: notices for alternative schedules and temporary schedule changes (level 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"§ 2. Met een sanctie van niveau 2 wordt bestraft, de werkgever die toepassing maakt van artikel 20bis van de"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"1° de vervanging van de normale uurregeling door één van de andere uurregelingen opgenomen in het"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"arbeidsreglement, niet ter kennis heeft gebracht van de betrokken werknemers door een gedagtekend en"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"periode tijdens welke ze van toepassing is, via aanplakking in de lokalen van de onderneming ten minste zeven"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"2° het in 1° bedoelde bericht niet heeft aangeplakt zolang de alternatieve uurregeling van toepassing blijft;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"3° het in 1° bedoelde bericht niet heeft bewaard tot zes maanden na het einde van de periode gedurende welke"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"het einde van de gewone arbeidsdag en betreffende de rusttijden, door middel van een gedagtekend en"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"betrekking heeft, via aanplakking in de lokalen van de onderneming ten minste vierentwintig uur op voorhand en"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"tekstbijwerking tot 01-06-2026"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"arbeidswet van 16 maart 1971, zijn aangestelde of zijn lasthebber die, in overtreding met de wet van 8 april 1965"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"§ 1. Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;"},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-bcb6faac0c1685fa6c54b2fb","quote":"ondertekend bericht dat de datum van inwerkingtreding van de aangeduide uurregeling vermeldt, alsmede de\nperiode tijdens welke ze van toepassing is, via aanplakking in de lokalen van de onderneming ten minste zeven\ndagen op voorhand op een zichtbare en toegankelijke plaats;"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is."},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-9fbbfac2e3d19a669c82167e","quote":"ondertekend bericht dat de datum van inwerkingtreding vermeldt van de wijziging van het regime waarop het\nbetrekking heeft, via aanplakking in de lokalen van de onderneming ten minste vierentwintig uur op voorhand en\nop een zichtbare en toegankelijke plaats."}],"actor":{"text":"§ 2: an employer applying flexible working time under article 20bis of the Labour Act of 16 March 1971, its appointee or agent. § 1 (see conditions): any employer, its appointee or agent.","evidenceIds":["e1","e16","e17"]},"action":{"text":"Is punished with a level 2 sanction for not informing the workers concerned, by a dated and signed notice that states the date on which the indicated schedule takes effect and the period during which it applies, posted in a visible and accessible place in the company premises at least seven days in advance, that the normal schedule is replaced by another schedule from the work rules, not keeping it posted while it applies, or not keeping the notice until six months after the end of the period over which the average weekly working time must be respected (the reference period); this is not the same anchor as the period during which the alternative schedule applies.","evidenceIds":["e1","e2","e3","e4","e5","e6","e14","e20"]},"conditions":[{"text":"§ 1 concerns the notice of article 14 of the Work Rules Act and applies to any employer, its appointee or agent: a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods, following a derogation from the general working-time regime, must be announced to the workers concerned by a dated and signed notice that states the date on which the change takes effect, posted in a visible and accessible place in the premises at least twenty-four hours in advance.","evidenceIds":["e7","e8","e11","e12","e17","e22"]},{"text":"The underlying duty of § 2 is article 14bis of the Work Rules Act of 8 April 1965: the replacement of the normal schedule is brought to the workers' knowledge by a dated and signed notice that states the date on which the indicated schedule takes effect and the period during which it applies, posted in the premises of the establishment at least seven days in advance; the notice stays posted as long as the alternative schedule applies, and it is kept until six months after the end of the period over which the average weekly working time must be respected. The Act as saved (updated to 1 June 2026) names posting in the premises and no electronic alternative for these two notices.","evidenceIds":["e9","e10","e13","e15","e21"]}],"timing":[{"text":"The notice under § 2 and article 14bis is kept until six months after the end of the reference period over which the average weekly working time must be respected. Under article 20bis, § 1, first paragraph, 1°, of the Labour Act of 16 March 1971 (wording in force from 1 February 2017 according to the Justel footnote) that reference period is one calendar year unless another period of twelve consecutive months is set, and neither the work rules nor a collective agreement may derogate from it.","evidenceIds":["e6","e14","e15","e18","e19"]}],"limitations":["Research package rq-5f2b923cf8b5cbb4fcfd3d0d97cebc80 (p-bcb6faac0c1685fa6c54b2fb). Context passages outside the package: p-9fbbfac2e3d19a669c82167e.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","9 December 2026 follow-up: articles 14 and 14bis of the Work Rules Act were read in the saved text (work-rules-act-1965): both notices must be posted in the premises, so an electronic notice in Flie does not replace posting under the text as it stands. Passage p-9fbbfac2 is cited as context outside the package. Flie relevance: planning screens may show schedule changes; the posting duty and the retention of the notice until six months after the end of the period over which the average weekly working time must be respected remain with the employer.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","LR5 improvement 2026-12-11: the retention deadline of § 2, 3° and of article 14bis, fourth paragraph, is now anchored, as quoted, to the end of the period over which the average weekly working time must be respected (it had read as the end of the period during which the schedule applies); the actor now names the appointee or agent and records that § 1 applies to any employer. Neither article states the length of that reference period (see the 2026-12-12 improvement).","LR5 improvement 2026-12-12: article 20bis of the Labour Act of 16 March 1971 (labour-act-1971, p-3187d811727ce7eb439c21fa) was read; a timing entry now records that the reference period is one calendar year unless another period of twelve consecutive months is set, with no derogation by work rules or collective agreement, so the notice is kept until six months after the end of that calendar year or twelve-month period.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-66525bae-6be6-4af1-891c-6fd250d5a6a2

- inputSha256: `4439b212be1aee55a199b76cee8f99a155e776c862e73e2c87e489d667053529`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (context), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66525bae-6be6-4af1-891c-6fd250d5a6a2","kind":"financial","title":"Art. 30quinquies (future): 5% of unregistered removal works; private-purpose principal excluded","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"De onderaannemer die zich niet schikt naar de bepalingen van "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e7","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e8","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e9","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De ketenaangifte;"}],"actor":{"text":"A contractor that does not comply with the § 8 registration duty; a subcontractor that does not inform the contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Owes RSZ a sum on the works not registered (or, for a subcontractor, the works it entrusted to its subcontractors).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not applicable to a natural-person principal having the works carried out exclusively for private purposes.","evidenceIds":["e3"]}],"timing":[{"text":"Law: art. 201 of the Act of 15 May 2024, which inserts art. 30quinquies, is in chapter 12 of that Act, which enters into force on a date set by the King by decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204).","evidenceIds":["e5"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the chain declaration (ketenaangifte), which corresponds to the § 8 registration duty; that the sum of this record is affected is an inference from its sanctioning that duty, as the notice does not name it. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"5% of the total amount of the works excluding VAT.","evidenceIds":["e1"]},{"text":"The sum claimed from the contractor is reduced by the amount the subcontractor actually paid to RSZ under the second paragraph (§ 9, first paragraph).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and art. 204 of that Act (subcontracting-act-2024-05-15) puts its chapter 12 into force on a date the King sets, at the latest 1 January 2027. No such decree was found in the archive.","LR5 improvement 2026-12-11: art. 30quinquies, § 1, 1° (inserted by art. 201 of the Act of 15 May 2024, chapter 12 'Verhuisactiviteiten') limits 'activiteiten' to the removals activities of art. 4/2 of the royal decree of 22 January 2010; this proposition concerns removals, not construction works, and matters only to a company that also carries out or subcontracts removals. Added the § 9 reduction of the contractor's sum by what the subcontractor actually paid, and cited art. 204 for the latest 1 January 2027 date instead of project notes."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f

- inputSha256: `99c05146e34a8c254203f3cb3d288ff8bbc92b0f61f272c747496bccd7b9b3a1`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f","kind":"obligation","title":"35% withholding on each payment to a (sub)contractor with social debts at payment time, capped at the debts (art. 30bis, § 4)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De aannemer die, voor de in "},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wordt de in "},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de aannemer een niet in Belgi"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"gevestigde werkgever is, die geen sociale schulden in Belgi"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"vermelde werken uitsluitend voor priv"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"}],"actor":{"text":"A principal paying a contractor, or a contractor paying a subcontractor, for art. 30bis works.","evidenceIds":["e1","e2"]},"action":{"text":"At each payment of part or all of the price to a party with social debts at the moment of payment, withholds 35% of the amount owed excluding VAT and pays it to RSZ under modalities set by the King.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where withholding and payment are made correctly at each payment, the § 3 joint liability does not apply; where not, amounts paid are deducted from the liability.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"The withholdings do not apply to a payment owed to a contractor that is an employer not established in Belgium, has no social debts in Belgium and all of whose workers hold a valid posting certificate (§ 4).","evidenceIds":["e8","e9","e10"]},{"text":"The article does not apply to a natural-person principal having the works carried out exclusively for private purposes (§ 10).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"35% of the amount due excluding VAT, limited to the (sub)contractor's debts at the moment of payment.","evidenceIds":["e1","e3"]},{"text":"The future-law version keeps the 35% rate.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Interaction with the 15% tax withholding (Recovery Code, art. 55) and the RSVZ 15% is outside this article.","Flie's withholding feature only records counterparty checks by hand (ADR 0041); this proposition does not authorise any automatic withholding, payment or block.","LR5 improvement 2026-12-11: added the two exceptions in the archived current text of art. 30bis: no withholding on a payment to a non-established employer without Belgian social debts whose workers all hold a valid posting certificate (§ 4), and the private-purpose natural-person principal exclusion (§ 10). The debt certificate for invoices of EUR 7,143 or more, which governs how the cap to the debts is applied (35% of the invoice amount if debts exceed the withholding or no certificate is given within a month), is recorded in lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e14","e13"],"note":"Start of the wording quoted in this record: Justel shows art. 30bis as replaced from 1 January 2008 and prints no later amendment mark in §§ 4 and 10, from which all quoted parts come; amendment (11), from 1 April 2019, marks other paragraphs of the article. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-7368c528-355c-4fa9-8f98-f4a73e8753d5

- inputSha256: `dd34f7cf5679b0ced071aacc76085fddedf22eafa6fe612b8d1d9ef80b7f66b8`
- dependencyDigests: `{"lk-d82a33bc-7b72-448f-a085-2f9567c19907": "43fe1c32267b7ebc57615b87de4f724c214dc092da391161c8c9f9a18298ce35", "lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04": "da11067c9cc5d4edb9b0e8f22d9bbec3f7d7a380877b93c32d684aa5735ff5a2"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), royal-decree-2007-12-27/p-50922e6c6af405d324353960 (context), royal-decree-2007-12-27/p-6f180d02a8a4d740c76cd78a (cited), royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), rsz-catena-chain-declaration-faq/p-b6db50a680cb8d09b84670a7 (context), rsz-catena-chain-declaration-faq/p-d82cab9b44277444b636d4dc (cited), rsz-catena-chain-declaration-faq/p-1955a1c739da6f80118266e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7368c528-355c-4fa9-8f98-f4a73e8753d5","kind":"financial","title":"5% of the total amount, excl. VAT, of the works it entrusted to its subcontractor or subcontractors, owed by a subcontractor that does not comply with art. 30bis, § 7, second paragraph (art. 30bis, § 8, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De onderaannemer die zich niet schikt naar de bepalingen van "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-6f180d02a8a4d740c76cd78a","quote":"van die wet toegepaste som kan tot 50 pct. worden"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"kan worden verminderd of vrijstelling van betaling kan worden verleend"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut"},{"id":"e10","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever"},{"id":"e12","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren."},{"id":"e13","sourceId":"rsz-catena-chain-declaration-faq","passageId":"p-d82cab9b44277444b636d4dc","quote":"De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969"}],"actor":{"text":"The subcontractor that does not comply with the provisions of art. 30bis, § 7, second paragraph (duty to inform the contractor beforehand).","evidenceIds":["e1"]},"action":{"text":"Owes RSZ a sum equal to 5% of the total amount of the works, excluding VAT, that it has entrusted to its subcontractor or subcontractors.","evidenceIds":["e2"]},"exceptions":[{"text":"Relief: the King may set the conditions under which the sum owed under § 8 is reduced or waived (§ 9, fourth paragraph), and under royal decree of 27 December 2007 art. 29 RSZ may waive the sum where justified force majeure made timely compliance impossible, or for a first offence without a related infringement of social legislation, and may reduce it where the non-compliance is exceptional and the other obligations are met. The extent of that reduction is read differently: the French text says the sum 'peut être diminuée de 50 p.c.' (reduced by 50%); the Dutch 'kan tot 50 pct. worden verminderd' can be read either as 'to 50%' (the same amount as the French) or as 'by up to 50%' (a range). Both language versions are authentic and the texts do not settle which; the relief is a discretionary RSZ decision that Flie does not compute, so no behaviour depends on it (documentation only). An appeal against the decision must be brought within three months of its notification, on pain of forfeiture. The relief is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"Art. 30bis, § 10: the article does not apply to a natural-person client who has the works carried out exclusively for private purposes. On its wording this exempts the client, not the contractor or the subcontractor. RSZ's FAQ on the declaration of works (INSTRUCTION, not law) says that the contractor must also declare works ordered by such a client; it does not mention the subcontractor's duty to inform the contractor (§ 7, second paragraph) or the § 8 sum. Whether the subcontractor's sum can be owed for such works is therefore not expressly settled by the texts read.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"5% of the total amount, excluding VAT, of the works the subcontractor entrusted to its own subcontractor(s); the base is all those works, not only the undeclared ones.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1. The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The extent of the reduction under royal decree art. 29 is read differently in the two language versions (French 'peut être diminuée de 50 p.c.'; Dutch 'kan tot 50 pct. worden verminderd'): reduction by 50%, or by up to 50%. The texts read do not settle which; lk-d47495fe-b508-4f65-9416-4c7abe7e7631 reads it as a reduction by 50%, and the consolidated text archived for lk-d82a33bc-7b72-448f-a085-2f9567c19907 is Dutch only. The decision is RSZ's and Flie computes none, so this changes no behaviour.","Art. 30bis, § 10 (the article does not apply to a natural-person client who has the works carried out exclusively for private purposes) names only that client. That the contractor's § 7 duty remains for such works is RSZ's stated position (rsz-catena-chain-declaration-faq, guidance); no archived legal text or judgment says so expressly, and the FAQ does not mention the § 8 sum or the subcontractor's duty.","LR5 improvement 2026-12-10: split from lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1. This record holds the subcontractor's sum of § 8, second paragraph; the contractor's sum of § 8, first paragraph, which is reduced by what this subcontractor actually paid, is in lk-3dcb2224-a729-4056-852f-fdc1c60917f0. The subcontractor's breach is of § 7, second paragraph (duty to inform the contractor beforehand), not of the declaration to RSZ, which is the contractor's; its text is held in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04.","Whether the thresholds of royal decree art. 31 (which speak of contractors and § 7) relieve a subcontractor of the § 7, second paragraph duty, and so of this sum, is not stated in the text read and is left unknown; they are not recorded as an exception here.","LR5 improvement 2026-12-10: the title said '5% of all works entrusted to its subcontractors'. Art. 30bis, § 8, second paragraph (e2, p-d256381376ae461ceb970f84) speaks of 'het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers' and has no 'all', which could be read as every subcontract of the undertaking; the title now keeps the law's wording. The quantities note that the text does not limit the base to undeclared works is unchanged."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1","evidenceIds":["e1","e2"],"note":"Atomic successor for the subcontractor's sum of art. 30bis, § 8, second paragraph (5% of the works it entrusted to its subcontractors)."},{"type":"DEPENDS_ON","target":"lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04","evidenceIds":["e1"],"note":"The subcontractor's sum is owed for failing to comply with § 7, second paragraph, which is held in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04."},{"type":"DEPENDS_ON","target":"lk-d82a33bc-7b72-448f-a085-2f9567c19907","evidenceIds":["e3","e6","e7"],"note":"The amount owed can be waived or reduced by RSZ under royal decree of 27 December 2007 art. 29 (lk-d82a33bc-7b72-448f-a085-2f9567c19907); read the two records together."}]}
```

## lk-82254ddd-d871-43b6-9091-b0ea3756481f

- inputSha256: `29809db676738465072fd515ec902ac9ba2172e5ff1b99ada13b6d202319ec72`
- dependencyDigests: `{}`
- passages: various-fiscal-provisions-act-2024-05-12/p-0a88afbe7a51d152f47a0e33 (context), various-fiscal-provisions-act-2024-05-12/p-586c458d4878a2334fd74dd4 (cited), various-fiscal-provisions-act-2024-05-12/p-e30bd877c4550155cdeee4b9 (cited), various-fiscal-provisions-act-2024-05-12/p-98820bdd8b2f43f17f993f05 (cited), various-fiscal-provisions-act-2024-05-12/p-c7e40971f899372709f2ae74 (context), various-fiscal-provisions-act-2024-05-12/p-2492181937206913f2ab9310 (cited), various-fiscal-provisions-act-2024-05-12/p-19c777947922027fe031bf38 (cited), various-fiscal-provisions-act-2024-05-12/p-5c7638e7d7931eecfa89dc02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-82254ddd-d871-43b6-9091-b0ea3756481f","kind":"financial","title":"Tax credit for employers that raise their contribution to employees' train season tickets to at least 79.3% of the price, for contributions paid from 1 January 2024 to 31 December 2027 (Act of 12 May 2024, arts. 56 to 61)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"referentie-abonnement: een treinabonnement voor de duur van een jaar in tweede klasse;"},{"id":"e2","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever; dit percentage wordt desgevallend beperkt tot 7,5 p.c.t.;"},{"id":"e3","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"de werkgevers die onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire"},{"id":"e4","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"Het belastingkrediet wordt enkel verleend wanneer de verhoogde tussenkomst van de werkgever minstens 79,3 pct. bedraagt."},{"id":"e5","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever die wordt betaald of toegekend aan een werknemer die van dezelfde werkgever een mobiliteitsbudget ontvangt"},{"id":"e6","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"enkel verleend wanneer de tussenkomst van de werkgever is vastgelegd in een collectieve arbeidsovereenkomst, arbeidsreglement of individuele arbeidsovereenkomst en geldt zonder beperking in de tijd."},{"id":"e7","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"het bedrag van de tussenkomst van de werkgever die in het betrokken belastbare tijdperk is betaald of toegekend, gedeeld door de verhoogde tussenkomst van de werkgever, en"},{"id":"e8","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"is de tussenkomst van de werkgever in een treinabonnement ten belope van het bedrag van het belastingkrediet dat voor die tussenkomst wordt verleend, niet als beroepskost aftrekbaar."},{"id":"e9","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-98820bdd8b2f43f17f993f05","quote":"Het gedeelte van het belastingkrediet dat niet kan worden verrekend, wordt terugbetaald indien het tenminste 2,50 euro bedraagt."},{"id":"e10","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-2492181937206913f2ab9310","quote":"de nadere regels vastleggen voor het leveren van het bewijs dat aan de voorwaarden voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet is voldaan;"},{"id":"e11","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-19c777947922027fe031bf38","quote":"Dit hoofdstuk is van toepassing op de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027."},{"id":"e12","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever die ten laste is van een buitenlandse inrichting van de belastingplichtige;"},{"id":"e13","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"verleend voor zover de tussenkomst van de werkgever niet door derden wordt vergoed;"},{"id":"e14","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-e30bd877c4550155cdeee4b9","quote":"niet verleend voor de tussenkomst van de werkgever in een treinabonnement waarvoor de derde betalersregeling"},{"id":"e15","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"referentietussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een referentie-abonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst of een arbeidsreglement op 31 december 2023, en anderzijds, de prijs van een referentie-abonnement op diezelfde datum"},{"id":"e16","sourceId":"various-fiscal-provisions-act-2024-05-12","passageId":"p-586c458d4878a2334fd74dd4","quote":"het percentage gelijk aan het verschil tussen de referentietussenkomst van de werkgever, met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever"}],"actor":{"text":"Private-sector employer subject to the Act of 5 December 1968 on collective labour agreements (and certain listed public companies).","evidenceIds":["e3"]},"action":{"text":"Receives a tax credit, set off against its income tax, with any part that cannot be set off refunded if it is at least EUR 2.50, for the increase of its contribution to employees' train season tickets.","evidenceIds":["e4","e9"]},"conditions":[{"text":"The increased employer contribution reaches at least 79.3% of the price and is laid down without time limit in a collective agreement, work rules or individual employment contract.","evidenceIds":["e4","e6"]},{"text":"The King may set how the employer proves that the conditions are met.","evidenceIds":["e10"]}],"exceptions":[{"text":"No credit for contributions to employees who receive a mobility budget from the same employer, for contributions borne by a foreign establishment, for season tickets under the third-party payer scheme of the public service contract with the railway operator, or to the extent the contribution is reimbursed by third parties.","evidenceIds":["e5","e12","e13","e14"]}],"timing":[{"text":"Contributions paid or granted from 1 January 2024 to 31 December 2027.","evidenceIds":["e11"]}],"quantities":[{"text":"Credit = contribution paid in the period divided by the increased contribution percentage, times the increase percentage (the increased contribution percentage minus the reference contribution percentage, capped at 7.5 points). The reference contribution is the share of the price of the reference season ticket (one year, second class) that a collective or individual agreement or the work rules imposed on the employer on 31 December 2023, at the price of that date, counted as at least 59.57%. The credited part of the contribution is not deductible as a business expense.","evidenceIds":["e1","e2","e7","e8","e15","e16"]}],"limitations":["Research package rq-7638436b2831e1bbc6578a3ee9f7c8e8 (art. 60 in rq-645dcf00dcd4ad09db88966566de31fb; art. 61 context passage p-19c777947922027fe031bf38).","Source: Act of 12 May 2024 on various fiscal provisions (various-fiscal-provisions-act-2024-05-12), Justel consolidated Dutch text with updates to 27 February 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments of the Income Tax Code were not verified against the Belgian Official Gazette. The Income Tax Code 1992 itself is not archived in consolidated form, so the amended articles were read only as quoted by this act.","The extracted Justel text replaces accented letters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-phrase. Read the original before relying on wording or numbers.","Proof rules set by the King (art. 60) are not archived.","For Flie: commuting allowances are payroll data; Flie's payroll export does not calculate tax credits.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8fe7085e-fc02-442e-a434-30c69ddb54ab

- inputSha256: `cd9bb4334b1e015e020cf7dec7e81689ca3640f534747c8755ab26b8a43dd27d`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context), social-security-act-1969/p-a941928d88c9945597e0278a (cited), social-security-act-1969/p-e04a28d4744696db1918b25f (cited), social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (context), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8fe7085e-fc02-442e-a434-30c69ddb54ab","kind":"obligation","title":"Art. 30quinquies (future): joint liability and debtor thresholds for removal (verhuis) activities","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"onderaannemer: eenieder, met inbegrip van de particulier"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"zullen de opdrachtgever, de aannemer bedoeld in "},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer."},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in "},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"vermelde werken uitsluitend voor priv"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027"},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e17","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e18","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e19","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e21","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e22","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e23","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"Principals and contractors engaging (sub)contractors for removal activities as defined by art. 4/2 of the royal decree of 22 January 2010 (including lifting and goods handling in that context).","evidenceIds":["e1"]},"action":{"text":"Are jointly liable for the social debts of a co-contractor that had social debts when the contract was concluded, with cascade liability up the chain; under § 2 the liability also covers the co-contractor's social debts that arise during the performance of the contract and the social debts of the partners of a temporary partnership, silent partnership or partnership acting as contractor or subcontractor.","evidenceIds":["e3","e5","e6","e8","e9"]},"conditions":[{"text":"A subcontractor may include a private individual.","evidenceIds":["e2"]},{"text":"An employer that sent all declarations up to the penultimate quarter and owes no more than EUR 2,500 is not considered a debtor.","evidenceIds":["e7"]}],"exceptions":[{"text":"§ 5, fourth paragraph: where the § 5 withholding and payment were made correctly at each payment of part or all of the price to a contractor or subcontractor that had social debts at the moment of payment, the § 2 joint liability is not applied. § 5, fifth paragraph: where they were not made correctly at each payment, amounts paid over are deducted from the amount for which the principal or contractor is held liable.","evidenceIds":["e10","e11","e12"]},{"text":"§ 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Entry into force: art. 30quinquies is inserted by art. 201 of the Act of 15 May 2024, in chapter 12, which enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Justel's Dutch consolidation annotates the article 'Inwerkingtreding : 01-01-2027' (an annotation, not law), and Justel's list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027; a listing cannot exclude a later decree, so re-check the Official Gazette before relying on it.","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts, both stated in this record. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e21","e22","e23"]}],"quantities":[{"text":"Capped at the total price of the activities excluding VAT.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and art. 204 of that Act puts its chapter 12 into force on a date the King sets, at the latest 1 January 2027. No start decree is listed in Justel's list of the Act's implementing decrees (see the timing claims).","Relevant only to companies doing removal activities; most construction companies are covered by art. 30bis instead.","LR5 improvement 2026-12-11: added from the archived art. 30quinquies the § 5, fourth and fifth paragraph exclusion and deduction (correct withholding means no § 2 joint liability; otherwise amounts paid are deducted) and the § 10 exclusion of the private natural-person principal as exceptions, extended the action to the § 2 social debts arising during performance of the contract and the debts of partners of partnerships, and added a timing claim on entry into force (art. 204 of the Act of 15 May 2024, Justel annotation, list of implementing decrees); the stale note 'No such decree was verified' was corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63

- inputSha256: `6cae5081104347a9836e542030546a60b549ff4538c9ac2cc37c4bac20828213`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-3709920ea9fab16f4df46f88 (context), subcontracting-act-2024-05-15/p-8383256fe7bcaaf3ae981428 (cited), subcontracting-act-2024-05-15/p-b4a69e132765653031ca59fe (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-395fbfc139c38c2a6c2e9791 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-ac77a407bfbb15bc1b8b2e39 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-7cee2da824e3d15a3b196ba7 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-8b17d2484ae1045d3b5bdad1 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-76e0edef65b72959877512c9 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-218d4803b037c7e835eeeef3 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (cited), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), social-penal-code-2010/p-33834809459aa3876bca6877 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63","kind":"amendment","title":"Social Penal Code art. 163: unlawful wage deductions punished at level 3, fine multiplied by workers concerned (Act of 15 May 2024, art. 77)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers:"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"a) inhoudingen heeft verricht op het loon van de werknemer, met uitzondering van de wettelijk toegestane inhoudingen;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"b) wettelijk toegestane inhoudingen heeft verricht op het loon van de werknemer zonder de beperkingen terzake te respecteren;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"Voor de in dit artikel bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e7","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"een administratieve geldboete van 800 tot 8000 euro."},{"id":"e8","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e9","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-76e0edef65b72959877512c9","quote":"worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34"},{"id":"e12","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:"},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-ac77a407bfbb15bc1b8b2e39","quote":"Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e19","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e20","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"c) inhoudingen heeft verricht op het loon van de werknemer ter uitvoering van een overdracht van loon vastgelegd bij een onderhandse akte in de zin van artikelen 28 en volgende van de voornoemde wet van 12 april 1965, wanneer de werknemer zich heeft verzet tegen de overdracht van loon en hij zijn werkgever in kennis heeft gesteld van zijn verzet tegen de procedure inzake overdracht van loon;"},{"id":"e21","sourceId":"subcontracting-act-2024-05-15","passageId":"p-8383256fe7bcaaf3ae981428","quote":"d) de geheel of gedeeltelijk met fooien of bedieningsgeld betaalde werknemer, onder welke benaming ook en voor welk doel ook, stortingen heeft opgelegd op te zijnen behoeve overhandigde fooien of bedieningsgeld of andere dan in c) bedoelde inhoudingen heeft verricht."},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"geldt de regel zowel voor de strafrechtelijke\nals voor de administratieve geldboete."},{"id":"e23","sourceId":"social-penal-code-2010","passageId":"p-1fa7b17269a71bb96f79837b","quote":"De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen."}],"actor":{"text":"The employer, its appointee or mandatary.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level-3 sanction when, contrary to the Wage Protection Act, it (a) makes deductions from wages other than legally permitted ones, (b) makes permitted deductions beyond their limits, (c) makes deductions under a wage assignment by private deed after the worker has objected to the assignment and notified the employer of the objection, or (d) imposes payments on, or makes deductions other than those in (c) from, tips or service money of a worker paid wholly or partly by tips or service money.","evidenceIds":["e1","e2","e3","e20","e21"]},"timing":[{"text":"Art. 101 as replaced by art. 45 of the Act of 15 May 2024 applied from 1 July 2024 (the Act's general entry into force in the Justel header; art. 45 has no date of its own) until 31 August 2026; art. 21 of the Act of 16 March 2026 replaces art. 101 'vervangen door de wet van 15 mei 2024' and names no amendment in between.","evidenceIds":["e14","e15","e16"]},{"text":"The replaced art. 101 applies from 1 September 2026: art. 64 of the Act of 16 March 2026 (Official Gazette of 1 April 2026) brings art. 21 into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, and those Acts, as amended, set that day at 1 September 2026 (art. 38 and art. 119).","evidenceIds":["e16","e11","e17","e18","e19"]}],"quantities":[{"text":"The fine is multiplied by the number of workers concerned (art. 163, as amended); under art. 103 of the Code the multiplication applies to the criminal and the administrative fine alike, and the multiplied fine may not exceed one hundred times the maximum fine.","evidenceIds":["e4","e22","e23"]},{"text":"Level 3 fines in art. 101, before surcharges: criminal fine EUR 200 to 2,000 or administrative fine EUR 100 to 1,000 until 31 August 2026 (Act of 15 May 2024, art. 45); criminal fine EUR 1,600 to 16,000 or administrative fine EUR 800 to 8,000 from 1 September 2026 (Act of 16 March 2026, art. 21), where the level 3 sanction may instead be a probation sentence, a work penalty or a penalty based on the gain.","evidenceIds":["e5","e6","e7"]},{"text":"Surcharge decimes (Act of 5 March 1952, art. 1) come on top of the art. 101 fines, and art. 102 of the Code applies them to administrative fines too: seventy decimes until 31 January 2026, ninety from 1 February 2026 (Act of 19 December 2025, art. 2) and 2.5 from 1 September 2026 (Act of 16 March 2026, art. 2, listed in its art. 64). The texts state the number of decimes, not a factor; read arithmetically (one decime is one tenth) the factors are 8, 10 and 1.25, as recorded in lk-1adcd478-c1e0-42ac-9565-71dbe735dbca.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024); it amends other instruments. Verify the consolidated text of the amended instrument, the entry-into-force date of this article and later amendments before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Relevant if Flie ever computes deductions (e.g. for damaged equipment or vehicle use); the Wage Protection Act's list of permitted deductions (art. 23, archived as wage-protection-act-1965) was read on 9 December 2026 (see the follow-up below).","Follow-up 2026-12-09: the Wage Protection Act is archived as `wage-protection-act-1965` (Justel consolidated) and art. 23 was read now, together with art. 163 of the consolidated Social Penal Code (`social-penal-code-2010`). Art. 23 allows only deductions under tax and social security law and supplementary social security agreements, fines under the work rules, compensation and damages under art. 18 of the Employment Contracts Act, cash advances, guarantees and overpaid flexitime wage, and, where a royal decree on a proposal of the joint committee allows it, a worker's contribution for the benefits in kind of art. 6; the total of the deductions is capped at one fifth of the cash wage due at each payment, after the deductions under tax law, social-security law and private or collective agreements on supplementary social-security benefits, except for fraud or a worker who leaves voluntarily before the art. 18 compensation is settled. Art. 163 of the code punishes at level 3 deductions contrary to the Wage Protection Act and multiplies the fine by the number of workers concerned (Justel footnote: in force 1 July 2024), which confirms the claims. Claims unchanged.","Follow-up 2026-12-10: the Official Gazette text of the Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16-gazette-nl), the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, the Act of 19 December 2025 (social-penal-code-aggravation-act-2025-12-19) and the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05), all legislation, were read. They settle the level 3 amounts in both periods and the change date: 1 September 2026 follows from art. 64 of the 2026 Act and the Criminal Code introduction Acts, not only from the Justel footnote, and the amounts before that date are those of art. 101 as replaced by art. 45 of the Act of 15 May 2024 (already archived, now cited). Quantity and timing claims were added; the existing claims are unchanged. Art. 41 of the 2026 Act (not quoted) also lists art. 163, second paragraph, among the infringements whose concurrence with an art. 177, § 1, infringement raises that one to level 4; this was not analysed. Still open: how the change of penalty regime on 1 September 2026 applies to an offence committed before or across that date (art. 2 of the new Criminal Code; see lk-1adcd478-c1e0-42ac-9565-71dbe735dbca).","LR5 improvement 2026-12-11: points c) and d) of the level-3 paragraph inserted by art. 77 were added to the action, and the art. 103 rule (multiplication for criminal and administrative fines, cap at one hundred times the maximum fine) to the quantity, from the archived Act of 15 May 2024 and consolidated Social Penal Code. No amendment of art. 103 was found in the archived Acts of 19 December 2025 and 16 March 2026; whether another act changes it is not checked."]}
```

## lk-a99add41-c04a-4106-b282-ef247833f08b

- inputSha256: `b208985e0ffd05e4b219fb9f5f9a1442989dc19ab18c262250731c22391288cf`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-b14b4439d4fb1ef995074b12 (context), subcontracting-act-2024-05-15/p-c62810d2148c117c84e50dc6 (cited), subcontracting-act-2024-05-15/p-3219cbcb43cc7387bae6d9e9 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a99add41-c04a-4106-b282-ef247833f08b","kind":"obligation","title":"Act of 15 May 2024 art. 182: electronic presence registration at removals workplaces","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"Voor elke arbeidsplaats waar verhuisactiviteiten worden verricht, wordt de aanwezigheid van elke natuurlijke persoon, geregistreerd:"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"door middel van een elektronisch aanwezigheidsregistratiesysteem, of;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-c62810d2148c117c84e50dc6","quote":"een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e11","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e12","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De aanwezigheidsregistratie;"}],"actor":{"text":"Every natural person working at a workplace where removals activities are carried out (scope in arts. 180-181).","evidenceIds":["e1"]},"action":{"text":"Presence is registered by an electronic presence registration system (government database plus registration device) or by another automatic method offering equivalent guarantees.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"An alternative automatic method is allowed only with equivalent guarantees and proof that start and end of activities are actually registered.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter 12 enters into force on a date set by royal decree, at the latest 1 January 2027.","evidenceIds":["e6"]},{"text":"Justel's list of implementing decrees of the Act of 15 May 2024 (SECONDARY, a listing, not law) names two decrees only: the royal decree of 7 January 2025 fixing the start of sections 2 to 4 of chapter 11 and of art. 178, and a royal decree of 27 November 2024 on the SIOD scientific committee. None sets the start of chapter 12, and none sets the equivalent guarantees for another automatic registration method; on the saved texts chapter 12 therefore enters into force under art. 204 on 1 January 2027, its latest date.","evidenceIds":["e7","e8","e9","e6"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page Check in and out at work says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the attendance registration (aanwezigheidsregistratie), which corresponds to art. 182 of this record. The notice cites no legal instrument, gives no end date and does not name art. 182; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 182 from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e10","e11","e12"]}],"limitations":["Arts. 180-181 limit scope to removals subject to an art. 30quinquies, § 8 declaration and define workplace as the start and end place of the removal. Justel's list (December 2026) shows no royal decree on equivalent guarantees, so what counts as an equivalent automatic method is not yet defined by any saved text.","This parallels the construction presence registration (Checkinatwork) but is a separate statutory regime; no regulatory register entry is linked to removals presence registration, so regulatoryIds is empty.","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Chapter 12 enters into force on a date set by royal decree deliberated in the Council of Ministers, at the latest 1 January 2027 (art. 204, passage p-2d116f1cb6561a70e0193a9f). Justel's list of implementing decrees of the Act (`social-penal-code-act-2024-05-15-implementing-decrees-list`, SECONDARY, a listing and not law, archived in December 2026) shows no such decree, so on the saved texts the statutory latest date of 1 January 2027 applies, unless a decree published after that listing sets an earlier date. A listing cannot prove that no decree exists: check the Official Gazette before relying on the date.","Archived Justel text of the Act of 15 May 2024 as saved; current consolidated wording, amendments, implementing royal decrees and the actual entry-into-force date were not verified. Unreviewed research proposition, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the limitations that said the start decree and the decree on equivalent guarantees 'were not read' are corrected: Justel lists neither, so the latest date of 1 January 2027 applies (new timing claim) and no saved text yet defines equivalent guarantees. Claims otherwise unchanged."]}
```

## lk-d044b157-f963-4566-9f66-8510587dee8e

- inputSha256: `b6274939c7d518f12ba53ea3d2d23e0fc562a40538485164d553505c1ac916c2`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-a941928d88c9945597e0278a (context), social-security-act-1969/p-e04a28d4744696db1918b25f (cited), social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (cited), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d044b157-f963-4566-9f66-8510587dee8e","kind":"obligation","title":"Art. 30quinquies (future): 35% withholding, EUR 7,143 certificate and surcharge for removal activities","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"hoger is dan of gelijk aan 7.143 euro"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"De opdrachtgever en de aannemer die de in "},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Wanneer de aannemer een niet in Belgi"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"vermelde werken uitsluitend voor priv"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e19","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e20","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e21","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e22","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e23","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e24","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e25","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden."}],"actor":{"text":"A principal or contractor paying for removal activities a party with social debts at payment time.","evidenceIds":["e1"]},"action":{"text":"Withholds 35% of the amount owed excluding VAT at each payment and pays it to RSZ, limited where applicable to the co-contractor's debts at the moment of payment (§ 5, third paragraph); checks via the database referred to (art. 184) and, where the invoice is EUR 7,143 or more, invites its co-contractor to provide a debt certificate; if the co-contractor confirms debts higher than the withholdings to be made, or does not provide the certificate within a month of the request, it withholds 35% of the invoice amount and pays it to RSZ.","evidenceIds":["e1","e2","e3","e7","e8"]},"conditions":[{"text":"Failure to pay over the withholding incurs a surcharge equal to the amount; where joint liability is applied, the sums claimed and the surcharges may not exceed the co-contractor's debt (§ 6, second paragraph); RSZ may, on the elements of the file, grant 'een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag', wording that can be read as a reduction down to 20% of the original surcharge or as a reduction of at most 20% of it; no saved text (law, decree or RSZ instruction) says which, and register Q-e694eb3e conflict 38 records both readings (documentation only; Flie computes no surcharge); RSZ may grant full exemption for force majeure or absence of debts.","evidenceIds":["e4","e5","e6","e14","e13"]}],"exceptions":[{"text":"§ 5, eighth paragraph: no withholding on the payment owed to a contractor that is an employer not established in Belgium, without social debts in Belgium, whose workers all hold a valid posting certificate.","evidenceIds":["e9","e10"]},{"text":"§ 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Defences against a surcharge decision within thirty days of notification; appeal against RSZ's decision within three months of notification, on pain of forfeiture.","evidenceIds":["e15","e16"]},{"text":"Entry into force: art. 30quinquies is inserted by art. 201 of the Act of 15 May 2024, in chapter 12, which enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Justel's Dutch consolidation annotates the article 'Inwerkingtreding : 01-01-2027' (an annotation, not law), and Justel's list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027; a listing cannot exclude a later decree, so re-check the Official Gazette before relying on it.","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Conflicting official guidance, not law and not the default: a news item dated 23 October 2026 on the RSZ page about invoice withholding says that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the invoice withholding for social debts and the joint liability for social debts; the withholding, certificate and surcharge of this record belong to that withholding duty. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e23","e24","e25"]}],"quantities":[{"text":"35%, limited to the co-contractor's debts at the moment of payment; EUR 7,143 invoice threshold; surcharge equal to the amount, with a possible reduction 'tot 20 procent' of the original amount (two readings, see the condition).","evidenceIds":["e1","e3","e5","e7","e13"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and project notes record that chapter 12 of that Act enters into force on a date the King sets, at the latest 1 January 2027. No start decree is listed in Justel's list of the Act's implementing decrees (see the timing claim; corrected by the LR5 improvement of 2026-12-11).","The text refers to 'artikel 184 van deze wet' for the database, which may be a cross-reference to the Act of 15 May 2024 rather than to the Act of 1969; not resolved here.","Art. 30quinquies, § 5, sixth paragraph says that the payer invites ('nodigt ... uit') the co-contractor to provide a debt certificate; it is not worded as an option ('may request').","LR5 improvement 2026-12-11: added from the archived art. 30quinquies the posting exception (§ 5, eighth paragraph) and the § 10 exclusion of the private natural-person principal as exceptions; the action now states the cap of the withholding at the co-contractor's debts (§ 5, third paragraph) and the 35% withholding on the invoice when the certificate shows higher debts or is not provided within a month; the surcharge condition now states the § 6 cap and the reduction 'tot 20 procent' with both readings (register Q-e694eb3e conflict 38, unsettled); timing claims added for the thirty-day defence, the three-month appeal and entry into force (art. 204 of the Act of 15 May 2024, Justel annotation, list of implementing decrees); the stale note 'No such decree was verified' was corrected."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d759add6-e4a3-47ae-84c4-dc734262c09b

- inputSha256: `074d851bbb58a56d10685cac743571cb878c0cd3892704c9a23f9520f5a3bdba`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (cited), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d759add6-e4a3-47ae-84c4-dc734262c09b","kind":"exception","title":"Art. 30bis does not apply to a natural-person principal having works done exclusively for private purposes, and survives insolvency (art. 30bis, §§ 10-11)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"vermelde werken uitsluitend voor priv"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>"}],"actor":{"text":"A principal who is a natural person having art. 30bis works carried out exclusively for private purposes.","evidenceIds":["e1","e2"]},"action":{"text":"Art. 30bis does not apply to that principal. The future-law version repeats this.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Otherwise the article continues to apply in bankruptcy or any other concurrence of creditors, assignment, garnishment, pledge, payment in kind or the direct claim of art. 1798 of the Civil Code.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Mixed private/professional use and its evidence were not analysed.","LR5 improvement 2026-12-10: § 10 excludes only the private natural-person principal from art. 30bis. The text does not say that the contractor's own duties under the article (such as the declaration of works under § 7 or withholding towards its subcontractors under § 4) fall away for works for such a principal; RSZ guidance quoted in lk-03df5a3f-6303-4628-8b26-47e441be332f says works for a private natural person must also be declared, which is guidance, not law, and was not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-08-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-da21432f-bb3d-45d2-b8de-f4257d203351

- inputSha256: `2c486cb08530a5578d90cd11c3253e1e589d391c3fc6c3791ef0636faf7bdaeb`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-810194da1ba63880aac46468 (context), social-security-act-1969/p-8376d1754d4c32ad1275def3 (cited), social-security-act-1969/p-f9f25d3289a96e8c88a923d4 (context), social-security-principles-act-1981/p-b2cfedfe4385b85aac5c462e (context), social-security-principles-act-1981/p-bd5f5165c1b500f2e87a06f7 (cited), social-security-principles-act-1981/p-b4a20e703a42984a6a269f31 (context), social-security-principles-act-1981/p-72683a7678a26b353292b6ef (context), social-security-principles-act-1981/p-55fc8a3e786fbe58d706d3a7 (cited), social-security-principles-act-1981/p-9ff1001e8a92d80c756ea288 (context), mobility-greening-act-2021-11-25/p-018485cf419ac2523ea4167c (context), mobility-greening-act-2021-11-25/p-de5a66fa3c69a475fe8e2525 (cited), mobility-greening-act-2021-11-25/p-e55712f5b967297c1dacfa0d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da21432f-bb3d-45d2-b8de-f4257d203351","kind":"definition","title":"Social security contributions are calculated on wages as defined by the Wage Protection Act, with listed exclusions (art. 14)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"De bijdragen voor sociale zekerheid worden berekend op grond van het loon van de werknemer."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij in Ministerraad overlegd besluit, verruimen of beperken."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"wordt uitgesloten uit het loonbegrip.]5"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"zijn uitgesloten uit het loonbegrip ten belope van het bedrag bepaald in artikel 38,"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3,"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"de netto-vergoedingen voor de overuren in de horecasector"},{"id":"e9","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"De werkgever is een bijzondere bijdrage van 33 % verschuldigd op het bedrag van de niet-recurrente resultaatsgebonden voordelen"},{"id":"e10","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"en dit ten belope van een plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft."},{"id":"e11","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"Een solidariteitsbijdrage van 13,07 % is eveneens verschuldigd door de werknemer op het in het eerste lid bedoelde bedrag"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"is gekoppeld aan de gezondheidsindex van de maand november 2012. Vanaf 1 januari 2013 wordt dit bedrag jaarlijks op 1 januari aangepast volgens de volgende formule"},{"id":"e13","sourceId":"social-security-principles-act-1981","passageId":"p-bd5f5165c1b500f2e87a06f7","quote":"Het aldus berekende bedrag wordt op de hogere euro afgerond."},{"id":"e14","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>"},{"id":"e15","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"<W 2019-03-17/05, art. 19, 073; Inwerkingtreding : 01-03-2019>"},{"id":"e17","sourceId":"social-security-principles-act-1981","passageId":"p-55fc8a3e786fbe58d706d3a7","quote":"<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>"},{"id":"e18","sourceId":"mobility-greening-act-2021-11-25","passageId":"p-de5a66fa3c69a475fe8e2525","quote":"laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof"}],"actor":{"text":"Employers liable for social security contributions on their employees.","evidenceIds":["e1"]},"action":{"text":"Calculate contributions on the employee's wage, the wage concept being that of art. 2 of the Act of 12 April 1965, which the King may widen or narrow.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The balance of the mobility budget under the Act of 17 March 2019 (§ 3quater) is excluded from the wage concept. § 3ter, still printed in the consolidated text, excludes the mobility allowance under the Act of 30 March 2018 ('cash for car'); it must not be relied on for current periods, because the Constitutional Court annulled that Act by judgment no. 11/2020 (its extent and effect in time are in the limitations).","evidenceIds":["e4","e3","e18"]},{"text":"§ 3: the non-recurring result-related benefits of chapter II of the Act of 21 December 2007 (interprofessional agreement 2007-2008; the CBA 90 bonus) and the equivalent scheme for autonomous public companies of the Act of 24 July 2008 are excluded from the wage concept up to the amount set in art. 38, § 3novies, of the Act of 29 June 1981. That paragraph sets a ceiling of EUR 3,169 per calendar year, per worker, with each employer that employs the worker (amount as amended with effect from 1 January 2016), linked to the health index of November 2012 and adjusted every 1 January from 2013 by multiplying the base amount by the health index of November of the previous year and dividing by that of November 2012, rounded up to the next euro. Up to the same ceiling the employer owes a special contribution of 33 pct. and the worker a solidarity contribution of 13.07 pct. on these benefits. The indexed amount applying in a given year is not archived and stays unknown; the annotation on the § 3novies text also carries a repeal date of 31 December 2012 whose scope was not resolved here.","evidenceIds":["e5","e6","e9","e10","e11","e12","e13","e14","e15"]},{"text":"§ 3bis: the flexi-wage, the flexi holiday pay and the net pay for overtime in the hospitality sector under the Act of 16 November 2015 are excluded from the wage concept.","evidenceIds":["e7","e8"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The 'mobiliteitsvergoeding' of the Act of 30 March 2018 (cash for car) is not the PC 124 travel/mobility allowance; the sector mobility allowance is treated in art. 19, § 2, 4°, of the royal decree of 28 November 1969 (lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f).","Judgment no. 11/2020 of the Constitutional Court of 23 January 2020 is not archived. As read on the Court's website on 24 December 2026, it annuls the Act of 30 March 2018 introducing a mobility allowance as a whole, so also its art. 19, which inserted art. 14, § 3ter, and keeps the effects of the annulled Act until new provisions enter into force and at the latest until 31 December 2020. The archived Act of 25 November 2021 (arts. 7 and 9) confirms the annulment only in its references to arts. 32 and 34 of the 2018 Act; Justel's text of art. 14 does not mark it.","The implementing royal decrees are not part of this source. The King's widening and narrowing of the wage concept (§ 2) is in art. 19 of the royal decree of 28 November 1969, recorded in separate propositions, for example lk-c2a518e1-854c-4fdb-9f7d-4a47514c5657 (holiday pay), lk-8df52547-763d-48ee-aba1-08d1ddbd4c8f (travel reimbursements and sector mobility allowance) and lk-efcbca33-67b6-4dd6-be8c-bef67414e55c (gifts).","LR5 improvement 2026-12-11: the § 3 (non-recurring result-related benefits, up to the art. 38, § 3novies amount; see the next line) and § 3bis (flexi-wage, flexi holiday pay, net hospitality overtime pay) exclusions of the cited passage are now recorded instead of being called not analysed; the mobility exclusions were split into their own entry unchanged in substance.","LR5 improvement 2026-12-11: the earlier statement that the art. 38, § 3novies, amount is not archived was wrong; the base ceiling, its indexation formula and the 33 pct. and 13.07 pct. contributions are now recorded from social-security-principles-act-1981 (p-bd5f5165c1b500f2e87a06f7, annotations in p-55fc8a3e786fbe58d706d3a7). Only the indexed amount for a given year stays unknown. Annotation 18 on the § 3novies text reads 'Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012' while annotation 25 changes the amount from 1 January 2016; the scope of that repeal note was not resolved here. Pointers to the art. 19 royal-decree propositions were added to the limitations; no relationship was added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 14, Art. 38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5

- inputSha256: `48e49b708ba66cd832ee94a8e7c497825e1c5221e43e6a3cc57d84859e1614f7`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-f4655a331c9706d5497f381e (context), social-penal-code-2010/p-2f3cf7a65a691c3402f999da (cited), social-penal-code-2010/p-23188aa46b3355190fdeb038 (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (cited), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5","kind":"prohibition","title":"Social Penal Code art. 156: an employer who, in breach of royal decree no. 213, has a worker work on a rest day outside the legally permitted cases, or grants no compensatory rest day within the prescribed period, is punished with a level 2 sanction","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Art. 156.Werkverbod op rustdagen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"De sanctie van niveau 2 bestaat uit een van de volgende straffen:"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 400 tot 4000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"5° een administratieve geldboete van 200 tot 2000 euro."},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :\n1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;\n2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen."},{"id":"e15","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht."}],"actor":{"text":"An employer within the scope of royal decree no. 213 of 26 September 1983 (undertakings under the Joint Committee for construction), or its appointee or agent.","evidenceIds":["e2","e3"]},"action":{"text":"Is punished with a level 2 sanction if, in breach of royal decree no. 213, it has a worker work on a rest day except in the legally permitted cases, or does not grant a compensatory rest day within the prescribed period to a manual worker who worked on a rest day.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The offence is defined by reference to royal decree no. 213: art. 3 of that decree prohibits employing the workers on the days fixed under its art. 2, second paragraph (the 1987-1992 dates), so whether the offence covers the rest days fixed for later years depends on the open question of the scope of art. 3 (see limitations).","evidenceIds":["e3","e4","e10"]}],"exceptions":[{"text":"Permitted cases (royal decree no. 213, art. 3, second paragraph): on the rest days that art. 3 covers, the workers may be employed where Sunday work is allowed by art. 12 of the Labour Act of 16 March 1971, and where they are in charge of customer service at dealers in building materials. Workers employed on such a day under that paragraph are entitled to compensatory rest, to be granted within six weeks following the day worked (art. 4).","evidenceIds":["e14","e15"]}],"timing":[{"text":"A third point of the article was repealed from 1 May 2016 (Act of 29 February 2016, art. 61).","evidenceIds":["e6"]}],"quantities":[{"text":"Level 2 sanction: one of a criminal fine of EUR 400 to 4,000, probation, community service, a fine based on the gain, or an administrative fine of EUR 200 to 2,000 (art. 101).","evidenceIds":["e7","e8","e9"]}],"limitations":["Source: Justel consolidated Dutch text of the Social Penal Code of 6 June 2010, amendments published up to 1 June 2026 (social-penal-code-2010). Art. 156 and art. 101 (sanction levels) were read; the rules on multiplying fines per worker, the surcharges (opdeciemen) and the other parts of art. 101 were not checked, so the amounts are the base amounts as written.","Scope question: art. 156 speaks of 'een rustdag' without restriction, which presupposes a general ban, but it criminalises only a breach of royal decree no. 213, and arts. 3-4 of that decree refer literally to the days fixed under art. 2, second paragraph (1987-1992); the post-2000 entitlement was inserted by the Act of 12 August 2000 without amending arts. 3-4 (see lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1). Penal provisions are read strictly. Whether the statutory construction rest days of later years are covered is therefore not settled by the texts and is for the company's advisor. The six rest days of the PC 124 working-time agreements have their own express ban in those agreements and are not covered by this article.","For Flie: supports an office-side warning (never a block) when a PC 124 manual worker is planned or checks in on a statutory construction rest day, worded as 'may be prohibited'; Flie does not decide whether the offence applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11","e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 101, Art. 156, Art. 3, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wage-protection-act-1965 p-6ed197da2adc8ccb9e20bcd7 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 26. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
HOOFDSTUK VI. - Procedure betreffende de overdracht van het loon.
```

### wage-protection-act-1965 p-83f398a454ce6fc766591b23 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 27. De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat.
Die akte wordt opgemaakt in zoveel exemplaren als er partijen zijn met een onderscheiden belang.
(In de gevallen waarin de wet van 12 juni 1991 op het consumentenkrediet toepasselijk is, moeten de bepalingen van de artikelen 28 tot 32 in de akte voorkomen.) <W 1991-06-12/30, art. 113, 006; Inwerkingtreding : onbepaald >
De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid.
```

### wage-protection-act-1965 p-6599dbc135a0302c7ae14e29 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 28.Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:
1° aan de overdrager kennis heeft gegeven van zijn voornemen de overdracht uit te voeren;
2° aan de gecedeerde schuldenaar [1 een bevestiging heeft gezonden dat de onder 1° bedoelde kennisgeving verzonden werd]1;
3° na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar [1 zijn beslissing heeft verzonden om tot de uitvoering van de overdracht over te gaan]1.
----------
(1)<W 2016-03-07/08, art. 2, 026; Inwerkingtreding : 31-03-2016>
```

### wage-protection-act-1965 p-2def108539642b26ad3b4e76 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 28bis.<Ingevoegd bij KB 2004-12-27/41, art. 6; Inwerkingtreding : onbepaald > De aanzegging bedoeld in artikel 28, 1°, bevat, op straffe van nietigheid, het aangifteformulier voor kind ten laste, waarvan het model bepaald is door de Minister van Justitie.
```

### wage-protection-act-1965 p-fa4067b01e59c94cc7e9b746 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 29.Binnen tien dagen na de verzending van de in artikel 28, 1°, bedoelde kennisgeving kan de overdrager zich verzetten tegen het voornemen tot uitvoering van de overdracht, mits hij daarvan kennis geeft aan de gecedeerde schuldenaar.
(...) <W 2006-07-20/39, art. 21, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
Binnen vijf dagen na de verzending van de brief van de overdrager moet de gecedeerde schuldenaar de overnemer daarvan in kennis stellen.
In geval van verzet mag de gecedeerde schuldenaar niets inhouden van het loon ter uitvoering van de overdracht, zolang deze niet bekrachtigd is overeenkomstig artikel 31.
```

### wage-protection-act-1965 p-888f8acfb006f03cc2aff938 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 30.[1 § 1. Op straffe van nietigheid geschieden alle in de artikelen 28, 1°, en 29 bedoelde kennisgevingen bij aangetekende zending, bij deurwaardersexploot, waarvan de kosten ten laste blijven van degene die ze gemaakt heeft.
Op straffe van nietigheid geschieden alle in de artikelen 28, 2° en 3°, bedoelde kennisgevingen bij aangetekende zending, bij deurwaardersexploot of door middel van een procedure waarbij een informaticatechniek gebruikt wordt waarvan de kosten ten laste blijven van degene die ze gemaakt heeft. Ongeacht de verzendingsmethode van de kennisgevingen bevatten deze dezelfde informatie.
§ 2. Er moet een voorafgaand akkoord tussen de afzender en de ontvanger van de kennisgevingen bestaan opdat een informaticatechniek kan gebruikt worden.
Wanneer een openbare instelling van sociale zekerheid als gecedeerde schuldenaar optreedt en een informaticatechniek gebruikt wordt, is de uitwisseling van persoonsgegevens tussen de afzender en de ontvanger onderworpen aan de voorafgaande machtiging van het sectoraal comité van de sociale zekerheid en van de gezondheid, dat erop toeziet dat de oorsprong en de integriteit van de aldus uitgewisselde persoonsgegevens met afdoende waarborgen inzake de bescherming van de persoonlijke levenssfeer en de informatieveiligheid worden vastgesteld.
Wanneer andere overheidsinstellingen of ondernemingen uit de private sector als gecedeerde schuldenaar optreden, worden de nadere regels van de "procedure waarbij een informaticatechniek wordt gebruikt" voorafgaandelijk door de Koning, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, vastgesteld en moet de gebruikte informaticatechniek de oorsprong en de integriteit van de kennisgeving door middel van aangepaste beveiligingstechnieken verzekeren. Die techniek moet eveneens de identificatie verzekeren van de natuurlijke persoon die verantwoordelijk is voor de verzending. Ze moet er tenslotte voor zorgen dat de datum en het uur van de verzending bepaald worden en dat de verzending met een ontvangstbevestiging wordt voltooid.
De "procedure waarbij een informaticatechniek wordt gebruikt" kan pas in werking treden wanneer:
- ofwel de nodige machtiging van het sectoraal comité van de sociale zekerheid en van de gezondheid is verkregen, wat de openbare instellingen van sociale zekerheid betreft die als gecedeerde schuldenaars optreden;
- ofwel wanneer het hoger bedoeld koninklijk besluit [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 in werking is getreden, wat andere overheidsinstellingen of ondernemingen uit de private sector betreft die als gecedeerde schuldenaars optreden.
§ 3. Met als enig doel de in dit artikel vermelde bepalingen uit te voeren, wordt de schuldenaar-overdrager geïdentificeerd door het identificatienummer van het Rijksregister of, bij gebrek daaraan, het identificatienummer van de Kruispuntbank van de Sociale Zekerheid als bedoeld in artikel 8, § 1, 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de Sociale Zekerheid.]1
----------
(1)<W 2016-03-07/08, art. 3, 026; Inwerkingtreding : 31-03-2016>
(2)<W 2022-12-26/33, art. 5, 035; Inwerkingtreding : 25-02-2023>
```

### wage-protection-act-1965 p-703d214a04f4b17b473f04c5 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 31. In geval van verzet roept de overnemer de overdrager bij aangetekende brief, toegezonden door een deurwaarder, voor de vrederechter van het kanton van de woonplaats van de overdrager, ten einde de overdracht te horen bekrachtigen.
De vrederechter beslist in laatste aanleg, ongeacht het bedrag van de overdracht. Bij bekrachtiging kan de overdracht door de gecedeerde schuldenaar worden uitgevoerd op eenvoudige kennisgeving die hem door de griffier wordt gedaan binnen vijf dagen te rekenen van het vonnis.
```

### wage-protection-act-1965 p-1251dd991f9396df77d8b6ff (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 31bis.<W 2006-07-20/39, art. 22, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De overdrager die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de overgedragen schuldenaar en, in afschrift, aan de overnemer of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater van het Gerechtelijk Wetboek, en de overdrager op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de overnemer of de overdrager aan de vrederechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De overnemer en de overdrager worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De overgedragen schuldenaar wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, behalve in geval van verzet van de overdrager op grond van artikel 29, derde lid, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de overdrager en de overnemer loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de overnemer, van de overdrager en van de overgedragen schuldenaar.
Indien de vermeerdering niet werd toegepast door de overgedragen schuldenaar zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze, voor zover hij beschikt over een termijn van tien werkdagen vóór de gewone datum van betaling.
Indien de vermeerdering werd toegepast door de overgedragen schuldenaar en in zijn handen onbeschikbaar werd gemaakt overeenkomstig het tweede lid, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval aan de overdrager of aan de overnemer gestort.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast in overeenstemming met de paragrafen 2 en 3.
Indien de overdrager onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig de derde paragraaf van dit artikel, zonder enige beperking gere-integreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### wage-protection-act-1965 p-e754293551c4721f3e247df9 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 33. Wanneer de dienstbetrekking van de overdrager eindigt voordat de inhoudingen het bedrag van de overdracht hebben bereikt of wanneer het bedrag van de overdracht is bereikt, bezorgt de gecedeerde schuldenaar een staat van de periodieke inhoudingen en het totale bedrag aan de overdrager.
```

### wage-protection-act-1965 p-b09b01a7dbd107609bf7238d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 34.<W 2006-07-20/39, art. 23, 018; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> Onverminderd het tweede lid en artikel 34bis, is dit hoofdstuk niet van toepassing wanneer de overdracht van het loon in een authentieke akte is vastgesteld.
Op straffe van procedurele nietigheid van de overdracht vermeldt de authentieke akte dat de overdrager door de notaris in kennis is gesteld van het vermeerderingsmechanisme voor kind ten laste en dat hij bevestigt van deze laatste het aangifteformulier voor kind ten laste waarvan het model bepaald is door de minister van Justitie te hebben ontvangen.
```

### wage-protection-act-1965 p-9dd0517f45301911b01584a9 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. 34bis.<Ingevoegd bij W 2006-07-20/39, art. 24; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De overdrager die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de overgedragen schuldenaar en, in afschrift, aan de overnemer of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater van het Gerechtelijk Wetboek, en de overdrager op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de overnemer of de overdrager aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De overnemer en de overdrager worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De overgedragen schuldenaar wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de overdrager en de overnemer loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de overnemer, van de overdrager en van de overgedragen schuldenaar.
Indien de vermeerdering niet werd toegepast door de overgedragen schuldenaar, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze, voor zover hij beschikt over een termijn van tien werkdagen vóór de gewone datum van betaling.
Indien de vermeerdering werd toegepast door de overgedragen schuldenaar en in zijn handen onbeschikbaar werd gemaakt in overeenstemming met het tweede lid, wordt het bedrag van de onbeschikbaar gemaakte vermeerdering al naargelang het geval aan de overdrager of aan de overnemer gestort.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast in overeenstemming met de paragrafen 2 en 3 van dit artikel.
Indien de overdrager onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig de derde paragraaf, zonder enige beperking gere-integreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### economic-law-code-2013 p-27baa1cffeed00317cdfa227 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-fcc6e0a24c80aca99337e212 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-11ed90fade99ee01dc70fd89 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-ea6425a92b9d4a2cb480f259 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
```

### economic-law-code-2013 p-d05ad117aced2a9a4cbf50f9 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.2.[1 � 1. [5 [6 Titels 3, 5, 6 en 7 van dit boek]6 zijn van toepassing op betalingstransacties in de valuta van een lidstaat waarbij zowel de betalingsdienstaanbieder van de betaler als de betalingsdienstaanbieder van de begunstigde allebei in een lidstaat zijn gevestigd, of waarbij de enige bij de betalingstransactie betrokken betalingsdienstaanbieder zich in een lidstaat bevindt.
Hoofdstuk 2. van titel 3 van dit boek, met uitzondering van de artikelen VII.15, � 1, 2�, VII.22, 2�, e), en VII.26, 1�, en de hoofdstukken 3 tot 6 van titel 3, met uitzondering van de artikelen VII.51 tot VII.55, zijn, met betrekking tot de delen van de betalingstransactie die binnen een lidstaat worden uitgevoerd, van toepassing op betalingstransacties in valuta's van niet-lidstaten waarbij zowel de betalingsdienstaanbieder van de betaler als de betalingsdienstaanbieder van de begunstigde allebei in een lidstaat zijn gevestigd, of waarbij de enige bij de betalingstransactie betrokken betalingsdienstaanbieder zich in een lidstaat bevindt.
Hoofdstuk 2. van titel 3 van dit boek, met uitzondering van de artikelen VII.15, � 1, 2� ), VII.22, 2�, e), VII.22, 5�, g), en VII.26, 1�, en het hoofdstuk 3 van titel 3 van dit boek, met uitzondering van de artikelen VII.30, �� 2 en 4, VII.46, VII.47, VII.51, VII.53, � 1, [7 ...]7 VII.55/3 en VII.55/8, zijn van toepassing op betalingstransacties in alle valuta waarbij slechts een van de betalingsdienstaanbieders zich in een lidstaat bevindt, met betrekking tot de delen van de betalingstransactie die binnen een lidstaat worden uitgevoerd.
De hoofdstukken 2 tot 6 van titel 3 van dit boek, met uitzondering van de artikelen VII.8, VII.15, VII.18, VII.22, VII.36, VII.38 en VII.55/10, zijn niet van toepassing op de aanbieders van rekeninginformatiediensten.
Hoofdstuk 9/1. van titel 3 van dit boek, is, met uitzondering van artikel VII.62/3, van toepassing indien de overdragende en de ontvangende betalingsdienstaanbieder in Belgi� gevestigd zijn. Het artikel VII.62/3 is alleen van toepassing wanneer de overdragende betalingsdienstaanbieder in Belgi� is gevestigd.
Behoudens andersluidende bepalingen is dit boek van toepassing op de betalingsdiensten, als vermeld in � 1, uitgevoerd in euro of in de valuta van een lidstaat buiten de eurozone. De artikelen VII.4/1 tot VII.4/4, VII.43, VII.44 en VII.62/1 tot VII.62/7 van dit boek zijn evenwel van toepassing op de betalingsdiensten ongeacht de gehanteerde valuta.
De hoofdstukken 1/1 en 9/1 van titel 3 van dit boek zijn van toepassing op:
1� betaalrekeningen waarmee consumenten ten minste geldmiddelen op een betaalrekening kunnen plaatsen, contanten van een betaalrekening kunnen opnemen, en betalingstransacties, met inbegrip van overschrijvingen van en naar derden, kunnen ontvangen en uitvoeren;
2� vooraf betaalde kaarten.
De Koning kan, rekening houdende met de aard en beschikbaarheid van de aangeboden betalingsdiensten, vooraf betaalde instrumenten uitsluiten van alle of sommige bepalingen van de hoofdstukken 1/1 en 9/1 van titel 3.
Dit boek is ook van toepassing op de uitgifte en terugbetaalbaarheid van elektronisch geld door uitgevers van elektronisch geld.
De bepalingen van boek VII, titel 3, hoofdstuk 11, regelen een aangelegenheid als bedoeld in artikel 1 van verordening (EU) nr. 2015/751.]5
� 2. [6 Titels 4 tot 6 en 7 van dit boek]6 zijn van toepassing op de kredietovereenkomsten gesloten met een consument die [8 op de datum van het sluiten van de kredietovereenkomst]8 in Belgi� zijn gewone verblijfplaats heeft, op voorwaarde dat
1� de kredietgever zijn commerci�le of beroepsactiviteiten ontplooit in Belgi�, of
2� dergelijke activiteiten met ongeacht welke middelen richt op Belgi� of op verscheidene landen, met inbegrip van Belgi�, en de overeenkomst onder die activiteiten valt.
Hoofdstuk 1 van titel 4 is enkel van toepassing op het consumentenkrediet.
Hoofdstuk 2 van titel 4 is enkel van toepassing op het hypothecair krediet.
Hoofdstuk 2 van titel 5 is enkel van toepassing op het consumentenkrediet.
Hoofdstuk 3 van titel 5 is enkel van toepassing op het hypothecair krediet.
[8 � 2/1. De artikelen VII.148, � 1, eerste lid, 2� en 3�, tweede lid, en �� 2 en 3, VII.149, � 2, en VII.150 tot VII.155, zijn van toepassing op kredietovereenkomsten waarbij geen enkele van de betrokken consumenten zijn gewone verblijfplaats in Belgi� heeft op de datum van het sluiten van de kredietovereenkomst, met een kredietgever die zijn beroepsactiviteit uitoefent in Belgi�, of dergelijke activiteiten met ongeacht welke middelen richt op Belgi� of op verscheidene landen, met inbegrip van Belgi�, en de overeenkomst onder die activiteiten valt.]8
```

### economic-law-code-2013 p-fe15cea126f232f9e1b5f95e (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
� 3. Niettegenstaande de bepalingen van �� 1 en 2 kunnen partijen, overeenkomstig artikel 3 van Verordening (EG) nr. 593/2008 van het Europees Parlement en de Raad van 17 juni 2008 inzake het recht dat van toepassing is op verbintenissen uit overeenkomst (Rome I), het recht kiezen dat van toepassing is op een overeenkomst die voldoet aan de voorwaarden van artikel 6, lid 1 van deze Verordening. Deze keuze mag er evenwel niet toe leiden dat de consument de bescherming verliest welke hij geniet op grond van bepalingen waarvan niet bij overeenkomst kan worden afgeweken volgens de toepasselijke Belgische regelgeving bij gebreke van rechtskeuze.
� 4. Onverminderd de bepalingen van de [5 artikelen VII.5, VII.29]5 en VII. 194 tot VII. 208, is elk met de bepalingen van dit boek en van zijn uitvoeringsbesluiten strijdig beding verboden en nietig van rechtswege voor zover het ertoe strekt de rechten van de consument of van de betalingsdienstgebruiker in te perken of zijn verplichtingen te verzwaren.
Onverminderd de bepalingen [5 van artikel VII.29]5 zijn elk van de bedingen en voorwaarden of de combinaties van bedingen en voorwaarden verboden en nietig van rechtswege voor zover die ertoe strekken de bewijslast voor de naleving van alle of een deel van de in dit boek bedoelde verplichtingen die rusten op de betalingsdienstaanbieder, de kredietgever of de kredietbemiddelaar, op de betalingsdienstgebruiker of de consument te leggen. [9 Het komt aan de kredietgever toe het bewijs te leveren aan de consument dat hij heeft voldaan aan de verplichtingen, bedoeld in titel 4, hoofdstuk 1 en hoofdstuk 2 van dit boek. De kredietgever houdt de relevante bewijsstukken ter beschikking van de toezichthoudende autoriteit.]9]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
(2)<W 2016-06-29/01, art. 10, 036; Inwerkingtreding : 16-07-2016>
(3)<W 2017-04-18/03, art. 7, 046; Inwerkingtreding : 04-05-2017>
(4)<W 2017-12-22/14, art. 4, 057; Inwerkingtreding : 01-02-2018>
(5)<W 2018-07-19/09, art. 4, 063; Inwerkingtreding : 09-08-2018>
(6)<W 2018-04-15/14, art. 98, 059; Inwerkingtreding : 01-11-2018>
(7)<W 2022-09-25/14, art. 11, 120; Inwerkingtreding : 26-01-2023>
(8)<W 2023-07-31/04, art. 2, 130; Inwerkingtreding : 01-01-2024>
(9)<W 2026-07-20/06, art. 4, 149; Inwerkingtreding : 20-11-2026>
```

### economic-law-code-2013 p-aa3518853be798493d58d31c (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.88. [1 In het raam van een kredietovereenkomst is het de consument, of, desgevallend, de steller van een zekerheid verboden, op een wisselbrief of orderbriefje de betaling te beloven of te waarborgen van de verbintenissen die hij naar aanleiding van een kredietovereenkomst heeft aangegaan. Het is eveneens verboden een cheque te laten ondertekenen als zekerheid van de volledige of gedeeltelijke terugbetaling van het verschuldigde bedrag.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 01-04-2015 (zie KB 2014-04-19/40, art. 2)>
```

### economic-law-code-2013 p-70470f4fbc7fa899e3ac5861 (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### economic-law-code-2013 p-378b5a1e4e41743313023759 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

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

### wage-protection-act-1965 p-a4f71a00949df3e8773d7344 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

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
Dossiernummer : 1965041204
Naar boven
Naar boven
```

### wage-protection-act-1965 p-3bcb2e46fb15c55c31980f3d (cited by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Titel
1965041207
12 APRIL 1965. - Wet betreffende de bescherming van het loon der werknemers. (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 14-04-2026)
Publicatie: 30 april 1965
Nummer: 1965041207
bladzijde: 4710
Dossiernummer: 1965-04-12/04
Inwerkingtreding : 1 augustus 1965
36 gearchiveerde versies
35 uitvoeringbesluiten
```

### wage-protection-act-1965 p-fc55ceb9bf0a226d98a5a442 (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3, lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Inhoudstafel
HOOFDSTUK I. _ Werkingssfeer
```

### economic-law-code-2013 p-58e4bcff87d3125e364f9e8a (context by lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3)

```text
Art. VII.3.[1 � 1. [7 Titels 1 tot 7 van dit boek zijn niet van toepassing op :]7
1� betalingstransacties die uitsluitend in contanten, rechtstreeks door de betaler aan de begunstigde worden verricht, zonder enige tussenkomst;
2� betalingstransacties die door de betaler aan de begunstigde worden uitgevoerd via een handelsagent [5 middels een overeenkomst]5 die gemachtigd is om voor rekening van [5 alleen]5 de betaler of [5 alleen]5 de begunstigde de verkoop of aankoop van goederen of diensten tot stand te brengen of te sluiten;
3� beroepsmatig fysiek transport van bankbiljetten en muntstukken, inclusief ophaling, verwerking en levering;
4� betalingstransacties die bestaan in de niet-beroepsmatige ophaling en levering van contanten in het kader van een activiteit zonder winstoogmerk of voor liefdadigheidsdoeleinden;
5� diensten waarbij contanten door de begunstigde aan de betaler worden verstrekt [5 in het kader van]5 een betalingstransactie op uitdrukkelijk verzoek van de betalingsdienstgebruiker vlak voor de uitvoering van een betalingstransactie in de vorm van een betaling voor de aankoop van goederen of diensten;
6� [5 contante valutawisseltransacties]5 waarbij de geldmiddelen niet op een betaalrekening worden aangehouden;
7� betalingstransacties die zijn gebaseerd op een van de volgende documenten die door een betalingsdienstaanbieder zijn uitgegeven met de bedoeling geldmiddelen beschikbaar te stellen aan de begunstigde :
a) [7 onverminderd artikelen VII.88, VII.90, VII.147/1, VII.147/3, VII.205 en VII.214/5 een papieren cheque zoals bedoeld in titel 6/1 of een soortgelijke papieren cheque zoals de postcheque, een circulaire cheque of een cheque die valt onder het recht van een Staat die geen partij is bij het verdrag van Gen�ve van 19 maart 1931 houdende een eenvormige wet op de cheques of elke andere cheque;]7
b) [7 onverminderd artikelen VII.147/1, VII.205 en VII.214/5, een wisselbrief of een orderbriefje op papier zoals bedoeld in titel 6/1, of een met die documenten vergelijkbare wissel op papier die valt onder het recht van een Staat die geen partij is bij het verdrag van Gen�ve van 7 juni 1930 houdende een eenvormige wet op de wisselbrieven en orderbriefjes;]7
c) een papieren tegoedbon waaronder een papieren dienstencheque zoals bedoeld in artikel 2, 1�, van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, en papieren maaltijdcheques;
d) een papieren reischeque;
e) [11 ...]11
8� betalingstransacties die worden uitgevoerd binnen een betalings- of een effectenafwikkelingssysteem of tussen afwikkelingsagenten, centrale tegenpartijen, verrekenkamers en/of centrale banken en andere deelnemers van het systeem, en betalingsdienstaanbieders, onverminderd het bepaalde [5 bij artikel 154 van de wet van 11 maart 2018]5;
9� betalingstransacties in verband met dienstverlening op effecten, met inbegrip van uitkeringen van dividend, inkomsten en dergelijke, en aflossing en verkoop, uitgevoerd door personen als bedoeld onder 8� of door beleggingsondernemingen, kredietinstellingen, instellingen voor collectieve belegging of vermogensbeheerders die beleggingsdiensten aanbieden, alsmede andere instellingen aan welke bewaarneming van financi�le instrumenten is toegestaan;
10� door technische dienstverleners verrichte diensten die de aanbieding van betalingsdiensten ondersteunen zonder dat de betrokken dienstverleners op enig moment in het bezit komen van de over te maken geldmiddelen, met inbegrip van verwerking en opslag van gegevens, diensten ter bescherming van het vertrouwen en het priv�leven, authentificatie van gegevens en entiteiten, aanbieding van informatietechnologie (IT)- en communicatienetwerken, alsook aanbieding en onderhoud van voor betalingsdiensten gebruikte automaten en instrumenten [5 met uitzondering van betalingsinitiatiediensten en rekeninginformatiediensten]5;
11� [5 op specifieke betaalinstrumenten gebaseerde diensten met beperkte gebruiksmogelijkheden, die aan een van de volgende voorwaarden voldoen:
a) instrumenten waarmee de houder alleen in de bedrijfsgebouwen van de uitgever ervan of binnen een beperkt netwerk van dienstaanbieders die een directe handelsovereenkomst met een professionele uitgever hebben, goederen of diensten kan aanschaffen;
b) instrumenten waarmee alleen goederen of diensten uit een zeer beperkt gamma kunnen worden aangeschaft;
c) uitsluitend in Belgi� geldende instrumenten aangeboden op verzoek van een onderneming of een publiekrechtelijke entiteit, waarvoor een nationale of regionale overheidsinstantie in Belgi� specifieke regels met sociale of fiscale doeleinden heeft vastgesteld, en waarmee specifieke goederen of diensten kunnen worden aangeschaft bij leveranciers die een handelsovereenkomst met de uitgever hebben;]5
```

### subcontracting-act-2024-05-15 p-995d9c210ad6d865ec04df83 (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4)

```text
Art. 201. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders wordt een artikel 30quinquies ingevoegd, luidende:
"Art. 30quinquies. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### subcontracting-act-2024-05-15 p-3474fdf43876c74eaf8a053b (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-1740c7a92813cfe8a93dec38 (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### subcontracting-act-2024-05-15 p-84a7113fb4adee4aa17f1235 (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### social-security-act-1969-fr p-6cd5947d41e9a1da4ce445b7 (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269)

```text
Art. 30quinquies DROIT FUTUR.
[1 § 1er. Pour l'application du présent article, on entend par:
1° activités: les activités définies à l'article 4/2, alinéa 1er, 2 et 3, de l'arrêté royal du 22 janvier 2010 instituant des Sous-commissions paritaires du transport et de la logistique et fixant leur dénomination et leur compétence ainsi que les activités exercées dans le cadre des activités précitées avec des appareils de levage ou de manutention de toute nature.
2° donneur d'ordre: quiconque donne ordre d'exécuter ou de faire exécuter des activités de déménagement pour un prix;
3° entrepreneur:
- quiconque s'engage, pour un prix, à exécuter ou à faire exécuter des activités de déménagement pour un donneur d'ordre;
- chaque sous-traitant par rapport aux sous-traitants suivants;
4° sous-traitant: quiconque, en ce compris un particulier, s'engage, soit directement, soit indirectement, à quelque stade que ce soit, à exécuter ou à faire exécuter pour un prix, une activité ou une partie d'une activité de déménagement confiée à l'entrepreneur ou à mettre des travailleurs à disposition à cet effet.
§ 2. Le donneur d'ordre qui, pour les activités visées au § 1er, 1°, fait appel à un entrepreneur qui a des dettes sociales au moment de la conclusion de la convention, est solidairement responsable du paiement des dettes sociales de son cocontractant.
L'entrepreneur qui, pour les activités visées au § 1er, 1°, fait appel à un sous-traitant qui a des dettes sociales au moment de la conclusion de la convention, est solidairement responsable du paiement des dettes sociales de son cocontractant.
Les articles 5.160 à 5.165 du Code civil sont applicables à la responsabilité solidaire visée aux alinéas précédents.
La responsabilité solidaire est limitée au prix total des activités, non compris la taxe sur la valeur ajoutée, concédées à l'entrepreneur, ou au sous-traitant.
L'entrepreneur sans personnel, qui voit sa responsabilité solidaire engagée en application des § § 2 et 3, est assimilé à un employeur débiteur et est renseigné comme tel dans les banques de données visées à l'article 184 de la présente loi, s'il ne s'acquitte pas des sommes réclamées dans les trente jours de l'envoi d'une mise en demeure recommandée.
L'entrepreneur identifié à l'Office national de Sécurité sociale en qualité d'employeur qui n'a pas de dettes sociales propres et qui voit sa responsabilité solidaire engagée en application des § 2, alinéa 1er, et 2 et § 3 est renseigné comme débiteur dans les banques de données visées à l'article 12 de la présente loi, s'il ne s'acquitte pas des sommes réclamées dans les trente jours de l'envoi d'une mise en demeure recommandée.
On entend par dettes sociales propres, les sommes qu'un employeur est susceptible de devoir à l'Office national de Sécurité sociale. Est considéré comme étant débiteur auprès de l'Office national de sécurité sociale, l'employeur qui n'a pas transmis à l'Office national de sécurité sociale toutes les déclarations requises jusque et y compris celles relatives à l'avant-dernier trimestre écoulé. Le Roi en établit la liste. Il peut déterminer un montant en cotisations, majorations, indemnités forfaitaires, intérêts de retard ou frais judiciaires en deçà duquel l'employeur n'est pas considéré comme débiteur. De même, Il précise quelles sont les données qui doivent être en possession de l'Office national de Sécurité sociale.
Sont aussi considérées comme dettes sociales, les sommes réclamées au titre de la responsabilité solidaire dans les situations visées aux alinéas 5 et 6.
La responsabilité solidaire visée au présent paragraphe s'étend également aux dettes sociales des associés d'une société momentanée, d'une société interne ou d'une société simple, qui agit comme entrepreneur ou sous-traitant.
La responsabilité solidaire visée au présent paragraphe s'applique également aux dettes sociales de l'entrepreneur ou du sous-traitant qui prennent naissance en cours d'exécution de la convention.
§ 3. Lorsque le paiement des sommes réclamées auprès d'un sous-traitant en application de la responsabilité solidaire visée au § 2, alinéas 1er et 2, n'a pas ou pas totalement été effectué, l'entrepreneur visé au § 8, ainsi que chaque sous-traitant intervenant sont solidairement responsables de celui-ci.
La responsabilité solidaire, s'exerce d'abord dans le chef de l'entrepreneur qui a fait appel au sous-traitant qui n'a pas ou pas totalement payé les sommes exigé de lui en application du § 2, alinéas 1er et 2.
```

### social-security-act-1969-fr p-f2ded16eb03950c166f3d38f (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269)

```text
Elle s'exerce ensuite successivement à l'égard des entrepreneurs intervenant à un stade précédent, lorsque l'entrepreneur visé à l'alinéa précédent, s'est abstenu d'acquitter les sommes qui lui sont réclamées, dans les trente jours de l'envoi d'une mise en demeure recommandée.
§ 4. Pour l'application du paragraphe 2, alinéa 7, est considéré comme n'étant pas débiteur auprès de l'Office national de sécurité sociale, l'employeur qui:
- a transmis à l'Office précité toutes les déclarations requises jusque et y compris celles relatives à l'avant-dernier trimestre écoulé;
- n'est pas redevable de plus de 2.500 euros en cotisations, majorations, indemnités forfaitaires, intérêts de retard ou frais judiciaires.
§ 5. Le donneur d'ordre qui effectue le paiement de tout ou partie du prix des activités visées au § 1er, 1°, à un entrepreneur qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 pourcent du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
L'entrepreneur qui effectue le paiement de tout ou partie du prix des activités visées au § 1er, 1°, à un sous-traitant qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 pourcent du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
Le cas échéant, les retenues et versements visés au présent paragraphe sont limités au montant des dettes de l'entrepreneur ou sous-traitant au moment du paiement.
Lorsque la retenue et le versement visés au présent paragraphe ont été effectués correctement lors de chaque paiement de tout ou partie du prix des activités à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, la responsabilité solidaire visée au § 2 n'est pas appliquée.
Lorsque la retenue et le versement visés au présent paragraphe n'ont pas été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, les montants éventuellement versés sont déduits, lors de l'application de la responsabilité solidaire visée au § 2, du montant pour lequel le donneur d'ordre ou l'entrepreneur est rendu responsable.
Lorsque le donneur d'ordre ou l'entrepreneur constate, à l'aide des banques de données visées à l'article 184 de la présente loi, qu'il est dans l'obligation de faire des retenues sur les factures présentées par son cocontractant, et que le montant de la facture qui lui est présentée est supérieur ou égal à 7.143 euros, il invite son cocontractant à lui produire une attestation établissant le montant de sa dette en cotisations, majorations de cotisations, sanctions civiles, intérêts de retard et frais judiciaires. L'attestation en question tient compte de la dette à la date du jour à laquelle elle est établie. Le Roi détermine la durée de validité de ladite attestation. Si son cocontractant affirme que les dettes sont supérieures aux retenues à effectuer ou ne lui produit pas l'attestation en question dans le mois de la demande, le donneur d'ordre ou l'entrepreneur retient et verse à l'Office national précité 35 pourcent du montant de la facture.
Le Roi peut adapter le montant de 7.143 euros visé à l'alinéa précédent.
Lorsque l'entrepreneur est un employeur non établi en Belgique, qui n'a pas de dettes sociales en Belgique et dont tous les travailleurs sont en possession d'un certificat de détachement valable, les retenues visées au présent paragraphe, ne s'appliquent pas au paiement qui lui est dû.
Le Roi détermine les conditions et modalités d'envoi des renseignements que doivent fournir les personnes visées au présent paragraphe à l'Office national précité.
Le Roi fixe les modalités selon lesquelles l'Office national précité répartit les montants versés en application des alinéas 1er et 2, afin de payer à l'Office national, tant en ce qui concerne les cotisations que les frais judiciaires, majorations de cotisations, indemnités forfaitaires et intérêts de retard.
Le Roi détermine le délai dans lequel ce montant peut être imputé, ainsi que les modalités de remboursement ou d'affectation du solde éventuel.
Le Roi détermine le délai dans lequel le cocontractant récupère le montant versé dans la mesure où les versements dépasseraient le montant des dettes.
§ 6. Le donneur d'ordre et l'entrepreneur qui n'ont pas effectué le versement visé au § 5, alinéa 1er ou 2, est redevable à l'Office national précité, outre le montant à verser, d'une majoration égale au montant à payer.
En cas d'application de la responsabilité solidaire visée au paragraphe 2, les sommes réclamées au titre de ladite responsabilité solidaire et des majorations ne peuvent excéder le montant de la dette du cocontractant pour lequel la responsabilité solidaire a été engagée.
Le donneur d'ordre ou l'entrepreneur, visé au premier alinéa, peut faire part de ses moyens de défense dans les trente jours de la notification de la décision.
L'Office national de sécurité sociale peut sur la base des éléments du dossier accorder une réduction jusqu'à 20 pourcent du montant originel de la majorations appliquée.
```

### social-security-act-1969-fr p-7677ad5d50d6f6ce928fb75b (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4)

```text
L'Office national de sécurité sociale peut accorder une exonération totale des majorations en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.
§ 7. Les associés d'une société simple momentanée, d'une société interne ou d'une société simple sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société simple est redevable en exécution de cet article.
§ 8. Pour les activités visées au § 1er, 1°, l'entrepreneur à qui le donneur d'ordre a fait appel doit, avant de commencer les activités, communiquer, à l'Office national précité, à l'aide de l'application disponible sur le site portail de la sécurité sociale toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le donneur d'ordre et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si, au cours de l'exécution des activités, d'autres sous-traitants interviennent, cet entrepreneur doit en avertir l'Office national précité au préalable. Les données en question sont enregistrées dans une base de données.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes nécessaires destinées à l'Office national précité, telles que définies par le Roi.
L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité.
L'Office national de sécurité sociale est le responsable du traitement visé à l'article 4, 7), du règlement 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données et abrogeant la directive 95/46/CE (règlement général sur la protection des données) s'agissant du traitement des données identifiées aux alinéas 6 et 7 du présent article pour les finalités identifiées à l'alinéa 8 du présent article.
Les données relatives au donneur d'ordre sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse;
Les données relatives au lieu de travail sont:
- l'adresse du lieu de déménagement ou ses coordonnées GPS;
- l'adresse d'emménagement ou d'entreposage, à défaut ses coordonnées GPS.
Les données relatives aux sous-traitants sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse de celui-ci.
L'enregistrement des données visées au présent paragraphe, a pour finalité d'améliorer la sécurité des personnes physiques, de lutter contre le recours au travail non déclaré et la fraude sociale et de permettre l'application correcte de la responsabilité solidaire et des retenues sur factures visées aux paragraphes 2 à 6 du présent article ainsi que de l'enregistrement des présences.
```

### social-security-act-1969-fr p-ed06699d7ae481a01cdfcdba (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4)

```text
Au regard des finalités visées à l'alinéa 8, les données à caractère personnel, visées au présent paragraphe, ne sont pas conservées plus longtemps que nécessaire, avec une durée maximale de conservation ne pouvant excéder un an après la prescription de toutes les actions qui relèvent de la compétence du responsable du traitement et, le cas échéant, le paiement intégral de tous les montants y liés.
Sans préjudice de l'application de l'article 14 de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-Carrefour de la Sécurité sociale, les inspecteurs sociaux et les institutions de sécurité sociale peuvent, moyennant une délibération préalable de la chambre sécurité sociale et santé du comité de sécurité de l'information, visée à l'article 41 de la loi précitée, consulter les données reprises dans le système d'enregistrement, les échanger entre eux et les utiliser dans le cadre de l'exercice de leurs missions attribuées en vertu de la loi.
Les inspecteurs sociaux peuvent, de leur propre initiative ou sur demande, communiquer les données visées à l'alinéa précédent à des services d'inspection étrangers.
Le Roi détermine, après avis de l'Autorité de protection des données et par arrêté délibéré en Conseil des ministres, les conditions et les modalités selon lesquelles les données propres de chaque personne physique peuvent être consultées et rectifiées dans la base de données par lui-même/celui-ci.
Le Roi peut, après l'avis de l'Autorité de protection des données, déterminer de quelle manière et à quelles conditions l'Office national de la sécurité sociale doit respecter ses obligations d'information conformément au Chapitre 2 de la loi du 30 juillet 2018 relative à la protection des personnes physiques à l'égard des traitements de données à caractère personnel afin que toutes les personnes soient informées lorsque des données les concernant, sont enregistrées ou qu'il est envisagé de les transmettre à des tiers. Les informations fournies précisent l'identité de l'autorité responsable du traitement des données, le type de données traitées et les motifs d'une telle action.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'article 16, 1°, du Code pénal social, qui le demandent.
§ 9. L'entrepreneur qui ne se conforme pas aux obligations du § 8, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarées à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa 2.
Le sous-traitant qui ne se conforme pas aux dispositions du § 8, alinéa 2, est redevable à l'Office national d'une somme égale à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitant(s).
§ 10. Le présent article n'est pas applicable au donneur d'ordre-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1.798 du Code Civil.]1
----------
(1)<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>
Section 3. - Surveillance.
```

### social-security-act-1969-fr p-bfb1029941142701b8ffea48 (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4)

```text
Art. 31.[1 Les infractions aux dispositions de la présente loi et de ses arrêtés d'exécution sont recherchées, constatées et sanctionnées conformément au Code pénal social.
Les inspecteurs sociaux disposent des pouvoirs visés aux articles 23 à 39 du Code pénal social lorsqu'ils agissent d'initiative ou sur demande dans le cadre de leur mission d'information, de conseil et de surveillance relative au respect des dispositions de la présente loi et de ses arrêtés d'exécution.]1
----------
(1)<L 2010-06-06/06, art. 52, 041; En vigueur : 01-07-2011>
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-d044b157-f963-4566-9f66-8510587dee8e)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-a99add41-c04a-4106-b282-ef247833f08b, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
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

### subcontracting-act-2024-05-15 p-585b03addb79fc83d8697dbf (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269)

```text
Art. 200. In dezelfde afdeling 5, wordt een artikel 137/7 ingevoegd, luidende:
"Art. 137/7. Aanwezigheidsregistratieplicht van de werknemers op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd
Met een sanctie van niveau 1 wordt bestraft de werknemer bedoeld in artikel 181 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen die zich, in strijd met artikel 196 van diezelfde wet, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats niet registreert op het ogenblik ze beginnen en eindigen.".
Afdeling 2. - Hoofdelijke aansprakelijkheid voor de sociale bijdragen
```

### rsz-withholding-overview p-df7f2d54dac646ea892253a8 (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (cited by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-0dae53ba-b891-4acc-917a-91bb5adc9269, lk-15d6c77e-d75f-4406-b4e0-b24457b63ac4, lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### temporary-work-act-1987 p-5e6dd55c3438e9e5ac0e2235 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 3. Wanneer de partijen, met inachtneming van de bepalingen van dit hoofdstuk, opeenvolgende arbeidsovereenkomsten sluiten voor de uitvoering van tijdelijke arbeid in de zin van deze wet, worden zij niet verondersteld een overeenkomst voor onbepaalde tijd te hebben aangegaan.
```

### temporary-work-act-1987 p-d048651c742be8156407bc54 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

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
De verlener van een elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake het verlenen van diensten [1 van gekwalificeerde elektronische archivering die gesteld worden door boek XII, titel 2, van het Wetboek van economisch recht]1.) <W 2007-06-03/81, art. 8, 014; Inwerkingtreding : 02-08-2007>
----------
(1)<W 2016-07-21/40, art. 38, 026; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(2)<W 2022-10-07/09, art. 11, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-3c05ae97a4d6be648e8c1bcb (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 5.Behoudens strijdige overeenkomst worden de eerste drie arbeidsdagen als proeftijd beschouwd. Tot bij het verstrijken van die tijdsduur mag ieder van de partijen de overeenkomst be�indigen, zonder opzegging noch vergoeding.
[2 De overeenkomst bedoeld in het eerste lid kan een afwijkende proeftijd voorzien op voorwaarde dat de duur van de overeengekomen proeftijd in verhouding staat tot de verwachte duur van de overeenkomst en de aard van het werk.]2
[1 Ingeval een uitzendkracht, via opeenvolgende arbeidsovereenkomsten voor uitzendarbeid, in dezelfde functie [2 ...]2 en bij dezelfde gebruiker tewerkgesteld wordt, zijn opeenvolgende proeftermijnen verboden.]1
[2 Wanneer een werknemer via opeenvolgende arbeidsovereenkomsten voor uitvoering van tijdelijke arbeid in dezelfde functie wordt tewerkgesteld, zijn opeenvolgende proefperiodes verboden.]2
----------
(1)<W 2013-12-26/08, art. 74, 019; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/09, art. 24, 032; Inwerkingtreding : 10-11-2022>
```

### temporary-work-act-1987 p-eddad8ff3baf7756a324d0fa (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 6. De bepalingen van dit hoofdstuk zijn niet van toepassing op de arbeidsovereenkomst die de uitvoering van de bij artikel 1 bedoelde tijdelijke arbeid tot doel heeft wanneer de partijen overeenkomen toepassing te maken van de algemene regelingen ingesteld door andere wetten inzake arbeidsovereenkomsten.
HOOFDSTUK II. - Reglementering van de uitzendarbeid.
Afdeling 1. - Arbeidsovereenkomst voor uitzendarbeid.
```

### temporary-work-act-1987 p-0bd06f56040565c07efd725f (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1� uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2� arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3� uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van ��n of meer gebruikers te worden gesteld.
```

### nar-cao-108-temporary-work-coordinated p-a18cd34f3949bfd235a7ad80 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 1
```

### nar-cao-108-temporary-work-coordinated p-6bb8afec6307f1b31b379a9b (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Deze overeenkomst regelt de na te leven procedure en de duur van de tijdelijke arbeid in de volgende
gevallen:
- vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd;
- tijdelijke vermeerdering van werk;
- uitvoering van een uitzonderlijk werk;
- staking of lock-out bij de gebruiker, bedoeld door de bepalingen van de hoofdstukken II en III van de
wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen
van werknemers ten behoeve van gebruikers.
```

### nar-cao-108-temporary-work-coordinated p-054acb0e74e41511bdc10c13 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Deze overeenkomst regelt de na te leven informatieverstrekking en controle wanneer de activiteit wordt
uitgeoefend in het kader van een overeenkomst voor uitzendarbeid voor de vervanging van een vaste
werknemer, bij tijdelijke vermeerdering van werk, voor de uitvoering van een uitzonderlijk werk of in ge-
val van instroom.
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-697e132e7c3bb0be7991295f (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-
perkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen
met een totale duur van maximaal drie maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-53600d6e6dfbd82210da08f9 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
Artikel 5
```

### nar-cao-108-temporary-work-coordinated p-bad5a13b0c4fa487853a39fe (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Bij tijdelijke vermeerdering van werk is tijdelijke arbeid toegelaten met de voorafgaande instemming van de
vakbondsafvaardiging. Binnen drie werkdagen na de ontvangst van die instemming moet de werkgever de
bij artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengen.
De werkgever moet in zijn aanvraag het aantal betrokken werknemers vermelden evenals de periode gedu-
rende welke de tijdelijke arbeid zal worden uitgeoefend. Bovendien mag de aanvraag nooit betrekking heb-
ben op een periode van meer dan één kalendermaand; ze is telkens hernieuwbaar.
```

### nar-cao-108-temporary-work-coordinated p-9ce80c73366a236fcae2029c (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de on-
derneming ressorteert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair co-
mité niet werkt, moet de werkgever vooraf de instemming vragen van de representatieve werknemersor-
ganisaties die vertegenwoordigd zijn in de Nationale Arbeidsraad.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen een termijn van zeven dagen die volgen op de aanvraag, kan de werkgever een beroep doen op tijde-
lijke arbeid, op voorwaarde dat hij de in artikel 4, § 2 bedoelde ambtenaar daarvan op de hoogte brengt bin-
nen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst van de instemming, hetzij na ver-
loop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op de aanvraag, verwittigt de werkgever binnen een termijn van drie
werkdagen de in artikel 4, § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/4. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-d781be73cd923d2bff0ec3e9 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 1. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen kunnen enkel gebeuren onder de hierna vermelde
voorwaarden en modaliteiten.
De onder artikel 3, § 3 bedoelde vervanging is niet onderworpen aan bepaalde voorwaarden of modaliteiten.
De verlenging met maximum drie maanden is echter onderworpen aan de hierna vermelde voorwaarden en
modaliteiten.
```

### nar-cao-108-temporary-work-coordinated p-15dfbb64c4fc9bdc94e334cb (cited by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 2. De onder artikel 3, §§ 1 en 2 bedoelde vervangingen en de onder artikel 3, § 3 bedoelde verlenging van de
vervanging kunnen maar gebeuren met de voorafgaande instemming van de vakbondsafvaardiging. Binnen
drie werkdagen na de ontvangst van die instemming moet de werkgever de bevoegde inspecteur-
districtshoofd van de administratie van de arbeidsbetrekkingen en -reglementering of, in voorkomend geval,
de bevoegde mijningenieur op de hoogte brengen.
```

### nar-cao-108-temporary-work-coordinated p-94ecfe6e9944522d82898b76 (context by lk-1a8dd339-ff40-47c9-9824-77aeb099ac62)

```text
§ 3. Bij ontstentenis van een vakbondsafvaardiging moet de werkgever vooraf de instemming vragen van de
werknemersorganisaties die vertegenwoordigd zijn in het paritair comité waaronder de onderneming ressor-
teert. Bij ontstentenis van een bevoegd paritair comité of indien het bestaande paritair comité niet werkt,
moet de werkgever vooraf de instemming vragen van de representatieve werknemersorganisaties die in de
Nationale Arbeidsraad vertegenwoordigd zijn.
Bij instemming van de organisaties waarvan sprake in het vorige lid of bij ontstentenis van een antwoord
binnen zeven dagen die volgen op de aanvraag ervan, kan de werkgever overgaan tot de vervanging van de
werknemer wiens arbeidsovereenkomst werd beëindigd, op voorwaarde dat hij de in § 2 bedoelde ambtenaar
ervan op de hoogte brengt binnen een termijn van drie werkdagen die aanvangt hetzij vanaf de ontvangst
van de instemming, hetzij na verloop van de termijn van zeven dagen.
In geval van onenigheid tussen de organisaties waarvan sprake in het eerste lid van deze paragraaf, medege-
deeld binnen zeven dagen die volgen op die van de aanvraag, verwittigt de werkgever binnen een termijn
van drie werkdagen de in § 2 bedoelde ambtenaar met het verzoek de uiteenlopende standpunten te verzoe-
nen.
Bij mislukking van de verzoening vraagt de werkgever het advies van die ambtenaar. Het advies van die
ambtenaar bindt de betrokken partijen.
Bij gebrek aan een gunstig advies binnen een termijn van zeven dagen nadat die ambtenaar van de onenig-
heid tussen de organisaties verwittigd werd, mag de werkgever geen beroep doen op tijdelijke arbeid.
cao 108/3. 24.07.2018
```

### various-fiscal-provisions-act-2024-05-12 p-02ad4c95f890cf73374f1ce0 (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 67. Deze titel treedt in werking op de eerste dag van de maand die volgt op de maand waarin deze wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.
TITEL 5. - WIJZIGINGEN AAN DE VRIJSTELLING VAN DOORSTORTING VAN BEDRIJFSVOORHEFFING VOOR PLOEGENARBEID
```

### various-fiscal-provisions-act-2024-05-12 p-669bc7eac53eb13a42f1e380 (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 68. In artikel 2755 van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 21 december 2022, worden de volgende wijzigingen aangebracht:
1° er wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die qua inhoud hetzelfde werk doen, en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 pct. van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
```

### various-fiscal-provisions-act-2024-05-12 p-ce7a91921537576f1d789f95 (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.";
2° er wordt een paragraaf 3/1 ingevoegd, luidende:
" § 3/1. Het in § 1/1, vierde lid, 1), bedoelde bedrag wordt verhoogd met 2,2 procentpunten van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen, voor ondernemingen die werken in een volcontinu arbeidssysteem.
Onder ondernemingen die werken in een volcontinu arbeidssysteem wordt verstaan, de ondernemingen waar het werk wordt verricht door de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002, in minstens vier ploegen van minstens 2 werknemers, die qua inhoud hetzelfde werk doen, die een continue bezetting tijdens de gehele week en het weekend garanderen, en die elkaar opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen en, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten in een volcontinu arbeidssysteem een ploegenpremie ontvangen. De bedrijfstijd in dergelijke ondernemingen, zijnde de tijd dat het bedrijf functioneert, bedraagt minstens 160 uur op weekbasis.
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend."
```

### various-fiscal-provisions-act-2024-05-12 p-6c93b481944861e8ddfd25b8 (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 69. In het jaar 2026, 2027 en 2028 wordt de vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegenarbeid geëvalueerd waarbij er bijzondere aandacht besteed wordt aan de budgettaire kostprijs van de maatregel en de concurrentiepositie van België ten opzichte van de buurlanden.
Het verslag van deze evaluatie wordt door de minister van Financiën overgezonden aan de Kamer van volksvertegenwoordigers.
```

### various-fiscal-provisions-act-2024-05-12 p-fb7f7468de9a91c314bde179 (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 70. Deze afdeling is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 1 januari 2021.
TITEL 6. - WIJZIGINGEN AAN DE VRIJSTELLING VAN DOORSTORTING VAN BEDRIJFSVOORHEFFING VOOR WERKGEVERS DIE GETROFFEN WORDEN DOOR EEN NATUURRAMP
```

### various-fiscal-provisions-act-2024-05-12 p-d63e7a5d0687b55d01687ccd (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 71. In artikel 2759/1 van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 26 december 2022 en gewijzigd bij de wetten van 31 juli 2023 en 28 december 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, tweede streepje, worden de woorden "die worden betaald of toegekend voor de prestaties die werden geleverd in een periode van 40 maanden die start vanaf" vervangen door de woorden "voor de prestaties die werden geleverd in een periode van 40 maanden die start vanaf";
2° in paragraaf 4, eerste lid, worden in de Franse tekst de woorden "endéans lequel" vervangen door de woorden "au cours duquel";
3° in paragraaf 4, derde lid, worden in de Franse tekst de woorden "endéans lequel" vervangen door de woorden "au cours duquel";
4° in paragraaf 4, vierde lid, worden in de Franse tekst de woorden "endéans lequel" vervangen door de woorden "au cours duquel";
5° in paragraaf 4, zesde lid, worden in de Franse tekst de woorden "endéans lequel" vervangen door de woorden "au cours duquel".
```

### various-fiscal-provisions-act-2024-05-12 p-f569f5b9083047b408544d26 (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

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
Dossiernummer : 2024051211
Naar boven
Naar boven
```

### various-fiscal-provisions-act-2024-05-12 p-2e52c0e755d75f1cb22e805e (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Titel
2024004641
12 MEI 2024. - Wet houdende diverse fiscale bepalingen(NOTA : Raadpleging van vroegere versies vanaf 29-05-2024 en tekstbijwerking tot 27-02-2026)
Bron: Financiën
Publicatie: 29 mei 2024
Nummer: 2024004641
bladzijde: 65677
Dossiernummer: 2024-05-12/11
Inwerkingtreding :
1 januari 2021 (Art.68-Art.69)
27 december 2021 (Art.64)
1 januari 2023 (Art.18) (Art.22)
31 december 2023 (Art.29) (Art.29-Art.45) (Art.30) (Art.31) (Art.32) (Art.33) (Art.34) (Art.35) (Art.36) (Art.37) (Art.39) (Art.40) (Art.41) (Art.42) (Art.43) (Art.44) (Art.45)
1 januari 2024 (Art.23) (Art.24-Art.26) (Art.47-Art.50) (Art.52-Art.54) (Art.56-Art.60) (Art.74-Art.75)
1 juni 2024 (Art.114) (Art.62) (Art.64-Art.66)
8 juni 2024 (Art.108) (Art.109) (Art.81) (Art.82)
1 januari 2025 (Art.19) (Art.2) (Art.20) (Art.3-Art.17)
1 januari 2026 (Art.51)
1 januari 2028 (Art.100) (Art.101) (Art.102) (Art.103) (Art.104) (Art.105) (Art.106) (Art.107) (Art.83) (Art.83-Art.107) (Art.84) (Art.85) (Art.86) (Art.87) (Art.88) (Art.89) (Art.90) (Art.91) (Art.92) (Art.93) (Art.94) (Art.95) (Art.96) (Art.97) (Art.98) (Art.99)
Erratum :Publicatie van 8 juli 2024, nummer 2024006422, bladzijde 81276, Rechtzetting beeld van de officiële publicatie
```

### various-fiscal-provisions-act-2024-05-12 p-9f30eebd9ceed97e322bcf61 (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Deze tekst heeft de volgende teksten gewijzigd:
1970072012 2024004641 1936033102 2021043625 1927030201 2004021170 2023048529
3 gearchiveerde versies
1 uitvoeringbesluit
```

### income-tax-code-art-275-5-income-2026 p-54f596b7fda72274795960da (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde v
[... 1358 more characters]
```

### income-tax-code-art-275-5-income-2026 p-29315a0fe98fff43446d9474 (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2026 p-943d61f6c2fe23976457d5ad (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
§ 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die nachtpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar nachtarbeid wordt verricht, de ondernemingen begrepen waar werknemers overeenkomstig de in de onderneming toepasselijke arbeidsregeling, nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971, met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur. De hier bedoelde werknemers zijn:
a) hetzij de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### income-tax-code-art-275-5-income-2025 p-729ab7c24610479472b812b7 (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 2755, § 2, achtste lid (Franse tekst), is van toepassing 10 dagen na publicatie van de wet in het Belgisch Staatsblad (08.01.2024) (art. 54, W 28.12.2023 - B.S. 29.12.2023; Numac: 2023048795)
[geïndexeerde bedragen aanslagjaar 2025 - Automatische indexering - inkomsten 2025 - aanslagjaar 2026​​]
```

### income-tax-code-art-275-5-income-2025 p-6930b21064ceb01fa18d0ae1 (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a; excerpt; retrieve the complete passage with source.passages)

```text
[... 2113 characters before]
egeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid of nachtarbeid en die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegen- of nachtarbeid gepresteerd uur ten minste 2 % doet toenemen. Een premie die vanaf 1 april 2024 wordt betaald of toegekend, kan bovendien voor de toepassing van deze paragraaf enkel als ploegenpremie worden aangemerkt indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit b
[... 1720 characters after]
```

### income-tax-code-art-275-5-income-2025 p-1c54750abdbe317b99fc03bf (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### programme-act-2026 p-7909b514d3e8858d6b7fedfb (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend.
Afdeling 5. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor de tewerkstelling van gelegenheidsarbeiders in de fruit- en groenteteelt
```

### programme-act-2026 p-82f7bd926ac983d912eac507 (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Art. 36. Artikel 27513 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de programmawet van 22 december 2023 en vernietigd bij arrest nr. 86/2025 van het Grondwettelijk Hof, wordt vervangen als volgt:
"Art. 27513. § 1. De bepalingen van dit artikel zijn van toepassing op:
- de werkgevers die ressorteren onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighouden met fruitteelt of groenteteelt;
- de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de in het eerste streepje bedoelde werkgevers, op voorwaarde dat zij van deze in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten zijn tewerkgesteld op de door de Koning bepaalde wijze het akkoord hebben gekregen om de in dit artikel bedoelde vrijstelling toe te passen.
§ 2. Voor de toepassing van dit artikel wordt verstaan onder:
1° fruitteelt: de teelt van hard fruit, zacht fruit en steenvruchten met inbegrip van de druiventeelt;
2° groenteteelt: de teelt van groenten in open lucht of onder glas;
3° gelegenheidsarbeider in de fruit- of groenteteelt: gelegenheidsarbeider als bedoeld in artikel 8bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die is tewerkgesteld door een in paragraaf 1 bedoelde werkgever;
4° uur gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt: een uur dat effectief wordt gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt evenals een uur dat met een effectief gepresteerd uur als gelegenheidsarbeider wordt gelijkgesteld en waarvoor het normale loon verschuldigd is door de werkgever.
§ 3. De in paragraaf 1 bedoelde werkgevers die bezoldigingen betalen of toekennen voor vanaf 1 januari 2026 geleverde prestaties als gelegenheidsarbeider in de fruit- of groenteteelt en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die zij verschuldigd zijn op de bezoldigingen van de betrokken gelegenheidsarbeiders in de Schatkist te storten, op voorwaarde dat de bedrijfsvoorheffing volledig op die bezoldigingen wordt ingehouden.
De niet te storten bedrijfsvoorheffing is gelijk aan 1,30 euro per uur vermenigvuldigd met het totaal aantal uren die zijn gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt en waarvoor voor het eerst bezoldigingen worden betaald of toegekend.
§ 4. De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast op de bedrijfsvoorheffing die ingehouden wordt op de bezoldigingen van alle gelegenheidsarbeiders in de fruit- of groenteteelt die door de betrokken werkgever worden tewerkgesteld en die aan de Schatkist verschuldigd is, in voorkomend geval na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing.
De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van paragraaf 3 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de ingehouden bedrijfsvoorheffing bedoeld in het eerste en tweede lid, na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
§ 5. Het in paragraaf 3, tweede lid, bedoelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen, voor de maand september 2025. Op 1 januari van elk jaar wordt dat bedrag aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2025. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
§ 6. De Koning bepaalt de nadere regels voor de aanvraag van de toepassing van dit artikel en de manier waarop het bewijs wordt geleverd dat aan de voorwaarden voor de toepassing van dit artikel is voldaan.".
```

### income-tax-code-art-275-5-income-2027 p-e708ee3c0dc9ad5bb8633cef (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedo
[... 1579 more characters]
```

### income-tax-code-art-275-5-income-2027 p-984ae1230d80c9093816ac1c (cited by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2027 p-f34896eaaf494faac37ad699 (context by lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a)

```text
§ 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die nachtpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar nachtarbeid wordt verricht, de ondernemingen begrepen waar werknemers overeenkomstig de in de onderneming toepasselijke arbeidsregeling, nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971, met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur. De hier bedoelde werknemers zijn:
a) hetzij de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van deze paragraaf niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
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
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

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

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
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
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2007-12-27 p-50922e6c6af405d324353960 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 28.
<Opgeheven bij W 2022-02-28/04, art. 22, 011; Inwerkingtreding : 12-11-2020>
```

### royal-decree-2007-12-27 p-6f180d02a8a4d740c76cd78a (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 29.De Rijksdienst voor Sociale Zekerheid kan de aannemer of diegene die met hem wordt gelijkgesteld en
de onderaannemers vrijstellen van betaling van de sommen die krachtens [1 de artikelen 30bis, § 8, en 30ter, §
8,]1 van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast, wanneer zij aantonen dat zij in de
onmogelijkheid verkeerden hun verplichtingen binnen een redelijke termijn na te komen ingevolge een geval van
verantwoorde overmacht.
De vrijstelling kan ook worden toegekend wanneer het gaat om een eerste overtreding op die bepalingen ten
name van de overtreders en voor zover geen enkele inbreuk op de wetgeving inzake sociale zekerheid of inzake
werkloosheid of op de sociale wetgeving werd vastgesteld die verband houdt met de werken die niet
overeenkomstig [1 de artikelen 30bis, § 7, en 30ter, § 7,]1 van de genoemde wet werden gemeld.
De krachtens [1 de artikelen 30bis, § 8, en 30ter, § 8, ]1 van die wet toegepaste som kan tot 50 pct. worden
verminderd wanneer de niet-naleving van de verplichting van de aannemer of diegene die met hem wordt
gelijkgesteld en de onderaannemer die een beroep heeft gedaan op een andere onderaannemer als uitzonderlijk
kan worden beschouwd en voor zover ze de verplichtingen naleven die zijn voorgeschreven door de wet van 27
juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de verplichtingen voorgeschreven door het koninklijk
besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### royal-decree-2007-12-27-gazette p-4c965ae89185548123f35deb (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 28. L’Office national de Sécurité sociale peut accorder dispense Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-
totale de la majoration, qui vient s’ajouter à la retenue encore à verser, ling verlenen van de bijslag die komt bovenop de alsnog te betalen
prévue par l’article 30bis, § 5, de la loi du 27 juin 1969 précitée, lorsque inhouding, bepaald in artikel 30bis, § 5, van vermelde wet van
l’entrepreneur ou les sous-traitants ne sont pas débiteurs de cotisations 27 juni 1969, wanneer de aannemer en de onderaannemers geen
de sécurité sociale. schuldenaar zijn van bijdragen voor sociale zekerheid.
Dispense de 50 p.c. de ladite majoration peut être accordée lorsque le Vrijstelling van 50 pct. van deze opslag kan worden verleend
non-paiement est la conséquence de circonstances exceptionnelles. wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-
heden.
```

### royal-decree-2007-12-27-gazette p-7092b0b16fc1422e3b900667 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Art. 29. L’Office national de Sécurité sociale peut exonérer l’entre- Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of
preneur ou celui qui y est assimilé et les sous-traitants du paiement des diegene die met hem wordt gelijkgesteld en de onderaannemers
sommes appliquées en vertu de l’article 30bis, § 8, de la loi du vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,
27 juin 1969 précitée à l’article 1er, lorsqu’ils établissent qu’ils ont été van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast,
dans l’impossibilité de remplir leurs obligations dans les délais en wanneer zij aantonen dat zij in de onmogelijkheid verkeerden hun
raison d’un cas de force majeure dûment justifié. verplichtingen binnen een redelijke termijn na te komen ingevolge een
geval van verantwoorde overmacht.
L’exonération peut également être accordée lorsqu’il s’agit d’une De vrijstelling kan ook worden toegekend wanneer het gaat om een
première infraction à cette disposition dans le chef du contrevenant et eerste overtreding op die bepalingen ten name van de overtreders en
pour autant qu’en rapport avec les travaux non renseignés conformé- voor zover geen enkele inbreuk op de wetgeving inzake sociale
ment au prescrit de l’article 30bis, § 7, de la loi précitée, aucune zekerheid of inzake werkloosheid of op de sociale wetgeving werd
infraction à la législation de la sécurité sociale ou du chômage ou à la vastgesteld die verband houdt met de werken die niet overeenkomstig
législation sociale n’a été constatée. artikel 30bis, § 7, van de genoemde wet werden gemeld.
La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot
être diminuée de 50 p.c. lorsque le non-respect de l’obligation de 50 pct. worden verminderd wanneer de niet-naleving van de verplich-
l’entrepreneur ou celui qui y est assimilé et du sous-traitant qui a fait ting van de aannemer of diegene die met hem wordt gelijkgesteld en de
appel à un autre sous-traitant peut être considéré comme exceptionnel onderaannemer die een beroep heeft gedaan op een andere onderaan-
et qu’ils se sont conformés aux obligations prescrites par la loi du nemer als uitzonderlijk kan worden beschouwd en voor zover ze de
27 juin 1969 et ses arrêtés d’exécution, ainsi qu’aux obligations verplichtingen naleven die zijn voorgeschreven door de wet van
prescrites par l’arrêté royal du 5 novembre 2002 instaurant une 27 juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### rsz-catena-chain-declaration-faq p-b6db50a680cb8d09b84670a7 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Wat aangeven?
Moet ik schoonmaakwerkzaamheden van onroerende goederen (die onder de programmawet van 26/12/2022 vallen) aangeven?
De schoonmaakwerkzaamheden die onder de programmawet van 26/12/2022 vallen, zijn werken in onroerende staat. Het doel van deze activiteiten is het reinigen van een onroerend goed voor rekening van derden en ze moeten worden aangegeven volgens dezelfde drempelbedragen die gelden voor onroerende werken, art. 30bis van de wet van 27/06/1969 (€30.000 zonder onderaannemer, €5.000 met één onderaannemer, altijd met meer dan één onderaannemer).
Het genereren van een aangifte van werken is standaard technisch mogelijk, ongeacht het bedrag van het contract.
Moet het einde van een bepaald werk gemeld worden en hoe?
Een werkmelding waarvan de opgegeven einddatum bereikt is krijgt automatisch de status “afgesloten”. Als de werken op die datum effectief beëindigd zijn, moet de aangever geen actie ondernemen. Als dat niet het geval is, moet de einddatum aangepast worden door de werkmelding te wijzigen via de onlinedienst Aangifte van werken. De aannemer heeft hiervoor een gebruikersnaam en een paswoord nodig. Indien hij nog geen login ontvangen heeft, kan hij schriftelijk, via e-mail of via fax een wijziging van zijn werkmelding vragen aan de diensten 30bis van de RSZ.
Faxnummer sectie: 025093801
E-mailadres sectie: ad2-sectie30bis@onssrszlss.fgov.be
Moet de begin- en einddatum van de tussenkomst van onderaannemers gemeld worden?
Het aangeven van de begin- en einddatum van de tussenkomst van onderaannemers is voorlopig facultatief. Als men deze data toch meldt, geeft men de begindatum van de eerste tussenkomst aan en de einddatum van de laatste tussenkomst (in opdracht van dezelfde aannemer of onderaannemer). In geval van veranderingen inzake tussenkomst kan men de einddatum steeds wijzigen (indien men over een gebruikersnaam en een paswoord beschikt).
Moet het poetsen van werfketen gemeld worden?
Het hangt ervan af of deze werfketen onroerend zijn of niet. Indien het gaat om verplaatsbare lokalen, dan is het poetsen ervan geen werk in onroerende staat. Gaat het om lokalen die niet zonder schade aan te brengen kunnen verwijderd worden, dan gaat het om het schoonmaken van onroerende goederen en moet dit wel gemeld worden.
Moeten landmeters, veiligheidscoördinatoren, studiebureaus en andere dienstverrichters gemeld worden als onderaannemer?
Neen.
Enkel onderaannemers die werken in onroerende staat uitvoeren, moeten in toepassing van artikel 30 bis van de wet van 27 juni 1969 gemeld worden aan de RSZ.
Ondernemingen die enkel diensten verstrekken, vallen niet onder de meldingsplicht in het kader van artikel 30bis.
Gaat het om werken op een tijdelijke of mobiele bouwplaats? Meld dan in de rubriek ‘Bouwdirecties’ de gegevens van:
de bouwdirectie verantwoordelijk voor het ontwerp, en
de bouwdirectie verantwoordelijk voor de controle op de uitvoering.
Wanneer de werken op een tijdelijke of mobiele bouwplaats door meer dan één aannemer uitgevoerd worden, is de aanstelling van een veiligheids- en gezondheidscoördinator ontwerp en/of verwezenlijking verplicht. Meld in dat geval ook de gegevens van deze coördinatoren in de rubriek ‘Bouwdirecties’.
```

### rsz-catena-chain-declaration-faq p-d82cab9b44277444b636d4dc (cited by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Moeten werken in opdracht van een natuurlijke persoon voor privédoeleinden gemeld worden?
Ja. Werken in opdracht van een natuurlijke persoon die voor privédoeleinden deze werken laat uitvoeren, moeten eveneens gemeld worden door de aannemer. De aannemer moet echter aanduiden in de elektronische aangifte dat de opdrachtgever een natuurlijke persoon is die voor privédoeleinden werken laat uitvoeren. De privé-opdrachtgever zelf valt niet onder toepassing van de artikelen 30bis en 30ter van de wet van 27 juni 1969, d.w.z. hij moet geen inhoudingen toepassen t.a.v. zijn aannemer.
Moeten werken uitgevoerd in opdracht van een Belgische onderneming zonder ondernemingsnummer aangegeven worden?
Ja. Werken in opdracht van een Belgische onderneming zonder Belgisch ondernemingsnummer moeten ook aangegeven worden door de aannemer. Deze aannemer moet de gegevens van de onderneming manueel invoeren.
Moeten onderaannemers zonder personeel gemeld worden?
Ja. Als de onderaannemer werken uitvoert die onder het toepassingsgebied vallen, dan maakt het niet uit of hij al dan niet personeel tewerkstelt dat onderworpen is aan de sociale zekerheid.
```

### rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8 (context by lk-3dcb2224-a729-4056-852f-fdc1c60917f0, lk-7368c528-355c-4fa9-8f98-f4a73e8753d5)

```text
Tijdelijke oplossing voor (tijdelijke) maatschappen
Waarom bieden we een tijdelijke oplossing voor (tijdelijke) maatschappen aan?
Na een aantal technische aanpassingen aan de onlinedienst ‘Check in at work’ werd onze aandacht gevestigd op de moeilijkheden waarmee (tijdelijke) maatschappen sindsdien kampen.
Om hieraan tegemoet te komen stellen wij een tijdelijke oplossing voor die de impact van deze wijzigingen verzacht tot 1 april 2027.
Voor werken in onroerende staat en de levering van stortklaar beton zal er namelijk vanaf 1 april 2027 gebruikgemaakt worden van de onlinediensten ‘Catena’ voor de ketenaangifte en ‘Check in and out at work’ voor aanwezigheidsregistratie. Deze tijdelijke oplossing zal dan niet langer nodig zijn.
Wat houdt de tijdelijke oplossing voor (tijdelijke) maatschappen precies in?
In de onlinedienst ‘Aangifte van werken’ kan de (tijdelijke) maatschap op de aangifte vervangen worden door een andere onderneming die deel uitmaakt van de (tijdelijke) maatschap. Deze wijziging moet aangevraagd worden bij de directie Financiële Analyse en Contractanten (FINACO) van de Rijksdienst voor Sociale Zekerheid (RSZ) via e-mail naar finaco@onssrszlss.fgov.be.
Hierbij moet duidelijk de volgende informatie worden meegegeven:
het aangiftenummer waarvoor de wijziging dient te gebeuren,
het ondernemingsnummer van de (tijdelijke) maatschap dat vervangen moet worden, en
het ondernemingsnummer waardoor de tijdelijke maatschap wordt vervangen.
Gelieve meerdere wijzigingen zoveel mogelijk te bundelen en samen, in één aanvraag, door te geven in een overzichtelijke lijst om de administratieve opvolging te vereenvoudigen.
De RSZ zal manueel enkel de wijzigingen doorvoeren die werden aangevraagd. Op deze manier geven ondernemingen zelf de toestemming, met instemming van alle maten die tot de (tijdelijke) maatschap behoren, om de wijziging door te voeren en bepalen zij zelf aan welke maat de toegang verleend wordt. Bovendien kunnen ondernemingen altijd zelf beslissen welke werkmethode ze gebruiken.
Het uitvoeren van de wijziging op de aangifte zal steeds worden vergezeld van een opmerking die verwijst naar deze tijdelijke oplossing. Na het uitvoeren van de aangevraagde wijzigingen zal de aanvrager steeds een bevestiging via e-mail ontvangen.
Alle aangevraagde wijzigingen worden door de directie FINACO bijgehouden, zodat ze vanaf 1 april 2027 weer ongedaan gemaakt kunnen worden in Catena.
Wat zijn de gevolgen van deze tijdelijke oplossing?
Bij de vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ behoudt de (tijdelijke) maatschap de eigen juridische verplichtingen en verantwoordelijkheden. De vervangende onderneming zal deze niet overnemen. Deze vervanging is namelijk enkel technisch van aard. Ze heeft als doel om een onderneming die deel uitmaakt van een (tijdelijke) maatschap, eenvoudiger toegang te geven tot de geregistreerde gegevens in ‘Check in at work’ van die (tijdelijke) maatschap, totdat er kan overgeschakeld worden naar een duurzame oplossing in de nieuwe onlinediensten.
De vervanging van een (tijdelijke) maatschap door een andere onderneming op de aangifte in ‘Aangifte van werken’ heeft als gevolg dat (indien van toepassing) nieuwe aanwezigheidsregistraties op het ondernemingsnummer van de (tijdelijke) maatschap die werd vervangen, anomalieën genereren. Het blijft echter van belang om de aanwezigheidsregistraties correct uit te voeren.
Wat zijn de verschillende mogelijkheden?
De (tijdelijke) maatschap vervangen door de technische aangever
```

### wage-protection-act-1965 p-74540d749d13c9d6b77479ad (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Tekst
HOOFDSTUK I. _ Werkingssfeer
```

### wage-protection-act-1965 p-cd63b65f0760819b5cfcb918 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Artikel 1. Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld
1° met werknemers: de leerlingen, alsook de personen, die, anders dan krachtens een arbeidsovereenkomst, tegen loon arbeid verrichten onder het gezag van een ander persoon;
2° met werkgevers: de personen die de onder 1° bedoelde personen tewerkstellen.
Ieder die geheel of gedeeltelijk beloond wordt met fooien of bedieningsgeld wordt, behoudens tegenbewijs, geacht werknemer te zijn in de zin van dit artikel.
Deze wet doet geen afbreuk aan gunstiger bijzondere regelingen die voor bepaalde categorieën van werknemers zijn of zullen worden getroffen door of krachtens een andere wet.
```

### wage-protection-act-1965 p-8028c64d5405b5cfab566411 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 1bis.<Ingevoegd bij W 1999-04-07/32, art. 23; Inwerkingtreding : 01-01-2000> Deze wet is niet van toepassing op de werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst [1 , noch op de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , noch op de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2.
----------
(1)<W 2018-07-18/03, art. 31, 030; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 47, 032; Inwerkingtreding : 01-01-2021>
```

### wage-protection-act-1965 p-76b530951cd02bd6b9601b7e (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 2.Deze wet verstaat onder "loon" :
1° het loon in geld waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever;
2° de fooien of het bedieningsgeld waarop de werknemer recht heeft ingevolge zijn dienstbetrekking of krachtens het gebruik;
3° de in geld waardeerbare voordelen waarop de werknemer ingevolge zijn dienstbetrekking recht heeft ten laste van de werkgever.
De Koning kan, op voorstel van de Nationale Arbeidsraad, het begrip "loon", zoals omschreven in het eerste lid, uitbreiden.
(Voor de toepassing van deze wet, moeten evenwel niet als loon worden beschouwd :
1° de vergoedingen rechtstreeks of onrechtstreeks door de werkgever betaald :
a) als vakantiegeld;
b) die moeten worden beschouwd als een aanvulling van de vergoedingen verschuldigd tengevolge van een arbeidsongeval of een beroepsziekte;
c) die moeten worden beschouwd als een aanvulling van de voordelen toegekend voor de verschillende takken van de sociale zekerheid;
2° de uitkeringen in speciën of in aandelen, of deelbewijzen aan de werknemers, overeenkomstig de toepassing van de wet van 22 mei 2001 [1 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers]1.) <W 2001-05-22/33, art. 32, 010; Inwerkingtreding : 29-12-2001, met dien verstande dat de eerste verdeelbare winst deze is van het boekjaar met afsluitdatum ten vroegste op 31 december 2001>
(In afwijking van het vorige lid, 1°, c), kan de Koning, na advies van de Nationale Arbeidsraad, overeenkomstig de modaliteiten en voorwaarden bepaald bij een in Ministerraad overlegd besluit, evenwel als loon beschouwen, de vergoedingen, rechtstreeks of onrechtstreeks door de werkgever betaald als een aanvulling bij alle of sommige uitkeringen van sociale zekerheid.
Voor toepassing van het vorig lid kan de Koning inzonderheid een onderscheid maken naargelang :
- de aanvullende vergoedingen worden toegekend op basis van een collectieve arbeidsovereenkomst afgesloten in de Nationale Arbeidsraad, van een collectieve arbeidsovereenkomst afgesloten in een paritair comité of paritair subcomité geldend voor alle ondernemingen die ressorteren onder het toepassingsgebied van het paritair comité of paritair subcomité, van een collectieve arbeidsovereenkomst afgesloten in een paritair comité of paritair subcomité niet geldend voor alle ondernemingen die ressorteren onder het toepassingsgebied van het paritair comité of paritair subcomité, van een collectieve arbeidsovereenkomst afgesloten in de onderneming, op basis van een individueel akkoord tussen werkgever en werknemer of op basis van een éénzijdige toezegging vanwege de werkgever;
- de leeftijd van de werknemer op het ogenblik van de eerste toekenning van de aanvullende vergoeding (en de periode gedurende dewelke de aanvullende vergoeding wordt toegekend, waarbij inzonderheid rekening wordt gehouden met het al dan niet doorbetalen tot aan het opnemen van het pensioen of het brugpensioen); <W 2005-12-23/30, art. 50, 017; Inwerkingtreding : 01-04-2006>
- de hoogte van het bedrag van de aanvullende vergoeding, waarbij wordt rekening gehouden met het maximaal voordeel dat de werknemer zou kunnen ontvangen, zonder dat het vereist is dat de voorwaarden om dit maximaal voordeel te kunnen ontvangen, werkelijk worden vervuld;
- de datum van regeling bedoeld onder a) waarop de toekenning van de aanvullende vergoeding gebaseerd is;
- de datum van eerste toekenning aan de werknemer van de aanvullende vergoeding;
- de regeling bedoeld onder a) waarop de toekenning van de aanvullende vergoeding gebaseerd is al dan niet uitdrukkelijk bepaalt dat de aanvullende vergoeding verder uitbetaald wordt in geval van werkhervatting van de werknemer bij een andere werkgever dan deze in wiens opdracht de aanvullende vergoeding rechtstreeks of onrechtstreeks wordt uitbetaald;
- de werknemer in de beschouwde maand het werk heeft hervat bij een andere werkgever dan deze in wiens opdracht de aanvullende vergoeding rechtstreeks of onrechtstreeks wordt uitbetaald.) <W 2004-12-27/30, art. 146, 015; Inwerkingtreding : 01-04-2006; wijzigende bepaling opgeheven bij W 2006-12-27/32, art. 146>
```

### wage-protection-act-1965 p-108b51f52b5063f881e7e644 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
----------
(1)<W 2018-12-14/02, art. 10, 031; Inwerkingtreding : 01-01-2018>
HOOFDSTUK II. - Bescherming van het loon
```

### association-work-act-2020-12-24 p-0bd272afcd481055e8b3e118 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 60. In artikel 37bis, van het Wetboek van de inkomstenbelastingen 1992, wordt in de plaats van paragraaf 2, ingevoegd bij de wet van 1 juli 2016, vervangen bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de als volgt luidende paragraaf 2 ingevoegd :
" § 2. Alle in artikel 90, eerste lid, 1°ter, vermelde inkomsten die voor een bepaalde kalendermaand zijn geregistreerd, worden als beroepsinkomsten aangemerkt wanneer het bruto bedrag van deze inkomsten, dat voor diezelfde kalendermaand is geregistreerd, meer bedraagt dan één twaalfde van het in het tweede lid vermelde bedrag, in voorkomend geval verhoogd voor specifieke categorieën van het verenigingswerk bij toepassing van artikel 27, § 3, tweede en derde lid, van de wet van 24 december 2020 betreffende het verenigingswerk.
De in artikel 90, eerste lid, 1°bis en 1°ter, vermelde inkomsten worden, behoudens tegenbewijs, als beroepsinkomsten aangemerkt wanneer het totale bruto bedrag van die inkomsten, met inbegrip van het bruto bedrag van de inkomsten die bij toepassing van het eerste lid als beroepsinkomsten worden aangemerkt, in het kalenderjaar of in het vorige kalenderjaar meer bedraagt dan 3 830 euro.
Wat de in artikel 90, eerste lid, 1°ter, vermelde inkomsten betreft, worden de in artikel 20 van de wet van 24 december 2020 betreffende het verenigingswerk bedoelde verbrekingsvergoedingen niet in rekening gebracht om te bepalen of de in het eerste en tweede lid bedoelde grenzen worden overschreden.".
```

### association-work-act-2020-12-24 p-082d03eff04406c129fa0396 (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 61. In artikel 90 van het Wetboek van de inkomstenbelastingen 1992, worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, laatstelijk gewijzigd bij de wet 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, worden de woorden "1°ter," ingevoegd tussen de woorden "onverminderd het bepaalde in 1°bis, "en de woorden "8° en 10°, winst of baten,";
2° in het eerste lid, 1°bis, worden in de bepaling onder b), ingevoegd bij de wet van 1 juli 2016, gewijzigd bij de wet van 18 juli 2018 en gedeeltelijk vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de woorden "of een elektronisch platform dat door een overheid wordt georganiseerd" opgeheven;
3° in het eerste lid wordt in de plaats van de bepaling onder 1°ter, ingevoegd bij de wet van 18 juli 2018 en vernietigd bij arrest nr. 53/2020 van het Grondwettelijk Hof, de volgende bepaling onder 1°ter ingevoegd :
"1°ter de vergoedingen voor verenigingswerk als bedoeld in hoofdstuk 8 van de wet van 24 december 2020 betreffende het verenigingswerk, wanneer aan alle onderstaande voorwaarden is voldaan :
a) het betreft vergoedingen die de belastingplichtige, die gewoonlijk en hoofdzakelijk een beroepsactiviteit uitoefent overeenkomstig één van de in artikel 4, § § 1 en 2, van de voormelde wet vermelde voorwaarden of bij toepassing van artikel 4, § § 3 en 4, van diezelfde wet van die tewerkstellingsvoorwaarde is vrijgesteld, verkrijgt van een organisatie als bedoeld in artikel 2, 3°, van diezelfde wet voor prestaties als bedoeld in artikel 3 van diezelfde wet en die vergoedingen beantwoorden aan de in artikel 27, § 1, derde lid, van dezelfde wet vastgelegde voorwaarde inzake de minimumvergoeding;
b) voor de prestaties is een schriftelijke overeenkomst gesloten overeenkomstig artikel 6 van de voormelde wet;
c) alle prestaties evenals de voor de prestaties overeengekomen vergoeding worden elektronisch geregistreerd overeenkomstig artikel 35 van de voormelde wet;".
```

### association-work-act-2020-12-24 p-b104184fe21b7ce18a03fd18 (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 62. In hetzelfde Wetboek, wordt een artikel 97/2 ingevoegd, luidende :
"Art. 97/2. De in artikel 90, eerste lid, 1°ter, vermelde inkomsten worden naar het netto bedrag ervan in aanmerking genomen, dit is het bruto bedrag verminderd met 50 pct. forfaitaire kosten.
Het brutobedrag van de in artikel 90, eerste lid, 1°ter, vermelde inkomsten omvat elk bedrag dat ten voordele van de belastingplichtige is geregistreerd overeenkomstig artikel 35 van de wet van 24 december 2020 betreffende het verenigingswerk, [evenals] [met inbegrip van] het bedrag van de in artikel 19 van de voormelde wet vermelde verbrekingsvergoedingen.".
```

### association-work-act-2020-12-24 p-3945f685b62929a9bd8a72cf (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 71. De regelgeving in deze wet valt onder de toepassing van de de-minimissteun zoals vervat in Verordening (EU) 1407/2013 van de Europese Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de-minimissteun en de eventuele latere wijzigingen van deze verordening.
De toekenning van de regeling als bedoeld in deze wet is verbonden aan de voorwaarde dat de organisatie de verbintenis aangaat dat ze het plafond vermeld in de Verordening (EU) 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het verdrag betreffende de werking van de Europese Unie op de de-minimissteun, niet zal overschrijden.
```

### association-work-act-2020-12-24 p-e54550060ba14eee90adb94c (cited by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Art. 72.Deze wet treedt in werking op 1 januari 2021 en treedt buiten werking op 31 december 2021.
[1 In afwijking van het eerste lid, treden de artikelen 60 tot 66 in werking op 1 januari 2021 en zijn ze]1 van toepassing op de vanaf 1 januari 2021 behaalde of verkregen inkomsten.
[1 In afwijking van het eerste lid, treden de artikelen 67 en 68 in werking op 1 januari 2021.]1
In afwijking van het eerste en tweede lid :
- heeft artikel 64, 1°, uitwerking op de vanaf 1 juli 2016 betaalde of toegekende inkomsten;
- heeft artikel 64, 2°, uitwerking op de inkomsten die zijn verkregen of behaald vanaf 1 januari 2018.
----------
(1)<W 2022-01-21/03, art. 128, 003; Inwerkingtreding : 28-01-2022>
```

### association-work-act-2020-12-24 p-dfb0d78a200c88573eedf6fe (context by lk-41d3e82c-e754-44c3-b43d-2d1fee09b066)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-1433. Integraal Verslag : 17 december 2020.
```

### subcontracting-act-2024-05-15 p-380a85876ce192ad42e6f666 (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
Art. 151. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/7 ingevoegd, luidende:
"Art. 35/6/7. In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.".
```

### subcontracting-act-2024-05-15 p-54e582109b981e4c1ed91ad2 (cited by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04; excerpt; retrieve the complete passage with source.passages)

```text
[... 5426 characters before]
onds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het derde lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 3. De aannemer en de intermediaire aannemer die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doen op een onderaannemer waarvan de identificatiegegevens vóór het begin van uitvoering van die werkzaamheden zijn opgenomen in de databank bedoeld in artikel 35/15, zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze onderaannemer, en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke personen uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de onderaannemer die rechtstreeks met de aannemer of de intermediaire aannemer een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, zijn de aannemer en de intermediaire aannemer verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van hun rechtstreekse onderaannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
```

### subcontracting-act-2024-05-15 p-3d8208a517e8d0226602b717 (cited by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De aannemer en de intermediaire aannemer moeten de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
In geval de aannemer en/of de intermediaire aannemer bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het zesde lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 4. De aannemer en de intermediaire aannemer die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doen op een onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, zijn hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze rechtstreekse of onrechtstreekse onderaannemer en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke personen uitgevoerd werden sinds de datum van de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de rechtstreekse onderaannemer na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, zijn de aannemer en de intermediaire aannemer verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van hun rechtstreekse onderaannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen door te storten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, voorzien in § 3.
In geval de aannemer en/of de intermediaire aannemer bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.".
```

### subcontracting-act-2024-05-15 p-159be62291c5d2c48b943b8f (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
Art. 153. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/9 ingevoegd, luidende:
"Art. 35/6/9. § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.".
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/6/8. [1 § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van 
[... 2394 more characters]
```

### wage-protection-act-1965 p-e628128c617d74346879ad0d (cited by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04; excerpt; retrieve the complete passage with source.passages)

```text
[... 4591 characters before]
loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de aannemer of aan de intermediaire aannemer in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde onderaannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze onderaannemer.
Als de aannemer en de intermediaire aannemer bedragen hebben doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de onderaannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de aannemer en/of de intermediaire aannemer een bedrag terug ten belope van het door de onderaannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere regels vaststellen met betrekking tot deze terugbetaling.
§ 5. Voor de toepassing van de artikelen 3 tot 6, 10, 13 tot 15, 16, 18 en 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers worden de in dit artikel bedoelde hoofdelijk aansprakelijke personen gelijkgesteld met de werkgever.
§ 6. De artikelen 5.160 tot 5.165 van het Burgerlijk Wetboek zijn van toepassing op de in de vorige paragrafen bedoelde hoofdelijke aansprakelijkheid.
§ 7. Deze afdeling is niet van toepassing op de opdrachtgever die een natuurlijke persoon is en die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 152, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c302716a84d153a3d55b4b29 (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04)

```text
Art. 35/6/9. [1 § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 153, 036; Inwerkingtreding : 01-07-2025>
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-47955aa1-8f2f-41ad-8941-36955ab1ab04, lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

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

### social-security-act-1969 p-8899f3390ee9a107ba7d658a (context by lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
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
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (cited by lk-576853eb-7578-416a-82ce-6e3451c8f949, lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f; excerpt; retrieve the complete passage with source.passages)

```text
[... 475 characters before]
erstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toeganke
[... 2339 characters after]
```

### social-penal-code-2010 p-9fbbfac2e3d19a669c82167e (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
§ 1. Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in
overtreding met de wet van 8 april 1965 tot instelling van de arbeidsreglementen, de betrokken werknemers niet
in kennis heeft gesteld van de tijdelijke wijziging aan de bepalingen van het reglement betreffende de aanvang en
het einde van de gewone arbeidsdag en betreffende de rusttijden, door middel van een gedagtekend en
ondertekend bericht dat de datum van inwerkingtreding vermeldt van de wijziging van het regime waarop het
betrekking heeft, via aanplakking in de lokalen van de onderneming ten minste vierentwintig uur op voorhand en
op een zichtbare en toegankelijke plaats.
```

### social-penal-code-2010 p-bcb6faac0c1685fa6c54b2fb (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
§ 2. Met een sanctie van niveau 2 wordt bestraft, de werkgever die toepassing maakt van artikel 20bis van de
arbeidswet van 16 maart 1971, zijn aangestelde of zijn lasthebber die, in overtreding met de wet van 8 april 1965
tot instelling van de arbeidsreglementen :
1° de vervanging van de normale uurregeling door één van de andere uurregelingen opgenomen in het
arbeidsreglement, niet ter kennis heeft gebracht van de betrokken werknemers door een gedagtekend en
ondertekend bericht dat de datum van inwerkingtreding van de aangeduide uurregeling vermeldt, alsmede de
periode tijdens welke ze van toepassing is, via aanplakking in de lokalen van de onderneming ten minste zeven
dagen op voorhand op een zichtbare en toegankelijke plaats;
2° het in 1° bedoelde bericht niet heeft aangeplakt zolang de alternatieve uurregeling van toepassing blijft;
3° het in 1° bedoelde bericht niet heeft bewaard tot zes maanden na het einde van de periode gedurende welke
de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
```

### social-penal-code-2010 p-3131339ad727fd1b9b81e856 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 203.Bekendmaking van het arbeidsreglement
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, in overtreding
met de wet van 8 april 1965 tot instelling van de arbeidsreglementen :
1° het bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, niet heeft
aangeplakt op een zichtbare en toegankelijke plaats;
2° het bericht met opgave van de plaats waar de teksten waarnaar het arbeidsreglement verwijst, kunnen
worden geraadpleegd, niet heeft aangeplakt op een zichtbare en toegankelijke plaats;
[1 2°/1 geen afschrift van het arbeidsreglement aan iedere werknemer geeft;]1
3° het definitieve arbeidsreglement en de wijzigingen eraan niet heeft bijgehouden op een makkelijk toegankelijke
plaats, zodat iedere werknemer er op elk ogenblik en zonder tussenpersoon inzage van kan nemen;
4° de teksten waarnaar het arbeidsreglement verwijst, niet heeft bijgehouden op een gemakkelijk toegankelijke
plaats zodat iedere werknemer er inzage van kan nemen;
Pagina 116 van 130 Copyright Belgisch S taatsblad 10-09-2026
5° niet op iedere plaats waar hij werknemers tewerkstelt, een afschrift van het arbeidsreglement heeft
bijgehouden volgens de door de Koning bepaalde nadere regels;
6° niet binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan een afschrift
daarvan heeft overgezonden aan de door de Koning aangewezen ambtenaar.
[1 Voor de in het eerste lid, 2°/1, bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal
betrokken werknemers.]1
----------
```

### social-penal-code-2010 p-e4c41570ac6046f041091d11 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 202. Bijzondere procedures
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artik
[... 3949 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-5e8a94ca-a660-463c-b343-e5bf1b4c04e4)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### social-security-act-1969 p-36d2ffb1818387d6e6aa7cac (cited by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### social-security-act-1969 p-68efc980ccdd8f47e947b07b (cited by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.]1
----------
(1)<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>
Afdeling 3. - Toezicht.
```

### social-security-act-1969 p-839872c9a78640c0106eee38 (context by lk-66525bae-6be6-4af1-891c-6fd250d5a6a2, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 31.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 52, 041; Inwerkingtreding : 01-07-2011>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-66bdf050-9cf3-4caf-a70e-3237ad725c7f)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### various-fiscal-provisions-act-2024-05-12 p-0a88afbe7a51d152f47a0e33 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Artikel 51 treedt in werking op 1 januari 2026 en is van toepassing op de kosten voor de levering die worden gedaan of gedragen in de loop van 1 januari 2026 tot 31 december 2026 en de verdeelkostprijzen die worden gedaan of gedragen in de loop van 1 januari 2026 tot 31 december 2026.
HOOFDSTUK 5. - Belastingkrediet voor de verhoging van de tussenkomst van de werkgever in een treinabonnement
```

### various-fiscal-provisions-act-2024-05-12 p-586c458d4878a2334fd74dd4 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° treinabonnement: een vervoersbewijs op naam voor verplaatsingen met de trein dat in hoofdzaak is ontworpen voor verplaatsingen tussen de woonplaats en de plaats van tewerkstelling en geldig is voor de verplaatsingen tussen een bepaalde vertrek- en aankomstplaats. Een gecombineerd of geïntegreerd vervoerbewijs voor meerdere vervoersmiddelen waaronder de trein wordt gelijkgesteld met een treinabonnement voor het gedeelte dat op de trein betrekking heeft;
2° referentie-abonnement: een treinabonnement voor de duur van een jaar in tweede klasse;
3° tussenkomst van de werkgever: de tussenkomst in een treinabonnement die bij toepassing van artikel 38, § 1, eerste lid, 9°, a, van het Wetboek is vrijgesteld van inkomstenbelastingen, desgevallend beperkt tot de tussenkomst die zou verschuldigd zijn voor een treinabonnement voor dezelfde periode/duur en dezelfde afstand in tweede klasse;
4° referentietussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een referentie-abonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst of een arbeidsreglement op 31 december 2023, en anderzijds, de prijs van een referentie-abonnement op diezelfde datum; dit percentage wordt afgerond op de hogere of lagere tweede decimaal naargelang het cijfer van de derde decimaal al dan niet 5 bereikt;
5° verhoogde tussenkomst van de werkgever: het percentage dat de verhouding weergeeft tussen, enerzijds, de tussenkomst van de werkgever in een treinabonnement zoals opgelegd door een collectieve of individuele arbeidsovereenkomst op de datum van de betaling of toekenning van de tussenkomst van de werkgever en, anderzijds, de prijs van het referentie-abonnement voor dezelfde afstand op diezelfde datum; dit percentage wordt afgerond op de hogere of lagere tweede decimaal naargelang het cijfer van de derde decimaal al dan niet 5 bereikt;
6° verhogingspercentage: het percentage gelijk aan het verschil tussen de referentietussenkomst van de werkgever, met een minimum van 59,57 pct., en de verhoogde tussenkomst van de werkgever; dit percentage wordt desgevallend beperkt tot 7,5 p.c.t.;
7° Wetboek: het Wetboek van de inkomstenbelastingen 1992.
```

### various-fiscal-provisions-act-2024-05-12 p-e30bd877c4550155cdeee4b9 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 57. § 1. Aan de belastingplichtigen die onderworpen zijn aan de personenbelasting, de vennootschapsbelasting, de rechtspersonenbelasting of de belasting van niet-inwoners en een werkgever zijn als bedoeld in het tweede lid, wordt onder de in het derde en vierde lid vermelde voorwaarden een belastingkrediet verleend voor de verhoging van de tussenkomst van de werkgever in een treinabonnement.
Het in het eerste lid bedoelde belastingkrediet wordt verleend aan:
1° de werkgevers die onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
3° de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
Het belastingkrediet wordt enkel verleend wanneer de verhoogde tussenkomst van de werkgever minstens 79,3 pct. bedraagt.
Het belastingkrediet wordt:
1° verleend voor zover de tussenkomst van de werkgever niet door derden wordt vergoed;
2° niet verleend voor de tussenkomst van de werkgever in een treinabonnement waarvoor de derde betalersregeling als bedoeld in artikel 40 van het openbaredienstcontract gesloten tussen de Staat en de NMBS van toepassing is;
3° niet verleend voor de tussenkomst van de werkgever die wordt betaald of toegekend aan een werknemer die van dezelfde werkgever een mobiliteitsbudget ontvangt met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget;
4° niet verleend voor de tussenkomst van de werkgever die ten laste is van een buitenlandse inrichting van de belastingplichtige;
5° wat de aan de belasting van niet-inwoners onderworpen belastingplichtigen betreft, enkel verleend voor de tussenkomst van de werkgever die, de toepassing van paragraaf 4 buiten beschouwing gelaten, drukt op de in België behaalde of verkregen inkomsten die aan één van de in het eerste lid vermelde belastingen zijn onderworpen;
6° enkel verleend wanneer de tussenkomst van de werkgever is vastgelegd in een collectieve arbeidsovereenkomst, arbeidsreglement of individuele arbeidsovereenkomst en geldt zonder beperking in de tijd.
§ 2. Het bedrag van het belastingkrediet voor de verhoging van de tussenkomst van de werkgever in een treinabonnement is gelijk aan het product van:
- het bedrag van de tussenkomst van de werkgever die in het betrokken belastbare tijdperk is betaald of toegekend, gedeeld door de verhoogde tussenkomst van de werkgever, en
- het verhogingspercentage.
§ 3. Het belastingkrediet wordt verleend voor elk belastbaar tijdperk dat verbonden is met de aanslagjaren 2024, 2025, 2026, 2027 of 2028 voor de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027.
§ 4. In afwijking van de artikelen 49, 183 en 235, van het Wetboek, is de tussenkomst van de werkgever in een treinabonnement ten belope van het bedrag van het belastingkrediet dat voor die tussenkomst wordt verleend, niet als beroepskost aftrekbaar.
```

### various-fiscal-provisions-act-2024-05-12 p-98820bdd8b2f43f17f993f05 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 58. § 1. Het in dit hoofdstuk bedoelde belastingkrediet wordt volledig met de personenbelasting, vennootschapsbelasting, rechtspersonenbelasting of belasting van niet-inwoners verrekend.
Het belastingkrediet wordt tevens verrekend met de in titel VIII van het Wetboek bedoelde aanvullende belastingen op de personenbelasting.
Het gedeelte van het belastingkrediet dat niet kan worden verrekend, wordt terugbetaald indien het tenminste 2,50 euro bedraagt.
§ 2. Het in dit hoofdstuk bedoelde belastingkrediet wordt:
1° voor de toepassing van artikel 158 van het Wetboek aangemerkt als een belastingkrediet dat betrekking heeft op de in dat artikel vermelde inkomsten;
2° voor de toepassing van artikel 245, eerste lid, van het Wetboek gelijkgesteld met het in artikel 289ter van het Wetboek bedoelde belastingkrediet;
3° voor de toepassing van artikel 413/1, § 1, tweede lid, eerste en derde streepje, van het Wetboek gelijkgesteld met het in artikel 289ter van het Wetboek bedoelde belastingkrediet;
4° voor de toepassing van artikel 413/1, § 1, tweede lid, tweede en vierde streepje, van het Wetboek gelijkgesteld met de in de artikelen 289quater tot 295 van het Wetboek bedoelde voorafbetalingen, voorheffingen en andere elementen.
```

### various-fiscal-provisions-act-2024-05-12 p-c7e40971f899372709f2ae74 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 59. De bepalingen van de artikelen 56 tot 58 worden voor de toepassing van artikel 344, § 1, van het Wetboek gelijkgesteld met een bepaling van hetzelfde Wetboek.
```

### various-fiscal-provisions-act-2024-05-12 p-2492181937206913f2ab9310 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 60. De Koning kan:
- de nadere regels vastleggen voor het leveren van het bewijs dat aan de voorwaarden voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet is voldaan;
- nadere regels vastleggen voor de toepassing van het in dit hoofdstuk bedoelde belastingkrediet op de tussenkomst in een gecombineerd of geïntegreerd vervoerbewijs.
```

### various-fiscal-provisions-act-2024-05-12 p-19c777947922027fe031bf38 (cited by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 61. Dit hoofdstuk is van toepassing op de tussenkomsten van de werkgever die worden betaald of toegekend in de periode van 1 januari 2024 tot en met 31 december 2027.
TITEL 3. - WIJZIGINGEN VAN DE PROGRAMMAWET VAN 27 DECEMBER 2004
```

### various-fiscal-provisions-act-2024-05-12 p-5c7638e7d7931eecfa89dc02 (context by lk-82254ddd-d871-43b6-9091-b0ea3756481f)

```text
Art. 62. In artikel 429, § 5, van de programmawet van 27 december 2004, laatstelijk gewijzigd bij de wet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in punt 2) worden de woorden "en dit op schriftelijke aanvraag ingediend bij de diensten aangeduid door de administrateur-generaal van de douane en accijnzen." vervangen door de woorden "en dit op elektronische wijze ingediend via de online applicatie PDIE van de FOD Financiën via dewelke de aanvragers online een aanvraag indienen voor de terugbetaling van accijnzen zoals omschreven in punt 1).";
2° punt 6), opgeheven bij de programmawet van 19 december 2014, wordt hersteld als volgt:
"6) a) De in het kader van punt 2) ingezamelde persoonsgegevens worden verwerkt in het kader van de artikelen 4 en 209/2 van de algemene wet van 18 juli 1977 inzake douane en accijnzen.
b) De verwerkingsverantwoordelijke voor de in het kader van punt 2) verzamelde en verwerkte persoonsgegevens is de Federale Overheidsdienst Financiën.
c) De personen die toegang hebben tot deze gegevens zijn de personeelsleden van de Algemene Administratie van de Douane en Accijnzen.
d) De volgende categorieën van persoonsgegevens worden verwerkt:
1° naam, adres, e-mailadres en telefoonnummer;
2° KBO-nummer of rijksregisternummer voor de in België gevestigde personen;
3° BIS-nummer en btw-nummer voor de niet in België gevestigde personen;
4° indien van toepassing adres van de zetel;
5° vergunningsnummer van de vergunning energieproducten en elektriciteit;
6° het bedrag van de terugbetaling;
7° het bankrekeningnummer waarop de terugbetaling moet uitgevoerd worden en de naam en het adres van de begunstigde.
e) De bewaartermijn van de in het kader van punt 2) ingezamelde persoonsgegevens bedraagt tien jaar na indiening van de terugbetalingsaanvraag bedoeld in punt 2)."
```

### social-security-act-1969 p-be8ae4754fdba27d0e122e9f (context by lk-8fe7085e-fc02-442e-a434-30c69ddb54ab)

```text
Art. 30quater. <W 1990-12-29/30, art. 14, 006; Inwerkingtreding : onbepaald > § 1. Onverminderd de verplichtingen die door deze wet worden opgelegd aan elke werkgever, is de persoon die, met het oog op het ontsnappen aan de sociale zekerheidswetgeving voor werknemers, in de hoedanigheid van werkend vennoot van een coöperatieve vennootschap ten onrechte is toegetreden tot het sociaal statuut der zelfstandigen ingericht door het koninklijk besluit nr. 38 van 27 juli 1967, hoofdelijk aansprakelijk voor de betaling van het werknemersaandeel in de sociale-zekerheidsbijdragen, verhoogd met de bijdrageopslagen en de intresten die betrekking hebben op de door hem uitgeoefende activiteiten vanaf de toetreding tot het voormeld sociaal statuut voor zelfstandigen.
§ 2. De Koning kan bepaalde categorieën van personen uitsluiten uit het toepassingsgebied van § 1.
§ 3. De Koning bepaalt de datum van inwerkingtreding van deze bepaling.
```

### social-security-act-1969 p-a941928d88c9945597e0278a (cited by lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 30quinquies TOEKOMSTIG RECHT.
[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### social-security-act-1969 p-e04a28d4744696db1918b25f (cited by lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-3709920ea9fab16f4df46f88 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 76. In artikel 162 van hetzelfde Wetboek, vervangen bij de wet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de bepalingen onder 1° en 3° opgeheven;
2° een lid wordt tussen het eerste lid en het tweede lid ingevoegd, luidende:
"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of lasthebber die:
1° het loon van de werknemer niet heeft uitbetaald of het niet geheel of gedeeltelijk heeft uitbetaald op de datum dat het loon invorderbaar is;
2° de vrijheid van de werknemer om naar goeddunken over zijn loon te beschikken, op enigerlei wijze heeft beperkt;
3° het verschuldigd vakantiegeld niet geheel of gedeeltelijk heeft uitbetaald of het niet heeft uitbetaald binnen de termijn en volgens de reglementaire voorschriften opgelegd bij de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.";
3° het vroegere tweede lid, dat het derde lid wordt, wordt vervangen als volgt:
"De sanctie is van niveau 4 wanneer enerzijds het in de betrokken sector toepasselijk minimumloon niet wordt uitbetaald aan de werknemer - of in geval van deeltijdse arbeid het gedeelte van het minimumloon dat in verhouding is verschuldigd - of niet wordt uitbetaald op de datum dat het loon invorderbaar is, en er, anderzijds, samenloop is met twee of meerdere inbreuken bedoeld bij de artikelen 138, 140 tot 142, 156, 157, 163, tweede lid, 165 tot 167, 169, 181, 181/1, 182, 184/1, 184/1/1, 184/1/2, 188/2, 188/2/1, 188/2/3, 226 of 233, § 1, 1°.".
```

### subcontracting-act-2024-05-15 p-8383256fe7bcaaf3ae981428 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 77. In artikel 163 van hetzelfde Wetboek, gewijzigd bij de wet van 13 april 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, 1°, worden de woorden "met de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen," en de woorden ", of met de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers" opgeheven;
2° in het eerste lid wordt de bepaling onder 2° opgeheven;
3° en lid wordt tussen het eerste lid en het tweede lid ingevoegd, luidende:
"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers:
a) inhoudingen heeft verricht op het loon van de werknemer, met uitzondering van de wettelijk toegestane inhoudingen;
b) wettelijk toegestane inhoudingen heeft verricht op het loon van de werknemer zonder de beperkingen terzake te respecteren;
c) inhoudingen heeft verricht op het loon van de werknemer ter uitvoering van een overdracht van loon vastgelegd bij een onderhandse akte in de zin van artikelen 28 en volgende van de voornoemde wet van 12 april 1965, wanneer de werknemer zich heeft verzet tegen de overdracht van loon en hij zijn werkgever in kennis heeft gesteld van zijn verzet tegen de procedure inzake overdracht van loon;
d) de geheel of gedeeltelijk met fooien of bedieningsgeld betaalde werknemer, onder welke benaming ook en voor welk doel ook, stortingen heeft opgelegd op te zijnen behoeve overhandigde fooien of bedieningsgeld of andere dan in c) bedoelde inhoudingen heeft verricht.";
4° het vroegere tweede lid, dat het derde lid wordt, wordt vervangen als volgt:
"Voor de in dit artikel bedoelde inbreuken wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.".
```

### subcontracting-act-2024-05-15 p-b4a69e132765653031ca59fe (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 78. In artikel 164, eerste lid, van hetzelfde Wetboek, gewijzigd bij de wet van 13 april 2019, worden de volgende wijzigingen aangebracht:
1° de woorden "van niveau 2" worden vervangen door de woorden "van niveau 3";
2° de bepaling onder 1° wordt aangevuld met de bepaling onder d), luidende:
"d) geen loonafrekening heeft overhandigd aan de werknemer bij elke definitieve betaling van het loon;";
3° de bepaling onder 1° wordt aangevuld met de bepaling onder e), luidende:
"e) de werknemer niet heeft ingelicht, hetzij in papieren vorm, hetzij in elektronische vorm, over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten;".
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-395fbfc139c38c2a6c2e9791 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-ac77a407bfbb15bc1b8b2e39 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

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

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-7cee2da824e3d15a3b196ba7 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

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

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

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

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-8b17d2484ae1045d3b5bdad1 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-76e0edef65b72959877512c9 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-218d4803b037c7e835eeeef3 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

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

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### social-penal-code-2010 p-33834809459aa3876bca6877 (context by lk-9fd1fa4c-15a4-4b6f-a0a6-49d14ade7b63)

```text
Art. 104. Burgerrechtelijke aansprakelijkheid voor de betaling van de strafrechtelijk geldboete
De werkgever is burgerrechtelijk aansprakelijk voor de betaling van de strafrechtelijke geldboeten waartoe zijn
aangestelden of lasthebbers zijn veroordeeld.
```

### subcontracting-act-2024-05-15 p-b14b4439d4fb1ef995074b12 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 181. Dit hoofdstuk is van toepassing op:
1° de werknemers die activiteiten uitvoeren voor de in 2° bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, met inbegrip van de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1°bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en zelfstandigen bedoeld in artikel 139 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2° de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer verhuisactiviteiten verrichten;
3° de aannemers en onderaannemers;
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar verhuisactiviteiten worden uitgevoerd die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden verricht.
Onderafdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### subcontracting-act-2024-05-15 p-c62810d2148c117c84e50dc6 (cited by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 182. § 1. Voor elke arbeidsplaats waar verhuisactiviteiten worden verricht, wordt de aanwezigheid van elke natuurlijke persoon, geregistreerd:
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, of;
2° door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2°, bedoelde registratie ten minste moet beantwoorden.
§ 2. Het registratiesysteem bedoeld in § 1, 1°, omvat:
1° een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank.
Onderafdeling 4. - Registratiegegevens en verwerking ervan
```

### subcontracting-act-2024-05-15 p-3219cbcb43cc7387bae6d9e9 (context by lk-a99add41-c04a-4106-b282-ef247833f08b)

```text
Art. 183. § 1. Het registratiesysteem bedoeld in artikel 182, § 1, eerste lid, 1°, en de registratiewijze, bedoeld in artikel 182, § 1, eerste lid, 2°, geven de volgende gegevens weer:
1° het identificatienummer van de natuurlijke persoon bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats waar de verhuisactiviteiten worden verricht;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de arbeidsplaats waar verhuisactiviteiten worden verricht;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6° het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats.
§ 2. De gegevens bedoeld in § 1 zijn sociale gegevens van persoonlijke aard bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
§ 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem, bedoeld in artikel 182 moet beantwoorden met name:
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van dit hoofdstuk.
```

### social-security-act-1969 p-810194da1ba63880aac46468 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Art. 13. De Rijksdienst voor maatschappelijke zekerheid mag een mechanografische dienst oprichten en die ter beschikking stellen van de instellingen bedoeld bij artikel 19. Hij kan zich eveneens verenigen met genoemde instellingen met het oog op de oprichting ervan. De werkingskosten van deze dienst worden onder die verschillende instellingen verdeeld.
Deze Rijksdienst kan eveneens de uitvoering van mechanografische werkzaamheden aan een private instelling toevertrouwen, op voorwaarde dat hij bij deze instelling over een permanent vertegenwoordiger beschikt, die met het regelmatig toezicht op deze voor zijn rekening uitgevoerde werkzaamheden wordt belast. Het Beheerscomité van de Rijksdienst duidt die permanente vertegenwoordiger aan onder de leidende ambtenaren van die dienst en met de goedkeuring van de Minister die de sociale voorzorg in zijn bevoegdheid heeft. (...) <W 1996-04-29/32, art. 133, 011; Inwerkingtreding : 01-01-1999>
HOOFDSTUK III. - BIJDRAGEN VOOR SOCIALE ZEKERHEID.
Afdeling 1. - Berekening van de bijdragen.
```

### social-security-act-1969 p-8376d1754d4c32ad1275def3 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Art. 14.§ 1. De bijdragen voor sociale zekerheid worden berekend op grond van het loon van de werknemer.
§ 2. Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij in Ministerraad overlegd besluit, verruimen of beperken.
§ 3. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het bedrag bepaald in artikel 38, § 3novies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.) <W 2008-07-24/35, art. 166, 037; Inwerkingtreding : 01-01-2008>
[2 § 3bis. Het flexiloon als bedoeld in [3 artikel 3, 2°]3, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]2
[4 § 3ter. De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 § 3quater. Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 § 4. Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover zij beschikt.]1
----------
(1)<W 2009-12-23/04, art. 64, 039; Inwerkingtreding : 01-01-2010>
(2)<W 2015-11-16/05, art. 14, 059; Inwerkingtreding : 01-12-2015>
(3)<W 2015-12-26/03, art. 94, 060; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 19, 069; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 19, 073; Inwerkingtreding : 01-03-2019>
```

### social-security-act-1969 p-f9f25d3289a96e8c88a923d4 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Art. 15. (De bijdragen worden berekend naargelang van het onderscheid bepaald bij artikel 17 op het geheel of een gedeelte van het loon. In het laatste geval zijn de grenzen tot waar het loon wordt in aanmerking genomen vastgesteld op (16 375 F, 27 075 F en 34 500 F) per maand. Deze bedragen evenals de grenzen die voortvloeien uit de toepassing van de in artikel 17 bedoelde herwaarderingscoëfficiënten kunnen, naargelang van de economische noodwendigheden en na advies van de Nationale Arbeidsraad, door de Koning bij een in Ministerraad overlegd besluit worden gewijzigd.) <W 24-12-1974, art. 1> <W 08-08-1980, art. 124, § 1>
De Koning kan andere grenzen bepalen, wanneer het loon slaat op een arbeidsperiode die niet met de maand samenvalt, zonder dat echter de verschuldigde bijdragen op een bedrag mogen slaan dat per kalenderjaar de som overschrijdt van de maandloongrenzen van dit jaar.
```

### social-security-principles-act-1981 p-b2cfedfe4385b85aac5c462e (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351; excerpt; retrieve the complete passage with source.passages)

```text
[19 Op voorstel van het paritair comité voor het bouwbedrijf kan de Koning, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de berekeningswijze van de bijdrage bepaald in het zesde lid van toepassing verklaren op de werkgevers die ressorteren onder het voornoemde paritair comité.]19
De bijdrage is verschuldigd samen met en binnen dezelfde termijnen als de bijdragen voor sociale zekerheid die, op grond van voormelde wet van 27 juni 1969, betrekking hebben op het kwartaal waarbinnen het bedrag werd medegedeeld.
Wijzigingen aan de aangiften mogen geen vermindering van het verschuldigde bedrag met zich meebrengen. [19 De Rijksdienst voor Sociale Zekerheid (RSZ) is belast met de overdracht van de opbrengst ervan aan de Rijksdienst voor jaarlijkse vakantie.]19] <W 2004-07-09/30, art. 286, 061; Inwerkingtreding : 01-01-2005>
[19 De Minister van Werk kan eventueel, na advies van de adviescommissie bedoeld in artikel 18, § 1, van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag, over een erkenning als onderneming in moeilijkheden beslissen om, in het kader van een erkenning bedoeld in artikel 14 van ditzelfde besluit van 3 mei 2007, [33 de kwartaalbijdrage beoogd in het vijfde lid of de jaarlijkse bijdrage beoogd in het achtste lid, te halveren in het jaar van de erkenning waarin het kwartaal van de verschuldigde bijdrage zich situeert en eventueel in het er op volgende jaar]33. De algemene directie Collectieve Arbeidsbetrekkingen deelt de beslissingen onmiddellijk mee aan de Rijksdienst voor Sociale Zekerheid en om de drie maanden aan de Nationale Arbeidsraad.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad aangenomen op voorstel of na advies van het bevoegde paritair comité, een tijdelijke vrijstelling [33 van de kwartaalbijdrage, beoogd in het vijfde lid, of van de jaarlijkse bijdrage, beoogd in het achtste lid, voorzien voor]33 één of meerdere sectoren die zich in een economische risicosituatie bevinden. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening, wat dient verstaan te worden onder "economische risicosituatie", de procedure voor de toekenning van de vrijstelling tijdelijke afwijking en de controle erop.
De algemene directie Collectieve Arbeidsbetrekkingen deelt de beslissingen onmiddellijk mee aan de Rijksdienst voor Sociale Zekerheid en om de drie maanden aan de Nationale Arbeidsraad.
De Koning kan in geval van uitzonderlijke economische omstandigheden, bij een besluit vastgesteld na overleg in de Ministerraad aangenomen op voorstel of na advies van de Nationale Arbeidsraad, in een tijdelijke afwijking voorzien die algemeen geldt.
[33 ...]33 ]19
[§ 3septies.
[39 Een solidariteitsbijdrage wordt vastgesteld ten laste van de toegetreden werknemer in de zin van artikel 2, 19°, van de wet van 22 mei 2001 betreffende de werknemersparticipatie in het kapitaal van de vennootschappen en tot instelling van een winstpremie voor de werknemers. Zij is verschuldigd op de uitkering in speciën van de identieke winstpremie in de zin van artikel 2, 7/2°, en op de uitkering in speciën van de gecategoriseerde winstpremie in de zin van artikel 2, 7/3°, van dezelfde wet.]39
De bijdragevoet wordt vastgesteld op 13,07 % van het uitgekeerde bedrag.
Deze bijdrage wordt door de werkgever of de vennootschap in de zin van artikel 2, 1°, van dezelfde wet betaald, binnen dezelfde termijnen en onder dezelfde voorwaarden als de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt gestort aan de R.S.Z.-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van de algemene regeling van de sociale zekerheid voor werknemers, met name wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de bevoegde rechter ingeval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale Zekerheid, zijn van toepassing.] <W 2004-12-27/30, art. 3, 063; Inwerkingtreding : 01-01-2005>
(§ 3octies.
Om aanspraak te kunnen maken op het voordeel van de totale of gedeeltelijke vrijstelling van sociale zekerheidsbijdragen bedoeld in §§ 3 en 3bis, van de totale of gedeeltelijke vrijstelling van storting van ingehouden bijdragen, van een vermindering van sociale zekerheidsbijdragen, bedoeld in §§ 2, 3 en 3bis, alsook van een stelsel van forfaitaire bijdragen bepaald door of krachtens deze wet, mag de werkgever zich niet in één van volgende situaties bevinden :
1. de aangifte van sociale zekerheid werd vastgesteld of rechtgezet in toepassing van artikel 22 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders of gelijkaardige bepalingen toepasbaar door de Rijksdienst voor Sociale Zekerheid van de provinciale en plaatselijke overheidsdiensten;
2. de onmiddellijke aangifte van tewerkstelling gebeurde voor één of meer werknemers niet conform de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels;
3. één of meerdere werknemers tewerkstellen die geen onderdanen zijn van de Europese Economische Ruimte, die geen titularis zijn van een geldige verblijfsvergunning of van een arbeidsvergunning, in overtreding met de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers;
4. één of meer werknemers t
[... 312 more characters]
```

### social-security-principles-act-1981 p-bd5f5165c1b500f2e87a06f7 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351; excerpt; retrieve the complete passage with source.passages)

```text
[... 1989 characters before]
esters die volgen.
De Koning kan in dit besluit ook bepalen dat het verlies van het voordeel bedoeld in het eerste lid zal worden toegepast voor het trimester tijdens welk één van de situaties bedoeld in het eerste lid zich voordeed, alsook voor de 8 trimesters die volgen wanneer één van deze situaties wordt vastgesteld bij dezelfde werkgever in de 24 maanden die volgen op de eerste situatie die aanleiding gaf tot toepassing van het verlies van het voordeel bedoeld in het eerste lid.
Bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, kan de Koning bepalen dat de werkgever, om aanspraak te maken op het voordeel bedoeld in het eerste lid, zich niet mag bevinden in de situatie dat hij, zonder verantwoording, zijn verplichtingen niet nakomt inzake de betaling van sociale zekerheidsbijdragen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van de Nationale Arbeidsraad, nadere regels tot uitvoering van dit artikel bepalen.
De bepalingen van deze paragraaf zijn niet van toepassing op de werkbonus geregeld bij de wet van 20 december 1999 tot toekenning van een werkbonus onder de vorm van een vermindering van de persoonlijke bijdragen van sociale zekerheid aan werknemers met lage lonen en aan sommige werknemers die het slachtoffer waren van een herstructurering noch op de vermindering bepaald bij artikel 35 van deze wet.) <W 2005-07-11/30, art. 19, 064; Inwerkingtreding : 01-07-2005>
(§ 3novies.
[18 De werkgever is een bijzondere bijdrage van 33 % verschuldigd op het bedrag van de niet-recurrente resultaatsgebonden voordelen die worden toegekend met toepassing van hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en van Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I), en dit ten belope van een plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft.
Een solidariteitsbijdrage van 13,07 % is eveneens verschuldigd door de werknemer op het in het eerste lid bedoelde bedrag, en dit ten belope van hetzelfde plafond van [25 3.169 euro]25 per kalenderjaar, per werknemer bij elke werkgever die hem in dienst heeft.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, genomen op unaniem en eensluidend advies van de Nationale Arbeidsraad, het in de vorige leden bedoelde bedrag van [25 3.169 euro]25 aanpassen.
Het bedrag van [25 3.169 euro]25 is gekoppeld aan de gezondheidsindex van de maand november 2012. Vanaf 1 januari 2013 wordt dit bedrag jaarlijks op 1 januari aangepast volgens de volgende formule : het basisbedrag wordt vermenigvuldigd met de gezondheidsindex van de maand november van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn, en gedeeld door de gezondheidsindex van de maand november 2012. Het aldus berekende bedrag wordt op de hogere euro afgerond.
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]18
(§ 3decies.
[1 De werkgever is een solidariteitsbijdrage van 33 % verschuldigd op alle sommen die hij in plaats van zijn werknemer betaalt of aan zijn werknemer terugbetaalt, als betaling van een verkeersboete, een minnelijke schikking of een onmiddellijke inning met betrekking tot een verkeersboete, opgelopen door de werknemer tijdens de uitoefening van zijn arbeidsovereenkomst.]1
```

### social-security-principles-act-1981 p-b4a20e703a42984a6a269f31 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Onder de verkeersboete, bedoeld in het eerste lid, wordt verstaan :
1° verkeersboetes voortvloeiend uit een zware verkeersovertreding (overtredingen van de derde en vierde graad) en verkeersboetes van minimaal 150 euro voortvloeiend uit een snelheidsovertreding;
2° verkeersboetes voortvloeiend uit een lichte verkeersovertreding (overtredingen van de eerste en tweede graad) en verkeersboetes van minder dan 150 euro voortvloeiend uit een snelheidsovertreding. Een bedrag van 150 euro op jaarbasis wordt in dit geval vrijgesteld van de solidariteitsbijdrage.
Op verkeersboetes voortvloeiend uit de toestand van het rijdend materiaal en de conformiteit van de lading is de solidariteitsbijdrage niet verschuldigd.
De bijdrage wordt door de werkgever betaald aan de instelling belast met de inning van de sociale zekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdrage wordt overgemaakt aan de RSZ-globaal beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering, zijn van toepassing.) <W 2008-12-22/33, art. 219, 081; Inwerkingtreding : 01-01-2009>
[15 § 3undecies.
Een specifieke werkgeversbijdrage van 0,02 pct. is verschuldigd door de werkgevers die onder de toepassing vallen van de arbeidsongevallenwet van 10 april 1971. De opbrengst van deze bijdrage wordt overgemaakt aan de RSZ-globaal beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De Rijksdienst voor sociale zekerheid is belast met de berekening, de inning en de invordering van deze bijdrage.
Deze bijdrage is gelijkgesteld aan een socialezekerheidsbijdrage, inzonderheid wat betreft de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafsancties, het toezicht, de aanwijzing van de bevoegde rechter in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling belast met de inning en de invordering van de bijdragen]15
[19 § 3duodecies.
[35 A. Voor iedere betrokken werknemer is de inrichter bedoeld in artikel 3, § 1, 5°, van de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake sociale zekerheid in het vierde kwartaal van elk bijdragejaar een bijzondere bijdrage verschuldigd onder de volgende voorwaarden en binnen de volgende grenzen.
Een bijzondere bijdrage is verschuldigd voor een bepaalde werknemer wanneer, voor deze werknemer, het verschil tussen de als volgt vastgestelde bedragen X en Y positief is.
X stemt overeen met de som van de volgende bedragen :
1° de bedragen toegewezen aan de rekening(en) betreffende de opbouw van een aanvullend rust- of overlevingspensioen van de werknemer tijdens het jaar dat voorafgaat aan het bijdragejaar, desgevallend verhoogd tot de bedragen gewaarborgd bij toepassing van artikel 24 van de voornoemde wet van 28 april 2003, op de tijdstippen bepaald bij dit artikel 24.
Met aanvullend rust- of overlevingspensioen wordt enkel bedoeld datgene waarvan de uitvoering toevertrouwd is aan een pensioeninstelling met uitzondering van datgene dat door provisies op de passiefzijde van de balans van de onderneming of door een bedrijfsleidersverzekering gefinancierd wordt.
Bij gebrek aan een rekening betreffende de opbouw van een aanvullend rust- of overlevingspensioen voor bedoelde werknemer wordt het bedrag van de verandering van de verworven reserves betreffende het aanvullend rust- of overlevingspensioen in aanmerking genomen. Het bedrag van deze verandering stemt overeen met het verschil, wanneer dit positief is, tussen de verworven reserves berekend op 1 januari van het bijdragejaar en de verworven reserves berekend op 1 januari van het jaar dat voorafgaat aan het bijdragejaar, behalve indien het pensioenreglement of de pensioenovereenkomst in een andere datum voorzien voor de herberekening van de prestaties, in welk geval de hiervoor vermelde verworven reserves berekend worden respectievelijk op de meest dichtbijzijnde herberekeningsdatum tijdens het jaar dat voorafgaat aan het bijdragejaar en tijdens het jaar dat voorafgaat aan dit jaar.
Als de verworven reserves niet kunnen worden berekend op de bij het vorige lid bepaalde tijdstippen omwille van een gebeurtenis die in de loop van de opbouw van het aanvullend rust- of overlevingspensioen van de werknemer plaatsvond, dan moeten ze als volgt berekend worden :
a) de verworven reserves die normaal berekend moeten worden op 1 januari van het jaar dat voorafgaat aan het bijdragejaar, moeten berekend worden op het eerste tijdstip waarop ze kunnen worden berekend, dat volgt op 1 januari van het jaar dat voorafgaat aan het bijdragejaar (n-1) of dat volgt op de datum van herberekening van het jaar dat voorafgaat aan het jaar n-1, indien de datum van herberekening niet 1 januari is;
```

### social-security-principles-act-1981 p-72683a7678a26b353292b6ef (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
De Koning past, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid bedoelde bedrag van 4000 euro aan overeenkomstig het door Hem bepaalde indexmechanisme.
Een voorlopige geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 59 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
Een definitieve geconsolideerde loonmatigingsbijdrage is verschuldigd vanaf de eerste dag van het kwartaal volgend op het kwartaal waarin het in artikel 60 van de programmawet van 30 mei 2026 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals bepaald door de Koning bij besluit vastgesteld na overleg in de Ministerraad.
B. De geconsolideerde bijzondere loonmatigingsbijdrage wordt door de Rijksdienst voor Sociale Zekerheid op trimestriële basis geïnd.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de berekening, aangifte en inning van de bijzondere geconsolideerde loonmatigingsbijdrage bepalen.
C. De bepalingen van het algemene stelstel van de sociale zekerheid voor werknemers, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de termijnen inzake de betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst, zijn op dit hoofdstuk van toepassing.
D. De opbrengst van de geconsolideerde bijzondere loonmatigingsbijdrage wordt door de voormelde Rijksdienst overgemaakt aan het RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders. ]62
[48 § 3unvicies. De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de coronapremie bedoeld in artikel 19quinquies, § 4, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, toegekend vanaf 1 augustus 2021.
[55 De werkgever is een bijzondere bijdrage van 16,5 % verschuldigd op het bedrag van de koopkrachtpremie bedoeld in artikel 19quinquies, § 5, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]55
De bijdragen worden door de werkgever betaald aan de instelling belast met de inning van de socialezekerheidsbijdragen, binnen dezelfde termijnen en onder dezelfde voorwaarden als de socialezekerheidsbijdragen voor de werknemers.
De opbrengst van de bijdragen wordt overgemaakt aan de RSZ-Globaal Beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het algemene stelsel van de sociale zekerheid van werknemers, inzonderheid wat betreft de aangiften met verant-woording van de bijdragen, de termijnen inzake betaling, de toepassing van de burgerlijke sancties en van de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de Rijksdienst voor sociale zekerheid, zijn van toepassing.]48
(§ 4. De Koning kan bij een in Ministerraad overlegd besluit dat ten vroegste uitwerking heeft met ingang van 1 april 1984, de bijdragen en de bijdragevoeten bedoeld in artikel 2 van de besluitwet van 10 januari 1945 betreffende de maatschappelijke zekerheid van de mijnwerkers en ermee gelijkgestelden, en het artikel 3 van de besluitwet van 7 februari 1945 betreffende de maatschappelijke zekerheid der zeelieden ter koopvaardij, wijzigen.) <KBN287 1984-03-31/39, art. 4, 002>
(NOTA: bij arrest nr.152/2019 van 24-10-2019 (B.St. 14-11-2019, p.105647), heeft het Grondwettelijk Hof artikel 38, § 3septdecies, tweede en derde lid, zoals aangevuld bij artikel 66 van de programmawet van 25 december 2017, in zoverre de vrijstellingen van de bijdrage die erin worden beoogd, niet van toepassing zijn op de werknemers die in een mechanisme van volledige vrijstelling van prestaties zijn gestapt met toepassing van een individuele of collectieve arbeidsovereenkomst die tussen 28 september 2017 en 29 december 2017 is gesloten.
----------
(1)<W 2009-06-17/01, art. 55, 084; Inwerkingtreding : 01-01-2009>
(10)<W 2013-12-26/08, art. 95, 101; Inwerkingtreding : 01-01-2014>
(11)<W 2013-12-26/08, art. 105, 101; Inwerkingtreding : 01-01-2014>
(12)<W 2009-12-30/01, art. 89, 086; Inwerkingtreding : 10-01-2010>
(13)<W 2014-04-24/44, art. 2, 104; Inwerkingtreding : 01-01-2014>
```

### social-security-principles-act-1981 p-55fc8a3e786fbe58d706d3a7 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
(14)<W 2014-05-15/35, art. 73, 105; Inwerkingtreding : 01-01-2014>
(15)<W 2009-12-23/04, art. 105, 087; Inwerkingtreding : 01-01-2010>
(16)<W 2011-04-14/06, art. 93, 091; Inwerkingtreding : 06-05-2011>
(17)<W 2011-12-28/01, art. 78, 092; Inwerkingtreding : 01-01-2012>
(18)<W 2012-03-29/08, art. 53, 094; Inwerkingtreding : 01-01-2012; Opheffing : 31-12-2012>
(19)<W 2012-06-22/02, art. 24, 095; Inwerkingtreding : 01-01-2012; Opheffing : 01-01-2016>
(20)<W 2012-06-22/02, art. 26, 095; Inwerkingtreding : 01-01-2016; zie ook art 27, L2>
(21)<W 2012-12-27/06, art. 64, 096; Inwerkingtreding : 01-01-2012>
(22)<W 2014-04-25/77, art. 53, 106; Inwerkingtreding : 01-01-2015>
(23)<W 2014-04-25/77, art. 54, 106; Inwerkingtreding : 01-01-2015>
(24)<W 2014-04-25/77, art. 57, 106; Inwerkingtreding : 01-01-2015>
(25)<KB 2015-05-26/08, art. 1, 108; Inwerkingtreding : 01-01-2016>
(26)<KB 2015-06-07/03, art. 1, 109; Inwerkingtreding : 01-04-2015>
(27)<W 2015-07-20/13, art. 13, 112; Inwerkingtreding : 01-09-2015>
(28)<W 2015-07-20/13, art. 14, 112; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 15>
(29)<W 2015-07-20/13, art. 16, 112; Inwerkingtreding : 01-09-2015>
(30)<W 2015-11-16/05, art. 16, 113; Inwerkingtreding : 01-12-2015>
(31)<W 2015-12-26/04, art. 17, 114; Inwerkingtreding : 01-04-2016>
(32)<W 2012-12-27/06, art. 66, 096; Inwerkingtreding : 01-01-2017>
(33)<W 2016-05-16/01, art. 26, 117; Inwerkingtreding : 01-04-2016>
```

### social-security-principles-act-1981 p-9ff1001e8a92d80c756ea288 (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
(34)<W 2016-07-10/03, art. 36, 120; Inwerkingtreding : 01-01-2017>
(35)<W 2017-09-30/01, art. 2, 125; Inwerkingtreding : 01-01-2017>
(36)<W 2017-09-30/01, art. 5, 125; Inwerkingtreding : 01-01-2019>
(37)<W 2017-12-25/01, art. 27, 126; Inwerkingtreding : 01-01-2018>
(38)<W 2017-12-25/01, art. 28, 126; Inwerkingtreding : 01-01-2018>
(39)<W 2017-12-25/01, art. 42, 126; Inwerkingtreding : 01-01-2018>
(40)<W 2017-12-25/01, art. 66, 126; Inwerkingtreding : 01-01-2018>
(41)<W 2018-03-30/32, art. 22, 128; Inwerkingtreding : 01-01-2018>
(42)<W 2018-12-21/49, art. 66, 131; Inwerkingtreding : 01-01-2019>
(43)<W 2019-03-17/05, art. 22, 132; Inwerkingtreding : 01-03-2019>
(44)<W 2019-03-17/06, art. 11, 133; Inwerkingtreding : 01-03-2019>
(45)<W 2015-12-26/04, art. 19, 114; Inwerkingtreding : 01-01-2018>
(46)<W 2019-04-07/06, art. 21, 134; Inwerkingtreding : 29-04-2019>
(47)<W 2019-05-26/09, art. 3, 135; Inwerkingtreding : 17-06-2019> <W 2019-05-07/07, art. 10, 136; Inwerkingtreding : 01-04-2019>
(48)<W 2021-07-18/03, art. 56, 139; Inwerkingtreding : 01-08-2021>
(49)<W 2021-11-23/02, art. 7, 140; Inwerkingtreding : 15-06-2021>
(50)<W 2021-11-25/05, art. 34, 141; Inwerkingtreding : 01-10-2021>
(51)<W 2022-11-28/03, art. 1, 143; Inwerkingtreding : 01-01-2023>
(52)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
(53)<W 2022-12-26/01, art. 144, 145; Inwerkingtreding : 01-01-2023>
```

### mobility-greening-act-2021-11-25 p-018485cf419ac2523ea4167c (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Art. 6.In artikel 223 van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt aangevuld met een bepaling onder 6°, luidende:
"6° de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen, aangekocht, geleased of gehuurd vanaf 1 januari 2026, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
2° het eerste lid wordt aangevuld met een bepaling onder 7°, luidende:
"7° een bedrag gelijk aan 5 pct. van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten en die zijn aangekocht, geleased of gehuurd in 2027.";
3° het eerste lid, 7°, dat door de bepaling onder 2° is ingevoegd, wordt vervangen als volgt:
"7° een bedrag gelijk aan het hieronder bedoelde percentage van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten:
- 5 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 10 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
4° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 17,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
5° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 25 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
6° het eerste lid, 7°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 32,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.";
7° [1 het artikel wordt aangevuld met een lid, luidende:
"Wanneer het in het eerste lid, 6°, bedoelde voertuig ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, omvatten de in het eerste lid, 6°, bedoelde kosten niet het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig;]1
[1 8° in het vijfde lid, dat door de bepaling onder 7° is ingevoegd, worden de woorden "eerste lid, 6° " telkens vervangen door de woorden "eerste lid, 6° en 7° ".]1
----------
(1)<W 2022-07-05/03, art. 45, 003; Inwerkingtreding : 25-07-2022>
```

### mobility-greening-act-2021-11-25 p-de5a66fa3c69a475fe8e2525 (cited by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Art. 7. In artikel 225, tweede lid, 5°, van hetzelfde Wetboek, vervangen bij de wet van 28 december 2011 en laatstelijk gewijzigd bij artikel 32 van de wet van 30 maart 2018, zelf vernietigd bij het arrest nr. 11/2020 van het Grondwettelijk Hof, worden de volgende wijzigingen aangebracht:
1° de woorden "en op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen" worden vervangen door de woorden ", op de in artikel 223, eerste lid, 4° en 5°, bedoelde bedragen en op de in artikel 223, eerste lid, 6°, bedoelde kosten";
2° de woorden "artikel 223, eerste lid, 4° en 5° " worden vervangen door de woorden "artikel 223, eerste lid, 4°, 5° en 7° ".
```

### mobility-greening-act-2021-11-25 p-e55712f5b967297c1dacfa0d (context by lk-da21432f-bb3d-45d2-b8de-f4257d203351)

```text
Art. 8.In artikel 234, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 27 juni 2021, worden de volgende wijzingen aangebracht:
1° het eerste lid wordt aangevuld met een bepaling onder 1°, luidende:
"8° op de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen, aangekocht, geleased of gehuurd vanaf 1 januari 2026, tenzij het een voertuig betreft dat geen CO2 uitstoot.";
2° het eerste lid wordt aangevuld met een bepaling onder 9°, luidende:
"9° op een bedrag gelijk aan 5 pct. van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten en die zijn aangekocht, geleased of gehuurd in 2027.";
3° het eerste lid, 9°, dat door de bepaling onder 2° is ingevoegd, wordt vervangen als volgt:
"9° op een bedrag gelijk aan het hieronder bedoelde percentage van de kosten met betrekking tot het gebruik van de in artikel 65 bedoelde voertuigen die geen CO2 uitstoten:
- 5 pct. indien het een in 2027 aangekocht, geleased of gehuurd voertuig betreft;
- 10 pct. indien het een in 2028 aangekocht, geleased of gehuurd voertuig betreft.";
4° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 17,5 pct. indien het een in 2029 aangekocht, geleased of gehuurd voertuig betreft.";
5° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 25 pct. indien het een in 2030 aangekocht, geleased of gehuurd voertuig betreft.";
6° het eerste lid, 9°, vervangen door de bepaling onder 3°, wordt aangevuld met een streepje, luidende:
"- 32,5 pct. indien het een vanaf 1 januari 2031 aangekocht, geleased of gehuurd voertuig betreft.";
7° [1 het artikel wordt aangevuld met een lid, luidende:
"Wanneer het in het eerste lid, 8°, bedoelde voertuig ter beschikking wordt gesteld voor het persoonlijk gebruik door een derde, omvatten de in het eerste lid, 8°, bedoelde kosten niet het bedrag dat overeenstemt met het voordeel van alle aard dat op naam van die derde wordt belast en de eigen bijdrage van die derde voor het persoonlijk gebruik van dat voertuig;]1
[1 8° in het derde lid, dat door de bepaling onder 7° is ingevoegd, worden de woorden "eerste lid, 8° " telkens vervangen door de woorden "eerste lid, 8° en 9° ".]1
----------
(1)<W 2022-07-05/03, art. 46, 003; Inwerkingtreding : 25-07-2022>
```

### social-penal-code-2010 p-f4655a331c9706d5497f381e (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 155. Minimale arbeidsduur
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die een werknemer
nachtarbeid heeft doen of laten verrichten volgens een dagelijks werkrooster dat minder werkuren telt dan een
volledig werkrooster in de onderneming of dat minder dan zes uur telt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 5. - Bouwsector
```

### social-penal-code-2010 p-2f3cf7a65a691c3402f999da (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 156.Werkverbod op rustdagen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het
paritair comité voor het bouwbedrijf ressorteren :
1° een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;
2° geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag
was tewerkgesteld;
3° [1 ...]1
----------
(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-23188aa46b3355190fdeb038 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 157.Dagelijks en wekelijks werkverbod
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 6 april 1960 betreffende de uitvoering van bouwwerken :
1° [1 ...]1;
2° bouwwerken heeft doen of laten uitvoeren op zaterdag of gedurende het gedeelte van de zaterdag tijdens
hetwelk aan de werknemers van de bouwnijverheid of een tak ervan rust is toegestaan, behalve in de wettelijk
toegestane gevallen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2026-05-18/09, art. 11, 074; Inwerkingtreding : 01-06-2026>
Afdeling 6.
<Opgeheven bij W 2024-05-15/19, art. 71, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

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

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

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

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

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

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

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

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (context by lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

