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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at af18bc10ad464d2a6b46c279ad322f5ca0b0b2a6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at af18bc10ad464d2a6b46c279ad322f5ca0b0b2a6"
 }
]
```

## lk-161fca46-4a7c-40bb-9d86-c2f1d026f753

- inputSha256: `c41a8740fc8c943f5b3591c22d6c1d8bdb9567f546b234f4329b44c03e9301c6`
- dependencyDigests: `{"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd": "1c48926638805a4e713ccade6edaa0830c0420c6469571d483253fe606a1efde", "lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73": "d398a439723c36c215e4a8259c188a209c037bf0cf0c5ef81e81cdacdb8d15bd"}`
- passages: unemployment-royal-decree-1991/p-7ca8cf1784f7e5a8fdca5010 (context), unemployment-royal-decree-1991/p-1503d0c06c0022702c8ec161 (cited), unemployment-royal-decree-1991/p-d43c7e791ffe730992f67682 (cited), unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (context), unemployment-royal-decree-1991/p-49acd28e5b9ab201e88e2401 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-161fca46-4a7c-40bb-9d86-c2f1d026f753","kind":"exception","title":"Unemployment royal decree of 25 November 1991, art. 48, § 1: by way of exception to the rule that benefits require being without work and wage (art. 44), an unemployed person who exercises a secondary activity may receive benefits, reduced under art. 130, if he declares it with the benefit application, already exercised it as an employee for at least the three months before (extended by periods of temporary unemployment and of work prevention by force majeure; exemptions apply), exercises it mainly between 18:00 and 07:00 (not on Saturdays and Sundays and, for the temporarily unemployed, not on usual inactive days), and it is not an excluded activity, including an activity that may not be carried out under the Act of 6 April 1960 on construction works","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"kan mits toepassing van artikel 130, uitkeringen genieten op voorwaarde dat :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij daarvan aangifte doet bij zijn uitkeringsaanvraag;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij deze activiteit reeds uitoefende terwijl hij tewerkgesteld was als werknemer, en dit ten minste gedurende de drie maanden voorafgaand aan de uitkeringsaanvraag; deze periode wordt verlengd met de periodes van tijdelijke werkloosheid in het hoofdberoep en met de periodes van werkverhindering ingevolge overmacht;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"hij deze activiteit voornamelijk verricht tussen 18 u en 7 uur. Deze beperking geldt niet voor de zaterdagen en de zondagen, en voor de tijdelijk werkloze, evenmin voor de dagen waarop hij in zijn hoofdberoep gewoonlijk inactief is;"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"in een beroep dat alleen na 18 uur wordt uitgeoefend;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"in een beroep dat valt onder het hotelbedrijf, met inbegrip van de restaurants en de drankgelegenheden, of onder de vermaakondernemingen, of het geen activiteit betreft als leurder, reiziger, verzekeringsagent of -makelaar, tenzij de activiteit van gering belang is;"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"die, krachtens de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, niet verricht mag worden."},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werknemer wordt vrijgesteld van de in het eerste lid, 2°, vermelde voorwaarde indien hij, ten aanzien van dezelfde activiteit, reeds voldeed aan deze voorwaarde :\n1° ter gelegenheid van een vorige uitkeringsaanvraag;\n2° of, in de periode die de vestiging als zelfstandige in hoofdberoep voorafging, indien de werknemer een uitkeringsaanvraag indient bij de stopzetting van dit hoofdberoep."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Voor de volledig werkloze wordt bovendien geen uitkering verleend voor elke zaterdag waarop hij zijn activiteit uitoefent en wordt een uitkering in mindering gebracht voor elke zondag waarop hij zijn activiteit uitoefent."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Voor de tijdelijk werkloze wordt bovendien één uitkering in mindering gebracht voor elke zondag en voor elke gewone dag waarop hij gewoonlijk geen activiteit uitoefent in zijn hoofdberoep, tijdens dewelke hij zijn activiteit uitoefent."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werkloze wordt vrijgesteld van de in het eerste lid, 3° bedoelde voorwaarde, indien de activiteit die hij uitoefent bestaat uit de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 \" Voogdij over niet-begeleide minderjarige vreemdelingen"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"Wordt de betreffende activiteit uitgeoefend op een zaterdag, een zondag of een gewone inactiviteitsdag, dan wordt geen toepassing gemaakt van het derde en het vierde lid."},{"id":"e13","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e14","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006>"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-d43c7e791ffe730992f67682","quote":"(2)<KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-1503d0c06c0022702c8ec161","quote":"De werkloze mag de betreffende activiteit evenwel niet uitbreiden, behalve indien hij vrijgesteld is van de vereiste van § 1, eerste lid, 2°."}],"actor":{"text":"An unemployed person, fully or temporarily unemployed, who exercises a secondary activity within the meaning of art. 45.","evidenceIds":["e1"]},"action":{"text":"May receive benefits, subject to art. 130 (reduction), on the conditions of art. 48, § 1, first paragraph, 1° to 4°, although art. 44 requires an unemployed person to be without work and wage to receive benefits.","evidenceIds":["e1","e13"]},"conditions":[{"text":"1°: he declares the activity with his benefit application.","evidenceIds":["e2"]},{"text":"2°: he already exercised the activity while employed as an employee, for at least the three months before the benefit application; this period is extended by periods of temporary unemployment in the main occupation and by periods of work prevention through force majeure.","evidenceIds":["e3"]},{"text":"He is exempt from condition 2° if, for the same activity, he already met it on a previous benefit application, or in the period before he set up as self-employed in his main occupation where he applies for benefits on ending that main occupation (§ 1, second paragraph).","evidenceIds":["e8"]},{"text":"3°: he exercises the activity mainly between 18:00 and 07:00; this restriction does not apply on Saturdays and Sundays nor, for the temporarily unemployed, on the days on which he is usually inactive in his main occupation. An unemployed person whose activity is the guardianship of unaccompanied foreign minors under the royal decree of 22 December 2003 is exempt from condition 3°, and the Saturday, Sunday and inactive-day deductions of the third and fourth paragraphs do not apply to that activity (§ 1, fifth paragraph).","evidenceIds":["e4","e11","e12"]},{"text":"4°: the activity is not (a) in an occupation exercised only after 18:00; (b) in the hotel, restaurant and bar trade or entertainment undertakings, or as a hawker, travelling salesman, insurance agent or broker, unless of minor importance; or (c) an activity that may not be carried out under the Act of 6 April 1960 on the execution of construction works (that Act's scope and prohibited days are in the linked records).","evidenceIds":["e5","e6","e7"]},{"text":"The unemployed person may not extend the activity concerned, unless exempt from condition 2° (§ 1, fifth paragraph, last sentence).","evidenceIds":["e16"]}],"timing":[{"text":"Art. 48 in this structure was replaced by the royal decree of 28 July 2006 (in force 1 August 2006); the first sentence of § 1 was last amended by the royal decree of 30 July 2022 (in force 1 October 2022).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Fully unemployed: no benefit is paid for each Saturday on which he exercises the activity, and one benefit is deducted for each Sunday on which he does (§ 1, third paragraph).","evidenceIds":["e9"]},{"text":"Temporarily unemployed: one benefit is deducted for each Sunday and for each ordinary day on which he usually does not work in his main occupation and on which he exercises the activity (§ 1, fourth paragraph).","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-16: split from lk-4735cff0-8fdc-408a-97fe-774d73e09ae8, which restated the scope, exclusions and prohibited days of the Act of 6 April 1960 inside this art. 48 record and listed art. 48, § 3 as an exception; added were the force-majeure extension, the exemptions from the three-month condition and the fully unemployed Saturday/Sunday rule. This successor states art. 48, § 1 only and refers to the 1960 Act through 4°, c) and the linked records instead of restating it; the refusal of benefits when the activity is no longer secondary (art. 48, § 3) is in lk-20b09f2a-34b8-42b4-8639-e3b23f530ce4.","Source: consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived (LEGISLATION). No amendment of art. 48 later than the royal decree of 30 July 2022 appears in it.","§ 1bis (twelve-month regime for a self-employed secondary activity), § 2 (declarations set aside on serious, precise and concordant presumptions), art. 45 (what counts as an activity) and art. 130 (reduction) were not analysed. What the royal decree of 30 July 2022 removed from the first sentence of § 1 is not shown in the consolidated text and is unknown. The ministerial decree of 26 November 1991 and RVA instructions were not read.","The ban on extending 'de betreffende activiteit' stands in the paragraph on the guardianship of unaccompanied foreign minors. Whether it covers only that activity or every secondary activity of § 1 is not settled by the text and stays UNKNOWN.","Read together with the 1960 Act ban (lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd) and scope (lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73), a construction worker on unemployment cannot keep benefits for a secondary activity consisting of works covered by that Act on the days it prohibits, unless the Act does not apply to that work or a derogation applies; this combination is a reading, not a quoted rule. Flie does not track workers' secondary activities.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the ban on extending the activity is now stated."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4735cff0-8fdc-408a-97fe-774d73e09ae8","evidenceIds":["e1"],"note":"Atomic successor: art. 48, § 1 (secondary activity compatible with benefits on conditions)."},{"type":"DEPENDS_ON","target":"lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd","evidenceIds":["e7"],"note":"Exclusion 4°, c) refers to activities that may not be carried out under the Act of 6 April 1960; the prohibited days are stated in that record."},{"type":"DEPENDS_ON","target":"lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73","evidenceIds":["e7"],"note":"Which works fall under the Act of 6 April 1960, and its exclusions, are stated in that record."}]}
```

## lk-1673d337-3395-40c6-9cfb-76b3098aa811

- inputSha256: `2f898a403b171ad3a33b72c79a4595a5960276df40bb14652ef51d16444df51b`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1673d337-3395-40c6-9cfb-76b3098aa811","kind":"obligation","title":"Royal decree 30 March 1967 art. 46, § 2: holiday certificate the employer gives a white-collar worker who is called up for military service, starts a full career break or time credit, or whose contract ends, and its required contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"de brutobedragen van het uitbetaald aanvullend vakantiegeld;"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;"},{"id":"e12","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld"},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet"},{"id":"e14","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct."},{"id":"e15","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen."},{"id":"e16","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken."},{"id":"e17","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."}],"actor":{"text":"The employer of a white-collar worker or white-collar apprentice in the four cases of § 1: the worker is called up for military service, starts a career break under art. 100 of the Act of 22 January 1985, starts a period of time credit under art. 3, § 1, 1°, of collective agreement no. 77bis, or the contract ends. In the career-break and time-credit cases the contract does not have to end.","evidenceIds":["e1","e13","e14"]},"action":{"text":"Hands over a holiday certificate for each holiday service year concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate states: (1°) the period of employment and any assimilated period; (2°) the agreed working time and any changes; (3°) the gross single and double holiday pay paid and, where applicable, the periods they relate to; (4°) the contributions the employer paid on those amounts under art. 23bis of the Act of 29 June 1981; (5°) where applicable, the holiday days already taken and the regime in which they were taken; (6°) the gross supplementary holiday pay paid; (7°) the supplementary holiday days already taken and the working regime in which they were taken; (8°) the number of days carried over under art. 64, 1°/1; and (9°) that the part of the holiday pay equal to normal pay is a prepayment for holiday to be taken with another employer.","evidenceIds":["e2","e8","e3","e9","e4","e10","e11","e5","e6"]},{"text":"Item 9° also sets how the next employer uses the certificate: it pays the days taken on the basis of the certificate with a flat deduction of 90% of the gross daily wage for the month in which they are taken; in December of the holiday year, or at the earliest at the end of the contract, it corrects differences in single holiday pay; and it tells the worker the amount withheld or paid out through the payslip.","evidenceIds":["e15","e16","e17"]},{"text":"Why the certificate matters: under art. 23bis, § 3, of the Act of 29 June 1981 the single departure holiday pay must be declared both by the employer that pays it and by the employer that employs the white-collar worker when the holiday days it covers are taken; the certificate's day counts and amounts let the new employer do so (reading; art. 23bis does not name the certificate).","evidenceIds":["e12","e6"]}],"exceptions":[{"text":"For an agency (interim) white-collar worker, the certificate is delivered only at the end of the holiday service year, or at the end of the last agency assignment if earlier.","evidenceIds":["e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","For Flie, a departing worker's holiday days taken (from approved holiday requests) are an input to this certificate prepared by payroll; Flie itself does not issue it (product inference).","Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, Justel text updated to 1 June 2026) was read; § 3 explains the double declaration of single departure holiday pay that the certificate supports. The certificate's contents still rest on the royal decree of 30 March 1967 as updated to 18 October 2023; a later change was not checked.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from annual-holidays-royal-decree-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the four cases of § 1 are named, the list of contents is complete and quotations run to the end of the phrase."]}
```

## lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b

- inputSha256: `0884a890fda36666f1a5a82dab863a0abf549e68ff9e329de1bfd51feda465ce`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9ca659de096cfdfe95754c5d (context), working-time-definitions-royal-decree-2001/p-552098d552bba887c88bed4a (cited), working-time-definitions-royal-decree-2001/p-a909060b424871d0979ccf92 (context), working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (cited), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (cited), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b","kind":"definition","title":"Royal decree of 10 June 2001 art. 20: public holiday during the employment contract (paid absence under the Public Holidays Act) and public holiday after the contract ends (wage due under art. 14 of the royal decree of 18 April 1974)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"\"de feestdag tijdens de arbeidsovereenkomst\" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met uitzondering van de feestdag bedoeld in artikel 22;"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"zonder onderbreking die aan hem is toe te schrijven"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"artikel 13, § 2, van het koninklijk besluit van 18 april 1974"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974"}],"actor":{"text":"Employers declaring public holidays for social security.","evidenceIds":["e1"]},"action":{"text":"Declare a public holiday during the contract as an absence under the Public Holidays Act of 4 January 1974 with the normal wage, and a public holiday after the end of the contract as a day for which the employer owes wage under art. 14 of the royal decree of 18 April 1974.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Report distinguishes four kinds: public holiday during the contract, replacement day (art. 21), public holiday or replacement day during temporary unemployment (art. 22) and public holiday after the end of the contract.","evidenceIds":["e5"]},{"text":"Art. 14 of the royal decree of 18 April 1974: the employer still owes the wage for one public holiday falling in the fourteen days after the end of the contract where the worker stayed in service, without interruption attributable to the worker, for fifteen days to one month, and for the public holidays falling in the thirty days after the end where the worker stayed in service, without such interruption, for more than one month. Days on which work is usually not done do not interrupt these periods and count towards their length.","evidenceIds":["e7","e6","e10","e11"]}],"exceptions":[{"text":"A public holiday or replacement day falling in a period of temporary unemployment for which the employer owes wage under art. 13, § 2 of the royal decree of 18 April 1974 is defined separately (art. 22); art. 20, 1° covers the absence with normal wage under arts. 9, 11, 12 and 13, § 1 of that decree.","evidenceIds":["e3","e4","e12","e13"]},{"text":"Art. 14 does not apply where the worker ends the contract without urgent reason or the employer ends it for urgent reason (except an end following a strike), and the duty stops as soon as the worker starts working for a new employer.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"One public holiday within fourteen days after the end (service of fifteen days to one month); all public holidays within thirty days after the end (service of more than one month).","evidenceIds":["e7","e6"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-552098d552bba887c88bed4a, p-dbe47cd5b70a99de4907cc79). Art. 22 (p-58507b0d92d4972d5cb7cae8) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 14 of the royal decree of 18 April 1974 (royal-decree-1974-04-18) was read and is now in the claims. The Public Holidays Act itself (public-holidays-act-1974) was not re-read for the wage during the contract; the amount of the holiday wage is not set out here.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: public holidays and holidays falling in temporary unemployment could be separate calendar or absence types in exports; Flie must not compute holiday pay.","LR5 improvement 2026-12-11: the art. 14 condition now states the uninterrupted-service requirement and the counting of days usually not worked, and the art. 22 exception names art. 13, § 2 (art. 20, 1° covers art. 13, § 1).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd

- inputSha256: `a8e63ffae31e94adf8788e9d32f5f40b12e006fdf12fcccb792418fffca5a19e`
- dependencyDigests: `{}`
- passages: sunday-work-distribution-royal-decree-1987-12-03/p-9d33aedcb62812ea4d5bc82a (context), sunday-work-distribution-royal-decree-1987-12-03/p-bd3fc185309b11d252f44ad5 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-dec4166fdf5f1ab63c6d56b9 (cited), sunday-work-distribution-royal-decree-1987-12-03/p-585fae5eb234cf519fc00fac (context), sunday-work-distribution-royal-decree-1987-12-03/p-6248f754dc1d1100fc7dcdc9 (context), sunday-work-distribution-royal-decree-1987-12-03/p-0fbcf171193685f95218915b (cited), sunday-work-distribution-royal-decree-1987-12-03/p-8762642ded1f0d5e368f3131 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd","kind":"exception","title":"Royal decree of 3 December 1987 on Sunday work in the distribution sector, art. 2: workers may work the whole Sunday in listed shops, such as butchers, bakeries and food shops with fewer than five workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-bd3fc185309b11d252f44ad5","quote":"Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :\n- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;\n- het Paritair Comité voor de zelfstandige kleinhandel;\n- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;\n- het Paritair Comité voor de grote kleinhandelszaken;\n- het Paritair Comité voor de warenhuizen."},{"id":"e2","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :\n- de beenhouwerijen, de bakkerijen en de banketbakkerijen;\n- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;\n- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.\n(- de dagbladondernemingen;\n- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;\n- de winkels van genees- en heelkundige toestellen;\n- de tabakswinkels;\n- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"},{"id":"e3","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-0fbcf171193685f95218915b","quote":"Art. 5. Dit besluit treedt in werking op 15 december 1987."},{"id":"e4","sourceId":"sunday-work-distribution-royal-decree-1987-12-03","passageId":"p-dec4166fdf5f1ab63c6d56b9","quote":"<KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>"}],"actor":{"text":"Employers under the five joint committees listed in art. 1.","evidenceIds":["e1"]},"action":{"text":"May employ workers the whole Sunday in the shops and activities listed in art. 2.","evidenceIds":["e2"]},"conditions":[{"text":"The decree applies to employers and workers of five joint committees: food trade (except workers in food wholesale), independent retail, food chains with many branches, large retail businesses, and department stores.","evidenceIds":["e1"]},{"text":"Listed: butchers, bakeries and pastry shops; food shops employing fewer than five workers per shop when the derogation is used; fairs, exhibitions, museums, markets, parades and sports events, if the work is done outside the premises of the undertaking and their annexes; newspaper undertakings; retailers of motor fuel or oil, only for sales staff; shops for medical and surgical devices; tobacco shops; and shops for natural flowers.","evidenceIds":["e2"]}],"timing":[{"text":"The decree is in force from 15 December 1987.","evidenceIds":["e3"]},{"text":"The items from newspaper undertakings to flower shops were added by the royal decree of 18 May 1989, in force 11 June 1989.","evidenceIds":["e4"]}],"limitations":["The archived Justel consolidation of the royal decree of 3 December 1987 runs only to 11 December 2007; later amendments or a repeal are unknown. Whether a building-materials shop run by a construction company falls under one of the five joint committees, rather than PC 124 or another committee, is not shown in the archive; for a PC 124 company the decree does not apply.","The preamble cites Labour Act arts. 13 and 14, § 1 together without saying which article each provision implements.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e2"],"note":"Atomic successor: whole-Sunday work in the listed shops (royal decree of 3 December 1987, art. 2)."}]}
```

## lk-486ae3d4-ff65-45b0-969e-d76bc17de046

- inputSha256: `446fefd2a95daf21d6d5bff75524ebc76690ae6521011926e8f4cf89cfa91705`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-02c9c0178dd6473ace0dd9b4 (context), working-time-definitions-royal-decree-2001/p-05cd652aaa4b3a4292c36500 (cited), working-time-definitions-royal-decree-2001/p-ba2aad478cc481ede5624fe7 (cited), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (context), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (cited), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (cited), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (context), working-time-definitions-royal-decree-2001/p-2d14446d5496aa26a5d2f123 (context), working-time-definitions-royal-decree-2001/p-332ed8e7de355e7016f93c8a (cited), working-time-definitions-royal-decree-2001/p-bcf6620a77a44ab2732e4f4b (context), working-time-definitions-royal-decree-2001/p-8863390b3ad52f16fd46a5b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-486ae3d4-ff65-45b0-969e-d76bc17de046","kind":"definition","title":"Royal decree of 10 June 2001 art. 2: working-time data in hours, days and/or periods; a continuous shift across two calendar days counts as one day; the Report expects full-time work in days and part-time work in hours and days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"De arbeidstijdgegevens kunnen in uren en/of in dagen en/of in periodes worden vastgesteld."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"indien de aaneensluitende arbeidsprestatie gespreid is over twee kalenderdagen, de op elkaar aansluitende daggedeelten van beide kalenderdagen;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"Dit artikel bepaalt de wijze waarop arbeidstijd uitgedrukt wordt"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"Aangezien voor de voltijdse werknemers de arbeidstijd in dagen zal vermeld worden"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"[Voor de deeltijdse werknemers zal de arbeidstijd in uren en dagen vermeld worden]."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"de datum waarop de arbeidsrelatie aanvangt ongeacht de datum waarop de overeenkomst gesloten wordt."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster."},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet."},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"de tijdsspanne gelijk aan één vierentwintigste van een dag en/of de vergelijkbare tijdsspanne die in de betrokken onderneming of bedrijfstak als tijdseenheid wordt aangewend;"},{"id":"e11","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"het ononderbroken tijdvak begrensd door een begin- en einddatum waarbinnen een bepaalde gebeurtenis zich voordoet."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"Onder \" voltijdse werknemer \" wordt verstaan :"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;"},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster."},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ba2aad478cc481ede5624fe7","quote":"Onder \" begindatum van de arbeidsovereenkomst \" wordt verstaan de datum waarop de arbeidsovereenkomst in werking treedt."}],"actor":{"text":"Employers declaring working-time data for employees in the social-security schemes.","evidenceIds":["e3"]},"action":{"text":"Working-time data can be established in hours and/or days and/or periods (art. 2 permits these units; it is not an instruction). For that purpose an hour is one twenty-fourth of a day and/or the comparable time unit used in the company or sector; a day is the calendar day or, for a continuous shift spread over two calendar days, the adjoining parts of both days; a period is the uninterrupted span between a start and an end date within which an event occurs.","evidenceIds":["e1","e2","e10","e11"]},"conditions":[{"text":"According to the Report, working time of full-time workers is stated in days and that of part-time workers in hours and days; the work schedule (art. 8) shows over which days of the week the hours are spread.","evidenceIds":["e4","e5","e7"]},{"text":"Art. 9 defines a full-time worker as (1°) the worker whose normal contractual working time equals the maximum legal working time applicable in the company, (2°) a worker employed under a work scheme under royal decree no. 179 of 30 December 1982 or the Act of 17 March 1987 and CAO no. 42 who is entitled to the reference person's wage, or (3°) certain teachers with a full timetable. The Report on art. 9 restates only 1°.","evidenceIds":["e12","e9","e13","e14"]},{"text":"Art. 3: the start date of the employment contract is the date the contract takes effect; the Report on art. 3 explains this as the date the working relationship begins, whatever the date the contract was concluded.","evidenceIds":["e15","e6"]}],"exceptions":[{"text":"According to the Report, a temporary change in the average weekly working time compensated by catch-up rest days in the schedule is not declared as such; it appears from the schedule declared for the period.","evidenceIds":["e8"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-9ab7cc90974acad637eb8c05, p-3d7e94dbbc22c8ec3682e51b, report on arts. 2 to 11). Art. 2 (p-05cd652aaa4b3a4292c36500) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a time record that crosses midnight would be one day under this definition for social-security reporting; how Flie groups night shifts for payroll exports is a design choice that the payroll provider must confirm.","LR5 improvement 2026-12-11: the action now states art. 2 as permissive with its hour, day and period definitions; the full-time and start-date conditions now cite operative arts. 9 (p-332ed8e7de355e7016f93c8a) and 3 (p-ba2aad478cc481ede5624fe7), which lie outside the research package and are cited as context, instead of the Report alone.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b

- inputSha256: `14483bdc0d97f0eeecf7009f312d542603613e6d71c15733905028c76f33b304`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context), working-time-definitions-royal-decree-2001/p-c2141e9ee0b1ee7942b44545 (context), working-time-definitions-royal-decree-2001/p-02c9c0178dd6473ace0dd9b4 (cited), working-time-definitions-royal-decree-2001/p-05cd652aaa4b3a4292c36500 (context), working-time-definitions-royal-decree-2001/p-7969b13e5276744cd56138c7 (context), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (cited), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (cited), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context), working-time-definitions-royal-decree-2001/p-c0522192dfb581fabeba0be0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b","kind":"definition","title":"Royal decree of 10 June 2001: uniform working-time definitions for the employee social-security schemes and contribution collection, applicable to employers and employees under the Act of 27 June 1969, in force 1 January 2003 (arts. 1 and 70)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Publicatie: 31 juli 2001"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"tekstbijwerking tot 09-03-2022"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Dit besluit is van toepassing in de volgende regelingen van sociale zekerheid"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Dit besluit vindt toepassing op de werknemers en werkgevers."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen)."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"het stelsel der zelfstandigen;"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"De eenvormige definiëring strekt zich niet uit tot voormelde regelingen."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt."},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities."},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De Koning kan afwijkingen bepalen op de in dit besluit genomen definities."},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad."},{"id":"e16","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"alsook de derde die in de plaats treedt van de werkgever voor de verplichtingen betreffende de inschrijving, aangifte en betaling van de bijdragen wanneer een gedeelte van het loon door tussenkomst van een derde wordt betaald aan de onder 1° vermelde personen."},{"id":"e17","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Worden voor de toepassing van dit besluit geacht werknemers of werkgevers te zijn en partij te zijn bij een arbeidsovereenkomst, de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969"}],"actor":{"text":"Employers and employees bound by an employment contract to whom the Act of 27 June 1969 on employee social security applies. Also treated as employer: the third party that takes over the registration, declaration and payment duties when part of the wage is paid through it. Also treated as employees or employers bound by an employment contract: persons made subject to the scheme by art. 1, § 1, second paragraph, of that Act (art. 1, § 2).","evidenceIds":["e5","e9","e16","e17"]},"action":{"text":"Working-time data used in the employee social-security schemes and in the levying and collection of their contributions are expressed with the uniform definitions of the decree.","evidenceIds":["e4","e6"]},"exceptions":[{"text":"According to the Report to the King, the self-employed scheme (and overseas social security and social assistance) are outside the uniform definitions.","evidenceIds":["e7","e8"]},{"text":"Art. 69: definitions of working-time data in the schemes listed in art. 1 that do not match the decree's are replaced by operation of law from its entry into force; the King may set derogations from the decree's definitions, only after the reasoned advice of the General Coordination Committee at the Crossroads Bank for Social Security and of the National Labour Council. Whether any such derogation exists was not checked.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Published 31 July 2001; in force 1 January 2003 (date set by royal decree of 5 November 2002); archived text updated to 9 March 2022.","evidenceIds":["e1","e2","e3","e10"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-8f8c9cd6ff9171d075425776 title, p-847b83319552133cb977c80f report on art. 1). Art. 1 (p-02c9c0178dd6473ace0dd9b4) and art. 70 (p-35f3e7f1003edaec5652d066) lie outside the package and are cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","RSZ guidance, not a condition of the decree (DmfA instructions 2026/4, source rsz-dmfa-working-time-codification, passage p-d5e68ef6): for the quarterly declaration the working-time data are grouped into codes, the components of a code are added together, and a day or period is declared under one code only.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the RSZ instructions on the codification of working-time data are archived as rsz-dmfa-working-time-codification (instructions 2026/4, guidance, not law) and were read. For Flie: absence and time categories exported to a payroll provider could be labelled with these definitions, but the DmfA codes group several definitions (code 1 alone covers normal work, guaranteed-wage absences, public holidays and paid technical breakdown), so a one-to-one mapping from a Flie category to a code does not exist and the payroll provider decides the declaration.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","LR5 improvement 2026-12-11: art. 69 (p-1b994f21f1c9887cb802b504, outside the research package, cited as context) was added as an exception.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the assimilated persons of art. 1, § 2, were added, a quotation was completed and guidance was moved out of the conditions."]}
```

## lk-4d4df839-871a-46bc-9d47-8934e505843d

- inputSha256: `44747bd16454913d959373bae4b0aa048cfd476f7c95122c36156e92139401c3`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-fc1c4325b62d3bf7b7bdc380 (cited), labour-act-1971/p-a6e78a280b8b4f7b594cffef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d4df839-871a-46bc-9d47-8934e505843d","kind":"exception","title":"Labour Act art. 14, § 2: in seaside resorts, health resorts and tourist centres workers may work on Sunday in retail shops and hairdressing salons, at most 39 Sundays per calendar year per worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-fc1c4325b62d3bf7b7bdc380","quote":"(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>"}],"actor":{"text":"Employers of retail shops and hairdressing salons in seaside resorts, health resorts and tourist centres.","evidenceIds":["e1"]},"action":{"text":"May employ workers on Sunday.","evidenceIds":["e1"]},"conditions":[{"text":"Sunday work under this paragraph is limited to 39 Sundays per calendar year for each individual worker.","evidenceIds":["e1"]},{"text":"The King determines what counts as a seaside resort, health resort or tourist centre, including the conditions and procedure for recognition.","evidenceIds":["e2"]}],"timing":[{"text":"In this wording in force from 10 November 2018 (Act of 11 October 2018, art. 2).","evidenceIds":["e3"]}],"quantities":[{"text":"39 Sundays per calendar year per worker.","evidenceIds":["e1"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Not relevant to construction sites; relevant only to a building-materials shop, which is retail only if it sells to the public (not verified).","The royal decrees on recognition were not read.","Split on 23 December 2026 from lk-24edc851-3593-404e-9177-f4367515f921; this record states only the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-24edc851-3593-404e-9177-f4367515f921","evidenceIds":["e1"],"note":"Atomic successor: the scheme for seaside resorts, health resorts and tourist centres (Labour Act art. 14, § 2)."}]}
```

## lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09

- inputSha256: `601d86321e78cdbac7d2a1b5e1f7dc08311c9b31edd8aaf4ba87a0a627c7da47`
- dependencyDigests: `{"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106": "ed3dc2435a8df392117f03a0811b0adc0845b16a42d7413fdca7f09b8f1ebb31"}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-904828c5f2299f8b4c74bf22 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09","kind":"obligation","title":"Wage Protection Act art. 5: wages are paid in scriptural money, by circular cheque or transfer; cash only where a sector agreement, implicit agreement or custom provides for it, against a signed receipt; no bank charges deducted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald."},{"id":"e3","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"2° een circulaire check of"},{"id":"e4","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"een overschrijving op een bank- of postcheckrekening."},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in scriptural money: by circular cheque or by transfer to a bank or postal cheque account (royal decree of 5 March 1986, art. 1).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The worker may in any case choose a circular cheque rather than a transfer.","evidenceIds":["e5"]},{"text":"Postal or bank charges may not be deducted from the wage.","evidenceIds":["e6"]}],"exceptions":[{"text":"Cash payment by hand is allowed where a collective agreement concluded in a joint body, an implicit agreement or a custom in the sector provides for it.","evidenceIds":["e7"]},{"text":"On payment by hand the employer must present a receipt to the worker for signature.","evidenceIds":["e1"]}],"timing":[{"text":"The rule in this wording applies from 1 October 2016 (Act of 23 August 2015, art. 2; the consolidation footnote points to transitional rules in its art. 4). That Act is not archived.","evidenceIds":["e8"]},{"text":"Item 1° of the list in the royal decree of 5 March 1986 was deleted from 26 November 2026; its former content is not in the archived text.","evidenceIds":["e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Whether an implicit agreement or custom on cash payment exists for joint committee 124, and whether a PC 124 collective agreement allows cash payment, was not established; whether a construction company may pay in cash is UNKNOWN. The moment at which a scriptural payment counts as made (art. 5 § 5 of the Act and art. 2 of the royal decree of 5 March 1986) is not covered.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only how wages are paid: scriptural money, the cash exception, the receipt and bank charges.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: how wages are paid: scriptural money, the cash exception, the receipt and bank charges."},{"type":"DEPENDS_ON","target":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","evidenceIds":["e2"],"note":"An implicit agreement or custom counts only if it was established and published under the royal decree of 26 December 2015."}]}
```

## lk-620cc963-8226-4486-8f3c-21d7ff28764e

- inputSha256: `0afbbcb69c7b108eaaecb6203eef572c5894eae6fa8fe2762ce396a2d1c43b70`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (cited), unemployment-royal-decree-1991/p-ae8779dc25c0b4adcddaad6a (context), unemployment-ministerial-decree-1991/p-5440eedbdc4c04b48bc75f61 (context), unemployment-ministerial-decree-1991/p-3307f104f5ebc0f2e7d7b0b5 (cited), unemployment-ministerial-decree-1991/p-1920858742278a965f7bd775 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-620cc963-8226-4486-8f3c-21d7ff28764e","kind":"definition","title":"Unemployment royal decree arts. 44 and 45: benefits require being without work and wage through circumstances beyond one's will; work includes activity for a third party for a wage or benefit that can contribute to the upkeep of the worker or the family and any own activity that can enter economic exchange","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :\n1° studies betreffende de haalbaarheid van het vooropgestelde project;\n2° het inrichten van lokalen en het aanleggen van het materiaal;\n3° het leggen van contacten nodig voor de inwerkingstelling van het project."}],"actor":{"text":"Any unemployed worker, including a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"To receive benefits the worker must be without work and without wage through circumstances beyond his will; 'work' includes activity for oneself that can enter the economic exchange of goods and services (beyond ordinary management of one's own property) and activity for a third party for which the worker receives any wage or material benefit that can contribute to the upkeep of the worker or the family.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Activity for a third party is presumed, until proven otherwise, to yield a wage or material benefit.","evidenceIds":["e4"]}],"exceptions":[{"text":"Certain activities are not work, such as non-commercial leisure activities meeting cumulative conditions, unpaid artistic training, guardianship of unaccompanied minors and some volunteer firefighting.","evidenceIds":["e5","e9"]},{"text":"Ministerial rules (ministerial decree of 26 November 1991, art. 18): with the director's agreement an unemployed person may do a voluntary, unpaid activity for a private person if it is outside the professional sphere and was declared beforehand in writing to the unemployment office; no decision within 12 working days of a complete declaration counts as acceptance.","evidenceIds":["e6","e7","e8"]},{"text":"An unemployed person who prepares to set up as self-employed or to found an undertaking may, after a prior declaration to the unemployment office, keep benefits while doing feasibility studies, fitting out premises and installing equipment, and making the contacts needed to start (art. 45, last paragraph).","evidenceIds":["e10"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-84f2f66f75d40a683bcd6e10, p-3ea12490a08480f257e205d9).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","For Flie, attendance by a worker on a declared temporary-unemployment day may be work in this sense; Flie should show such a day as a conflict for the office rather than silently record it. Whether a given attendance is work under art. 45 is not decided here. 9 December 2026 follow-up: the ministerial rule on voluntary activity for a private person (art. 18 of the ministerial decree, source unemployment-ministerial-decree-1991) is now recorded.","Whether the derogation for preparing a self-employed activity is limited in time or number was not checked beyond the cited passage.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the upkeep element of art. 45, first paragraph, 2° and the derogation for preparing a self-employed activity are now stated."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### unemployment-royal-decree-1991 p-7ca8cf1784f7e5a8fdca5010 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 47. De werknemer die de vergoeding of schadevergoeding waarop hij eventueel aanspraak kan maken wegens beëindiging van zijn arbeidsovereenkomst, niet of slechts gedeeltelijk ontvangen heeft, kan voorlopig uitkeringen genieten gedurende de periode die gedekt zou zijn door deze vergoeding, indien de volgende voorwaarden vervuld zijn:
1° zich ertoe verbinden van zijn werkgever de betaling te eisen, indien nodig langs gerechtelijke weg, van de vergoeding of schadevergoeding waarop hij eventueel recht heeft;
2° zich ertoe verbinden de voorlopig ontvangen uitkeringen terug te storten van zodra hij de vergoeding of de schadevergoeding verkregen heeft;
3° zich ertoe verbinden de Rijksdienst op de hoogte te brengen van elke schuldbekentenis die zijn werkgever doet of van elke gerechtelijke beslissing die wordt genomen met betrekking tot de vergoeding of de schadevergoeding;
4° aan de Rijksdienst de vergoeding of de schadevergoeding, waarvan het recht hem is erkend, over te dragen ten belope van het bedrag van de voorlopig toegekende uitkeringen.
Indien de werknemer binnen het jaar dat volgt op het einde van zijn arbeidsovereenkomst geen rechtsvordering heeft ingesteld bij het bevoegde gerecht ten einde de vergoeding of de schadevergoeding te verkrijgen, wordt hij uitgesloten van het recht op uitkeringen vanaf de datum van de beëindiging van de overeenkomst en voor de periode gedekt door de wettelijke minimum opzeggingstermijnen die gelden in zijn geval.
```

### unemployment-royal-decree-1991 p-1503d0c06c0022702c8ec161 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 48.<KB 2006-07-28/33, art. 4, 154; Inwerkingtreding : 01-08-2006> § 1. De werkloze die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, [2 ...]2 kan mits toepassing van artikel 130, uitkeringen genieten op voorwaarde dat :
1° hij daarvan aangifte doet bij zijn uitkeringsaanvraag;
2° hij deze activiteit reeds uitoefende terwijl hij tewerkgesteld was als werknemer, en dit ten minste gedurende de drie maanden voorafgaand aan de uitkeringsaanvraag; deze periode wordt verlengd met de periodes van tijdelijke werkloosheid in het hoofdberoep en met de periodes van werkverhindering ingevolge overmacht;
3° hij deze activiteit voornamelijk verricht tussen 18 u en 7 uur. Deze beperking geldt niet voor de zaterdagen en de zondagen, en voor de tijdelijk werkloze, evenmin voor de dagen waarop hij in zijn hoofdberoep gewoonlijk inactief is;
4° het geen activiteit betreft :
a) in een beroep dat alleen na 18 uur wordt uitgeoefend;
b) in een beroep dat valt onder het hotelbedrijf, met inbegrip van de restaurants en de drankgelegenheden, of onder de vermaakondernemingen, of het geen activiteit betreft als leurder, reiziger, verzekeringsagent of -makelaar, tenzij de activiteit van gering belang is;
c) die, krachtens de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, niet verricht mag worden.
De werknemer wordt vrijgesteld van de in het eerste lid, 2°, vermelde voorwaarde indien hij, ten aanzien van dezelfde activiteit, reeds voldeed aan deze voorwaarde :
1° ter gelegenheid van een vorige uitkeringsaanvraag;
2° of, in de periode die de vestiging als zelfstandige in hoofdberoep voorafging, indien de werknemer een uitkeringsaanvraag indient bij de stopzetting van dit hoofdberoep.
Voor de volledig werkloze wordt bovendien geen uitkering verleend voor elke zaterdag waarop hij zijn activiteit uitoefent en wordt een uitkering in mindering gebracht voor elke zondag waarop hij zijn activiteit uitoefent.
Voor de tijdelijk werkloze wordt bovendien één uitkering in mindering gebracht voor elke zondag en voor elke gewone dag waarop hij gewoonlijk geen activiteit uitoefent in zijn hoofdberoep, tijdens dewelke hij zijn activiteit uitoefent.
De werkloze wordt vrijgesteld van de in het eerste lid, 3° bedoelde voorwaarde, indien de activiteit die hij uitoefent bestaat uit de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002 ". Wordt de betreffende activiteit uitgeoefend op een zaterdag, een zondag of een gewone inactiviteitsdag, dan wordt geen toepassing gemaakt van het derde en het vierde lid. De werkloze mag de betreffende activiteit evenwel niet uitbreiden, behalve indien hij vrijgesteld is van de vereiste van § 1, eerste lid, 2°.
[1 § 1bis. [2 Onverminderd de mogelijkheid om de toepassing te vragen van de regeling voorzien in § 1, kan de werkloze, niet bedoeld in Hoofdstuk XII, die op bijkomstige wijze een activiteit uitoefent in de zin van artikel 45, eerste lid, 1°, mits toepassing van artikel 130, het recht op uitkeringen behouden gedurende een periode van twaalf maanden te rekenen van datum tot datum, vanaf de aanvang van de activiteit of vanaf het tijdstip waarop hij zich op het voordeel van deze bepaling beroept, op voorwaarde dat:]2
1° indien het een volledig werkloze betreft, de werkloosheid niet haar oorsprong vindt in de stopzetting of de vermindering van de arbeid als loontrekkende met het oog op het verkrijgen van dit voordeel;
2° het voordeel niet gevraagd wordt voor een zelfstandige activiteit die in de voorbije 6 jaar, gerekend van datum tot datum, reeds als hoofdberoep werd uitgeoefend;
3° de werkloze de activiteiten die het voorwerp uitmaken van zijn bijberoep niet laat uitoefenen door derden, inzonderheid in het kader van een arbeidsovereenkomst of een aannemingsovereenkomst, behalve indien dit slechts uitzonderlijk gebeurt;
4° de werkloze van de uitoefening van de bijkomstige activiteit aangifte doet en het voordeel van deze bepaling vraagt. De aangifte moet voorafgaandelijk op het werkloosheidsbureau toekomen of moet toekomen binnen de termijn bepaald krachtens artikel 138, eerste lid, 4°, indien de werkloze de aangifte indient ter gelegenheid van een uitkeringsaanvraag.
In afwijking van artikel 71, eerste lid, 4°, moet de werkloze bedoeld in het eerste lid de uitoefening van de toegestane activiteiten niet vermelden op zijn controlekaart, en in afwijking van artikel 71bis, § 2, eerste lid, is hij vrijgesteld van de aldaar vermelde mededeling van de uitoefening van de toegestane activiteiten.
```

### unemployment-royal-decree-1991 p-d43c7e791ffe730992f67682 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
In afwijking van de artikelen 44, 55, 7° en 109, leidt de uitoefening van de toegestane activiteiten niet tot het verlies van de uitkering of tot de vermindering van het aantal uitkeringen.
Het voordeel van deze paragraaf kan slechts opnieuw worden verleend indien de werkloze gedurende de voorbije 6 jaar, gerekend van datum tot datum, niet genoten heeft van dit voordeel.]1
§ 2. De verklaringen die de werkloze aflegt betreffende zijn activiteit, worden terzijde geschoven wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens worden tegengesproken.
§ 3. Het recht op uitkeringen wordt ontzegd, zelfs voor de dagen waarop de werkloze geen activiteit verricht, indien de activiteit ingevolge het aantal arbeidsuren of het bedrag van de inkomsten, niet of niet langer het karakter heeft van een bijkomstige activiteit.
De beslissing bedoeld in het eerste lid gaat in :
1° vanaf de dag waarop de activiteit niet langer het karakter heeft van een bijkomstige activiteit, indien er nog geen geldige uitkeringskaart bestond die het recht op uitkeringen verleent voor de periode ingaand vanaf de aangifte of in geval van ontbreken van aangifte of onjuiste of onvolledige aangifte;
2° vanaf de maandag volgend op de afgifte ter post van de brief waarbij de beslissing ter kennis wordt gebracht van de werkloze, in de andere gevallen.
[1 Deze paragraaf is van toepassing zelfs indien de activiteit wordt uitgeoefend buiten de voorwaarden van de §§ 1 en 1bis.]1
----------
(1)<KB 2016-09-11/03, art. 6, 255; Inwerkingtreding : 01-10-2016>
(2)<KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (cited by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753, lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### unemployment-royal-decree-1991 p-49acd28e5b9ab201e88e2401 (context by lk-161fca46-4a7c-40bb-9d86-c2f1d026f753)

```text
Art. 48bis.
<Opgeheven bij KB 2022-07-30/10, art. 6, 305; Inwerkingtreding : 01-10-2022>
```

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context by lk-1673d337-3395-40c6-9cfb-76b3098aa811)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### working-time-definitions-royal-decree-2001 p-9ca659de096cfdfe95754c5d (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 19quater. [1 Onder "aanvullende vakantie" wordt verstaan de afwezigheid van het werk ingevolge schorsing van de uitvoering van de arbeidsovereenkomst wegens jaarlijkse vakantie bedoeld in artikel 17bis van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971.]1
----------
(1)<Ingevoegd bij W 2014-04-25/77, art. 32, 005; Inwerkingtreding : 01-04-2012>
```

### working-time-definitions-royal-decree-2001 p-552098d552bba887c88bed4a (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 20. Onder " feestdag " wordt verstaan :
1° "de feestdag tijdens de arbeidsovereenkomst" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de feestdag bedoeld in artikel 22;
2° "de feestdag na beëindiging van de arbeidsovereenkomst" : de dag waarvoor de werkgever na beëindiging van de arbeidsovereenkomst aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-a909060b424871d0979ccf92 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 21. Onder " vervangingsdag van een feestdag " wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de vervangingsdag bedoeld in artikel 22.
```

### working-time-definitions-royal-decree-2001 p-58507b0d92d4972d5cb7cae8 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 22. Onder " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " wordt verstaan de in de artikelen 20, 1°, en 21 bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster.
De hoeveelheid te presteren arbeid zoals aangeduid in het werkrooster voor een bepaald tijdvak stemt niet noodzakelijk overeen met het " normaal gemiddeld aantal uren per week ". Het werkrooster kan zodanig opgesteld zijn dat gedurende een bepaald tijdvak gemiddeld 40 uren per week gearbeid wordt terwijl het " normaal gemiddeld aantal uren per week " slechts 38 bedraagt. Door toekenning van inhaalrustdagen voorzien in het werkrooster blijft de gemiddelde wekelijkse arbeidsduur gehandhaafd. De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid.
De artikelen 9 en 10 definiëren wat begrepen wordt onder voltijdse en deeltijdse werknemer.
Onder " voltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet.
De maximale wettelijke arbeidsduur kan worden ingekort bij al dan niet algemeen verbindend verklaarde sectoriële cao, bij cao op het niveau van de onderneming, bij andere akkoorden of bij arbeidsreglement. In ondernemingen waar geen arbeidsreglement kan worden opgelegd kan de maximale wettelijke arbeidsduur worden ingekort voor een groep werknemers bij individuele overeenkomsten.
Onder " deeltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
Tenslotte wordt in artikel 11 ten behoeve van een aantal sectoren de notie vaste arbeidsregeling gedefinieerd. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal in aanmerking te nemen dagen.
Artikelen 12 tot 15
In deze artikelen worden een viertal soorten arbeidsprestaties gedefinieerd : " normale werkelijke arbeid " (artikel 12), " meerprestaties zonder inhaalrust " (artikel 13), " meerprestaties mits inhaalrust " (artikel 14) en " andere meerprestaties mits inhaalrust " (artikel 15).
Met " normale werkelijke arbeid " wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust.
Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust.
Binnen de meerprestaties die recht geven op overloon wordt een onderscheid gemaakt tussen " meerprestaties zonder inhaalrust " (b.v. dringende arbeid aan machines, arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval), en " meerprestaties mits inhaalrust " (b.v. werken aan inventarissen en balansen, voorbereidend werk of nawerk,...).
Tenslotte zijn er de " andere meerprestaties mits inhaalrust " waarvoor geen overloon verschuldigd is omdat deze deel uitmaken van een regeling van de arbeid, maar wél aanleiding geven tot inhaalrust (b.v. in het kader van ploegenarbeid).
De aangifte van de inhaalrust veronderstelt dat de in de artikelen 14 en 15 bedoelde meerprestaties onbetaald zijn en in principe niet aangegeven worden.
Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties en wel om de hierna vermelde reden.
Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever.
```

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Artikel 16
De eerste bepaling van dit artikel definieert wat moet worden begrepen onder inhaalrust. Hierbij wordt geen onderscheid gemaakt naargelang deze inhaalrust toegekend wordt ingevolge de prestaties bedoeld in artikel 14, of ingevolge prestaties bedoeld in artikel 15.
Ten behoeve van de sociale zekerheid is het irrelevant onderscheid te maken binnen de inhaalrust naargelang de aard van de prestaties : in beide gevallen betreft het immers arbeidstijd, overeenstemmende met de in artikel 14 en/of 15 omschreven prestaties, die bezoldigd is en niet ten laste kan worden genomen door de sociale zekerheid.
De inhaalrustdagen waarop de werknemer recht heeft in het kader van een vermindering van de arbeidsduur (artikel 16, 3°), worden afzonderlijk gedefinieerd aangezien zij voor de vaststelling van het loon en voor de toekenning van sociale prestaties op een specifieke wijze behandeld worden. Anders dan de in artikel 16, 2° bedoelde inhaalrust zijn zij niet sowieso bezoldigd.
De afwezigheidsdagen die toegekend worden in de bouwsector op grond van het koninklijk besluit nr. 213 van 26 september 1983 of bij een binnen het paritair comité voor het bouwbedrijf afgesloten C.A.O. - in de huidige praktijk niet zelden verkeerdelijk als " vakantiedagen " gekwalificeerd - worden voortaan gedefinieerd als " inhaalrust bouwbedrijf " (artikel 16, 2°). Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering.
In haar advies over het koninklijk besluit tot het in overeenstemming brengen van sommige koninklijke besluiten merkt de Raad van State op dat de wijzigingen ingevolge de eenvormige definiëring geen voldoende rechtsgrond vinden in artikel 39 van de wet van 26 juli 1996.
Nochtans heeft de Ministerraad met het oog op vereenvoudiging en harmonisering eertijds geopteerd de bestaande regeling inzake vrijstelling van sociale zekerheidsbijdragen te behouden, met dien verstande dat zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen.
Dit impliceert niet alleen dat bedoelde dagen eenvormig gedefinieerd worden; maar dat zij tevens in de bestaande reglementeringen gelijkgesteld worden.
Artikelen 17, 18 en 19
Voormelde artikelen definiëren wat begrepen wordt onder afwezigheid op het werk wegens jaarlijkse vakantie. Er wordt een onderscheid gemaakt tussen " wettelijke vakantie " (artikel 17), " vakantie krachtens algemeen verbindend verklaarde C.A.O. " (artikel 18) en " bijkomende vakantie " (artikel 19).
De wettelijke vakantie wordt als dusdanig gedefinieerd omwille van de verschillende betalingsbron naargelang het gaat om een arbeider of een bediende (vakantiekassen of werkgever).
Bovendien kunnen de wettelijke vakantiedagen - anders dan de aanvullende of bijkomende vakantie - in de onderscheiden reglementeringen niet beschouwd worden als een loutere afwezigheid met behoud van loon.
Zo bijvoorbeeld gelden specifieke regels wat betreft de uitputting ervan alvorens ten laste te vallen van de sociale zekerheid.
De vakantiedagen toegekend bij algemeen verbindend verklaarde C.A.O. o.b.v. van artikel 6 van de gecoördineerde wetten op de jaarlijkse vakantie worden afzonderlijk gedefinieerd in artikel 18.
Aangezien de kwalificatie van de Vacantex-vakantiedagen als conventioneel aanvullende vakantiedagen een loonkostenverhoging van ongeveer 1 % zou betekenen, werd eertijds geopteerd de bestaande regeling te behouden.
De in artikel 19 gedefinieerde vakantie wordt aangeduid met de notie " bijkomende vakantie " om verwarring te vermijden met de notie " aanvullende vakantie voor jeugdige werknemers " zoals omschreven in de gecoördineerde wetten op de jaarlijkse vakantie. Er wordt geen onderscheid gemaakt naargelang deze vakantie toegekend wordt bij C.A.O. al dan niet afgesloten in een paritair orgaan.
Artikelen 20, 21 en 22
In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden : " de feestdag tijdens de arbeidsovereenkomst " (artikel 20, 1°), " de vervangingsdag van een feestdag " (artikel 21), " de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " (artikel 22) en " de feestdag na beëindiging van de arbeidsovereenkomst " (artikel 20, 2°).
De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust. Voor deze dagen worden geen uitkeringen toegekend.
De " feestdag na beëindiging van de arbeidsovereenkomst " en de " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " betreffen twee bijzondere types van dagen die ten behoeve van de sociale zekerheid onderscheiden worden van overige feestdagen en vervangingsdagen.
```

### working-time-definitions-royal-decree-2001 p-7d34726c0c99748eabbf6b6f (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Ofschoon deze dagen zich situeren in een periode waarin betrokkene in principe ten laste is van de sociale zekerheid worden voor deze dagen geen uitkeringen toegekend aangezien de werkgever verplicht is loon te betalen voor deze dagen.
De sector werkloosheid en de sector geneeskundige verzorging en uitkeringen brengen deze wel in rekening voor de berekening van de wachttijd.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### royal-decree-1974-04-18 p-eaa5a941b4d0181223921aff (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 14. <KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01> (De werkgever blijft gehouden tot betaling van :
1� het loon voor ��n feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot ��n maand in dienst van de onderneming is gebleven;
2� het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan ��n maand in dienst van de onderneming is gebleven.
Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling.) <KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>
Behalve in het geval waarin de arbeidsovereenkomst zou be�indigd worden ten gevolge van een staking, is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst be�indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be�indigt.
De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever.
```

### royal-decree-1974-04-18 p-8644b7f4f5d8ce5d4fd1e20e (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 15. De werknemer die voor een feestdag een vergoeding ontvangt op grond van de wetgeving betreffende de arbeidsongevallen of van die inzake de beroepsziekten, heeft alleen maar recht op het verschil tussen het loon, berekend overeenkomstig de bepalingen van hoofdstuk II, en de vergoeding die ter uitvoering van de voornoemde wetgevingen wordt betaald.
HOOFDSTUK IV. _ Slotbepalingen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-9d33aedcb62812ea4d5bc82a (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Tekst
```

### sunday-work-distribution-royal-decree-1987-12-03 p-bd3fc185309b11d252f44ad5 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Artikel 1. Dit belsuit is van toepassing op de werkgevers en de werknemers die onder de volgende paritaire comités ressorteren :
- het Paritair Comité voor de handel in voedingswaren, met uitsluiting van de werknemers die zijn tewerkgesteld aan activiteiten van de groothandel in voedingswaren;
- het Paritair Comité voor de zelfstandige kleinhandel;
- het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen;
- het Paritair Comité voor de grote kleinhandelszaken;
- het Paritair Comité voor de warenhuizen.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-dec4166fdf5f1ab63c6d56b9 (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Art. 2. De werknemers kunnen de ganse zondag worden tewerkgesteld in :
- de beenhouwerijen, de bakkerijen en de banketbakkerijen;
- de voedingswinkels die minder dan vijf werknemers per winkel in dienst hebben op het ogenblik waarop van de afwijking gebruik wordt gemaakt; worden als werknemers beschouwd de personen die normaal worden tewerkgesteld in de winkel en die ingeschreven moeten zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitoefent;
- de salons, tentoonstellingen, musea, jaarbeurzen, nijverheids- en landbouwtentoonstellingen, markten, optochten en sportmanifestaties, voorzover die tewerkstelling gebeurt buiten de lokalen van de onderneming en de aanhorigheden, zoals parking, opslagplaatsen voor goederen.
(- de dagbladondernemingen;
- ondernemingen die brandstof of olie voor autovoertuigen in 't klein verkopen, doch enkel wat de werknemers betreft, die met de verkoop zijn belast;
- de winkels van genees- en heelkundige toestellen;
- de tabakswinkels;
- de winkels van natuurlijke bloemen.) <KB 1989-05-18/31, art. 1, 002; Inwerkingtreding : 1989-06-11>
```

### sunday-work-distribution-royal-decree-1987-12-03 p-585fae5eb234cf519fc00fac (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Art. 3. (Omwille van bijzondere en voorbijgaande omstandigheden of ter gelegenheid van om het even welke manifestatie of van een braderij, kunnen de werknemers de ganse dag worden tewerkgesteld gedurende :
- drie zondagen per kalenderjaar, vrij te kiezen door de werkgever,
- drie bijkomende zondagen per kalenderjaar, vrij te kiezen door de werkgever, voor zover hij gebonden is door een collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan waaronder hij ressorteert, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen het bevoegde paritaire orgaan, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een collectieve arbeidsovereenkomst afsluiten, overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, welke de loon- en arbeidsvoorwaarden regelt voor de bijkomende zondagsprestaties in toepassing van dit punt; bij gebreke aan dergelijke collectieve arbeidsovereenkomst, afgesloten binnen de onderneming, en voor zover een ondernemingsraad of een syndicale afvaardiging is ingesteld in de betrokken onderneming, moet de werkgever, om werknemers tijdens de drie bijkomende zondagen tewerk te stellen, een individuele regeling afsluiten waarbij de bijkomende zondagsprestaties in toepassing van dit punt moeten vergoed worden aan een loon verhoogd met minstens 100 % in vergelijking met het loon verschuldigd voor de prestaties geleverd tijdens de week.) <KB 2007-11-27/30, art. 1, 003; Inwerkingtreding : 21-12-2007>
Deze werknemers kunnen enkel op zondag worden tewerkgesteld voorzover :
- zij vrijwilligers zijn;
- zij gewoonlijk worden tewerkgesteld in de winkel die overeenkomstig de wet van 22 juni 1960 tot invoering van een wekelijkse rustdag in handel en ambacht open mag zijn;
- zij ingeschreven zijn in het personeelsregister van de onderneming die haar activiteit in de winkel uitvoert.
Onverminderd de bepalingen van de wet van 22 juni 1960, brengt de werkgever, die gebruik wenst te maken van de bij dit artikel voorziene afwijking, ten minste vierentwintig uren vooraf de inspecteur-districtshoofd van de Inspectie van de sociale wetten, bevoegd voor de plaats waar de winkel gelegen is, en de vakbondsafvaardiging op de hoogte.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-6248f754dc1d1100fc7dcdc9 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Art. 4. Het koninklijk besluit van 30 december 1920 waarbij de aan winkeliers en haarkappers verleende toelating, om hun personeel 's zondagsmorgens voor de arbeid te mogen gebruiken, wordt ingetrokken voor de gemeenten Anderlecht, Oudergem, Brussel, Elsene, Etterbeek, Koekelberg, Laeken, Schaarbeek, Sint-Gillis, Sint-Jans-Molenbeek, Sint-Joost-ten-Node, Sint-Lambrechts-Woluwe, Sint-Pieters-Jette, Ukkel, Vorst en Watermaal-Bosvoorde en het koninklijk besluit van 9 oktober 1922 houdende verbod, voor haarkappers en winkeliers der steden Gent, Luik en voorsteden alsmede voor winkeliers der stad Antwerpen en voorsteden, om hun personeel voortaan 's zondagsmorgens voor de arbeid te gebruiken worden opgeheven.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-0fbcf171193685f95218915b (cited by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Art. 5. Dit besluit treedt in werking op 15 december 1987.
```

### sunday-work-distribution-royal-decree-1987-12-03 p-8762642ded1f0d5e368f3131 (context by lk-39b8ad1f-1ddb-400d-807d-d98cae8550fd)

```text
Art. 6. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### working-time-definitions-royal-decree-2001 p-02c9c0178dd6473ace0dd9b4 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 1. § 1. Dit besluit is van toepassing in de volgende regelingen van sociale zekerheid :
1° alle regelingen opgesomd in artikel 21, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
2° alle regelingen betreffende de heffing en de inning van de bijdragen en andere inkomsten die tot de financiering van voormelde regelingen bijdragen.
§ 2. Dit besluit vindt toepassing op de werknemers en werkgevers. Voor die toepassing wordt verstaan onder :
1° " werknemer " : de persoon die door een arbeidsovereenkomst met een werkgever verbonden is en op wie de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders toepassing vindt;
2° " werkgever " : de natuurlijke persoon of rechtspersoon die de onder 1° vermelde personen tewerkstelt, alsook de derde die in de plaats treedt van de werkgever voor de verplichtingen betreffende de inschrijving, aangifte en betaling van de bijdragen wanneer een gedeelte van het loon door tussenkomst van een derde wordt betaald aan de onder 1° vermelde personen.
Worden voor de toepassing van dit besluit geacht werknemers of werkgevers te zijn en partij te zijn bij een arbeidsovereenkomst, de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders.
HOOFDSTUK II. - Algemene bepalingen.
```

### working-time-definitions-royal-decree-2001 p-05cd652aaa4b3a4292c36500 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 2. De arbeidstijdgegevens kunnen in uren en/of in dagen en/of in periodes worden vastgesteld.
Voor de toepassing van het eerste lid wordt verstaan onder :
1° " uur " : de tijdsspanne gelijk aan één vierentwintigste van een dag en/of de vergelijkbare tijdsspanne die in de betrokken onderneming of bedrijfstak als tijdseenheid wordt aangewend;
2° " dag " : de kalenderdag of, indien de aaneensluitende arbeidsprestatie gespreid is over twee kalenderdagen, de op elkaar aansluitende daggedeelten van beide kalenderdagen;
3° " periode " : het ononderbroken tijdvak begrensd door een begin- en einddatum waarbinnen een bepaalde gebeurtenis zich voordoet.
```

### working-time-definitions-royal-decree-2001 p-ba2aad478cc481ede5624fe7 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 3. Onder " begindatum van de arbeidsovereenkomst " wordt verstaan de datum waarop de arbeidsovereenkomst in werking treedt.
```

### working-time-definitions-royal-decree-2001 p-847b83319552133cb977c80f (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 1
Dit artikel bepaalt het materieel toepassingsgebied van het besluit, meer bepaald ten behoeve van welke sociale zekerheidsregelingen arbeidstijdgegevens eenvormig gedefinieerd worden.
De notie " sociale zekerheid " wordt hier beperkt opgevat en bevat :
- de regeling betreffende de heffing en de inning van de bijdragen;
- de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen).
De wijziging van deze regelingen in functie van deze eenvormige definiëring maakt het voorwerp uit van twee afzonderlijke koninklijke besluiten en een ministerieel besluit tot het in overeenstemming brengen van de sociale zekerheid.
Behoren geenszins tot de " sociale zekerheid " bedoeld in artikel 1 :
- het stelsel der zelfstandigen;
- de overzeese sociale zekerheid;
- de sociale bijstandsregelingen.
De eenvormige definiëring strekt zich niet uit tot voormelde regelingen.
De Raad van State wijst op de rechtsonzekerheid die de toepassing van dit besluit kan meebrengen gelet op het materieel toepassingsgebied. Dit lijkt ons nochtans voldoende afgebakend aangezien het aansluit bij de regelingen bedoeld in artikel 2, eerste lid, 1°, a) en g) van de Kruispuntbankwet.
Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt.
Voor de toepassing van onderstaand besluit worden de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders, geacht werknemers of werkgevers te zijn en geacht partij te zijn bij een arbeidsovereenkomst.
Deze bepaling heeft in de eerste plaats tot gevolg dat het personeel toepassingsgebied van onderstaand besluit volledig afgestemd wordt op het personeel toepassingsgebied van de wet van 27 juni 1969. Bovendien wordt zo vermeden dat in elk artikel moet worden verwezen naar de specifieke modaliteiten en regelgeving voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
```

### working-time-definitions-royal-decree-2001 p-9ab7cc90974acad637eb8c05 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 2
Dit artikel bepaalt de wijze waarop arbeidstijd uitgedrukt wordt : niet alleen in " dagen ", maar ook in " uren " en " periodes ".
In de huidige reglementeringen zijn een aantal rekenregels voorzien voor de berekening van het aantal in aanmerking te nemen dagen.
Probleem hierbij is dat deze regels geconcipieerd zijn vanuit de optiek van een voltijdse tewerkstelling in een vijfdagenweek, terwijl een dergelijke tewerkstelling niet meer als regel kan beschouwd worden.
In de sectoriële reglementeringen worden een aantal rekenregels ingeschreven voor de vaststelling van het aantal in aanmerking te nemen dagen.
Aangezien voor de voltijdse werknemers de arbeidstijd in dagen zal vermeld worden, gebeurt de vaststelling van het in aanmerking te nemen dagen in functie van het aantal dagen van tewerkstelling voorzien in de arbeidsregeling (artikel 11), of indien het geen vast aantal dagen per week betreft, in functie van het aantal dagen van tewerkstelling van de maatpersoon (artikel 7, 2°).
[Voor de deeltijdse werknemers zal de arbeidstijd in uren en dagen vermeld worden].
Op het tekstvoorstel van de Raad van State tot aanpassing van artikel 2 wordt niet ingegaan aangezien het probleem van terminologische volledigheid in functie van het soort arbeidsverhouding zich eveneens stelt ten aanzien van andere begrippen en artikelen.
De voorgestelde wijze van aanpassing komt niet tegemoet aan de terminologische verscheidenheid in de huidige sectoriële reglementeringen.
Aangezien het onmogelijk is op dit punt exhaustief te zijn, alsook met het oog op de leesbaarheid van de bepalingen, werd geopteerd voor een algemene bepaling in artikel 1, § 2. Deze bepaling impliceert dat de gebruikte terminologie ruim geïnterpreteerd moet worden in functie van het soort arbeidsverhouding.
Op deze wijze wordt vermeden dat in elke artikel moet worden verwezen naar de specifieke modaliteiten voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
Artikelen 3 tot 11
Deze artikelen definiëren een aantal arbeidstijdgegevens die slechts éénmalig moeten aangegeven worden : de werkgever dient deze gegevens in principe niet opnieuw te herhalen bij een volgende periodieke aangifte.
Met " begindatum van de arbeidsovereenkomst " wordt bedoeld : de datum waarop de arbeidsrelatie aanvangt ongeacht de datum waarop de overeenkomst gesloten wordt.
De datum van het einde van de arbeidsovereenkomst zoals gedefinieerd in artikel 4 kan slechts worden opgegeven wanneer de arbeidsovereenkomst effectief beëindigd wordt.
De voorziene datum van het einde van de arbeidsovereenkomst zoals gedefinieerd in artikel 5 kan slechts worden opgegeven in geval van een arbeidsovereenkomst van bepaalde duur, of in geval van opzegging van een arbeidsovereenkomst van onbepaalde duur waarvan de opzeggingstermijn nog niet beëindigd is.
De artikelen 6 en 7 bepalen wat begrepen wordt onder gemiddelde wekelijkse arbeidsduur van respectievelijk de werknemer en de maatwerknemer.
Het betreft hier het gemiddeld aantal uren dat de betrokkene geacht wordt arbeid te verrichten, los van eventuele schorsingen van de arbeidsovereenkomst.
Voor voltijdse tewerkstellingen met een niet-vast aantal dagen per week, wordt de maatpersoon gedefinieerd als zijnde het aantal dagen waarop de werknemer geacht wordt arbeid te verrichten. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal aantal in aanmerking te nemen dagen.
[Volledigheidshalve wordt opgemerkt dat voor de deeltijdse werknemers de arbeidstijdgegevens in uren en dagen worden aangegeven].
```

### working-time-definitions-royal-decree-2001 p-2d14446d5496aa26a5d2f123 (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 8. Onder " normaal werkrooster van de betrokken werknemer " wordt verstaan een rooster waarin aangeduid worden de dagen en uren waarop de betrokken werknemer normaal geacht wordt arbeid te verrichten en te rusten.
```

### working-time-definitions-royal-decree-2001 p-332ed8e7de355e7016f93c8a (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 9. Onder " voltijdse werknemer " wordt verstaan :
1° de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet;
2° de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;
3° de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster.
```

### working-time-definitions-royal-decree-2001 p-bcf6620a77a44ab2732e4f4b (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 10. Onverminderd artikel 9, 2°, wordt onder " deeltijdse werknemer " verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
```

### working-time-definitions-royal-decree-2001 p-8863390b3ad52f16fd46a5b0 (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 4. Onder " einddatum van de arbeidsovereenkomst " wordt verstaan de datum waarop de arbeidsovereenkomst ophoudt te bestaan.
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-c2141e9ee0b1ee7942b44545 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-7969b13e5276744cd56138c7 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie.
Daarnaast bestaat eveneens behoefte aan gegevens die geen betrekking hebben op de uitvoering, schorsing of beëindiging van de arbeidsovereenkomst en die ter beschikking zijn van een sociale zekerheidsinstelling (b.v. dagen gecontroleerde werkloosheid, dagen gedekt door een ZIV-uitkering,...) of een andere overheidsinstelling (b.v. afwezigheden wegens oproeping, wederoproeping, dienst gewetensbezwaarde,...).
Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit.
Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte - hetzij de trimestriële, hetzij bij wijze van bijlage bij de aangifte van een sociaal risico. Sommige definities zijn bedoeld met het oog op de aangifte ervan bij middel van bijlage bij de aangifte van een sociaal risico, niettegenstaande voor de trimestriële RSZ-aangifte geen aparte codes noodzakelijk zijn. Zo bijvoorbeeld worden verschillende soorten arbeidstijd gedekt door loon gedefinieerd (kort verzuim, dwingende reden, gewaarborgd dagloon, technische stoornis en sluiting leefmilieu), niettegenstaande deze onder één code aangegeven kunnen worden.
4. Onderzoek van de artikelen
```

### working-time-definitions-royal-decree-2001 p-1b994f21f1c9887cb802b504 (cited by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 69. De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities. De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad.
```

### working-time-definitions-royal-decree-2001 p-35f3e7f1003edaec5652d066 (cited by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 70. Dit besluit treedt in werking op een door de Koning te bepalen datum.
(Nota : Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1)
```

### working-time-definitions-royal-decree-2001 p-21c7c44e016d185fa760d358 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 71. Onze Minister van Werkgelegenheid, Onze Minister van Sociale Zaken en Pensioenen, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### working-time-definitions-royal-decree-2001 p-c0522192dfb581fabeba0be0 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 68. Onder " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " wordt verstaan het beëindigen van de arbeidsovereenkomst waarvoor de werkgever aan de werknemer een vergoeding verschuldigd is in toepassing van artikel 20 van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardiging van het personeel der ondernemingen.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-fc1c4325b62d3bf7b7bdc380 (cited by lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 14.§ 1.In de andere kleinhandelszaken dan die waarin de zondagsarbeid toegelaten werd in uitvoering van artikel 13, mogen de werknemers 's zondags van 8 uur 's morgens tot 's middags worden tewerkgesteld.
Nochtans kan de Koning in bepaalde gemeenten :
1° deze tewerkstelling op zondag verbieden of de duur ervan beperken;
2° deze tewerkstelling op zondag gedurende ten hoogste zes weken per jaar toelaten op andere uren of gedurende een groter aantal uren dan bepaald in het eerste lid, wanneer bijzondere omstandigheden dit vorderen.
§ 2. [1 In badplaatsen, luchtkuuroorden en toeristische centra mogen de werknemers 's zondags tewerkgesteld worden in kleinhandelszaken en kapperssalons, op voorwaarde dat de tewerkstelling op zondag in toepassing van deze paragraaf voor elke individuele werknemer wordt beperkt tot 39 zondagen per kalenderjaar.
De Koning bepaalt wat moet worden verstaan onder badplaatsen, luchtkuuroorden en toeristische centra, met inbegrip van de voorwaarden en de procedure voor erkenning van badplaatsen, luchtkuuroorden en toeristische centra.]1
----------
(1)<W 2018-10-11/19, art. 2, 041; Inwerkingtreding : 10-11-2018>
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-4d4df839-871a-46bc-9d47-8934e505843d)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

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

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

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

### scriptural-wage-payment-royal-decree-1986-03-05 p-904828c5f2299f8b4c74bf22 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Tekst
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-95c9d2c4246e69f302e6fbd9 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Artikel 1.§ 1. De betaling van het loon in giraal geld geschiedt uitsluitend door middel van :
1° [1 ...]1;
2° een circulaire check of
3° een overschrijving op een bank- of postcheckrekening.
§ 2. Bij betaling van het loon in giraal geld heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening.
----------
(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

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

### unemployment-royal-decree-1991 p-ae8779dc25c0b4adcddaad6a (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden.
Een activiteit wordt voor de toepassing van het eerste lid, 1°, slechts beschouwd als een activiteit die beperkt is tot het gewone beheer van het eigen bezit indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de activiteit is niet daadwerkelijk ingeschakeld in het economisch ruilverkeer van goederen en diensten en wordt niet uitgeoefend met het oog op het verkrijgen van een opbrengst;
2° door de activiteit wordt de waarde van het bezit in stand gehouden of slechts in beperkte mate verhoogd;
3° de activiteit brengt door haar omvang het zoeken naar en het uitoefenen van een dienstbetrekking niet in het gedrang.
----------
(1)<KB 2022-07-30/10, art. 5, 305; Inwerkingtreding : 01-10-2022>
(2)<KB 2023-01-19/08, art. 1, 310; Inwerkingtreding : 07-02-2023>
(3)<KB 2024-06-20/02, art. 2, 321; Inwerkingtreding : 01-10-2022>
```

### unemployment-ministerial-decree-1991 p-5440eedbdc4c04b48bc75f61 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 17. Wanneer niet voldaan werd aan de voorwaarden van artikel 16, tweede lid, 2°, worden de arbeidsdagen waavoor een loon werd betaald waarop de voorgeschreven inhoudingen voor de sociale zekerheid, niet of slechts ten dele werden verricht, niettemin in aanmerking genomen, met uitwerking op de datum van de uitkeringsaanvraag, indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de arbeidsprestaties werden verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming;
2° de werknemer levert het bewijs dat de werkgever werkelijk de ontbrekende inhoudingen aan de bevoegde instelling heeft gestort.
HOOFDSTUK V. - Bepalingen ter uitvoering van de artikelen 45, 46, 51 en 55 van het koninklijk besluit, betreffende de vereiste onvrijwillig zonder arbeid en zonder loon te zijn.
Afdeling I. - Zonder loon zijn.
```

### unemployment-ministerial-decree-1991 p-3307f104f5ebc0f2e7d7b0b5 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 18. <MB 2006-07-31/31, art. 1, 077; Inwerkingtreding : 01-08-2006> § 1. Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau.
De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan en de identiteit van de partijen, de aard, de duur, de frequentie en de plaats van het werk vermelden en door beide partijen ondertekend worden.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in § 3, opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
§ 3. De directeur kan zijn akkoord weigeren, inzonderheid wanneer de tewerkstelling of haar verlenging tot gevolg zou hebben dat de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen of wanneer de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die gewoonlijk door vrijwilligers wordt verricht.
§ 4. Een vergoeding of een materieel voordeel, toegekend aan een werkloze, wordt voor de toepassing van artikel 45, eerste lid, 2°, en van artikel 46 van het koninklijk besluit buiten beschouwing gelaten indien de navermelde voorwaarden gelijktijdig vervuld zijn :
1° het voordeel wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé-persoon of sportieve activiteiten als amateuristische sportbeoefenaar;
2° het voordeel dekt de kosten die door de werkloze in het kader van de voormelde activiteit werden gemaakt of het voordeel wordt door de fiscale wetgeving beschouwd als een niet belastbaar voordeel;
3° er werd voldaan aan de vereisten van §§ 1 tot 3 of de Rijksdienst heeft op eigen initiatief of op vraag van een belanghebbende overheid of vereniging, voorafgaandelijk op algemene wijze vastgesteld dat de betreffende activiteiten beantwoorden aan de omschrijving van punt 1° en dat de voordelen die worden toegekend in het kader van de betreffende activiteit voldoen aan de vereisten van punt 2°.
In de situatie bedoeld in het eerste lid, 3°, kan de Rijksdienst zijn algemene toelating afhankelijk stellen van de naleving van bepaalde voorwaarden; daarbij kan beslist worden dat bepalingen van § 1 inzake de aangifte en van de §§ 2 en 3 inzake het akkoord van de directeur, verder toepasselijk blijven.
```

### unemployment-ministerial-decree-1991 p-1920858742278a965f7bd775 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 19.[1 [3 De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de werkloze die, overeenkomstig artikel 152quinquies van het koninklijk besluit, deze studies, opleiding,stage of leertijd mag volgen met behoud van de uitkeringen voor zover hij de studies, opleiding, stage of leertijd effectief volg]3.
De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de persoon met wie de werkloze samenwoont [3 ...]3.
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
In afwijking van de vorige leden, wordt een studiebeurs waarop inhoudingen voor de sociale zekerheid worden verricht wel als een loon beschouwd.
In afwijking [2 van het eerste [3 en tweede]3]2, worden de voordelen die toegekend zijn in het kader, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, beschouwd als loon in hoofde van de werkloze en in hoofde van de persoon met wie de werkloze samenwoont wanneer de activiteit die deze voordelen verschaft, wordt uitgeoefend in het kader van een arbeidsovereenkomst of wordt uitgeoefend als zelfstandige.]1
----------
(1)<MB 2017-10-08/08, art. 2, 114; Inwerkingtreding : 16-11-2017>
(2)<MB 2019-06-23/06, art. 1, 120; Inwerkingtreding : 15-07-2019>
(3)<MB 2022-06-21/06, art. 1, 123; Inwerkingtreding : 01-09-2022>
```

