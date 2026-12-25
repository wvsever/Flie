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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61

- inputSha256: `f52c072f7ab6e864d719787cbf364c0ceaccb735c50bef72ada2c0798517a9f1`
- dependencyDigests: `{}`
- passages: nar-cao-98-binding-royal-decree-2009-06-28/p-7951e68d5925203bd4b7c35e (context), nar-cao-98-binding-royal-decree-2009-06-28/p-5195610e57855aa4aa3f4587 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-b89479c0846d006c68adc35c (context), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (context), nar-cao-98bis-binding-royal-decree/p-6891c9f6ec69da4b5660810c (context), nar-cao-98bis-binding-royal-decree/p-e3d9287a0b6471a1e66c35aa (cited), nar-cao-98bis-binding-royal-decree/p-7a34097b7b3ca0860d51fd29 (context), nar-cao-98bis-binding-royal-decree/p-0325a09598a7521f177c334c (context), nar-cao-98bis-binding-royal-decree/p-8f064015c3def3e5ce308fdd (cited), nar-cao-98bis-binding-royal-decree/p-76449a3798067eaa40976d30 (context), nar-cao-98bis-binding-royal-decree/p-a223af9fdb541f796edc7bd8 (context), nar-cao-98bis-binding-royal-decree/p-43b41a0812ed56aa7fc19e24 (cited), nar-cao-98bis-binding-royal-decree/p-cfff90b2af1812ffddc76f8f (context), nar-cao-98-eco-cheques-coordinated/p-8306d6562885e875a9aee640 (context), nar-cao-98-eco-cheques-coordinated/p-c4ac6378a506c53a153dc4e8 (cited), nar-cao-98-eco-cheques-coordinated/p-68455a30b6bdfe91ebc317c1 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-ca01f3724b1f31c26668eb19 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-09e8d20d1e90c7302fe01e7d (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-c2a2fac6a61a2609eb50fb84 (context), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (context), rsz-royal-decree-1969/p-07b3d2990cf0800dbe7b6f71 (cited), rsz-royal-decree-1969/p-24bfc322aa12f17f5075c825 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61","kind":"obligation","title":"National CAO no. 98 arts. 5 and 5bis (generally binding): when eco-cheques are first issued the employer informs the workers of the list of products and services; a worker who leaves is told, together with the information given to him, how many eco-cheques are still due and when they will actually be issued (art. 5bis from 1 January 2011)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-5195610e57855aa4aa3f4587","quote":"Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst."},{"id":"e2","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009"},{"id":"e3","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-e3d9287a0b6471a1e66c35aa","quote":"Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven."},{"id":"e4","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-8f064015c3def3e5ce308fdd","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010"},{"id":"e5","sourceId":"nar-cao-98bis-binding-royal-decree","passageId":"p-43b41a0812ed56aa7fc19e24","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e6","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-c4ac6378a506c53a153dc4e8","quote":"Als de ecocheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met"},{"id":"e7","sourceId":"nar-cao-98-eco-cheques-coordinated","passageId":"p-c4ac6378a506c53a153dc4e8","quote":"aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief"},{"id":"e8","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-09e8d20d1e90c7302fe01e7d","quote":"Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater in het koninklijk besluit van 28 november 1969"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>"},{"id":"e10","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The employer that grants eco-cheques.","evidenceIds":["e1","e2"]},"action":{"text":"Informs the workers concerned, by all useful means, of the content of the list of products and services when eco-cheques are first issued to them; and informs a worker who leaves of the number of eco-cheques still to be granted to him and of the moment they will actually be issued.","evidenceIds":["e1","e3","e6","e7"]},"conditions":[{"text":"The departure notice is given at the same time as the information given to the leaving worker ('tegelijk met de hem bezorgde informatie'); the agreement does not say which information that is.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 5 (art. 7 in the 2009 Gazette annex) applies since CAO 98 took effect on 1 March 2009, the day on which art. 19quater of the RSZ royal decree of 28 November 1969 entered into force (art. 9 of the Gazette annex, art. 7 of the coordinated text). CAO 98 was made generally binding by royal decree of 28 June 2009, published on 13 July 2009; under art. 32 of the Act of 5 December 1968 that decree takes effect from the agreement's entry into force, less than a year earlier, so also from 1 March 2009. Art. 5bis was inserted by 98bis, in force 1 January 2011, made binding by royal decree of 24 March 2011.","evidenceIds":["e2","e4","e5","e8","e9","e10","e11","e12"]}],"limitations":["Sources: nar-cao-98-binding-royal-decree-2009-06-28 (Gazette annex, art. 7 there), nar-cao-98bis-binding-royal-decree (art. 1 of 98bis) and nar-cao-98-eco-cheques-coordinated (arts. 5 and 5bis). Read 9 December 2026. The list itself changed many times; the current one is that of 98/12 from 1 June 2026 (lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad).","No form or deadline is set for either notice; the coordinated text and the Gazette annexes agree on the wording, apart from the spelling 'eco-cheques'/'ecocheques' and the article numbering (lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13).","For Flie: out of scope unless a company asks for a departure notice; Flie does not grant or track eco-cheques. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e5","e4","e8"],"note":"Latest part: art. 5bis (notice to a leaving worker), inserted by agreement no. 98bis, in force on 1 January 2011. The art. 5 notice applies from 1 March 2009, the start of agreement no. 98."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da0cd4b4-f880-4e12-8697-9271ec395743

- inputSha256: `adff6cd7983a2e2ba291c0a5f49bbdfa0ac639c159ed34439ed883865ea82bf8`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), recovery-code-art-53/p-d6e0acba46cb3ad2b05c47d9 (context), recovery-code-art-53/p-8bce7cf4f3abf43d13f95723 (cited), recovery-code-art-53/p-afe61522f3eb5d75bc6b93d7 (context), recovery-code-art-53/p-efde5a5d86f4272bc982dfee (cited), recovery-code-art-53/p-8e32324d6420a081a27645cc (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da0cd4b4-f880-4e12-8697-9271ec395743","kind":"definition","title":"PC 124 construction agency is a subcontractor for Art. 30bis of the Act of 27 June 1969 and for tax chain liability (agreement cites Art. 400 ff. WIB 92; the statutory subcontractor definitions in Art. 30bis § 1, 4° and Recovery Code Art. 53, 4° also cover making workers available)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e3","sourceId":"recovery-code-art-53","passageId":"p-8bce7cf4f3abf43d13f95723","quote":"‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e4","sourceId":"recovery-code-art-53","passageId":"p-efde5a5d86f4272bc982dfee","quote":"Art. 53 treedt in werking op 01.01.2020"},{"id":"e5","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:"},{"id":"e6","sourceId":"recovery-code-art-53","passageId":"p-8e32324d6420a081a27645cc","quote":"Inwerkingtreding op 07.01.2022."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"A construction temporary work agency that makes agency workers available to a construction undertaking for works on immovable property.","evidenceIds":["e1"]},"action":{"text":"Is treated as a subcontractor of that construction undertaking for the purposes of Art. 30bis of the Act of 27 June 1969 and Art. 400 et seq. of the Income Tax Code 1992.","evidenceIds":["e1"]},"conditions":[{"text":"The agency workers carry out works on immovable property.","evidenceIds":["e1"]},{"text":"Statute: art. 30bis, § 1, 4° of the Act of 27 June 1969 and art. 53, 4° of the Code on amicable and forced recovery (for its arts. 54 to 59, in force 1 January 2020) define a subcontractor as anyone who undertakes, for a price, to perform or have performed the work entrusted to the contractor or a part of it, or to make workers available for it.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 26 October 2015 making binding the PC 124 collective agreement of 4 December 2014 (in force 1 October 2014, indefinite duration per Art. 17). Later amendments, replacement or termination of the agreement, and the current consolidated version were not verified.","Statutory basis checked (LR5): an agency that undertakes, for a price, to make workers available for the contractor's work falls within the subcontractor definition of art. 30bis, § 1, 4° of the Act of 27 June 1969 and of art. 53, 4° of the Recovery Code (e2, e3), so its status does not rest on the collective agreement alone. The agreement still cites art. 400 ff. WIB 92; the tax chain-liability definitions now archived are those of Recovery Code art. 53 for its arts. 54 to 59, in force 1 January 2020 (e4, e5). The repeal or current wording of art. 400 ff. WIB 92 is not in an archived text and was not verified. Check RSZ/FOD Financiën guidance before modelling an agency as a subcontractor in withholding checks.","LR5 improvement 2026-12-11: after review of package lp-19b7dccc9c897863765de502, added the statutory subcontractor definitions (art. 30bis, § 1, 4° Act of 27 June 1969; art. 53, 4° Recovery Code, in force 1 January 2020) and replaced the open question on whether the agreement alone settles the scope; title no longer presents art. 400 WIB 92 as the current tax rule.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-07","evidenceIds":["e4","e6","e7"],"note":"Three texts are used. The collective agreement on agency work in joint committee 124 is in force from 1 October 2014 (art. 17). Art. 30bis § 1, 4° of the Act of 27 June 1969 carries no later marker of its own. Art. 53 of the Recovery Code applies from 1 January 2020, and the version quoted from 7 January 2022, which is the date used. The agency was treated as a subcontractor under the agreement before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5309b0e4-be5c-462b-ac73-1713538c8623

- inputSha256: `a58867d06e075b3af0bbbac94b8d91d66c5e6b4d13045cf816c2f30b567caf85`
- dependencyDigests: `{}`
- passages: pc124-barema-a-2026-02-01/p-5293f9767862e09d18246b3f (cited), pc124-barema-a-2026-02-01/p-1bf76ba01393078b0c34828f (context), pc124-barema-a-2026-02-01/p-7182b9587c0d1a74a9359b8f (cited), pc124-barema-a-2026-02-01/p-124264878b46b04bf235a62c (context), pc124-barema-a-2026-02-01/p-f6262d52a22b583cbce2914a (context), pc124-barema-a-2026-02-01/p-8f4aa5205636d91580a29c37 (cited), pc124-barema-a-2026-02-01/p-a6bfd2542f1edef55c035ef0 (context), pc124-barema-a-2026-02-01/p-7cba584290d00054aef05195 (context), pc124-barema-a-2026-02-01/p-eb7e786bb257c8101225f889 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5309b0e4-be5c-462b-ac73-1713538c8623","kind":"financial","title":"PC 124 travel-cost scale A (train) from 1 February 2026: weekly commuting amount and daily mobility allowance of EUR 0.0870 per km from 5 km","actor":{"text":"PC 124 employer of manual workers, or of young people employed under a contract in a dual learning scheme (art. 1 of the travel CAO), who commute by train (scale A).","evidenceIds":["e2","e10","e13"]},"action":{"text":"Scale A gives, per distance in km as shown on the train card or on the NMBS website (arts. 4 and 5 § 2 of the travel CAO of 30 September 2019), a weekly amount for daily travel (\"Déplacement quotidien – Montant hebdomadaire\") and a daily mobility allowance (\"Indemnité de mobilité – Montant journalier\").","evidenceIds":["e3","e4","e11","e12"]},"conditions":[{"text":"The table gives no mobility allowance amount for 1 to 4 km; the daily mobility allowance column starts at 5 km.","evidenceIds":["e5"]},{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs. For them only the daily mobility allowance column of scale A applies, not the weekly amount.","evidenceIds":["e13"]},{"text":"The mobility allowance is due only where the actual total distance travelled per day is at least 10 km (art. 5, § 1, of the travel CAO).","evidenceIds":["e14"]}],"timing":[{"text":"Scales valid from 1 February 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Weekly amount examples: 1-3 km EUR 14.30; 4 km EUR 15.50; 5 km EUR 16.80; 10 km EUR 22.20; 40 km EUR 53.00; 90 km EUR 85.00; 150 km EUR 123.00.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Daily mobility allowance examples: 5 km EUR 0.4350; 10 km EUR 0.8700; 40 km EUR 3.4800; 90 km EUR 7.8300; 150 km EUR 13.0500 — each equal to EUR 0.0870 times the km in the rows checked (arithmetic by the researcher, not stated in the source).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-ae4b8ab095472822ecbd12198e017282 (4 passages, all read; rows 1-11, 32-44, 85-97 and 134-150 are in the assigned passages; the other rows were not individually checked). The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output of the archived PDF: column 1 distance in km, column 2 weekly amount, column 3 daily mobility allowance; rows 1-4 have no third value. The table ends at 150 km. Art. 5, § 2, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-954001785c527da755c820e5) sets the train mobility allowance at EUR 0.0870 times the kilometres shown on the train card or the NMBS website, and art. 5, § 1, makes it due only where the actual total daily distance is at least 10 km, which would fit the column starting at 5 km if the distance is one-way (an inference, not stated in the source); the amending CAOs of 26 June 2023 (pc124-cao-2023-06-26-travel: art. 5, § 4, art. 6 and art. 10) and 5 February 2026 (pc124-cao-2026-02-05-travel: arts. 1, 6 and 10) do not change these paragraphs or art. 4. Arts. 3 and 4 of the travel CAO define the scale A distance as the number of kilometres shown on the train card or on the NMBS website; neither the CAO nor the table says in so many words whether that is the one-way distance. How the weekly amount relates to the actual train-ticket price (e.g. a percentage of the season ticket) is not stated in the table and was not verified.","The deposited text of the agreement of 5 February 2026 (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); no royal decree making that agreement generally binding is archived.","Amounts are a secondary-source copy valid from 1 February 2026; later indexation (the scales are periodically adjusted) was not verified. Flie computes no pay and must not use these figures as current rates without the company's confirmation. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026"},{"id":"e2","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN"},{"id":"e3","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"Distance en km Déplacement quotidien Indemnité de mobilité"},{"id":"e4","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"Montant hebdomadaire Montant journalier"},{"id":"e5","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"1 14,30\n2 14,30\n3 14,30\n4 15,50\n5 16,80 0,4350"},{"id":"e6","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"10 22,20 0,8700"},{"id":"e7","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-7182b9587c0d1a74a9359b8f","quote":"40 53,00 3,4800"},{"id":"e8","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-8f4aa5205636d91580a29c37","quote":"90 85,00 7,8300"},{"id":"e9","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-eb7e786bb257c8101225f889","quote":"150 123,00 13,0500"},{"id":"e10","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-7182b9587c0d1a74a9359b8f","quote":"CONSTRUCTION/BOUW - CP/PC 124"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e1"],"note":"Start of the scales quoted, as printed on the archived table: valid from 1 February 2026. The allowance of EUR 0.0870 per km and the 10 km limit come from the older travel agreement of 30 September 2019. Earlier scales had other weekly amounts."},"applicationUntil":{"status":"UNKNOWN","note":"No end date on the archived scale. The amounts hold until new scales are published; none is archived."},"verifiedOn":"2026-12-24"}}
```

## lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7

- inputSha256: `ef212880e4f249c63e2dee0d63452b047ca0cd14bf746ba57b93bd77d13f8634`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (context), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (cited), pc124-cao-2005-12-22-working-time/p-e01ff46dd78e982d372cd5bf (context), pc124-cao-2005-12-22-working-time/p-c603a1be3a8cc33ef0680fda (cited), pc124-cao-2005-12-22-working-time/p-c0f2017e5c781754fcb167da (cited), pc124-cao-2005-12-22-working-time/p-61f2e0d234069b6ac9b02bf4 (context), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-cao-2011-07-01-working-time-organisation/p-914bbe914c8d0e05377b1a87 (context), pc124-cao-2011-07-01-working-time-organisation/p-919eccf3fff6dcfeb8e4deb9 (cited), pc124-cao-2011-07-01-working-time-organisation/p-09e1be44690f30373df69aa8 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2011-07-01-working-time-organisation/p-43ceea5405c0ffdf8ecfe1ac (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-896125e6c9014f1f02b95eea (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-5ffed23d5deb421d037482e2 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-9d7f398e470e16ea93a019ef (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-b2ac88b994944e972242086f (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-1ca1c7aaf755574267429a59 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-5daf6a29bdcac9f6052b4145 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-48bde2dd6b3a38eb4319c582 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7","kind":"obligation","title":"PC 124 working-time CAO 2005 art. 10 (full-time workers): as written, a 9-hour day under the pre-2008 art. 7 RD no. 213 needs union-delegation majority consent, 30-day reply, then sector conciliation, and since 1 January 2011 also depends on conditions such as the worker's voluntary participation; current art. 7 § 1 itself requires prior majority agreement for the first 130 extra hours","actor":{"text":"Employer of a PC 124 undertaking with a union delegation that wants to use the regime of art. 7 of royal decree no. 213 of 26 September 1983 for full-time manual workers (CAO art. 5). The CAO describes that regime as setting the daily working time at 9 hours, which is art. 7 as it stood before its replacement from 26 June 2008.","evidenceIds":["e1","e2","e3","e14","e24","e16"]},"action":{"text":"As written in the CAO: needs the agreement of the majority of the union delegation members; the delegation has 30 days to respond, and if it does not respond the employer may apply the regime. If it reacts and no agreement is reached within that period, the employer asks for the intervention of the PC 124 conciliation bureau through a signatory organisation. In addition, since 1 January 2011 the introduction of the regime depends on observing the conditions of application added to art. 10 § 2 by the CAO of 1 July 2011 (see conditions), so consent or silence of the delegation is not enough on its own. Under art. 7 § 1 of royal decree no. 213 as in force (since 20 May 2010), the employer must obtain the prior agreement of the majority of the union delegation for the first 130 hours by which the working-time limits are exceeded; the statute is the default reading, so the CAO's rule that silence lets the employer apply the regime cannot be relied on as that prior agreement without advice.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e20","e21","e27","e28","e29","e30","e31","e32"]},"conditions":[{"text":"Applies to undertakings that have a union delegation (art. 10 § 2).","evidenceIds":["e3"]},{"text":"Art. 10 § 2, last paragraph (added by art. 3 of the CAO of 1 July 2011, in force 1 January 2011): the introduction of the regime depends on observing conditions of application such as voluntariness for the worker, correct application of all collective agreements in the undertaking, the rules on recovery or payment of the hours, and information of the union delegation on the follow-up of royal decree no. 213.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34","e35","e36","e37"]},{"text":"Without a union delegation, art. 7 § 1 of royal decree no. 213 as in force requires the chair of the joint committee to be informed for the first 130 hours; the CAO passages read state no procedure for that case.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Delegation reply period 30 days; the conciliation bureau rules within 30 days after the request reaches the chair of the joint committee.","evidenceIds":["e5","e12","e13"]},{"text":"CAO in force 1 January 2006.","evidenceIds":["e15"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e38","e39","e40","e41","e42","e43","e44","e45","e46"]},{"text":"The paragraph added to art. 10 § 2 is in force from 1 January 2011 (art. 5 of the CAO of 1 July 2011, 104948/CO/124) and from then bound the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968). The royal decree of 10 October 2012 making that CAO generally binding was published in the Belgian Official Gazette of 13 November 2012; under art. 32 of the Act it cannot reach back more than one year before publication, so the paragraph is generally binding from 13 November 2011.","evidenceIds":["e47","e48","e49","e50","e51","e52","e53","e44","e45","e46"]}],"quantities":[{"text":"CAO wording: daily working time up to 9 hours (art. 9, based on the pre-2008 art. 7).","evidenceIds":["e2"]},{"text":"Art. 7 § 1 as in force: up to 180 hours per calendar year beyond the art. 19 Labour Act limits during the summer or a period of intense activity, at most 1h30 a day (from 20 January 2022); prior majority agreement for the first 130 of those hours; compensatory rest or a 20% supplement per extra hour at the worker's choice.","evidenceIds":["e17","e18","e20","e23","e19"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; neither of these two changes the article(s) read here, while the CAO of 1 July 2011 supplements art. 10 § 2 (see action, conditions and timing). The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","The last paragraph of art. 10 § 2 is quoted from the deposited CAO of 1 July 2011. The Dutch annex in the Gazette of 13 November 2012 leaves words out at this point ('de vrijwilligheid van alle collectieve arbeidsovereenkomsten in het bedrijf'); the deposited Dutch text and the French text of both ('l'accord de l'ouvrier, l'application correcte des ...') name the worker's agreement and the correct application of the collective agreements separately. Art. 9 and art. 10 § 2 (e1-e6) are context passages; the package passage is art. 10 § 3. The CAO passages read state no procedure for undertakings without a union delegation; art. 7 § 1 of royal decree no. 213 as in force does (information of the joint committee chair). The signatory organisations also undertake (art. 10 § 1) not to oppose the regime in principle; not a duty on the employer.","LR5 improvement 2026-12-11: currency. The CAO of 22 December 2005 implements art. 7 of royal decree no. 213 as it stood in 2005 (not archived). Art. 7 was replaced by the Act of 8 June 2008, art. 63, in force 26 June 2008 (e16), and amended by the Acts of 28 April 2010 (in force 20 May 2010, e21), 23 April 2015 and 12 December 2021 (in force 20 January 2022, e23). As in force it allows 180 extra hours per calendar year in the summer or a period of intense activity (e17), at most 1h30 a day at normal pay (e18), with compensatory rest or a 20% supplement at the worker's choice (e19), and requires prior agreement of the union-delegation majority for the first 130 hours, or information of the joint committee chair where there is no delegation (e20); the 50 further hours follow § 2, paragraphs 4 to 6 (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e). Both readings: the CAO procedure (30-day reply, consent by silence, conciliation bureau) as written; and the statutory prior-agreement rule, which is the default because mandatory statutory provisions rank above collective agreements (art. 51, 1° of the Act of 5 December 1968, e27); whether art. 7 § 1 is mandatory in this respect and whether the CAO procedure can still serve to obtain the agreement is not settled by the archived texts. Flie shows both and approves no regime.","LR5 improvement 2026-12-11: scope. Art. 5 of the CAO (e24) makes its provisions apply only to the art. 1 workers employed full time (\"werknemers die voltijds zijn tewerkgesteld\"); part-time workers fall outside this CAO rule.","LR5 improvement 2026-12-11: the archived FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-nl, guidance only, last changed 13 October 2026, section 4.4, passage p-1f1f4f0674cc2537d0a4b3e0) lists the CAO of 22 December 2005 (78810) with a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006) and the amending CAO of 26 June 2023 (181723) with a royal decree of 25 December 2023 (Gazette 23 January 2024). Both royal decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; the general binding force of the CAO of 22 December 2005 rests on the first (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ea9a12fc8486400494fa0966","quote":"Artikel 9. Overeenkomstig artikel 7 van koninklijk"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ea9a12fc8486400494fa0966","quote":"gelijkse arbeidsduur worden vastgesteld op 9 uren."},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"een vakbondsafvaardiging hebben, is het akkoord"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"van de meerderheid van de leden van de vak-"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"schikt over een termijn van 30 dagen om zich uit te"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c603a1be3a8cc33ef0680fda","quote":"nen deze termijn, dan mag de werkgever de rege-"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"§3. In geval van een reactie en indien binnen deze"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"termijn geen akkoord wordt bereikt, vraagt de"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"werkgever de tussenkomst van het verzoeningsbu-"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"reau van het Paritair Comité voor het Bouwbedrijf."},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"Deze aanvraag wordt ingediend via een organisa-"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"Het verzoeningsbureau dient een uitspraak te doen"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c0f2017e5c781754fcb167da","quote":"binnen 30 dagen nadat de aanvraag is toegeko-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008>"},{"id":"e17","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit"},{"id":"e18","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"per dag]3, bezoldigd tegen het normale loon."},{"id":"e19","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e20","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e23","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e28","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"Artikel 3. Artikel 10, § 2 van de voormelde CAO van"},{"id":"e29","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"22 december 2005 wordt aangevuld met het"},{"id":"e30","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"\"De invoering van deze arbeidsregeling is afhankelijk"},{"id":"e31","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"van het naleven van de toepassingsmodaliteiten"},{"id":"e32","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"zoals de vrijwilligheid voor de werknemer, de"},{"id":"e33","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"correcte toepassing van aile CAO's in het bedrijf, de"},{"id":"e34","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"regeling inzake recuperatie of uitbetaling, de"},{"id":"e35","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"informatie over de opvolging KB 213 aan"},{"id":"e36","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"dans l'entreprise, le règlement de la récupération ou"},{"id":"e37","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"la délégation syndicale.\""},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e45","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e46","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e47","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-43ceea5405c0ffdf8ecfe1ac","quote":"treedt in werking op 1 januari 2011 en wordt"},{"id":"e48","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-5ffed23d5deb421d037482e2","quote":"10 OKTOBER 2012. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e49","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-b2ac88b994944e972242086f","quote":"67684 BELGISCH STAATSBLAD — 13.11.2012 — MONITEUR BELGE"},{"id":"e50","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-1ca1c7aaf755574267429a59","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e51","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-1ca1c7aaf755574267429a59","quote":"overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten"},{"id":"e52","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-5daf6a29bdcac9f6052b4145","quote":"onder het nummer 104948/CO/124)"},{"id":"e53","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-20","evidenceIds":["e23","e15"],"note":"Start of the latest wording stated here: art. 7 of royal decree no. 213 as amended by the Act of 12 December 2021. The other parts are older: art. 10 of the PC 124 agreement of 22 December 2005 applies from 1 January 2006, and the conditions added to its § 2 from 1 January 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2913503c-da2f-4fd6-bde1-13e67043a102

- inputSha256: `f2d78090c0dff758b509a9d4d656dd3b45fea5c2be91b0168910839a479283a9`
- dependencyDigests: `{}`
- passages: pc124-cao-2008-11-27-availability-time/p-e2083893f93c3b9109e1ac8c (context), pc124-cao-2008-11-27-availability-time/p-79a16e28f343ada90bb22891 (cited), pc124-cao-2008-11-27-availability-time/p-7228d4a50c7bcced532de935 (cited), pc124-cao-2008-11-27-availability-time/p-7e335bf68b084bf5b22fc796 (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (cited), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-1146530bd3a73ce732273b7b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa353895127b5b22263e92bc (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-3c7f0fccacf6a5071dfa11bb (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-a2bb0f3293ed0cdf698b30d6 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-6b76761dc4d9830735bae680 (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-a4dd0e47ea7a6aaa62093b4c (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-9b2699f68456855cb3380f8a (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-dc4ea1817e2226447f5f5c67 (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-7e16d4b7406a41eb1f3910c1 (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-96d6514ea9d18895aede8f82 (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-1c4175ace34b0f932aaaf301 (context), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-0acc9938bea341dba7a6d349 (cited), pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10/p-c373fe44880229554d4217e7 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2913503c-da2f-4fd6-bde1-13e67043a102","kind":"obligation","title":"PC 124 building-materials trade: foreseeable availability time for drivers and loaders on transport work needs joint-committee authorisation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"Article 2. Cette CCT fixe la procédure que les"},{"id":"e2","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"ondememingen voor handel in bouwmaterialen entreprises du commerce de matériaux de"},{"id":"e3","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"beschikbaarheidtijd op de arbeiders die als temps de disponibilité aux ouvriers occupés en tant"},{"id":"e4","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-79a16e28f343ada90bb22891","quote":"chauffeur of als aangestelde tewerkgesteld zijn que chauffeur ou préposé à des activités de"},{"id":"e5","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"Article 3. L'introduction du temps de disponibilité"},{"id":"e6","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"mits machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la"},{"id":"e7","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"La demande d'autorisation doit être introduite"},{"id":"e8","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"door toedoen van een werkgeversorganisatie die la Construction par l'entremise d'une organisation"},{"id":"e9","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7228d4a50c7bcced532de935","quote":"onderneming rechtstreeks bij middel van een directement par l'entreprise intéressée, à l'aide"},{"id":"e10","sourceId":"pc124-cao-2008-11-27-availability-time","passageId":"p-7e335bf68b084bf5b22fc796","quote":"Elle entre en vigueur le 26 août 2008, date de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-62e7e8e2ccfe2933185c0027","quote":"Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT"},{"id":"e12","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;"},{"id":"e13","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens."},{"id":"e14","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd."},{"id":"e15","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week."},{"id":"e16","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd"},{"id":"e17","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week."},{"id":"e18","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-aa353895127b5b22263e92bc","quote":"Inwerkingtreding : 14 augustus 2009"},{"id":"e19","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-a2bb0f3293ed0cdf698b30d6","quote":"Het koninklijk besluit van 12 augustus 2008 betreffende de arbeidsduur"},{"id":"e20","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-a4dd0e47ea7a6aaa62093b4c","quote":"BELGISCH STAATSBLAD — 18.10.2010 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-a4dd0e47ea7a6aaa62093b4c","quote":"10 SEPTEMBER 2010. — Koninklijk besluit waarbij algemeen"},{"id":"e22","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-dc4ea1817e2226447f5f5c67","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e23","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-dc4ea1817e2226447f5f5c67","quote":"overgenomen collectieve arbeidsovereenkomst van 27 november 2008,"},{"id":"e24","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-7e16d4b7406a41eb1f3910c1","quote":"geregistreerd op 17 maart 2009 onder het nummer 91407/CO/124)"},{"id":"e25","sourceId":"pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10","passageId":"p-0acc9938bea341dba7a6d349","quote":"Zij treedt in werking op 26 augustus 2008, de datum van publicatie in"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"actor":{"text":"PC 124 employers in the building-materials trade, for blue-collar workers employed as drivers or as 'aangestelde' / 'préposé' on transport work; the royal decree of 12 July 2009 (art. 1, context) defines 'aangestelde' for its own purposes as non-driving staff who load and unload the lorries.","evidenceIds":["e1","e2","e3","e4","e12","e13"]},"action":{"text":"May introduce foreseeable availability time for these workers only with the authorisation of the PC 124 joint committee; the request is filed with the joint-committee president through a signatory employer organisation or directly by the company, on a special form.","evidenceIds":["e5","e6","e7","e8","e9"]},"timing":[{"text":"The 2008 agreement took effect on 26 August 2008 (publication date of the royal decree of 12 August 2008); the 2014 working-time agreement replaced that reference with the royal decree of 12 July 2009.","evidenceIds":["e10","e11"]},{"text":"General binding force: the agreement (91407/CO/124) was made generally binding by the royal decree of 10 September 2010 (Belgian Official Gazette of 18 October 2010), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement took effect on 26 August 2008, more than a year before 18 October 2010, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) only from 18 October 2009. Before that date it bound the signatory organisations and the employers that are members of them (art. 19). Other PC 124 employers could be bound in that period only under art. 26, for clauses on individual employment relations, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit; that notice is not archived, so their position in that period is unknown.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30","e31"]},{"text":"The royal decree of 12 July 2009 entered into force on 14 August 2009, the day of its publication, and repeals the royal decree of 12 August 2008 (art. 5).","evidenceIds":["e18","e19"]}],"quantities":[{"text":"Under the royal decree of 12 July 2009 (context): waiting times while loading or unloading and waiting times caused by driving bans do not count as working time; for drivers covered by its art. 1, 1° and 2° (including transport in the building-materials trade) this foreseen availability time is limited to two hours a day, with at most ten hours a week (art. 2). For non-driving loading and unloading staff in the building-materials trade (art. 1, 2°), foreseen availability time during which no work can be done for lack of vehicles or goods does not count as working time, with the same limit of two hours a day and ten hours a week (art. 3).","evidenceIds":["e14","e15","e16","e17"]}],"limitations":["Research package rq-a41ec9f3b7d94d39d6b1366aec672468. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 27 November 2008 (91407/CO/124) on foreseeable availability time, replacing the CAO of 5 July 2001 on waiting time; indefinite duration. It was made generally binding by the royal decree of 10 September 2010 (Belgian Official Gazette of 18 October 2010), archived as pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10, with effect from 18 October 2009 (see timing).","The underlying royal decree of 12 July 2009 on working time in certain PC 124 companies is archived (source pc124-drivers-working-time-royal-decree-2009-07-12, Justel) and cited as context (arts. 1, 2, 3 and 5; see actor, quantities and timing). It does not say how availability time is paid; that was not verified. Its lower limits for the ready-mixed-concrete trade (art. 1, 3°: one hour a day, five a week) are outside this proposition. The repealed decree of 12 August 2008 is not archived.","The authorisation form, and whether authorisations are still granted, were not verified. Possible relevance to Flie: time records may need to distinguish authorised availability time from working time; this was not verified.","LR5 improvement 2026-12-11: replaced the stale note that the royal decree was not archived with its archived text and limits (two hours a day, ten hours a week), and named loaders ('aangestelde') with drivers in the title and actor, as art. 2 of the agreement does.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-10-18","evidenceIds":["e25","e20","e27","e28"],"note":"The agreement of 27 November 2008 starts on 26 August 2008, but the royal decree making it generally binding was published on 18 October 2010 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The organisations that signed it and their members were bound earlier. The limits quoted from the royal decree of 12 July 2009 apply since 14 August 2009. The 2014 agreement only updated a reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33d17f42-06f7-4089-a4cc-99aaca8bf209

- inputSha256: `9bd95786b1985f1a83e6cd3f479f2c2c955cac0a62a5cc39b3234460308e07a5`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-a33c5a0540da3c6601520d67 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (cited), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (context), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33d17f42-06f7-4089-a4cc-99aaca8bf209","kind":"financial","title":"PC 124 team leader (ploegbaas/chef d'équipe): at least 10% above own category wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"sant d'au moins 10% celui correspondant à sa propre"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"salaire conventionnel de l'ouvrier de la qualification"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"sant d'au moins 10% celui correspondant à sa propre"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"cipation manuelle."},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 blue-collar team leader: a worker helped by several workers who supervises work requiring his own manual participation.","evidenceIds":["e1","e5","e8"]},"action":{"text":"Is entitled to an hourly wage at least 10% above the wage for his own professional qualification.","evidenceIds":["e2","e6"]},"conditions":[{"text":"When the team has workers of different qualifications, the team leader's wage may not be lower than the conventional wage of the highest qualification in the team plus 10%.","evidenceIds":["e3","e4","e7"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"At least +10%.","evidenceIds":["e2","e4","e6","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); the binding decrees of its amendments (6 March 2020, 22 June 2020 and 14 October 2022) are archived too, and none of the amendments touches art. 14 [corrected LR5 2026-12-11; earlier text: later replacement was not verified].","The foreman (meestergast, at least 20% above category IV) is covered by existing proposition lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0. Possible relevance to Flie: a team-leader role in planning does not by itself establish the sectoral team-leader status.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected LR5 2026-12-11: the royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the stale notes were corrected. All four royal decrees binding 123570 and its amendments are archived (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022); the amendments change only art. 5 (155214, 157427), art. 6 and add art. 11bis (172483), so art. 14 (team leader at least 10% above the wage of his category) is unchanged. Art. 14 is also in the Gazette annex of 29 April 2015 (p-84506925f001df52996d2eb0, not quoted here).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e6","e13"],"note":"Start set by art. 15 of the agreement of 12 June 2014 on worker categories (123570/CO/124), whose art. 14 holds this rule. The same rule stood in the agreement of 13 October 2011, so it applied before this date. The archived amendments of 2019, 2020 and 2022 change only arts. 5 and 6 and add art. 11bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d22cf733-6e6a-4910-9623-c402562fd82d

- inputSha256: `e16cc0f59ef8bd5783635094a77491ff9efc27c24638fdd3e2ffe5d041fb7bcb`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-ac0faafb8a5de6bd4f7f48a5 (context), pc124-cao-2011-10-13-conditions/p-7668530130a39db10013edce (cited), pc124-cao-2011-10-13-conditions/p-eff2cf0878af2d4201320838 (cited), pc124-cao-2011-10-13-conditions/p-8067b2b2f3dadbe5e6c624b2 (context), pc124-cao-2014-06-12-worker-categories/p-cdf6e9aff1e7d964f9ae0119 (context), pc124-cao-2014-06-12-worker-categories/p-97667117f5b89efadaa3cc46 (cited), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-18eebf43e349d77f253fba54 (context), fps-employment-posting-sheet-pc124-nl/p-96d4ca69b9258b6768cb1cc8 (cited), fps-employment-posting-sheet-pc124-nl/p-efbf655ea85b73a369b7dbd2 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-fr/p-f7b9c11f4cdc795d4be71d6b (context), fps-employment-posting-sheet-pc124-fr/p-787f9032cfdcf1d377d914ac (cited), fps-employment-posting-sheet-pc124-fr/p-54741bc3473ecff206aaf3a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22cf733-6e6a-4910-9623-c402562fd82d","kind":"financial","title":"PC 124 skilled workers in joinery, marble and stone cutting, painting: wage supplement on the category III wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"Dans les entreprises de menuiserie et de charpentes"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"ciation de l'employeur, obtenir un supplément de sa-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"recht hebben op een loonbijslag van tén minste 10%"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"pierre bleue et blanche, les ouvriers qualifiés ont droit"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-eff2cf0878af2d4201320838","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"ling van de werkgever een loonbijslag bekomen."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"recht hebben op een loonbijslag van ten minste 10%"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"berekend op basis van het loon van de arbeider van"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"à un supplément de salaire. Ce supplément est cal-"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"beoordeling van de werkgever een loonbijslag bekomen."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"kunnen evenwel recht hebben op een loonbijslag van tenminste 10%"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage"},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-787f9032cfdcf1d377d914ac","quote":"Toutefois, les ouvriers dénommés \"premiers toupieurs\" peuvent avoir droit à un supplément de salaire"}],"actor":{"text":"Skilled (geschoolde/qualifiés) blue-collar workers in PC 124 joinery and carpentry, marble and blue/white stone cutting, and painting and decoration companies.","evidenceIds":["e1","e4","e5","e9"]},"action":{"text":"May receive (joinery, painting) or are entitled to (marble and stone cutting) a wage supplement calculated on the category III wage, with the amount set by the employer; 'first moulders' (eerste frezers/premiers toupilleurs) in joinery can be entitled to a supplement of at least 10% of the category III wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Joinery and painting: supplement at the employer's discretion; marble and stone cutting: entitlement, amount at the employer's discretion.","evidenceIds":["e2","e4","e6","e10"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"First moulders: at least 10% of the category III wage.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","2011 Art. 11 and 2014 Art. 10 have the same wording; the remaining sentences were read in neighbouring passages (2011 p-eff2cf0878af2d4201320838, 2014 p-962be97e12d8f45b9f0182ed).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. The amendment of 30 September 2019 (155214/CO/124, in force 1 September 2019) was made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020), archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (passages p-ba8afcf862e55dadc8dc80f5, p-97e942f67aa2d19acfc56197 and p-0fea81d1ee1ffa7ef86d4108); under art. 32 of the Act of 5 December 1968 it is generally binding from 1 September 2019. None of the three amendments changes art. 10: those of 2019 and 2020 concern art. 5 (category I A), that of 2022 changes art. 6 (category II) and adds art. 11bis (asbestos removal). Amendments after 2022 were not searched for.","Merged from lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec (FPS Employment posting sheets, guidance, not law): the sheets print this text as art. 11 of the agreement of 13 October 2011 (106851), whose chapter 3 was replaced from 1 July 2014 by the worker-categories agreement of 12 June 2014 (123570, art. 15 of that agreement); the rule now stands in the same words in art. 10 of 123570. The Dutch sheet says skilled workers 'kunnen' obtain a supplement 'volgens de beoordeling van de werkgever' and the 'eerste frezers' (EN 'first millers', FR 'premiers toupieurs'; called first moulders in this record) 'kunnen evenwel recht hebben' (may be entitled) to at least 10%; the French sheet says 'peuvent avoir droit'. The English sheet's 'are entitled' for skilled workers is a translation looseness. The sheets' 'carpentry and joinery' entry is the joinery case recorded here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"MERGED_FROM","target":"lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec","evidenceIds":["e1","e3","e6","e7","e18","e19","e20","e21"],"note":"The duplicate stated the same joinery rule (employer-set discretionary supplement on the category III wage; first millers/moulders may be entitled to at least 10%) from the FPS Employment posting sheets (English, French, Dutch), as art. 11 of agreement 106851; this record states it from the deposited agreements and the binding decree. The duplicate adds only the comparison of the three sheet versions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e15","e16"],"note":"Art. 15 of the PC 124 worker-categories agreement of 12 June 2014 (123570/CO/124): in force on 1 July 2014. The binding royal decree of 10 April 2015 takes effect on the same date (art. 32 of the Act of 5 December 1968). The same rule already stood in art. 11 of the agreement of 13 October 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd

- inputSha256: `964ca4cd7809d63c4a52dd83f11ebe4e43ffae75095f31e0fe0e695c186f71da`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e55107a8ab6cbc72fc33d770 (context), pc124-cao-2011-10-13-conditions/p-3e29c0be8b5c788a4b5cd25a (cited), pc124-cao-2011-10-13-conditions/p-2d48ef158b3134fc1a7f694a (context), pc124-cao-2014-06-12-wage-scales/p-aa88866bd7cee8dae0482d51 (context), pc124-cao-2014-06-12-wage-scales/p-64a517a5a4a1f6a076f1cd83 (cited), pc124-cao-2014-06-12-wage-scales/p-d115634e2d313f82fcc5d572 (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), programme-act-2026/p-74d8ff1a3571aa807755d5f4 (context), programme-act-2026/p-5769e094b53bee7945bbdfe1 (cited), programme-act-2026/p-d216b62af9b6c4206b22a63f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd","kind":"deadline","title":"PC 124 index-linked wage adjustments apply from the first pay period starting after the change","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"Dans les entreprises où les périodes de paie ne"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"té sont applicables à partir de la première période de"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"paie débutant après la modification."},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"l'employeur est en règle avec ses obligations"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"Dans les entreprises où les périodes de paie ne"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"té sont applicables à partir de la première période de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"paie débutant après la modification."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"l'employeur est en règle avec ses obligations"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"troi de salaires supérieurs relève de la seule appré-"},{"id":"e10","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum."},{"id":"e11","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen"},{"id":"e12","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e20","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden"},{"id":"e21","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e22","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen"},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"telkens vervangen door de datum vastgesteld door de Koning."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode."},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e32","sourceId":"programme-act-2026","passageId":"p-5769e094b53bee7945bbdfe1","quote":"Publicatie: 1 juni 2026"}],"actor":{"text":"PC 124 employers whose pay periods do not start on the first day of the month.","evidenceIds":["e1","e5"]},"action":{"text":"Apply wage adjustments resulting from the health-index link from the first pay period that starts after the change.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"Otherwise the increases take effect on the dates stated in the wage article (art. 4). Subject to the next sentence of the article, the employer is compliant once it pays the agreed minimum wages, and granting higher wages is at the employer's discretion; under that next sentence an employer that pays higher wages must add the agreed increases, including the quarterly index adjustments, to the wages actually paid (see lk-1d03b9ac-7087-448d-8b51-6aa666b3bead).","evidenceIds":["e4","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Since 1 June 2026 the size of the index adjustment (not its starting date) is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect, until a second moderation period starts on 1 January 2028, or on a later date set by the King, in which the same kind of limit applies again and the EUR 4,000 limit is first adjusted to the index (art. 60 §§ 1 and 7). A worker hired after the start of the first period is deemed to have had the index adjustments since that start (art. 59 § 6), so the count to 2 percent does not begin again at hiring. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e24","e25","e27","e26"]}],"timing":[{"text":"First pay period starting after the index change.","evidenceIds":["e2","e3","e6","e7"]},{"text":"The rule is art. 15 of the working-conditions agreement of 13 October 2011 until 30 June 2014 and art. 6, second paragraph, of the wage-scale agreement of 12 June 2014 (123027/CO/124) from 1 July 2014. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015): under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 July 2014. The 2011 agreement was in force from 1 January 2011 and made generally binding by the royal decree of 20 September 2012 (Belgian Official Gazette of 11 October 2012), so under the same art. 32 it is generally binding only from 11 October 2011.","evidenceIds":["e1","e5","e20","e21","e22","e23","e28","e29","e30","e31"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-948d8b94542356e7bafbdc9c51f4a8fd. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the 2011 agreement; it was made generally binding by the royal decree of 10 April 2015 archived as pc124-wage-scales-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read). The archived later wage-scale agreements, made binding by the decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026, amend arts. 4, 8/1 and 10 of the 2014 agreement, not art. 6.","That agreed increases and index adjustments must be added to higher actual wages is covered by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead (2014 agreement) and, for the period before 1 July 2014, by lk-350a901b-b074-4ac6-b67f-f6455c9fae30 (2011 agreement); here it is mentioned only as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e13","e32"],"note":"Latest start among the parts: the limit on index adjustments applies from 1 June 2026 (Programme Act of 30 May 2026, art. 59). The rule on the first pay period is older: art. 6 of the wage-scales agreement of 12 June 2014, in force and generally binding from 1 July 2014, and before that art. 15 of the agreement of 13 October 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab

- inputSha256: `918456f05994eca976238467777ed5122dcee2dacfb6c0363be4a2bc58204b99`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1e3cfd789c1b168bfd6f9e8b (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-87219bd53a58b6fc85c2ecfa (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-4559eda960173cb7f0cdb102 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-206e94735a37712e7e019199 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-cc1d96d38dc79a178d98b200 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1fb56fdf832ee502b54b5b18 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-29a693436467980c32bf0ae8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a8853fa094cd01972aa43f72 (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (cited), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), pc124-cao-2019-02-14-stamps/p-aa7fe89b8fc30ba3f2df7fd7 (cited), pc124-cao-2019-02-14-stamps/p-9d63293b9d4e6ce0dfc6d6d8 (cited), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (cited), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), pc124-cao-2026-07-16-flexi-jobs/p-21bf352c5b2fae000b3f8bb1 (context), pc124-cao-2026-07-16-flexi-jobs/p-d0887930aeafcb8e61b6de9f (cited), pc124-cao-2026-07-16-flexi-jobs/p-a039de929563cba248f2d3cd (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab","kind":"definition","title":"PC 124 fidelity and bad-weather stamps agreement covers PC 124 employers, blue-collar workers and temporary agency workers, not student contracts","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-87219bd53a58b6fc85c2ecfa","quote":"komst is van toepassing op de werkgevers en de de travail s'applique aux employeurs et ouvriers"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-87219bd53a58b6fc85c2ecfa","quote":"op de uitzendkrachten tewerkgesteld bij een intérimaires occupés chez une entreprise visée à"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-87219bd53a58b6fc85c2ecfa","quote":"onderneming bedoeld in het le lid, en op het l'alinéa l&, et aux agences d'intérim qui les mettent"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"tewerkstellingen van personen met een s'applique pas aux occupations des personnes"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-4559eda960173cb7f0cdb102","quote":"avec un contrat d'occupation d'étudiants, visé au"},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-1fb56fdf832ee502b54b5b18","quote":"een globale bijdrage van 9,12 % verschuldigd, d'une cotisation globale de 9,12% dont 9% sont"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-29a693436467980c32bf0ae8","quote":"2,10 %, waarvan 2% bestemd is voor de l'octroi de timbres intempéries à leurs ouvriers et"},{"id":"e8","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12"},{"id":"e9","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres"},{"id":"e10","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs"},{"id":"e11","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne"},{"id":"e12","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union"},{"id":"e13","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-66e26472dc0a3b144dce0a0c","quote":"de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur"},{"id":"e14","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-aa7fe89b8fc30ba3f2df7fd7","quote":"geldt slechts onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-9d63293b9d4e6ce0dfc6d6d8","quote":"Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er"},{"id":"e16","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils"},{"id":"e17","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages"},{"id":"e20","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e21","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30"},{"id":"e22","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-f1240f4a203a0decb3b246ad","quote":"overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de"},{"id":"e23","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e24","sourceId":"pc124-cao-2026-07-16-flexi-jobs","passageId":"p-d0887930aeafcb8e61b6de9f","quote":"inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"De overeenkomst is bindend voor :"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"}],"actor":{"text":"Employers and blue-collar workers of companies under PC 124, and temporary agency workers placed with such companies together with the agencies that place them.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Fall within the stamps agreement, under which employers and agencies owe the Construction Workers' Subsistence Security Fund (FBZ/FSE) a fidelity-stamp contribution and, for companies classified under index 024 or 054, a bad-weather-stamp contribution.","evidenceIds":["e1","e2","e3","e6","e7"]},"exceptions":[{"text":"Not applicable to persons employed under a student employment contract (Title VII of the Act of 3 July 1978).","evidenceIds":["e4","e5"]},{"text":"From 1 January 2019 (Art. 1 § 2 as replaced by the PC 124 agreement of 14 February 2019): the provisions on payment of contributions and on the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium.","evidenceIds":["e8","e9","e10","e15"]},{"text":"From 1 January 2019 (same paragraph): the provisions on payment of contributions and on the issue and valuation of fidelity stamps do not apply to a foreign employer established in an EU Member State, and the workers it employs temporarily in Belgium, where those workers already receive for their period of work in Belgium benefits comparable to fidelity stamps; under Art. 1 § 3 the collection body's finding that the provisions do not apply holds only subject to the Social Law Inspection not finding that no comparable premium is paid.","evidenceIds":["e8","e11","e12","e13","e14","e15"]},{"text":"Binding status unknown, not settled: under Art. 6 of the PC 124 agreement of 15 October 2026 on flexi-jobs, for workers employed under a flexi-job contract by a PC 124 company the sectoral subsistence-security contributions, 'inclusief de bijdragen voor getrouwheidszegels en weerverletzegels' / 'y compris les cotisations pour les timbres fidélité et les timbres intempéries', are not due, and these workers are therefore excluded from all sectoral subsistence-security benefits. That agreement is concluded for a fixed term from 1 July 2026 to 30 June 2027; without a new agreement its exclusions cease in any case (Art. 8); it replaces the agreement of 16 July 2026 (Art. 9), whose Art. 6 had the same clause. No royal decree making it generally binding is archived; whether the exclusion binds every PC 124 employer is open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 9 (a company value if built, default unknown). For flexi-job workers only, both readings are shown and neither is the default: (a) the generally binding 2013 agreement as amended states the contributions without this exclusion and the 2026 flexi-job agreement is not made generally binding, so for an employer not otherwise bound the contributions would remain due; (b) under Art. 19 of the Act of 5 December 1968 a collective agreement binds the organisations that concluded it, the employers that are members of those organisations or concluded it themselves, and all workers of a bound employer, without a royal decree, so for such an employer the exclusion applies. Whether Art. 26 of that Act (individual-relations clauses of a joint-committee agreement also binding other employers of the committee) reaches this exclusion was not analysed. Whether a given employer is bound is not known to Flie. The value is the company's own, set by its administrator if Flie builds the feature, default unknown (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 9); it is never presented as compliance. For all other workers the generally binding 2013 agreement as amended remains the applicable instrument.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"Contributions stated in the 2013 text: 9.12% (9% fidelity stamps, 0.12% management costs) and 2.10% (2% bad-weather stamps, 0.10% management costs) for index 024/054 companies.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","The contribution articles (Art. 2-3, passages p-1fb56fdf832ee502b54b5b18 and p-29a693436467980c32bf0ae8) and the student exclusion (p-4559eda960173cb7f0cdb102) are outside the assigned passages and cited as context. Art. 4 § 1 (not cited) calculates the contributions on the workers' gross pay at 100% as stated in the quarterly DmfA; the meaning of category A index 024 and category B index 054 (Art. 5 of the CAO of 5 July 2001) was not analysed.","LR5 improvement 2026-12-11: the foreign-employer exclusions of Art. 1 § 2 as replaced from 1 January 2019 (archived pc124-cao-2019-02-14-stamps, Art. 2 and 4) added as exceptions; previously only the student exclusion was listed.","LR5 improvement 2026-12-11: added the flexi-job exclusion of Art. 6 of the archived PC 124 agreement of 15 October 2026 (pc124-cao-2026-10-15-flexi-jobs, Arts. 1, 6, 8 and 9; same clause in Art. 6 of the replaced agreement of 16 July 2026, pc124-cao-2026-07-16-flexi-jobs) as an exception with unknown binding status. No royal decree making either flexi-job agreement generally binding is archived; the register entry Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 9 owns the question and was not changed. The exception is not presented as settled.","LR5 improvement 2026-12-11 (second): withdrew the statement that the 2013 agreement stays the default for flexi-job workers and that the 2013 rates stay the default for all workers. Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 9 makes the binding effect of the flexi-job agreement a company value if built, default unknown. Both readings are now shown, with Art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388: the agreement binds the signatory organisations, their member employers and all workers of a bound employer) as evidence for reading (b) and Art. 26 (p-a697d61c3b1144682431b98f) noted as not analysed. For all workers other than flexi-job workers the 2013 agreement as amended remains the applicable instrument.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e21","e15"],"note":"Latest part: the flexi-job exclusion (PC 124 agreement of 15 October 2026, art. 8) from 1 July 2026; its binding effect on all employers is not settled. The agreement of 12 September 2013 applies from 1 September 2013 and the foreign-employer exclusions from 1 January 2019, so an earlier wording applied before this date."},"applicationUntil":{"status":"UNKNOWN","note":"The stamps agreement has no end date in the archived text, but the flexi-job exclusion expires on 30 June 2027 unless renewed. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6

- inputSha256: `baa96915d645c01328b960de79323b8b4fc1b28114fb0cac8053388600f34538`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (cited), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d8adf89176f884dcb1eed993 (cited), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (cited), pc124-cao-2014-06-12-working-time-organisation/p-1a3a759d24ed8328955d1db2 (context), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-c71a18cc05c3e7fcdd88258d (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-cao-2014-06-12-working-time-organisation/p-b05771bdf817d336a54d6a31 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), pc124-cao-2014-06-12-working-time-organisation/p-6e5f04348efbb0f794ad0884 (context), pc124-cao-2014-06-12-working-time-organisation/p-a0bcdb909fd2de118d0e473e (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6","kind":"obligation","title":"PC 124 (2014): adhesion act procedure for firms without union delegation and under 50 workers: copy to each worker, 8-day observations register, signature and dispatch in duplicate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"d'adhésion ad hoc intitulé \"acte d'adhésion\"."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Pendant 8 jours à dater de la communication visée"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"ouvriers un registre où ceux-ci peuvent consigner"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"observations au chef de district de l'Inspection des"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"de arbeider mag niet meegedeeld of ruchtbaar divulgué."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c71a18cc05c3e7fcdd88258d","quote":"Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire"},{"id":"e15","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b05771bdf817d336a54d6a31","quote":"Toetredingsakte van 1 van de onderneming"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d8adf89176f884dcb1eed993","quote":"se fait en double exemplaire, la copie étant"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"et/ou le nombre d'heures pour lesquelles l'ouvrier"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"interne de 91 heures à 143 heures maximum par"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e21","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e22","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e23","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e24","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e25","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 companies without a union delegation and with fewer than 50 workers declared to the RSZ/ONSS on 30 June of the year before adhesion.","evidenceIds":["e1","e2"]},"action":{"text":"Use the 'adhesion act' form; the employer gives each worker a copy of the completed act, keeps for 8 days a register in which workers may record observations (workers may also send observations to the Social Law Inspection district head, without the worker's name being disclosed), then signs and dates the act, attests the absence of a union delegation and the consultation, attaches the observations register, sends the act in duplicate (original and certified copy) for approval by the Restricted Committee, and undertakes to annex the approved act to the work rules.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"conditions":[{"text":"The procedure applies only where the employer adheres to raise from 91 to at most 143 hours a year the number of art. 25 or art. 26 § 1, 3° overtime hours a worker may choose not to recover (Labour Act art. 26bis § 2bis; CAO art. 5 § 1).","evidenceIds":["e17"]},{"text":"Until 31 January 2017 it also served to raise the art. 26bis § 1bis internal limit from 91 to at most 143 hours (CAO art. 4); since 1 February 2017 the Labour Act sets that limit at 143 hours.","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"Observation period of 8 days from handing over the copies.","evidenceIds":["e5"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"Fewer than 50 workers on 30 June of the preceding year.","evidenceIds":["e2"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: added the trigger (adhesion to raise the § 2bis non-recovery quota; the § 1bis internal-limit purpose ended on 31 January 2017). The dispatch in duplicate of the adhesion act now rests on the Dutch adhesion-act header (e15, same passage p-b05771bdf817d336a54d6a31 as its duplicate wording), CAO art. 8 last paragraph (e16) and the French act header (e14). e12 comes from the header of the Dutch model collective adhesion agreement ('Toetredingsovereenkomst'), which repeats the same duplicate requirement for that form; it is kept as parallel context, not as the act's own wording.","Companies with a union delegation or 50 or more workers use the collective adhesion agreement, which must be signed by representatives of each union sitting in PC 124 and represented in the delegation, or without delegation by at least two most representative unions (passages p-7cdb9f4de95145b93fd784c5, p-1ea7b62f1009932c1e6584c8, read but not separately proposed). The same structure in the 2005 agreement is in existing propositions lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99. Personal data fields of the form are not reproduced.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e20","e21","e25","e28"],"note":"Agreement 123050 of 12 June 2014 (joint committee 124) is in force from 1 January 2014. Its binding decree was published on 6 May 2015, and under art. 32 of the Act of 5 December 1968 a binding decree can reach back at most one year, so it is generally binding from 6 May 2014. The date here is later because the record describes the procedure as the way to reach 143 hours, and the Labour Act, art. 26bis, has that wording since 1 February 2017 (Act of 5 March 2017, art. 5). The procedure itself applied earlier with another legal reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e

- inputSha256: `9d69f2e6dcb86f19403c47f66da42a9d6d18067d0f83a7f1d2da7574e40e6947`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-2b444c0684f87b10b1e0ac6e (context), pc124-cao-2014-06-12-working-time-organisation/p-b504ace78b675cc9a7849805 (cited), pc124-cao-2014-06-12-working-time-organisation/p-947f30e4948809623f756d17 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (context), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (cited), pc124-cao-2014-06-12-working-time-organisation/p-d5ae952339f1b1ba10a2f6fa (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-6e5f04348efbb0f794ad0884 (context), pc124-cao-2014-06-12-working-time-organisation/p-a0bcdb909fd2de118d0e473e (cited), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e","kind":"obligation","title":"PC 124 working-time CAO of 12 June 2014: completed collective accession agreement sent in duplicate to the PC 124 chair for approval by the Restricted Committee","actor":{"text":"PC 124 employer concluding a collective accession agreement (companies with a union delegation or at least 50 workers declared to RSZ at 30 June of the preceding year use this form; art. 7 § 3).","evidenceIds":["e1","e3"]},"action":{"text":"Sends the completed, dated and signed agreement in two copies (original and a copy certified by the employer) to the chair of the Joint Committee for Construction, at the Fonds voor Bestaanszekerheid, for approval by the Restricted Committee.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The accession procedure is required to raise from 91 to at most 143 hours a year the number of overtime hours based on Labour Act art. 25 or art. 26 § 1, 3° that the worker may choose not to recover (art. 26bis § 2bis non-recovery quota; CAO art. 5 § 1).","evidenceIds":["e7","e8"]},{"text":"Until 31 January 2017 the procedure was also required to raise the internal limit of art. 26bis § 1bis from 91 to at most 143 hours a year (CAO art. 4); since 1 February 2017 the Labour Act itself sets that limit at 143 hours (Act of 5 March 2017, art. 5), so no accession is needed for it.","evidenceIds":["e6","e9","e10"]}],"timing":[{"text":"The Restricted Committee decides within six weeks of receiving the complete file, extendable by two weeks; without a decision in time the agreement is deemed approved (arts. 10-11).","evidenceIds":["e4","e5"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the condition stated the art. 26bis § 1bis internal-limit increase as the current purpose; since 1 February 2017 the statutory internal limit is 143 hours, so the condition now states the § 2bis non-recovery quota as the current purpose and bounds the internal-limit purpose to 31 January 2017 (see lk-ee8be655-010c-4ce4-8927-636e8c204e33 and lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c). Binding status: the royal decree of 10 April 2015 (Gazette of 6 May 2015) is archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing).","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number extracted by OCR as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. It was made generally binding by the royal decree of 10 April 2015, so it also binds PC 124 employers outside the signatory organisations (see timing). Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","Address and body names are those printed in 2014; the fund now operates as Constructiv and current contact details were not verified.","Companies without a union delegation and with fewer than 50 workers use the separate 'accession act' with a worker consultation register (arts. 7 § 2 and 8), not covered by this proposition.","Index labels are mechanical: passage p-36d2b6d503811a773a397f8c is labelled 'Art. 7 § 2' but contains art. 9 § 2 (employer sends the signed collective accession agreement to the chair in duplicate), and p-b504ace78b675cc9a7849805 ('Art. 6') is the header of the annexed model form. The decision period and deemed approval (arts. 10-11) are treated in detail by proposition lk-caec6365; a reasoned refusal within the period means the agreement is not regarded as made under this CAO (art. 11, third paragraph).","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b504ace78b675cc9a7849805","quote":"Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée\nen double exemplaire (original et copie certifiée conforme par l'employeur), pour\napprobation par le Comité restreint de la Commission paritaire de la Construction,"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b504ace78b675cc9a7849805","quote":"Président de la Commission paritaire de la Construction\nFonds de Sécurité d'Existence des Ouvriers de la Construction"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-36d2b6d503811a773a397f8c","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"van zes weken met twee weken worden verlengd."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"interne de 91 heures à 143 heures maximum par"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"et/ou le nombre d'heures pour lesquelles l'ouvrier"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"(travaux commandés par une nécessité imprévue)"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e10","e11","e15","e18"],"note":"Agreement 123050 of 12 June 2014 (joint committee 124) is in force from 1 January 2014. Its binding decree was published on 6 May 2015, and under art. 32 of the Act of 5 December 1968 a binding decree can reach back at most one year, so it is generally binding from 6 May 2014. The date here is later because the record describes the procedure as the way to reach 143 hours, and the Labour Act, art. 26bis, has that wording since 1 February 2017 (Act of 5 March 2017, art. 5). The procedure itself applied earlier with another legal reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b2dca7a-afa3-4341-a868-e4bc8458612b

- inputSha256: `0e87b2c9bc4cdfa7c7e9e34cb4379cbf85506f18e58f2ade7d3b138357a02f18`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-overtime/p-35148df82e9733aa26c683c8 (cited), pc124-cao-2019-09-30-overtime/p-983c4adb0deff4873e4f408f (cited), pc124-cao-2019-09-30-overtime/p-2b598563343eeff8ddeafc83 (context), pc124-cao-2019-09-30-overtime/p-cc7f4071dd1e6ed5a2da3d6e (cited), pc124-cao-2019-09-30-overtime/p-05bc3b6005ea6dae6bf31998 (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-264521b4f463d9654b38b068 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-21d5653731b15e4cadecc643 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-b8b08e0a30b6416ccc171901 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-00afad57bd0d2751b223ed30 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-34a058fb3bd2964a419154f7 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-ba5e042e084085cb3b25d937 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-bb4a46d57ffa38260883c5c8 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-6b552064db50ca3d1cee19ac (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b2dca7a-afa3-4341-a868-e4bc8458612b","kind":"threshold","title":"PC 124 CAO 30 September 2019 (road works imposed at weekends, holidays or night), declared generally binding by royal decree of 6 March 2020: internal overtime limit raised to 280 hours","actor":{"text":"Employers of blue-collar workers employed by companies that mainly carry out road works (excluding laying underground pipes and cables) and that the authorities require to work at weekends, on public holidays or at night.","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Under Labour Act art. 26bis § 1bis, the agreement raises the internal limit of working-time overruns from the statutory 143 hours to 280 hours during the reference period for workers employed on those works.","evidenceIds":["e1","e6","e7","e11","e15"]},"conditions":[{"text":"The raise above the statutory 143 hours has legal effect only through a collective agreement declared generally binding by the King (Labour Act art. 26bis § 1bis, second paragraph, as replaced by the Act of 5 March 2017, in force 1 February 2017). This agreement (155213/CO/124) was declared generally binding by art. 1 of the royal decree of 6 March 2020 (Belgian Official Gazette 1 April 2020, numac 2020200819), whose annex reproduces art. 3 with the 280-hour limit, so the condition is met. Outside the scope of art. 1 of the agreement the statutory internal limit of 143 hours applies.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"timing":[{"text":"The reference period follows art. 5 of the CAO of 29 September 2005 (77062/CO/124); in force 1 July 2019 for an indefinite period, terminable with six months' notice.","evidenceIds":["e8","e9"]},{"text":"The royal decree takes effect from the agreement's entry into force (Collective Agreements Act 1968 art. 32), but never more than one year before its publication; published 1 April 2020, so the generally binding effect runs from 1 July 2019.","evidenceIds":["e9","e16","e17","e18"]}],"quantities":[{"text":"280 hours internal limit during the reference period.","evidenceIds":["e7"]},{"text":"Statutory internal limit for workers outside this agreement's scope: 143 hours (Labour Act art. 26bis § 1bis, first paragraph).","evidenceIds":["e11"]}],"limitations":["Research package rq-405fe43cb503735a5e26cc73b8c0f0c9 (batch P1-039).","Only the title and art. 1 scope (p-35148df82e9733aa26c683c8) were assigned; arts. 1-4 were read as context. The deposited CAO (155213/CO/124) is the primary text; its generally binding royal decree of 6 March 2020 with the agreement annexed is archived as pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 and was read in full (arts. 1-2 and annexed arts. 1-4, identical in substance to the deposited text). No later amendment, termination or repeal of this agreement is archived; that was not checked beyond the archive.","Inconsistency to resolve: art. 14 § 3 of the PC 124 CAO of 12 June 2014 states that the CAO of 29 September 2005 (77062/CO/124) is repealed when the 2014 CAO enters into force, yet this 2019 CAO determines the reference period by reference to art. 5 of that 2005 CAO. Which reference period applies (calendar year, or 1 April-31 March under the 2014 CAO art. 6) is unverified.","Do not confuse with the withholding-tax overtime exemption of 280 hours for imposed road and rail works (royal decree of 20 December 2024), a tax rule with its own conditions.","The 2019 CAO does not state the limit it replaces. Since 1 February 2017 the statutory internal limit of Labour Act art. 26bis § 1bis is 143 hours (archived consolidated labour-act-1971, § 1bis replaced by the Act of 5 March 2017); the 91 hours raised to at most 143 by the accession procedure in arts. 3-4 of the PC 124 CAO of 12 June 2014 predate that change. The third paragraph of § 1bis was repealed by the Act of 18 May 2026 from 1 April 2026; its former wording is not in the archived consolidation and was not read.","LR5 improvement 2026-12-11: added the condition that the 280-hour limit has legal effect only if the agreement is declared generally binding by royal decree (Labour Act art. 26bis § 1bis, archived consolidated text), with the binding status unknown because no decree is archived; stated the statutory 143-hour limit and replaced the stale 91-hour baseline; title and action adjusted. The statutory rule itself is recorded in lk-55db2d4e-9368-4791-8cbd-e0f22d61e444.","LR5 improvement 2026-12-11 (second pass): the royal decree of 6 March 2020 (Gazette 1 April 2020) declaring this agreement generally binding is now archived and cited (art. 1, date, annexed art. 3, publication); the condition, title and limitations no longer treat the binding status as unknown, and a timing entry states that under Collective Agreements Act art. 32 the binding effect runs from 1 July 2019. The earlier LR5 line's 'binding status unknown' is superseded. The open reference-period issue is unchanged.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-35148df82e9733aa26c683c8","quote":"Uitvoering van artikel 26bis van Exécution de l'article 26bis de la"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-35148df82e9733aa26c683c8","quote":"de ondernemingen die hoofdzakelijk wegenwerken entreprises qui effectuent principalement des"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-35148df82e9733aa26c683c8","quote":"uitvoeren (met uitsluiting van het aanleggen van travaux routiers (à l'exclusion des travaux de pose"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-35148df82e9733aa26c683c8","quote":"overheid oplegt om in het weekend, op feestdagen auxquelles les autorités imposent de travailler le"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-983c4adb0deff4873e4f408f","quote":"of's nachts te werken; week-end, les jours fériés ou la nuit;"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-cc7f4071dd1e6ed5a2da3d6e","quote":"de arbeidswet van 16 maart 1971 wordt de interne de la loi du 16 mars 1971 sur le travail, la limite"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-cc7f4071dd1e6ed5a2da3d6e","quote":"grens opgetrokken tot 280 uren tijdens de interne est portée à 280 heures sur la période de"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-cc7f4071dd1e6ed5a2da3d6e","quote":"De referteperiode wordt bepaald conform artikel 5 La période de référence est déterminée"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-overtime","passageId":"p-05bc3b6005ea6dae6bf31998","quote":"in werking op 1 juli 2019. Zij kan worden opgezegd le 1er juillet 2019. Elle peut être dénoncée par"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e13","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-21d5653731b15e4cadecc643","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e14","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-b8b08e0a30b6416ccc171901","quote":"Gegeven te Brussel, 6 maart 2020."},{"id":"e15","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-ba5e042e084085cb3b25d937","quote":"wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode"},{"id":"e16","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-6b552064db50ca3d1cee19ac","quote":"van 1 april 2020"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"nooit meer dan"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-07-01","evidenceIds":["e9","e12","e16","e17","e18"],"note":"The agreement is in force from 1 July 2019. Its royal decree was published on 1 April 2020, less than one year later, so it is generally binding from the same day (Act of 5 December 1968, art. 32). The statutory basis in art. 26bis, § 1bis Labour Act applies from 1 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63c980e7-bc52-41cc-9b94-653dd26fd52c

- inputSha256: `164057e88927691e59737e4a7073150819d438fec80e22f18e3dae0016dfadb5`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-283e85980cab99394e63c678 (context), pc124-cao-2023-06-26-training-employment/p-111b0a2835a309c10601b91a (cited), pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (cited), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (context), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63c980e7-bc52-41cc-9b94-653dd26fd52c","kind":"threshold","title":"PC 124 training CAO 2023 art. 17 § 1: individual training right (Act of 3 October 2022, chapter 12) applied through the sector schemes in companies with at least 20 workers","actor":{"text":"PC 124 companies employing at least 20 workers.","evidenceIds":["e1","e2"]},"action":{"text":"The individual right to training introduced by chapter 12 of the Act of 3 October 2022 on various labour provisions is implemented in accordance with Title III of the CAO.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Whether the 20-worker threshold is reached is determined under art. 50 § 2 of that Act.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. 1 and Title III chapter 1 are concluded for an indefinite period from 1 January 2023 (art. 82 § 2).","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. Art. 17 belongs to the part concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The Act of 3 October 2022 (arts. 49-55) was not read here; the statutory rules for companies with fewer than 20 workers and for 10-19 workers are not covered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-111b0a2835a309c10601b91a","quote":"Artikel17. § 1. In de ondernemingen bedoeld in Article 17. § 1er. Dans les entreprises visées à"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-111b0a2835a309c10601b91a","quote":"werknemers tewerkstellen, wordt het individueel moins 20 travailleurs, le droit individuel à la"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-111b0a2835a309c10601b91a","quote":"recht op opleiding, ingevoerd door hoofdstuk 12 van formation, instauré par le Chapitre 12 de la loi du 3"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8da58a11db1ffa490d618585","quote":"1 van deze overeenkomst de drempel van 20 de cette convention atteint le seuil de 20"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8da58a11db1ffa490d618585","quote":"de regels van artikel 50 , § 2, van deze wet. fixées par l'article 50 , § 2 de cette loi."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-50c3905ee5bfae91ddbb233f","quote":"Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-27","evidenceIds":["e7","e11","e13","e14"],"note":"Start of the general binding force: the royal decree of 12 August 2024 was published on 27 August 2024 and works back at most one year (Act of 5 December 1968, art. 32). The agreement itself is in force from 1 January 2023, so it bound the signatory organisations and their members earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1983b488-67dc-458e-af80-61a4e74a59df

- inputSha256: `0eccddc70fdbd88c2aa696ceaacc3bf81a9fb1f79dc57bb94c2d86bf0ffdedc6`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (cited), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (cited), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1983b488-67dc-458e-af80-61a4e74a59df","kind":"financial","title":"PC 124 bicycle allowance replaces travel reimbursement and mobility allowance: CAO no. 164 rate from 1 September 2023; EUR 0.32 per km (or the higher CAO no. 164 rate) from 1 October 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"Artikel 4. Artikel 6 van de voormelde cao van 30"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"verplaatst, ontvangt een fietsvergoeding in plaats"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"van de terugbetaling van de reiskosten en de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"per werkelijk afgemegde kilometer is gelijk aan het"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"artikel 6 van de cao nr. 164 betreffende de"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"Artikel4. Artikel6 van de voormelde collectieve"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"per werkelijk afgelegde kilometer."},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"ln afwijldng op het vorige lid is het bedrag van de"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"de collectieve arbeidsovereenkomst nr. 164"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"2023 in de Nationale Arbeidsraad, wanneer dit"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"bedrag hoger zou zijn dan het in vorige lid"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"ln afwijking op het vorige lid, treedt artikel4 van"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e16","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e17","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- wijziging van overeenkomst nummer 156421 van 30/09/2019"},{"id":"e18","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer of a worker who travels by bicycle (art. 6 of the travel-cost CAO of 30 September 2019 as replaced).","evidenceIds":["e1","e2","e7"]},"action":{"text":"Pays a bicycle allowance per kilometre actually travelled instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 of that CAO.","evidenceIds":["e2","e3","e4","e8","e9"]},"conditions":[{"text":"From 1 September 2023: the per-km amount equals the amount set under art. 6 of national CAO no. 164 of 24 January 2023 (National Labour Council).","evidenceIds":["e4","e5","e6"]},{"text":"From 1 October 2026: EUR 0.32 per km actually travelled, unless the CAO no. 164 per-km amount is higher, in which case that higher amount applies.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"timing":[{"text":"2023 wording in force from 1 September 2023; the 2026 replacement of art. 6 (art. 4 of the CAO of 5 February 2026) enters into force on 1 October 2026, by derogation from that CAO's general start of 1 January 2026.","evidenceIds":["e6","e14","e15"]},{"text":"General binding force of the 2023 wording: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 1 September 2024 was published on 7 January 2025, so it makes the 2023 wording generally binding from 7 January 2024. From 1 September 2023 to 6 January 2024 that wording bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e20","e21"]},{"text":"Binding on non-signatory employers: the Gazette deposit notice listing agreement 198496 (amending agreement 156421 of 30 September 2019) appears in the table of contents of 1 April 2026. Under art. 26 of the Act of 5 December 1968 its clauses on individual relations between employer and worker bind the other PC 124 employers and workers within its scope fifteen days after that notice, so from 16 April 2026 by this reader's count, before the EUR 0.32 rate starts on 1 October 2026, unless the individual employment contract contains a contrary written clause.","evidenceIds":["e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"EUR 0.32 per km from 1 October 2026, or the higher CAO no. 164 per-km rate.","evidenceIds":["e8","e12","e13"]}],"limitations":["Research packages rq-d1350639728522e18d84143ddce8e7eb (2023 amendment) and rq-9a8ae15894fef6bcaab9384b3947c926 (2026 amendment). The 2023 wording of art. 6 is superseded from 1 October 2026.","National CAO no. 164 is archived (nar-cao-164-bicycle, p-34540cdb280ebc7f5f541afe): art. 6 sets a base amount of EUR 0.145 per km travelled by bicycle, adjusted yearly by the indexation mechanism of art. 178, § 3, first paragraph, 2° CIR 92, and states EUR 0.27 per km for 2023. The indexed amount for 2026 and later years is not archived, so whether the sector amount of EUR 0.32 or the CAO no. 164 amount is higher must still be checked per period.","The OCR reads \"afgemegde\" (for \"afgelegde\") and \"afwijldng\" (for \"afwijking\"); quotes keep the extracted spelling.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025), so generally binding from 7 January 2024 (see timing); for the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so it is not established that it binds non-signatory employers by royal decree. Under art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, p-a697d61c3b1144682431b98f) its individual normative clauses bind the other employers and workers of the joint committee within its scope fifteen days after the art. 25 Gazette notice, unless the individual employment contract contains a contrary written clause; that notice for 198496 is archived (pc124-deposit-notice-2026-04-01, table of contents of 1 April 2026), so art. 26 applies from 16 April 2026 by this reader's count (see timing). The claims on the content of both agreements are quoted from the deposited copies; the Gazette annex gives the same 2023 wording of art. 6.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: replaced the note that national CAO no. 164 was not read with its archived art. 6, and added the binding effect of art. 26 of the Act of 5 December 1968 for agreement 198496.","LR5 improvement 2026-12-11: the stale note that the art. 25 deposit notice for 198496 was not checked is replaced by the archived notice (Gazette table of contents of 1 April 2026) and a timing entry for the art. 26 effect on non-signatory employers from 16 April 2026.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e14","e15"],"note":"The present rate comes from art. 4 of the PC 124 agreement of 5 February 2026, which starts on 1 October 2026 (art. 6). From 1 September 2023 the rate was that of agreement no. 164. No royal decree making the 2026 agreement generally binding is archived; for employers outside the signatory organisations the record relies on art. 26 of the Act of 5 December 1968. The higher rate of agreement no. 164, where it applies, can change."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0

- inputSha256: `6c129c46199ddcb8a7bf6192d411ccee2f014ae396000a7578e5060b2c282265`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (cited), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-170e5d5eb1ec0ea4b82c41d5 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-1c41607ea0aa0faa98ff19c6 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-70c34d53e1085a923e1f6011 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-bc696f8ead638c1101099069 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0","kind":"exception","title":"PC 124 Saturday delivery of building materials by specific authorisation, with at least the category II wage (art. 54 CAO 22 December 2005, supplemented 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"ArtikelS. Artikel 54 van de cao van 22 december"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"\"Via een specifieke machtiging kan ook"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"afgeweken worden van de verplichte rust op"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"zaterdag voor levering van bouwmaterialen"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"(levering stortklaar beton uitgezonderd). De"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"specifieke machtiging wordt verleend via dezelfde"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"procedure en onder dezelfde voorwaarden als"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"voor de arbeiders die op zaterdag ten dienste"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"die effectief op zaterdag leveren, moeten"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen.\""},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"In akkoord met de arbeider en mits"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"machtiging van het Paritair Comité voor het"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"heeft recht op een inhaalrust waarvan de duur"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e16","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre\ndecember 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition\nvervangen: suivante:\n\"Artikel 54. In akkoord met de arbeider en mits \"Article 54. Avec l'accord de l'ouvrier et moyennant\nmachtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la\nBouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire\nverplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce\ndag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de\nondernemingen voor de handel in bouwmaterialen. construction.\nDe aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès\nbij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la\nBouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation\nnisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective\nheeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,\nming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.\nformulier.\nDe werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos\nheeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures\nis aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une\ninhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans"},{"id":"e17","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches\nhetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un\nmaandag.\" lundi.\""},{"id":"e18","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r\n1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e19","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e20","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-170e5d5eb1ec0ea4b82c41d5","quote":"Inhoudstafel van 23 januari 2024"},{"id":"e21","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-4ff111a395ef8108b12423c4","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)"},{"id":"e22","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-bc696f8ead638c1101099069","quote":"\"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd)."},{"id":"e23","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."}],"actor":{"text":"PC 124 undertaking that delivers building materials on Saturday, and its manual workers, employed full-time, who deliver or serve customers on Saturday (art. 5 of the CAO of 22 December 2005 limits all its provisions, so also art. 54, to workers employed full-time).","evidenceIds":["e4","e9","e26","e27","e28"]},"action":{"text":"May derogate from the compulsory Saturday rest for delivery of building materials if it obtains a specific authorisation; workers serving customers on Saturday in undertakings that actually deliver must receive at least the category II wage.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},"conditions":[{"text":"The specific authorisation is granted by the same procedure and on the same conditions as for workers serving customers on Saturday (art. 54, second and third paragraphs).","evidenceIds":["e6","e7","e8"]},{"text":"Context (art. 54 as replaced by art. 3 of the agreement of 8 October 2009, 96322/CO/124, in force 1 October 2009, the wording to which the 2023 paragraph refers): with the worker's agreement and authorisation of Joint Committee 124, the compulsory Saturday rest may be derogated from for a worker serving customers that day in undertakings trading in building materials; the request goes to the chair of the Joint Committee through a signatory employers' organisation or directly by the undertaking, on a special form; the worker has a right to compensatory rest equal to the Saturday hours, granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday. The original 2005 wording (e11 to e13), which the 2009 text replaced, is kept as history and knew only the fixed day in the following week.","evidenceIds":["e16","e17","e18","e11","e12","e13"]}],"exceptions":[{"text":"Delivery of ready-mixed concrete is excluded from this derogation.","evidenceIds":["e5"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e14","e15"]},{"text":"General binding force: the amending agreement (181723/CO/124) was made generally binding by the royal decree of 25 December 2023 (Belgian Official Gazette of 23 January 2024), which reproduces it, including the new paragraph of art. 54, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2023, less than a year before 23 January 2024, so it is generally binding from 1 July 2023.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"Minimum wage level: category II.","evidenceIds":["e10"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-85244ef82725765788e7f837, p-05855a55006c11c994b3134c). Context from the 2005 CAO, art. 54 (p-6a4a6acde2616fc0174c6872).","Whether the category II minimum applies only to workers serving customers or to all Saturday delivery workers is ambiguous in the wording read; it is stated as written.","The amending CAO states that art. 54 had been replaced by the CAO of 8 October 2009 (96322/CO/124), now archived as source pc124-cao-2009-10-08-working-time-amendment (current wording: proposition lk-beeeaf8e-832c-4e0d-afe2-508c519f9396). The second and third paragraphs to which the new paragraph refers are those of the 2009 version: the second paragraph is the request procedure (request to the chair of the Joint Committee, through a signatory employers' organisation or directly by the undertaking, on a special form) and the third is the compensatory rest (equal in duration to the Saturday hours, granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday). The context quoted here from the original 2005 wording (worker agreement, Joint Committee authorisation, undertakings trading in building materials, compensatory rest) matches the 2009 text in substance, except that the 2005 text knew only the fixed day in the following week and not the Monday option. The worker's agreement and the Joint Committee authorisation stand in the first paragraph, to which the 2023 paragraph does not expressly refer.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending agreement of 26 June 2023 (181723/CO/124) was made generally binding by the royal decree of 25 December 2023 (Belgian Official Gazette of 23 January 2024, archived as pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25), whose art. 5 of the annex gives the new paragraph of art. 54 (see timing). The amending agreement of 8 October 2009 (96322/CO/124), whose art. 54 the 2023 paragraph supplements, was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, archived as pc124-working-time-cao-binding-2010-06-13).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: the context condition now cites art. 54 as replaced by the 2009 agreement (archived text) instead of the superseded 2005 wording, which stays as history evidence.","LR5 improvement 2026-12-11: stale limitation removed (the authorisation procedure is cited from art. 54 as replaced in 2009, e16 and e17, not from the 2005 text).","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e15","e23"],"note":"Start of the agreement of 26 June 2023, which replaced art. 54 of the agreement of 22 December 2005 (agreement and binding royal decree of 25 December 2023). Earlier versions of art. 54 applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed9c1317-4a97-4e9a-b129-df522db1d617

- inputSha256: `4d6441479e6c0100c78f4d185deddb8ee056dfd25593769a2be93e051e7f779e`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-meal-vouchers/p-52d8dcbaa9b4068ee33f9e24 (cited), pc124-cao-2026-03-19-meal-vouchers/p-43ea2a4498700484299dfdf7 (cited), pc124-cao-2026-03-19-meal-vouchers/p-ab4817b012e34dacb7443158 (cited), pc124-cao-2026-03-19-meal-vouchers/p-dd02a9367621b1d1f7cb9244 (cited), pc124-cao-2026-03-19-meal-vouchers/p-4b091c15fbf32185936574f9 (context), pc124-cao-2026-03-19-meal-vouchers/p-6ff802cbccae0be6559a8738 (cited), pc124-cao-2026-03-19-meal-vouchers/p-070263b7ddaf80b02f649dce (cited), pc124-cao-2026-03-19-meal-vouchers/p-647fbb9024f784c915911cd3 (cited), pc124-cao-2026-03-19-meal-vouchers/p-7e80f050e6ad9a880abbbc8a (context), pc124-cao-2026-03-19-meal-vouchers/p-c35679c5a8d7c9f05b2ecb99 (cited), pc124-cao-2026-03-19-meal-vouchers/p-45ff0c504ce2c7c6d83d2a66 (cited), pc124-cao-2026-03-19-meal-vouchers/p-0a9178534f4abdbb81ddb0f9 (cited), pc124-cao-2026-03-19-meal-vouchers/p-a4fd1b67dcd01494d04ce7e4 (cited), pc124-cao-2026-03-19-meal-vouchers/p-888c7fd5fec87426ba807030 (cited), pc124-cao-2026-03-19-meal-vouchers/p-688f0ea84fb8e0c962d40e59 (context), pc124-cao-2026-03-19-meal-vouchers/p-e2b0cecbc9d40bee63c5528b (cited), pc124-cao-2026-03-19-meal-vouchers/p-608c969f4b856e7de5f3268a (cited), pc124-cao-2026-03-19-meal-vouchers/p-ce36ffa24b3a33531f618e3d (cited), pc124-cao-2026-03-19-meal-vouchers/p-4d719739a1eabff1dd6727d8 (context), pc124-cao-2026-03-19-meal-vouchers/p-b3cb95d0a434be2114e5edf4 (cited), pc124-cao-2026-03-19-meal-vouchers/p-559bf6feb6948fef60e617d7 (cited), pc124-cao-2026-03-19-meal-vouchers/p-482492785ca466ae1b2483d9 (context), pc124-cao-2026-03-19-meal-vouchers/p-d3e370e0832184cbfe16a758 (cited), pc124-cao-2026-03-19-meal-vouchers/p-719e6cda28f4b3a2a0b8aba6 (cited), pc124-cao-2026-03-19-meal-vouchers/p-87c98342b93d743b467cc51a (context), pc124-cao-2026-07-02-meal-vouchers/p-7292e1c51109f92235094796 (context), pc124-cao-2026-07-02-meal-vouchers/p-d58f4e682b85b3e007662d37 (cited), pc124-cao-2026-07-02-meal-vouchers/p-346290389629cbb40b4c6a05 (context), pc124-cao-2026-07-02-meal-vouchers/p-a1947da78afec2c870728e14 (cited), pc124-cao-2026-07-02-meal-vouchers/p-eec5075ba403689eb191ed54 (cited), pc124-cao-2026-07-02-meal-vouchers/p-393bd09f547d01a2c28b0a3d (context), pc124-cao-2026-03-19-meal-vouchers/p-e9b6265a681f12f73ae821de (cited), pc124-cao-2026-03-19-meal-vouchers/p-3169ff258316071802e97679 (cited), pc124-cao-2026-03-19-meal-vouchers/p-871755d01f50db40c9029986 (cited), pc124-cao-2026-03-19-meal-vouchers/p-5b5eac86861813ca585da0f3 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (cited), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (context), pc124-cao-2026-10-15-flexi-jobs/p-de13593b9f491576e371ae3d (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (cited), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (cited), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ed9c1317-4a97-4e9a-b129-df522db1d617","kind":"financial","title":"PC 124 construction workers: from 1 April 2026 meal vouchers replace the sector eco-cheques (agreement of 19 March 2026, 199088/CO/124): employer share EUR 1.50 a voucher (worker at least EUR 1.09, face value at least EUR 2.59) where none existed, or EUR 1.50 on top of an existing company scheme; both raised by EUR 0.50 from 1 July 2026 (agreement of 2 July 2026, 200904/CO/124), so EUR 2.00 employer share and face value at least EUR 3.09; one voucher per day actually worked","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-43ea2a4498700484299dfdf7","quote":"en opheffing van de sectorale"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"komst is van toepassing op de werkgevers van"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"Paritair Comité voor het Bouwbedrijf en op de"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"arbeiders die zij tewerkstellen."},{"id":"e5","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ab4817b012e34dacb7443158","quote":"evenwel niet van toepassing op de studenten die"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-dd02a9367621b1d1f7cb9244","quote":"flexi-jobarbeidsovereenkomst."},{"id":"e7","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-52d8dcbaa9b4068ee33f9e24","quote":"N°: 199088/CO/124"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-52d8dcbaa9b4068ee33f9e24","quote":"Regist.-Enregistr.: 07/04/2026"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-070263b7ddaf80b02f649dce","quote":"komst treedt in werking op 1 april 2026."},{"id":"e10","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-647fbb9024f784c915911cd3","quote":"november 2025. Zij heeft tôt doel om met ingang"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-647fbb9024f784c915911cd3","quote":"van 1 april 2026 maaltijdcheques in te voeren of,"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-c35679c5a8d7c9f05b2ecb99","quote":"kennen vanaf 1 april 2026 maaltijdcheques toe"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-c35679c5a8d7c9f05b2ecb99","quote":"bedraagt 1,50 euro per chèque. De tussenkomst"},{"id":"e14","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-c35679c5a8d7c9f05b2ecb99","quote":"van de arbeider bedraagt minstens 1,09 euro per"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-c35679c5a8d7c9f05b2ecb99","quote":"2,59 euro."},{"id":"e16","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-45ff0c504ce2c7c6d83d2a66","quote":"de maaltijdcheque verhoogd worden met 0,50"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-45ff0c504ce2c7c6d83d2a66","quote":"maaltijdcheque gelijk aan minstens 3,09 euro)."},{"id":"e18","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-0a9178534f4abdbb81ddb0f9","quote":"een bijkomende tussenkomst van de werkgever"},{"id":"e19","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-0a9178534f4abdbb81ddb0f9","quote":"in het bedrag van de maaltijdcheque toe van"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-0a9178534f4abdbb81ddb0f9","quote":"1,50 euro per chèque."},{"id":"e21","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-a4fd1b67dcd01494d04ce7e4","quote":"het bedrag van de maaltijdcheque verhoogd met"},{"id":"e22","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-888c7fd5fec87426ba807030","quote":"bedragen dan de maximale tussenkomst"},{"id":"e23","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-608c969f4b856e7de5f3268a","quote":"cheques zijn ingevoerd in de loop van 2026"},{"id":"e24","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b3cb95d0a434be2114e5edf4","quote":"Artikel 12. Het aantal toegekende"},{"id":"e25","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b3cb95d0a434be2114e5edf4","quote":"maaltijdcheques moet gelijk zijn aan het aantal"},{"id":"e26","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-b3cb95d0a434be2114e5edf4","quote":"dagen waarop de arbeider effectief"},{"id":"e27","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-559bf6feb6948fef60e617d7","quote":"Uiterlijk de laatste dag van de eerste maand die"},{"id":"e28","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-d3e370e0832184cbfe16a758","quote":"Artikel 14. De arbeider ontvangt een gratis"},{"id":"e29","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-719e6cda28f4b3a2a0b8aba6","quote":"en administratieve cumulatiebeperkingen."},{"id":"e30","sourceId":"pc124-cao-2026-07-02-meal-vouchers","passageId":"p-d58f4e682b85b3e007662d37","quote":"Artikel 3. De verhoging met 0,50 euro van de"},{"id":"e31","sourceId":"pc124-cao-2026-07-02-meal-vouchers","passageId":"p-d58f4e682b85b3e007662d37","quote":"in werking op 1 juli 2026."},{"id":"e32","sourceId":"pc124-cao-2026-07-02-meal-vouchers","passageId":"p-a1947da78afec2c870728e14","quote":"N°: 200904/CO/124"},{"id":"e33","sourceId":"pc124-cao-2026-07-02-meal-vouchers","passageId":"p-eec5075ba403689eb191ed54","quote":"evenmin van toepassing zijn op de arbeiders"},{"id":"e34","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-e2b0cecbc9d40bee63c5528b","quote":"Artikel 10. De in artikel 6 en 7 bepaalde Article 10. Les interventions supplémentaires\nbijkomende tussenkomsten van de werkgever in de l'employeur dans le montant du chèque-\nhet bedrag van de maaltijdcheques zijn niet van repas fixées aux articles 6 et 7 ne s’appliquent\ntoepassing op de onderneming bedoeld in pas aux entreprises visées à l'article 1er et aux"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-608c969f4b856e7de5f3268a","quote":"Als op ondernemingsniveau maaltijd­ Si au niveau de l'entreprise des chèques-\ncheques zijn ingevoerd in de loop van 2026 repas ont été introduits au cours de l’année\nvoor de inwerkingtreding van deze 2026 avant l’entrée en vigueur de la présente\ncollectieve arbeidsovereenkomst, op convention collective de travail, à condition\nvoorwaarde dat de werkgeversbijdrage in het que l’intervention de l’employeur dans le\nbedrag van de maaltijdcheque respectie- montant du chèques-repas s’élève\nvelijk minstens 1,50 euro bedraagt op 1 april respectivement à au moins 1,50 euros au 1er\n2026 en 2 euro op de datum die in uitvoering avril 2026 et à 2 euros à la data qui en\nvan artikel 7 bij een aparté collectieve exécution de l’article 7 sera ratifiée dans une\narbeidsovereenkomst zal bekrachtigd convention collective de travail distincte. A\nworden. Zo niet, moet het bedrag van de défaut, le montant de l’intervention de\nwerkgeversbijdrage tôt deze bedragen l’employeur doit être porté à ces montants"},{"id":"e36","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-608c969f4b856e7de5f3268a","quote":"Als op ondernemingsniveau al maaltijd­ Si au niveau de l'entreprise des chèques-\ncheques werden toegekend vôér 1 januari repas étaient déjà accordés avant le 1er\n2026 en de werkgeversbijdrage in het bedrag janvier 2026 et que l’intervention de\nvan de maaltijdcheque wordt in de loop van l’employeur dans le montant du chèque-\n2026 verhoogd op eerdere ogenblikken dan repas est augmentée au cours de l’année\ndeze bepaald bij artikel 6 en 7, op 2026 à des moments antérieurs à ceux"},{"id":"e37","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-ce36ffa24b3a33531f618e3d","quote":"voorwaarde dat deze verhoging of prévus aux articles 6 et 7, à condition que\nverhogingen van de werkgeversbijdrage ten cette ou ces augmentations de l’intervention\nopzichte van 31 december 2025 minstens de l’employeur, par rapport au 31 décembre\n1,50 euro bedragen op 1 april 2026 en 2 euro 2025, s’élèvent à au moins 1,50 euros au 1er\nop de datum die in uitvoering van artikel 7 bij avril 2026 et à 2 euros à la data qui en\neen aparté collectieve arbeidsovereenkomst exécution de l’article 7 sera ratifiée dans une\nzal bekrachtigd worden. Zo niet, moet op de convention collective de travail distincte. A\nvoormelde data de werkgeversbijdrage défaut, le montant de l’intervention\nbijkomend verhoogd worden om het bedrag patronale doit être augmenté de manière\nvan de voormelde verhogingen te bereiken. supplémentaire aux dates susmentionnées"},{"id":"e38","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-3169ff258316071802e97679","quote":"Artikel 9. Als een onderneming bedoeld in Article 9. Si une entreprise visée à l'article 1er"},{"id":"e39","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-871755d01f50db40c9029986","quote":"artikel 1 al maaltijdcheques toekent op het octroie déjà des chèques-repas au moment de\nogenblik van de inwerkingtreding van deze l'entrée en vigueur de la présente convention\ncollectieve arbeidsovereenkomst en daarbij een collective de travail et opère à cet égard une\nonderscheid maakt tussen arbeiders op basis distinction entre les ouvriers sur la base de\nvan objectieve criteria, blijft dit onderscheid van critères objectifs, cette distinction reste\ntoepassing voor wat betreft het gedeelte van de applicable en ce qui concerne la partie du\nmaaltijdcheque dat op basis van de collectieve chèque-repas octroyée sur la base de la\narbeidsovereenkomst of individuele overeen- convention collective de travail ou des\nMaaltijdcheques - cao -19/03/2026 - CCT - Chèques repas - 3\nkomsten afgesloten op ondernemingsniveau conventions individuelles conclues au niveau de\nwordt toegekend. Aan de arbeiders die nog geen l'entreprise. Les travailleurs qui ne reçoivent pas\nmaaltijdcheques ontvangen op het ogenblik van encore de chèques-repas au moment de l'entrée\nde inwerkingtreding van deze collectieve en vigueur de la présente convention collective\narbeidsovereenkomst, dient het minimale doivent se voir attribuer le montant minimal de\nbedrag aan maaltijdcheques zoals bepaald in de chèques-repas, tel que prévu aux articles 4 et 5\nartikelen 4 en 5 van deze collectieve arbeids­ de la présente convention collective (à partir du\novereenkomst toegekend te worden (vanaf 1er avril 2026, des chèques-repas d'une valeur\n1 april 2026 maaltijdcheques met een nominale nominale de 2,59 euros par chèque avec une\nwaarde van 2,59 euro per chèque met een intervention patronale de 1,50 euros et le\ntussenkomst van de werkgever van 1,50 euro en montant majoré à partir du mois suivant un"},{"id":"e40","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-e9b6265a681f12f73ae821de","quote":"het verhoogde bedrag vanaf de maand volgend accord sur un équilibre financier structurel du\nop een akkoord over een structureel financieel fonds sectoriel Constructiv).\nevenwicht van het sectorfonds Constructiv)."},{"id":"e41","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-6ff802cbccae0be6559a8738","quote":"maaltijdcheque op 1 april 2026 te beperken tôt 2026 à 1,00 euros par chèque.\n1,00 euro per chèque."},{"id":"e42","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e43","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e45","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-634b20584378e56a2efb9a54","quote":"N°: 202768/CO/124"},{"id":"e46","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-7fba6b603f381e55e7e74f7c","quote":"Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat\nflexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er\nbedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que\ntoekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du\nin de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-\nmaart 2026 betreffende de toekenning van repas et à la suppression des écochèques\nmaaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/\necocheques (registratienummer: 199088/00/ CO/1240000).\n1240000)."},{"id":"e47","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail\nkomst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle\nZe treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e48","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de\nkomst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de\nkomst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs\n(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/"},{"id":"e49","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de\narbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente"},{"id":"e50","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-f1240f4a203a0decb3b246ad","quote":"overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de\ngevalte vervallen. produire leurs effets."}],"actor":{"text":"Employers within PC 124 (construction) for the manual workers they employ; not students (art. 1 of 199088 and of 200904), and not flexi-job workers (art. 1 of 199088 once flexi-job contracts become possible in the sector, art. 1 of 200904, and art. 5 of the PC 124 flexi-job agreement of 15 October 2026, 202768/CO/124, which replaces the agreement of 16 July 2026, 201194/CO/124).","evidenceIds":["e2","e3","e4","e5","e6","e33","e45","e46","e48"]},"action":{"text":"Grant meal vouchers from 1 April 2026: companies without meal vouchers introduce them with an employer share of EUR 1.50 and a worker share of at least EUR 1.09 a voucher; companies that already grant them add EUR 1.50 to the employer share fixed at company level, automatically and without amending the company agreement.","evidenceIds":["e10","e11","e12","e13","e14","e15","e18","e19","e20"]},"conditions":[{"text":"The number of vouchers equals the number of days on which the worker actually performs work, as in art. 19bis of the RSZ royal decree of 28 November 1969 (with an alternative hours-based calculation for companies with several work schedules); vouchers are credited monthly and reconciled at the latest by the last day of the month after the quarter; the worker receives the card free of charge.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"The total employer share may never exceed the maximum of art. 19bis of the RSZ royal decree (lk-55bab137-79b8-4951-8d4d-8d053fce4ad9); companies that give meal allowances, meals or a company restaurant must respect the cumulation limits and preserve the intended purchasing-power gain.","evidenceIds":["e22","e29"]},{"text":"A company that already grants meal vouchers on the entry into force of the agreement and distinguishes between workers on objective criteria keeps that distinction for the part of the voucher granted under company-level collective or individual agreements; workers who do not yet receive meal vouchers at entry into force must be given at least the minimum of arts. 4 and 5 (from 1 April 2026 a face value of EUR 2.59 with an employer share of EUR 1.50, and the increased amount from the month after an agreement on the structural financial balance of the Constructiv sector fund) (art. 9).","evidenceIds":["e38","e39","e40"]}],"exceptions":[{"text":"Meal vouchers introduced at company level in the course of 2026 before the agreement's entry into force: the additional employer contributions of arts. 6 and 7 do not apply, provided the employer contribution amounts to at least EUR 1.50 on 1 April 2026 and EUR 2.00 on the date to be ratified in a separate agreement under art. 7 (1 July 2026 under 200904); otherwise the employer contribution must be raised to those amounts on those dates (art. 10, first case).","evidenceIds":["e34","e23","e35"]},{"text":"Meal vouchers already granted at company level before 1 January 2026 whose employer contribution is raised in the course of 2026 earlier than arts. 6 and 7 provide: the additional contributions of arts. 6 and 7 do not apply, provided the increase or increases of the employer contribution compared with 31 December 2025 amount to at least EUR 1.50 on 1 April 2026 and EUR 2.00 on the art. 7 date; otherwise the employer contribution must be raised further on those dates to reach those increases. The test is the increase since 31 December 2025, not the level of the employer share (art. 10, second case).","evidenceIds":["e34","e36","e37"]},{"text":"Companies that had wholly or partly converted the sector eco-cheques into an equivalent benefit and keep it in full may limit the introduction or increase of the employer contribution on 1 April 2026 to EUR 1.00 a voucher (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa).","evidenceIds":["e41"]}],"timing":[{"text":"Agreement 199088/CO/124 of 19 March 2026 on meal vouchers and the repeal of the sector eco-cheques, registered 7 April 2026, in force 1 April 2026. The EUR 0.50 increase was conditional on a sector agreement on the structural financial balance of the Constructiv fund; the agreement of 2 July 2026 (200904/CO/124), noting that balance was reached, set the increase in force on 1 July 2026.","evidenceIds":["e7","e9","e16","e21","e32","e30","e31","e1","e8"]},{"text":"Binding effect under the Act of 5 December 1968: members of the signatory organisations are bound from the agreement's entry into force (art. 19, 1.); the individual normative clauses bind the other employers and workers of the joint committee within the agreement's scope fifteen days after the Gazette notice of art. 25, unless the individual employment contract contains a contrary written clause (art. 26).","evidenceIds":["e42","e43","e44"]},{"text":"The flexi-job agreement 202768/CO/124 applies from 1 July 2026 to 30 June 2027; absent a new agreement, its exclusions lapse in any case.","evidenceIds":["e47","e49","e50"]}],"quantities":[{"text":"Companies without meal vouchers: from 1 April 2026 employer EUR 1.50, worker at least EUR 1.09, face value at least EUR 2.59; from 1 July 2026 employer EUR 2.00, face value at least EUR 3.09.","evidenceIds":["e13","e14","e15","e16","e17","e31"]},{"text":"Companies with meal vouchers: extra employer share of EUR 1.50 from 1 April 2026 and a further EUR 0.50 from 1 July 2026.","evidenceIds":["e20","e21","e31"]}],"limitations":["Sources: deposited bilingual texts of the PC 124 agreements of 19 March 2026 (pc124-cao-2026-03-19-meal-vouchers, 199088/CO/124, deposited 25 March 2026, registered 7 April 2026, with an erratum page first) and of 2 July 2026 (pc124-cao-2026-07-02-meal-vouchers, 200904/CO/124, deposited 9 July 2026, registered 16 July 2026), both CAO, VERIFIED, read 9 December 2026. The Gazette deposit notices are recorded in lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e and lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc. No royal decree making either agreement generally binding is archived; their binding status by royal decree is unknown. Without one, under art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968) an employer that is not a member of a signatory organisation is bound only fifteen days after the Gazette deposit notice (notices recorded in lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e and lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc), and not where the individual contract contains a contrary written clause, so the 1 April and 1 July 2026 dates are certain only for members of the signatory organisations; a later binding royal decree takes effect from the agreement's entry into force but never more than one year before its publication (art. 32, not quoted here). The repealed eco-cheque agreement of 26 June 2023 (181687/CO/124, binding by royal decree of 12 September 2024) is archived and recorded in lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa.","Art. 2 of the 19 March agreement grounds it in art. 10, 9° of the Act of 26 July 1996 as amended by the Act of 19 November 2025 (the wage-norm room for meal vouchers); not examined.","Flexi-job exclusion: art. 5 of 202768/CO/124 confirms the exclusion for that agreement's term (1 July 2026 to 30 June 2027), and art. 1 of 199088 and of 200904 exclude flexi-job workers in their own right; whether flexi-job contracts remain possible in PC 124 after 30 June 2027 is not settled by the texts read. The flexi-job agreement of 16 July 2026 (201194/CO/124) is replaced by 202768 (art. 9) and was not reread here.","LR5 improvement 2026-12-11: split the art. 10 exception into its two cases (vouchers introduced in 2026 before entry into force: level of the employer contribution; vouchers granted before 1 January 2026: increase compared with 31 December 2025), added art. 9 (existing distinctions between workers), evidence for the eco-cheque conversion exception (art. 20), the binding-effect rules of arts. 19 and 26 of the Act of 5 December 1968, and art. 5 of the flexi-job agreement 202768 for the flexi-job exclusion.","For Flie: Flie does not issue meal vouchers. Approved time entries could give the payroll provider the number of days actually worked per worker, but the voucher count and reconciliation belong to payroll. Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e30","e31","e9","e47"],"note":"Latest start among the parts: the extra EUR 0.50 applies from 1 July 2026 (agreement 200904, art. 3), and the flexi-job agreement 202768 also starts on that day. The meal vouchers themselves started on 1 April 2026 (agreement 199088). The dates hold for the signatory organisations and their member employers. Other employers are bound later, fifteen days after the deposit notice in the Gazette; no royal decree declaring the agreements generally binding was checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"Agreements 199088 and 200904 have no end date in the archived text. The flexi-job agreement 202768 expires on 30 June 2027; the separate exclusion of flexi-job workers in the meal-voucher agreements does not depend on it."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### nar-cao-98-binding-royal-decree-2009-06-28 p-7951e68d5925203bd4b7c35e (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 6. De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe jaarlijks na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van ecologische aard moet worden aangevuld. Ze verbinden zich ertoe om de twee jaar te evalueren of die lijst inhoudelijk moet worden bijgewerkt.
Commentaar : de producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoorden aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen. Zo zullen de sociale partners ieder jaar nagaan of er ecologische diensten en producten aan de lijst moeten worden toegevoegd. Verder zullen zij om de twee jaar een discussie ten gronde voeren over een eventuele aanpassing van de lijst aan nieuwe ecologische inzichten en beleidsontwikkelingen inzake ecologische innovatie.
Die evaluaties kunnen gebeuren onder meer op basis van voorstellen gedaan door de bevoegde overheden.
HOOFDSTUK IV. - Informatieverstrekking aan de werknemers
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-5195610e57855aa4aa3f4587 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 7. Als de eco-cheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
HOOFDSTUK V. - Wijze van berekening van het aantal aan de werknemers toe te kennen eco-cheques
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-b89479c0846d006c68adc35c (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 8. § 1. Voor de werknemers die in de loop van het betreffende kalenderjaar in dienst zijn getreden van de werkgever of hem hebben verlaten, gebeurt de berekening van het aantal aan hen toe te kennen eco-cheques op zijn minst pro rata temporis van de periodes gedurende welke zij op basis van een arbeidsovereenkomst bij die werkgever waren tewerkgesteld tijdens het betreffende kalenderjaar.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98bis-binding-royal-decree p-6891c9f6ec69da4b5660810c (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
- het Verbond van Belgis che Ondernemingen
- de nationale middenstandsorganisaties erkend overeenkomstig de wetten betreffende de organisatie van de Middenstand, gecoördineerd op 28 mei 1979
- de Boerenbond
- "la Fédération wallonne de l'Agriculture"
- de Unie van Socialprofitondernemingen
- het Algemeen Christelijk Vakverbond van België
- het Algemeen Belgisch Vakverbond
- de Algemene Centrale der Liberale Vakbonden van België
op 21 december 2010 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
```

### nar-cao-98bis-binding-royal-decree p-e3d9287a0b6471a1e66c35aa (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 1. In de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques wordt een artikel 5bis ingevoegd, luidende :
"Art. 5bis. Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief zullen worden afgegeven.".
```

### nar-cao-98bis-binding-royal-decree p-7a34097b7b3ca0860d51fd29 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 2. In artikel 6, § 1, van dezelfde collectieve arbeidsovereenkomst wordt een tweede alinea ingevoegd, luidende :
"De gewone inactiviteitsdagen vormen geen onderbreking van de in de vorige alinea bedoelde periodes voor zover ze tussen twee van die periodes liggen. Die dagen moeten in aanmerking worden genomen voor de vaststelling van de duur van de tewerkstellingsperiode."
```

### nar-cao-98bis-binding-royal-decree p-0325a09598a7521f177c334c (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
24 MAART 2011. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98bis-binding-royal-decree p-8f064015c3def3e5ce308fdd (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98bis-binding-royal-decree p-76449a3798067eaa40976d30 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 maart 2011.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 bis van 21 december 2010
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
(Overeenkomst geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques;
Overwegende dat een aantal punten van de voornoemde collectieve arbeidsovereenkomst nr. 98 moeten worden verduidelijkt;
Overwegende dat daarnaast de lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, bevestigd dient te worden en dat er een aantal verduidelijkingen in aangebracht moeten worden om ervoor te zorgen dat die lijst in de praktijk wordt nageleefd;
```

### nar-cao-98bis-binding-royal-decree p-a223af9fdb541f796edc7bd8 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 5. De lijst van ecologische producten en diensten die met ecocheques aangekocht kunnen worden, welke lijst bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques is gevoegd, wordt vervangen door de lijst die als bijlage bij deze collectieve arbeidsovereenkomst is opgenomen.
```

### nar-cao-98bis-binding-royal-decree p-43b41a0812ed56aa7fc19e24 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011, met uitzondering van de artikelen 2 en 3, die van toepassing zijn op de ecocheques die vanaf 1 januari 2011 worden afgegeven.
Zij heeft dezelfde geldigheidsduur en kan volgens dezelfde termijnen en nadere regels worden opgezegd als de collectieve arbeidsovereenkomst die ze wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 1 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE MET ECOCHEQUES AANGEKOCHT KUNNEN WORDEN
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24°, van het Wetboek Inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in een van de Gewesten op 30 september 2010 of later in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten;
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, tl-lampen en led-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie;
F. Aankoop en plaatsing van beheerssystemen voor ventilatie van woningen, die voldoen aan de norm NBN 50-001 types C (met vraagsturing) en D (met warmteterugwinning).
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
III. Bevordering duurzame mobiliteit
```

### nar-cao-98bis-binding-royal-decree p-cfff90b2af1812ffddc76f8f (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren; aankoop en onderhoud van elektrische scooters;
E. Cursussen ecodriving;
F. Verplaatsingen met de autocar.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat of compostbak;
C. Producten die volledig bestaan uit composteerbaar of biologisch afbreekbaar materiaal, die voldoen aan de norm NBN EN 13432, alsook wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is.
V. Bevordering van ecodesign : producten en diensten met het Europese ecolabel of het EU-logo voor biologische productie
VI. Bevordering van de aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, alsook papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet gemotoriseerde tuingereedschappen, potgrond, teelaarde en compost die voldoet aan de door de Gewesten gestelde voorwaarden, alsook meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 24 maart 2011.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
Bijlage 2 aan de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
WIJZIGING VAN DE COMMENTAAR BIJ DE COLLECTIEVE ARBEIDSOVEREENKOMST NR. 98 VAN 20 FEBRUARI 2009 BETREFFENDE DE ECOCHEQUES
```

### nar-cao-98-eco-cheques-coordinated p-8306d6562885e875a9aee640 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 3
De werknemers kunnen met ecocheques alleen de producten of diensten van ecologische aard aankopen die expli-
ciet opgenomen zijn in de bij deze overeenkomst gevoegde lijst.
[“Artikel 4
De interprofessionele organisaties die deze overeenkomst ondertekenen, verbinden zich ertoe om de twee jaar, in
de even jaren, na te gaan of de in artikel 3 van deze overeenkomst genoemde lijst met diensten en producten van
ecologische aard moet worden bijgewerkt.”]1
[Commentaar
De producten en diensten die zijn opgenomen in de in artikel 3 van deze overeenkomst genoemde lijst beantwoor-
den aan de huidige milieu-uitdagingen. Die lijst kan worden aangepast in het licht van eventuele ontwikkelingen.
Zo zullen de sociale gesprekspartners een discussie ten gronde voeren over een eventuele aanpassing van de lijst
aan de nieuwe ecologische inzichten en de beleidsontwikkelingen inzake ecologische innovatie.
Met het oog op verbetering van de lijst, zal die evaluatie om de twee jaar, in de even jaren, plaatsvinden. Met de
eventueel aangepaste lijst zal zo rekening kunnen worden gehouden tijdens de tweejaarlijkse sectorale onderhan-
delingscycli.
Die evaluatie kan gebeuren op basis van voorstellen van de bevoegde overheden en andere concrete aanpassings-
voorstellen die voldoen aan de door de Nationale Arbeidsraad vastgestelde criteria en die rechtstreeks aan de
Nationale Arbeidsraad worden bezorgd uiterlijk op 30 juni van het jaar waarin de betreffende evaluatie plaatsvindt,
meer bepaald op 30 juni van elk even jaar.”]2
HOOFDSTUK IV - INFORMATIEVERSTREKKING AAN DE WERKNEMERS
```

### nar-cao-98-eco-cheques-coordinated p-c4ac6378a506c53a153dc4e8 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 5
Als de ecocheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met
alle dienstige middelen over de inhoud van de in artikel 3 van deze overeenkomst genoemde lijst.
1 Aldus gewijzigd door collectieve arbeidsovereenkomst nr. 98 quinquies van 23 mei 2017 (artikel 1)
2 Wijziging van de commentaar (Beslissing van de Raad van 23 mei 2017).
cao 98/2. 15.07.2025
[Artikel 5 bis
Tegelijk met de hem bezorgde informatie wordt de werknemer die de werkgever verlaat in kennis gesteld van het
aantal ecocheques die hem moeten worden toegekend en van het ogenblik waarop die ecocheques hem effectief
zullen worden afgegeven.]3
HOOFDSTUK V - WIJZE VAN BEREKENING VAN HET AANTAL AAN DE WERKNEMERS TOE TE
KENNEN ECOCHEQUES
```

### nar-cao-98-eco-cheques-coordinated p-68455a30b6bdfe91ebc317c1 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Artikel 6
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-ca01f3724b1f31c26668eb19 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
§ 3. In geval van schorsing van de arbeidsovereenkomst tijdens het betreffende kalenderjaar gebeurt de berekening van het aantal toe te kennen eco-cheques op zijn minst rekening houdend met het aantal dagen waarvoor de betrokken werknemers loon of vakantiegeld hebben gekregen.
Met dagen waarvoor de werknemers loon hebben gekregen worden gelijkgesteld :
1° de dagen moederschapsverlof als bedoeld in artikel 39 van de arbeidswet van 16 maart 1971;
2° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 12bis van 26 februari 1979 tot aanpassing van de collectieve arbeidsovereenkomst nr. 12 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon aan de werklieden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
3° de dagen arbeidsongeschiktheid gedekt door een vergoeding die wordt toegekend overeenkomstig de collectieve arbeidsovereenkomst nr. 13bis van 26 februari 1979 tot aanpassing van de collectieve arbeidsovereenkomst nr. 13 van 28 juni 1973 betreffende het toekennen van een gewaarborgd maandloon aan sommige bedienden in geval van arbeidsongeschiktheid ingevolge ziekte, ongeval van gemeen recht, arbeidsongeval of beroepsziekte aan de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK VI. - Slotbepalingen
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-09e8d20d1e90c7302fe01e7d (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 9. Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd. Zij treedt in werking op dezelfde dag als de bepalingen van het koninklijk besluit tot invoeging van een artikel 19quater in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van twaalf maanden.
Bij een opzegging blijft de in artikel 3 van deze overeenkomst genoemde lijst na de opzegging in ieder geval gelden voor de eco-cheques die al aan de werknemers werden toegekend.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 juni 2009.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
Bijlage bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques
LIJST VAN ECOLOGISCHE PRODUCTEN EN DIENSTEN DIE IN AANMERKING KOMEN VOOR BETALING MET ECO-CHEQUES
I. Energiebesparing
A. Aankoop en/of plaatsing (door geregistreerde aannemers) van producten en diensten die voldoen aan de criteria van de in artikel 145, 24° van het wetboek inkomstenbelastingen bepaalde federale fiscale verminderingen met het oog op energiebesparing;
B. Producten en diensten die in één van de Gewesten op 1 december 2008 of later, in aanmerking komen voor regionale subsidies in het kader van het beleid inzake rationeel energiegebruik, met inbegrip van de regionale subsidies voor de aankoop van energiezuinige elektrische apparaten.
C. Aankoop van producten die specifiek zijn bestemd voor de isolatie van woningen;
D. Aankoop van spaarlampen, TL-lampen en LED-verlichting;
E. Elektrische apparaten die uitsluitend werken op zonne-energie of op handmatig geproduceerde energie.
II. Waterbesparing
A. Spaardouchekop;
B. Recuperatietank voor regenwater;
C. Hulpstuk voor waterbesparing op kranen;
D. Spoelbak voor toiletten met spaarknop.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-c2a2fac6a61a2609eb50fb84 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
III. Bevordering duurzame mobiliteit
A. Plaatsing van roetfilters in personendieselwagens met bouwjaar tot en met 2005;
B. Plaatsing LPG-installatie in personenwagens;
C. Vervoersbewijzen voor openbaar vervoer, met uitzondering van abonnementen;
D. Aankoop en onderhoud van fietsen, met inbegrip van fietsen uitsluitend ondersteund door een elektrische hulpmotor, fietsonderdelen en fietstoebehoren;
E. Cursussen ecodriving.
IV. Afvalbeheer
A. Aankoop van oplaadbare, draagbare NiMH-batterijen en van oplaadtoestellen voor dergelijke batterijen;
B. Compostvat;
C. Kunststofproducten die volledig bestaan uit composteerbaar materiaal die voldoen aan de norm NBN EN 13432, evenals wasbare luiers;
D. Papier dat voor 100 pct. gerecycleerd is en dat ongebleekt of TCF-gebleekt is;
V. Bevordering van ecodesign [1] : producten en diensten die voldoen aan de criteria van het Europese Ecolabel
VI. Bevordering van aandacht voor de natuur
A. Aankoop van duurzaam geëxploiteerd hout (FSC of PEFC of gelijkwaardig) of houtproducten gemaakt uit duurzaam geëxploiteerd hout, evenals papier dat geproduceerd is met gerecycleerde vezels of met verse vezels afkomstig van duurzaam geëxploiteerd hout;
B. Aankoop van bomen en buitenplanten, bloembollen en zaden voor buiten, niet-gemotoriseerde tuingereedschappen, potgrond en teelaarde, meststoffen met biogarantie.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 juni 2009.
De Vice-Eerste Minister
en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
[1] Dat betekent de integratie van milieuaspecten in het productontwerp met het doel de milieuprestaties van het energieverbruikend product over zijn gehele levenscyclus te verbeteren (artikel 2, 23° van de Richtlijn 2005/32/EG van het Europees Parlement en de Raad van 6 juli 2005 betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energieverbruikende producten en tot wijziging van Richtlijn 92/42/EEG van de Raad en de Richtlijnen 96/57/EG en 2000/55/EG van het Europees Parlement en de Raad)
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-07b3d2990cf0800dbe7b6f71 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
8° Vóór het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;
9° De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
10° Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer [10 de toekenning van elektronische ecocheques]10 geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische ecocheques worden toegekend. Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.]8
[8 Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd.
Ecocheques in een elektronische vorm, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]8
[3 § 3. [8 ...]8]3
----------
(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>
(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>
(3)<KB 2015-12-16/16, art. 1, 181; Inwerkingtreding : 01-01-2016>
(4)<KB 2020-05-20/10, art. 4, 211; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-20/09, art. 56, 215; Inwerkingtreding : 30-12-2020>
(6)<KB 2020-12-22/17, art. 4, 216; Inwerkingtreding : 01-11-2020>
(7)<W 2021-12-27/01, art. 152, 225; Inwerkingtreding : 31-12-2021>
(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>
(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>
(10)<KB 2024-06-02/05, art. 3, 252; Inwerkingtreding : 01-07-2024>
(11)<W 2024-03-29/20, art. 7, 253; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-24bfc322aa12f17f5075c825 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

```text
Art. 19quinquies.[1 § 1. Het voordeel toegekend onder de vorm van een consumptiecheque wordt als loon beschouwd.
Indien een consumptiecheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten consumptiecheques [2 afgeleverd op papieren drager of in een elektronische vorm]2 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de consumptiecheques moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de consumptiecheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming. Voor de openbare sector moet de toekenning van de consumptiecheque het voorwerp hebben uitgemaakt van een onderhandeling in het daarvoor bevoegde onderhandelingscomité.
Alle consumptiecheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, of die voor wat betreft de openbare sector niet werden onderhandeld in het onderhandelingscomité, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst of de reglementaire handeling die onderhandeld werd in het bevoegde onderhandelingscomité, bepaalt de hoogste nominale waarde van de consumptiecheque, met een maximum van 10 euro per consumptiecheque;
[2 2°/1 De consumptiecheques in elektronische vorm worden geacht te zijn toegekend aan de werknemer op het moment waarop diens consumptiechequerekening wordt gecrediteerd. De consumptiechequerekening is een databank waarop voor een werknemer een aantal elektronische consumptiecheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10;]2
3° De consumptiecheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en [2 het totale bedrag aan consumptiecheques]2 voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle consumptiecheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [2 Op de consumptiecheque op papieren drager staat duidelijk vermeld dat hij geldig is tot [3 31 december 2021]3. De consumptiecheque op papieren drager vermeld ook de datum waarop hij werd uitgereikt. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque op papieren drager vermeld tevens dat hij slechts mag besteed worden :
a) [8 ter betaling van een eetmaal of voor de aankoop van verbruiksklare voeding, of;]8
b) [8 voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]8
c) [8 ...]8
[4 d) [8 ...]8]4
Alle consumptiecheques op papieren drager waar deze informatie niet op voorkomt, worden als loon beschouwd.
Indien de consumptiecheque een elektronische vorm heeft, is hij geldig tot [3 [4 31 december 2022]4]3. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque in elektronische vorm mag enkel worden besteed in de inrichtingen of verenigingen vermeld in het eerste lid;]2
[3 De geldigheidsduur van de consumptiecheque op papieren drager waarop vermeld staat dat hij geldig is tot 7 juni 2021, wordt verlengd tot en met [4 31 december 2022]4.
In afwijking van het eerste en derde lid, mag de consumptiecheque, op papieren drager of in elektronische vorm, uitgereikt worden tot en met 30 juni 2021 in de sectoren die beslist hebben over de toekenning van een consumptiecheque na een financieringsbeslissing van de subsidiërende federale overheid of gefedereerde entiteit in de periode van 1 november 2020 tot en met 31 december 2020.]3
[4 De consumptiecheques op papieren drager, die geldig zijn tot en met 31 december 2021, worden verlengd tot en met 31 december 2022.]4
[7 Binnen drie maanden na de vervaldatum van de comsumptiecheques kan de werknemer de uitgever van de comsumptiecheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal comsumptiecheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal comsumptiecheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde comsumptiecheques hebben een geldigheidsduur van drie maanden. De uitgevers van de consumptiecheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van bovenvermeld koninklijk besluit van 12 oktober 2010;]7
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61)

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
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61, lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743; excerpt; retrieve the complete passage with source.passages)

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
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventue
[... 418 more characters]
```

### recovery-code-art-53 p-d6e0acba46cb3ad2b05c47d9 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
17) teelt van andere meerjarige gewassen;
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
33) landschapsverzorging.
b) de door de Koning bepaalde activiteiten of werkzaamheden;
2° ‘opdrachtgever’: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° ‘aannemer’:
```

### recovery-code-art-53 p-8bce7cf4f3abf43d13f95723 (cited by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
a) eenieder die zich er toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
b) iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
c) wanneer de Koning gebruik heeft gemaakt van de delegatie die hem is gegeven in het derde lid, de aannemer die gelijkgesteld wordt met de opdrachtgever.
4° ‘onderaannemer’: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° ‘fiscale en niet-fiscale schulden’:
a) de sommen verschuldigd uit hoofde van fiscale en niet-fiscale schuldvorderingen, met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid bedoeld in artikel 54;
b) de sommen verschuldigd uit hoofde van buitenlandse fiscale schuldvorderingen waarvoor invorderingsbijstand is gevraagd in het kader van internationale en communautaire rechtsinstrumenten.
De sommen waarvoor een correct nageleefd afbetalingsplan bestaat en de schulden in de opschorting tijdens de periode van opschorting die wordt bedoeld in het Wetboek van economisch recht, boek XX, titel V, met betrekking tot de gerechtelijke reorganisatie, worden niet beschouwd als schulden in de zin van de artikelen 54 tot 59.
De Koning kan, voor de in het eerste lid, 1°, b, bedoelde activiteiten of werkzaamheden, na het eenparig advies van de bevoegde paritaire comités of subcomités, de aannemer gelijkstellen met de opdrachtgever. In dat geval neemt de aannemer alle rechten en verplichtingen van de opdrachtgever bedoeld in de artikelen 54 tot 59 over.
```

### recovery-code-art-53 p-afe61522f3eb5d75bc6b93d7 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Artikel 53, Wetboek Invordering
```

### recovery-code-art-53 p-efde5a5d86f4272bc982dfee (cited by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 53 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-53 p-8e32324d6420a081a27645cc (cited by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 53 gewijzigd door de wet van 20.12.2021 (B.S. 28.12.2021 - Numac: 2021034484). Inwerkingtreding op 07.01.2022.
Voor de toepassing van de artikelen 54 tot 59, wordt verstaan onder:
1° ‘werken’:
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde; alsook de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden:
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

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-da0cd4b4-f880-4e12-8697-9271ec395743)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-barema-a-2026-02-01 p-5293f9767862e09d18246b3f (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
Distance en km Déplacement quotidien Indemnité de mobilité
Montant hebdomadaire Montant journalier
1 14,30
2 14,30
3 14,30
4 15,50
5 16,80 0,4350
6 17,90 0,5220
7 19,00 0,6090
8 20,00 0,6960
9 21,10 0,7830
10 22,20 0,8700
11 23,30 0,9570
```

### pc124-barema-a-2026-02-01 p-1bf76ba01393078b0c34828f (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
12 24,30 1,0440
13 25,50 1,1310
14 26,50 1,2180
15 27,50 1,3050
16 28,50 1,3920
17 29,50 1,4790
18 31,00 1,5660
19 32,00 1,6530
20 33,00 1,7400
21 34,00 1,8270
22 35,00 1,9140
23 36,00 2,0010
24 37,00 2,0880
25 38,50 2,1750
26 39,50 2,2620
27 40,50 2,3490
28 41,50 2,4360
29 42,50 2,5230
30 43,50 2,6100
31 45,50 2,6970
```

### pc124-barema-a-2026-02-01 p-7182b9587c0d1a74a9359b8f (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
32 45,50 2,7840
33 45,50 2,8710
34 48,00 2,9580
35 48,00 3,0450
36 48,00 3,1320
37 51,00 3,2190
38 51,00 3,3060
39 51,00 3,3930
40 53,00 3,4800
41 53,00 3,5670
42 53,00 3,6540
43 56,00 3,7410
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
44 56,00 3,8280
```

### pc124-barema-a-2026-02-01 p-124264878b46b04bf235a62c (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
45 56,00 3,9150
46 59,00 4,0020
47 59,00 4,0890
48 59,00 4,1760
49 61,00 4,2630
50 61,00 4,3500
51 61,00 4,4370
52 63,00 4,5240
53 63,00 4,6110
54 63,00 4,6980
55 65,00 4,7850
56 65,00 4,8720
57 65,00 4,9590
58 67,00 5,0460
59 67,00 5,1330
60 67,00 5,2200
61 69,00 5,3070
62 69,00 5,3940
63 69,00 5,4810
64 69,00 5,5680
```

### pc124-barema-a-2026-02-01 p-f6262d52a22b583cbce2914a (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
65 69,00 5,6550
66 73,00 5,7420
67 73,00 5,8290
68 73,00 5,9160
69 73,00 6,0030
70 73,00 6,0900
71 76,00 6,1770
72 76,00 6,2640
73 76,00 6,3510
74 76,00 6,4380
75 76,00 6,5250
76 79,00 6,6120
77 79,00 6,6990
78 79,00 6,7860
79 79,00 6,8730
80 79,00 6,9600
81 82,00 7,0470
82 82,00 7,1340
83 82,00 7,2210
84 82,00 7,3080
```

### pc124-barema-a-2026-02-01 p-8f4aa5205636d91580a29c37 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
85 82,00 7,3950
86 85,00 7,4820
87 85,00 7,5690
88 85,00 7,6560
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
89 85,00 7,7430
90 85,00 7,8300
91 88,00 7,9170
92 88,00 8,0040
93 88,00 8,0910
94 88,00 8,1780
95 88,00 8,2650
96 91,00 8,3520
97 91,00 8,4390
```

### pc124-barema-a-2026-02-01 p-a6bfd2542f1edef55c035ef0 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
98 91,00 8,5260
99 91,00 8,6130
100 91,00 8,7000
101 94,00 8,7870
102 94,00 8,8740
103 94,00 8,9610
104 94,00 9,0480
105 94,00 9,1350
106 98,00 9,2220
107 98,00 9,3090
108 98,00 9,3960
109 98,00 9,4830
110 98,00 9,5700
111 101,00 9,6570
112 101,00 9,7440
113 101,00 9,8310
114 101,00 9,9180
115 101,00 10,0050
116 104,00 10,0920
117 104,00 10,1790
```

### pc124-barema-a-2026-02-01 p-7cba584290d00054aef05195 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
118 104,00 10,2660
119 104,00 10,3530
120 104,00 10,4400
121 107,00 10,5270
122 107,00 10,6140
123 107,00 10,7010
124 107,00 10,7880
125 107,00 10,8750
126 110,00 10,9620
127 110,00 11,0490
128 110,00 11,1360
129 110,00 11,2230
130 110,00 11,3100
131 113,00 11,3970
132 113,00 11,4840
133 113,00 11,5710
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
```

### pc124-barema-a-2026-02-01 p-eb7e786bb257c8101225f889 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
134 113,00 11,6580
135 113,00 11,7450
136 116,00 11,8320
137 116,00 11,9190
138 116,00 12,0060
139 116,00 12,0930
140 116,00 12,1800
141 119,00 12,2670
142 119,00 12,3540
143 119,00 12,4410
144 119,00 12,5280
145 119,00 12,6150
146 123,00 12,7020
147 123,00 12,7890
148 123,00 12,8760
149 123,00 12,9630
150 123,00 13,0500
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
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
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-e01ff46dd78e982d372cd5bf (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 10. § 1. De organisaties die deze collectie- Article 10. § 1 e r . Les organisations signataires de
ve arbeidsovereenkomst hebben ondertekend, cette convention collective de travail s'engagent
verbinden zich uitdrukkelijk: expressément:
• zich principieel niet te verzetten tegen de in- • à ne pas s'opposer par principe à l'introduction
voering van deze arbeidsregeling, de ce régime de travail,
• niet te onderhandelen over bijkomende voor- • à ne pas négocier d'avantages supplémen-
delen tijdens de invoering van deze arbeidsre- taires lors de l'introduction de ce régime de
geling. travail.
```

### pc124-cao-2005-12-22-working-time p-c603a1be3a8cc33ef0680fda (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
§ 2 In de in artikel 1 bedoelde ondememingen die § 2. Dans les entreprises visées à l'article 1 e r qui
een vakbondsafvaardiging hebben, is het akkoord ont une délégation syndicale, l'accord de la
van de meerderheid van de leden van de vak- majorité de la délégation syndicale est requis. La
bondsafvaardiging vereist. De afvaardiging be- délégation dispose d'un délai de 30 jours pour se
schikt over een termijn van 30 dagen om zich uit te prononcer sur l'introduction de ce régime de
spreken over de invoering van deze arbeidsrege- travail. Si la délégation syndicale ne réagit pas
ling. Reageert de vakbondsafvaardiging niet bin- dans ce délai, l'employeur peut appliquer le
nen deze termijn, dan mag de werkgever de rege- régime.
ling toepassen.
```

### pc124-cao-2005-12-22-working-time p-c0f2017e5c781754fcb167da (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
§3. In geval van een reactie en indien binnen deze § 3. En cas de réaction et si aucun accord n'est
termijn geen akkoord wordt bereikt, vraagt de atteint durant ce délai, l'employeur demande
werkgever de tussenkomst van het verzoeningsbu- l'intervention du bureau de conciliation de la
reau van het Paritair Comité voor het Bouwbedrijf. Commission paritaire de la construction. Cette
Deze aanvraag wordt ingediend via een organisa- demande sera introduite via une organisation
tie die deze collectieve arbeidsovereenkomst on- signataire de cette convention collective de travail.
dertekent.
Het verzoeningsbureau dient een uitspraak te doen Le bureau de conciliation doit se prononcer dans
binnen 30 dagen nadat de aanvraag is toegeko- les 30 jours qui suivent la date à laquelle la
men bij de voorzitter van het Paritair comité. demande est parvenue au Président de la
Commission paritaire.
```

### pc124-cao-2005-12-22-working-time p-61f2e0d234069b6ac9b02bf4 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 11. De in toepassing van artikel 7 van het Article 11. Les heures prestées conformément à
KB nr. 213 van 26 september 1983 gepresteerde l'article 7 de l'arrêté royal n° 213 du 26 septembre
uren moeten afzonderlijk worden ingeschreven op 1983 doivent figurer séparément sur le décompte
de loonafrekening van de betaalperiode tijdens de paie afférant à la période de paie pendant
welke zij werden gepresteerd. laquelle elles ont été prestées.
CAO 22/12/2005 CC T 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 4 - 9 uren per dag Chapitre 4 - 9 heures par jour
Flexibele arbeidsweek Semaine de travail flexible
Afdeling 1. Alaemene reaeling Section 1. Réaime général
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7; excerpt; retrieve the complete passage with source.passages)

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

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2011-07-01-working-time-organisation p-914bbe914c8d0e05377b1a87 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 2. Deze CAO heeft tot doel de volgende Article 2. Cette CCT a pour objet de modifier les
CAO's te wijzigen: CCT suivantes :
De CAO van 22 december 2005 betreffende de La CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie; l'organisation du temps de travail;
De CAO van 29 september 2005 tot uitvoering La CCT du 29 septembre 2005 portant exécution
van artikel 26bis van de Arbeidswet van 16 de l'article 26bis de la loi du 16 mars 1971 sur le
maart 1971. travail.
```

### pc124-cao-2011-07-01-working-time-organisation p-919eccf3fff6dcfeb8e4deb9 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2011-07-01-working-time-organisation p-09e1be44690f30373df69aa8 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-cao-2011-07-01-working-time-organisation p-43ceea5405c0ffdf8ecfe1ac (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de tra-
treedt in werking op 1 januari 2011 en wordt vail entre en vigueur le l er janvier 2011 et est
gesloten voor onbepaalde duur. conclue pour une durée indéterminée.
e"A- d'aa-45:LS
Zij heeft dezelfde opzeggingsmodaliteiten ais à'e Ses dispositions de dénonciation sont identiques à
CAO's die ze wijzigt. celles des CCT qu'elle modifie.
Arbeidstijdorganisatie - CAO - 01/07/2011 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-896125e6c9014f1f02b95eea (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 6. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 6. La présente convention collective de travail remplace la
tieve arbeidsovereenkomst van 15 januari 2008 betreffende de uurlo- convention collective de travail du 15 janvier 2008 concernant les
nen, gesloten in het Paritair Subcomité voor de terugwinning van salaires horaires, conclue au sein de la Sous-commission paritaire pour
metalen, algemeen verbindend verklaard bij koninklijk besluit van la récupération de métaux, rendue obligatoire par arrêté royal le
7 december 2008 (Belgisch Staatsblad van 5 februari 2009). 7 décembre 2008 (Moniteur belge du 5 février 2009).
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-5ffed23d5deb421d037482e2 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Art. 7. Deze collectieve arbeidsovereenkomst heeft uitwerking met Art. 7. La présente convention collective de travail entre en vigueur
ingang van 1 januari 2012 en wordt gesloten voor onbepaalde duur. le 1er janvier 2012 et est conclue pour une durée indéterminée.
Zij kan door één van de partijen worden opgezegd mits een Elle peut être dénoncée par une des parties moyennant un préavis de
opzegging van drie maanden wordt betekend bij een ter post aangete- trois mois, notifié par lettre recommandée à la poste, adressée au
kende brief, gericht aan de voorzitter van het Paritair Subcomité voor président de la Sous-commission paritaire pour la récupération de
de terugwinning van metalen en aan de ondertekenende partijen. métaux, ainsi qu’à toutes les parties signataires.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 10 octobre 2012.
10 oktober 2012.
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2012 — 3382 [2012/205614] F. 2012 — 3382 [2012/205614]
10 OKTOBER 2012. — Koninklijk besluit waarbij algemeen verbin- 10 OCTOBRE 2012. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 1er juillet 2011, conclue au sein de la
1 juli 2011, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, modifiant les conventions
wijziging van de collectieve arbeidsovereenkomsten betreffende collectives de travail relatives à l’organisation du temps de
de arbeidstijdorganisatie (1) travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-9d7f398e470e16ea93a019ef (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-b2ac88b994944e972242086f (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
67684 BELGISCH STAATSBLAD — 13.11.2012 — MONITEUR BELGE
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-1ca1c7aaf755574267429a59 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten du 1er juillet 2011, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, tot wijziging van de paritaire de la construction, modifiant les conventions collectives de
collectieve arbeidsovereenkomsten betreffende de arbeidstijdorganisa- travail relatives à l’organisation du temps de travail.
tie.
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-5daf6a29bdcac9f6052b4145 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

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

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-48bde2dd6b3a38eb4319c582 (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. La présente convention collective de travail s’applique
op de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. compétence de la Commission paritaire de la construction.
In deze collectieve arbeidsovereenkomst verstaat men onder ″arbei- Dans la présente convention collective de travail, on entend par
ders″ : de arbeiders en arbeidsters. ″ouvriers″ : les ouvriers et les ouvrières.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7, lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2008-11-27-availability-time p-e2083893f93c3b9109e1ac8c (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Deze CAO is van toepassing op Article 1 e r . Cette CCT s'applique aux employeurs
werkgevers van de ondememingen die ressorteren des entreprises ressortissant à la Commission
onder het Paritair Comité voor het Bouwbedrijf en paritaire de la Construction et aux ouvriers qu'ils
op de arbeiders die zij tewerkstellen. occupent.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
```

### pc124-cao-2008-11-27-availability-time p-79a16e28f343ada90bb22891 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 2. Deze CAO regelt de procédure die de Article 2. Cette CCT fixe la procédure que les
ondememingen voor handel in bouwmaterialen entreprises du commerce de matériaux de
moeten volgen voor de toepassing van de construction doivent suivre pour l'application du
beschikbaarheidtijd op de arbeiders die als temps de disponibilité aux ouvriers occupés en tant
chauffeur of als aangestelde tewerkgesteld zijn que chauffeur ou préposé à des activités de
aan werken van vervoer. transport.
Hoofdstuk 2 - Procédure Chapitre 2 - Procédure
```

### pc124-cao-2008-11-27-availability-time p-7228d4a50c7bcced532de935 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 3. De invoering van de voorziene Article 3. L'introduction du temps de disponibilité
beschikbaarheidtijd voor de ondememingen en de prévisible pour les entreprises et les ouvriers visés
arbeiders bedoeld in artikel 2 kan enkel gebeuren à l'article 2 ne peut que se faire moyennant
mits machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf. Construction.
De aanvraag tôt machtiging moet ingediend La demande d'autorisation doit être introduite
worden bij de Voorzitter van het Paritair Comité auprès du Président de la Commission paritaire de
door toedoen van een werkgeversorganisatie die la Construction par l'entremise d'une organisation
deze CAO heeft ondertekend of door de betrokken patronale signataire de la présente CCT ou
onderneming rechtstreeks bij middel van een directement par l'entreprise intéressée, à l'aide
bijzonder formulier. d'un formulaire spécial.
Hoofdstuk 3 - Geldigheid Chapitre 3 - Validité
```

### pc124-cao-2008-11-27-availability-time p-7e335bf68b084bf5b22fc796 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 4. Deze CAO vervangt de CAO van 5 juli Article 4. La présente CCT remplace la CCT du 5
2001 over de vaststelling van nadere regels inzake juillet 2001 portant fixation des règles d'application
de toepassing van de wachttijd voor bepaalde du temps d'attente pour certaines entreprises qui
ondernemingen die ressorteren onder het Paritair ressortissent à la Commission paritaire de la
Comité voor het Bouwbedrijf. Construction.
Zij treedt in werking op 26 augustus 2008, de Elle entre en vigueur le 26 août 2008, date de
datum van publicatie in het Belgisch Staatsblad publication de l'arrêté royal du 12 août 2008 relatif
van het Koninklijk Besluit van 12 augustus 2008 à la durée du travail du personnel occupé dans
betreffende de arbeidsduur van het personeel certaines entreprises ressortissant à la commission
tewerkgesteld in sommige ondernemingen die paritaire de la construction. Elle est conclue pour
ressorteren onder het Paritair Comité voor het une durée indéterminée.
Bouwbedrijf. Zij is gesloten voor een onbepaalde
tijd.
Zij kan opgezegd worden mits een vooropzeg van Elle peut être dénoncée moyennant un préavis de
6 maanden, betekend bij een ter post aangetekend six mois notifié par lettre recommandée adressée
schrijven gericht aan de Voorzitter van het Paritair au Président de la Commission Paritaire de la
Comité voor het Bouwbedrijf. Construction.
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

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

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-1146530bd3a73ce732273b7b (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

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
Dossiernummer : 2009071216
Naar boven
Naar boven
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa353895127b5b22263e92bc (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Titel
2009202306
12 JULI 2009. - Koninklijk besluit betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 augustus 2009
Nummer: 2009202306
bladzijde: 54282
Dossiernummer: 2009-07-12/16
Inwerkingtreding : 14 augustus 2009
Deze tekst wijzigt de volgende tekst:
2008013103
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-3c7f0fccacf6a5071dfa11bb (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Inhoudstafel
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-a2bb0f3293ed0cdf698b30d6 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 5. Het koninklijk besluit van 12 augustus 2008 betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf wordt opgeheven.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-6b76761dc4d9830735bae680 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-a4dd0e47ea7a6aaa62093b4c (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
BELGISCH STAATSBLAD — 18.10.2010 — MONITEUR BELGE 61981
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 3554 [2010/204537] F. 2010 — 3554 [2010/204537]
10 SEPTEMBER 2010. — Koninklijk besluit waarbij algemeen 10 SEPTEMBRE 2010. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 27 novembre 2008, conclue au sein de
van 27 november 2008, gesloten in het Paritair Comité voor het la Commission paritaire de la construction, relative à la fixation des
bouwbedrijf, betreffende de vaststelling van nadere regels inzake règles d’application du temps de disponibilité prévisible pour
de toepassing van de voorziene beschikbaarheidtijd voor bepaalde certaines entreprises qui ressortissent à la Commission paritaire de
ondernemingen die ressorteren onder het Paritair Comité voor het la construction (1)
bouwbedrijf (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-9b2699f68456855cb3380f8a (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-dc4ea1817e2226447f5f5c67 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 27 november 2008, du 27 novembre 2008, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à la fixation des règles
vaststelling van nadere regels inzake de toepassing van de voorziene d’application du temps de disponibilité prévisible pour certaines
beschikbaarheidtijd voor bepaalde ondernemingen die ressorteren entreprises qui ressortissent à la Commission paritaire de la construc-
onder het Paritair Comité voor het bouwbedrijf. tion.
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-7e16d4b7406a41eb1f3910c1 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 10 september 2010. Donné à Bruxelles, le 10 septembre 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 27 november 2008 Convention collective de travail du 27 novembre 2008
Vaststelling van nadere regels inzake de toepassing van de voorziene Fixation des règles d’application du temps de disponibilité prévisible
beschikbaarheidtijd voor bepaalde ondernemingen die ressorteren pour certaines entreprises qui ressortissent à la Commission paritaire
onder het Paritair Comité voor het bouwbedrijf (Overeenkomst de la construction (Convention enregistrée le 17 mars 2009 sous le
geregistreerd op 17 maart 2009 onder het nummer 91407/CO/124) numéro 91407/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-96d6514ea9d18895aede8f82 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-1c4175ace34b0f932aaaf301 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 3. De invoering van de voorziene beschikbaarheidtijd voor de Art. 3. L’introduction du temps de disponibilité prévisible pour les
ondernemingen en de arbeiders bedoeld in artikel 2 kan enkel gebeuren entreprises et les ouvriers visés à l’article 2 ne peut que se faire
mits machtiging van het Paritair Comité voor het bouwbedrijf. moyennant l’autorisation de la Commission paritaire de la construc-
tion.
De aanvraag tot machtiging moet ingediend worden bij de voorzitter La demande d’autorisation doit être introduite auprès du président
van het Paritair Comité voor het bouwbedrijf door toedoen van een de la Commission paritaire de la construction par l’entremise d’une
werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft organisation patronale signataire de la présente convention collective
ondertekend of door de betrokken onderneming rechtstreeks bij middel de travail ou directement par l’entreprise intéressée, à l’aide d’un
van een bijzonder formulier. formulaire spécial.
61982 BELGISCH STAATSBLAD — 18.10.2010 — MONITEUR BELGE
HOOFDSTUK III. — Geldigheid CHAPITRE III. — Validité
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-0acc9938bea341dba7a6d349 (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
Art. 4. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 4. La présente convention collective de travail remplace la
tieve arbeidsovereenkomst van 5 juli 2001 over de vaststelling van convention collective de travail du 5 juillet 2001 portant fixation des
nadere regels inzake de toepassing van de wachttijd voor bepaalde règles d’application du temps d’attente pour certaines entreprises qui
ondernemingen die ressorteren onder het Paritair Comité voor het ressortissent à la Commission paritaire de la construction.
bouwbedrijf.
Zij treedt in werking op 26 augustus 2008, de datum van publicatie in Elle entre en vigueur le 26 août 2008, date de publication au Moniteur
het Belgisch Staatsblad van het koninklijk besluit van 12 augustus 2008 belge de l’arrêté royal du 12 août 2008 relatif à la durée du travail du
betreffende de arbeidsduur van het personeel tewerkgesteld in som- personnel occupé dans certaines entreprises ressortissant à la Commis-
mige ondernemingen die ressorteren onder het Paritair Comité voor het sion paritaire de la construction. Elle est conclue pour une durée
bouwbedrijf. Zij is gesloten voor een onbepaalde tijd. indéterminée.
Zij kan opgezegd worden mits een vooropzeg van zes maanden, Elle peut être dénoncée moyennant un préavis de six mois, notifié par
betekend bij een ter post aangetekend schrijven gericht aan de lettre recommandée adressée au président de la Commission paritaire
voorzitter van het Paritair Comité voor het bouwbedrijf. de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 10 septembre 2010.
10 september 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
```

### pc124-cao-2008-11-27-availability-time-binding-royal-decree-2010-09-10 p-c373fe44880229554d4217e7 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102)

```text
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 3555 [2010/204401] F. 2010 — 3555 [2010/204401]
10 SEPTEMBER 2010. — Koninklijk besluit waarbij algemeen 10 SEPTEMBRE 2010. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 29 avril 2010, conclue au sein de la
van 29 april 2010, gesloten in het Paritair Comité voor de non-ferro Commission paritaire des métaux non-ferreux, relative à la consti-
metalen, betreffende de oprichting van de VZW ″Tewerkstellings- tution de l’ASBL ″Fonds pour l’emploi et la formation des ouvriers
en opleidingsfonds voor de arbeiders van de non-ferro sector″ (1) du secteur des non-ferreux″ (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 7 januari 1958 betreffende de fondsen voor Vu la loi du 7 janvier 1958 concernant les fonds de sécurité
bestaanszekerheid, inzonderheid op artikel 2; d’existence, notamment l’article 2;
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de
arbeidsovereenkomsten en de paritaire comités, inzonderheid op travail et les commissions paritaires, notamment l’article 28;
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-2913503c-da2f-4fd6-bde1-13e67043a102, lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-cao-2011-10-13-conditions p-a33c5a0540da3c6601520d67 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
richt.
```

### pc124-cao-2011-10-13-conditions p-63d566f513e3286a09301489 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Artikel 21. De ploegbazen Article 21. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen vvordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger ligt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde loon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 10— Loonbijslagen voor Chapitre 10— Suppléments de salaire pour
bijzondere werken travaux spéciaux
I. Werken bij de uitvoering waarvan de arbeiders ge- I. Travaux pour l'exécution desquels les ouvriers sont
voelens van onzekerheid, vrees, onrust, kunnen on- exposés à éprouver des sentiments d'insécurité,
dervinden, in weerwil van de getroffen veiligheids- d'appréhension, d'inquiétude, en dépit des mesures
maatregelen. de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-fc77b9ad1279c86dde911ccf (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Artikel 22. Onverminderd de dwingende bepalingen Article 22. Sans préjudice des dispositions impéra-
van het Algemeen Reglement voor de Arbeidsbe- tives du Règlement Général pour la Protection du
scherming, de codex over het welzijn op het werk en Travail, du Codex sur le bien-être au travail et de la
de welzijnswet van 4 augustus 1996 en haar uitvoe- loi du 4 août 1996 sur le bien-être et ses arrêtés
ringsbesluiten, die verplichtingen opleggen aan de d'exécution, qui imposent des obligations aux ou-
arbeiders, is de werkgever verantwoordelijk voor de vriers, la responsabilité d'assurer la sécurité du tra-
arbeidsveiligheid. vail incombe à l'employeur.
Hierbij wordt hij bijgestaan door de dienst voor be- En cela il est aidé par le service de prévention et de
scherming en preventie op het werk en door de vak- protection au travail et, s'il y en a une, par la déléga-
bondsaivaardiging, indien er één is. tion syndicale.
De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-
bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il
tueel bestaat bij de uitvoering van de betrokken pres- y aurait à effectuer les prestations en cause.
tati es .
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 14
Aile voorzorgsmaatregelen en aangepaste maatrege- En effet, toutes précautions et mesures appropriées
len moeten immers steeds getroffen zijn om de uit- doivent toujours être prises pour que le travail puisse
voering van het werk mogelijk te maken in omstan- s'effectuer dans les conditions de sécurité et de pro-
digheden die voldoende veiligheid en bescherming tection suffisante.
waarborgen.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-cao-2011-10-13-conditions p-ac0faafb8a5de6bd4f7f48a5 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 7
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstvverk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
```

### pc124-cao-2011-10-13-conditions p-7668530130a39db10013edce (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 11. Graad van beroepsbekwaamheid van ge- Article 11. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaannde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van tén minste 10% pieurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het loon van de arbeider van de categorie III en III et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
```

### pc124-cao-2011-10-13-conditions p-eff2cf0878af2d4201320838 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
slag.
ln de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiés peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het loon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2011-10-13-conditions p-8067b2b2f3dadbe5e6c624b2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 12. Graad van beroepsbekwaamheid van de Article 12. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 8
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vervoer van stortklaar beton: du béton préparé:
categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
```

### pc124-cao-2014-06-12-worker-categories p-cdf6e9aff1e7d964f9ae0119 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstwerk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
Àrlikel 10. Graad van beroepsbekwaamheid van ge- Article 10. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
```

### pc124-cao-2014-06-12-worker-categories p-97667117f5b89efadaa3cc46 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaamde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van ten minste 10% pleurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie III. l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 7
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het bon van de arbeider van de categorie III en Ill et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
slag.
In de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiée peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het bon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### fps-employment-posting-sheet-pc124-nl p-18eebf43e349d77f253fba54 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
PC 124 18
Laatste aanpassing: 13/10/2026
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO
2.2.7.2 Categorieën van arbeiders
```

### fps-employment-posting-sheet-pc124-nl p-96d4ca69b9258b6768cb1cc8 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In de ondernemingen van schrijn- en timmerwerk kunnen de geschoolde arbeiders, volgens de
beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het
loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10%
berekend op basis van het loon van de arbeider van de categorie III.
2.2.7.3 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-efbf655ea85b73a369b7dbd2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011. Zij wordt gesloten
voor een onbepaalde tijd
CAO van 12 juni 2014 (123049) (K.B. 10/04/2015 - B.S. 06/05/2015)
2.2.7.4 Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen
ondervinden, in weerwil van de getroffen veiligheidsmaatregelen
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### fps-employment-posting-sheet-pc124-fr p-f7b9c11f4cdc795d4be71d6b (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Une convention complémentaire régit certaines des conditions de travail des ouvriers occupés
à bord du matériel de dragage, ainsi que des ouvriers occupés à la déverse après confection des
digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues.
Une autre convention complémentaire régit certaines des conditions de travail des ouvriers occupés
dans les centrales à béton qui produisent et fournissent du béton préparé à des tiers.
CP 124 18
Dernière adaptation: 13/10/2026
Les cas non visés par ces conventions complémentaires tombent sous l'application de la présente
CCT.
2.2.7.2 Catégories d’ouvriers
```

### fps-employment-posting-sheet-pc124-fr p-787f9032cfdcf1d377d914ac (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. Dans les entreprises de menuiserie et de charpentes en bois, les ouvriers qualifiés peuvent,
selon l'appréciation de l'employeur, obtenir un supplément de salaire. Ce supplément est calculé sur la
base du salaire de l'ouvrier de la catégorie III et le montant est laissé à l'appréciation de l'employeur.
Toutefois, les ouvriers dénommés "premiers toupieurs" peuvent avoir droit à un supplément de salaire
d'au moins 10% calculé sur la base du salaire de l'ouvrier de la catégorie III.
2.2.7.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-54741bc3473ecff206aaf3a2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. La présente convention collective de travail entre en vigueur le 1er janvier 2011 Elle est
conclue pour une durée indéterminée
CCT du 12 juin 2014 (123049) (A.R. 10/04/2015 – M.B. 06/05/2015)
2.2.7.4 Suppléments de salaire pour travaux spéciaux
I. Travaux pour l'exécution desquels les ouvriers sont exposés à éprouver des sentiments d'insécurité,
d'appréhension, d'inquiétude, en dépit des mesures de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-e55107a8ab6cbc72fc33d770 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
noemer van de breuk gevornnd wordt door de noemer dénominateur utilisé pour le calcul des salaires du tri-
dienstig voor de berekening van de lonen van het mestre précédent.
voorgaand kwartaal.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 10
Het op deze wijze verkregen uurloon, wordt afgerond Le salaire horaire ainsi obtenu, est arrondi jusque
tot op drie decimalen volgens volgende methode: trois décimales par la méthode suivante:
- indien de vierde decimaal gelijk is aan of kleiner - si la quatrième décimale est égale ou inférieure à
dan 4, blijft de derde decimaal ongewijzigd; 4, la troisième décimale reste inchangée;
- indien de vierde decimaal gelijk is aan of hoger si la quatrième décimale est égale ou supérieure
dan 5, wordt de derde decimaal met één eenheid à 5, la troisième décimale est augmentée d'une
vermeerderd. unité.
Hoofdstuk 6 — Verschillende modaliteiten Chapitre 6 — Modalités diverses
```

### pc124-cao-2011-10-13-conditions p-3e29c0be8b5c788a4b5cd25a (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 15. De loonsverhogingen ten gevolge van de Article 15. Les majorations des salaires résultant de
wijzigingen van de minimumlonen en de effectieve la modification des salaires minimum et des salaires
lonen gaan in op de in artikel 4 opgegeven data. effectifs prennent cours aux dates de modification in-
diquées à l'article 4.
Voor de ondernemingen waar de betaalperioden niet Dans les entreprises où les périodes de paie ne
op de eerste dag van de maand beginnen te lopen, prennent pas cours le premier du mois, les adapta-
geldt de regel dat de loonaanpassingen ten gevolge tions de salaires résultant de la liaison à l'indice san-
van de koppeling aan het gezondheidsindexcijfer van té sont applicables à partir de la première période de
kracht worden met ingang van de eerstkomende be- paie débutant après la modification.
taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de Sans préjudice de ce qui est stipulé à la phrase sui-
werkgever in orde met zijn verplichtingen, zodra hij vante, l'employeur est en règle avec ses obligations
de lonen welke voorkomen in artikel 4 betaalt; de toe- dès qu'il paie les salaires prévus dans l'article 4; l'oc-
kenning van hogere lonen wordt alleén door de werk- troi de salaires supérieurs relève de la seule appré-
gever beoordeeld. ciation de l'employeur.
Zo de werkgever hogere lonen uitkeert, dan moeten Au cas où l'employeur allouerait des salaires supé-
de bij overeenkomst bepaalde verhogingen, inclusief rieurs, les majorations conventionnellement fixées, y
de kwartaalaanpassingen ten gevolge van de kop- compris les adaptations trimestrielles des salaires
peling van de minimumlonen aan het gezondheids- minimums résultant de la liaison à l'indice santé sont
indexcijfer, gevoegd worden bij al de lonen die wer- à ajouter à tous les salaires effectivement payés au
```

### pc124-cao-2011-10-13-conditions p-2d48ef158b3134fc1a7f694a (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
kelijk uitbetaald worden op het ogenblik waarop de moment où la modification survient.
wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een Lorsqu'un ouvrier a obtenu d'un employeur précédent
hoger loon verkregen heeft dan in artikel 4 is vastge- un salaire supérieur à celui prévu dans l'article 4, il
legd, bestaat er voor de nieuwe werkgever geen ver- n'y a pas d'obligation pour le nouvel employeur de lui
plichting hem hetzelfde loon uit te betalen. conférer ce même salaire.
De indienstneming mag bijgevolg altijd geschieden L'embauchage peut donc toujours s'effectuer en ap-
met strikte toepassing van de bedragen die voorko- pliquant strictement les taux figurant dans l'article 4.
men in artikel 4.
De uitbetaling van het loon aan de arbeiders ge- Le paiement du salaire aux ouvriers est effectué
schiedt normaal vôôr het einde van de arbeidsdag normalement avant la fin de la journée de travail au
tijdens dewelke het loon overeenkomstig het arbeids- cours de laquelle la paie a lieu conformément au rè-
reglement wordt betaald. glement de travail.
Onverminderd de bepalingen van de wet van 12 april Sans préjudice des dispositions de la loi du 12 avril
1965 betreffende de bescherming van het loon der 1965 concernant la protection de la rémunération des
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 11
werknemers wordt, in geval van afdanking van een travailleurs, le salaire dû, en cas de licenciement d'un
arbeider, het hem verschuldigde loon vereffend op ouvrier, est réglé à l'intéressé à la fin de la période
het einde van de opzeggingstermijn of uiterlijk binnen de préavis ou, au plus tard, dans les quatre jours qui
vier dagen na het einde van deze termijn. suivent la fin de cette période.
```

### pc124-cao-2014-06-12-wage-scales p-aa88866bd7cee8dae0482d51 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
taal aangepast, rekening houdend met het feit dat de fait que le dénominateur de la fraction est formé du
noemer van de breuk gevormd wordt door de noemer dénominateur utilisé pour le calcul des salaires du tri-
dienstig voor de berekening van de lonen van het mestre précédent.
voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond Le salaire horaire ainsi obtenu, est arrondi jusque
tot op drie decimalen volgens volgende methode: trois décimales par la méthode suivante:
- indien de vierde decimaal gelijk is aan of kleiner - si la quatrième décimale est égale ou inférieure à
dan 4, blijft de derde decimaal ongewijzigd; 4, la troisième décimale reste inchangée;
- indien de vierde decimaal gelijk is aan of hoger - si la quatrième décimale est égale ou supérieure
dan 5, wordt de derde decimaal met één eenheid à 5, la troisième décimale est augmentée d'une
vermeerderd. unité.
Hoofdstuk 4 — Verschillende modaliteiten Chapitre 4 — Modalités diverses
```

### pc124-cao-2014-06-12-wage-scales p-64a517a5a4a1f6a076f1cd83 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 6. De loonsverhogingen ten gevolge van de Article 6. Les majorations des salaires résultant de
wijzigingen van de minimumlonen en de effectieve la modification des salaires minimum et des salaires
lonen gaan in op de in artikel 4 opgegeven datum. effectifs prennent cours à la date indiquée à l'article
4.
Voor de ondernemingen waar de betaalperioden niet Dans les entreprises où les périodes de paie ne
op de eerste dag van de maand beginnen te lopen, prennent pas cours le premier du mois, les adapta-
geldt de regel dat de loonaanpassingen ten gevolge tions de salaires résultant de la liaison à l'indice san-
van de koppeling aan het gezondheidsindexcijfer van té sont applicables à partir de la première période de
kracht worden met ingang van de eerstkomende be- paie débutant après la modification.
taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de Sans préjudice de ce qui est stipulé à la phrase sui-
werkgever in orde met zijn verplichtingen, zodra hij vante, l'employeur est en règle avec ses obligations
de lonen welke voorkomen in artikel 4 betaalt; de toe- dès qu'il paie les salaires prévus dans l'article 4; l'oc-
kenning van hogere lonen wordt alleen door de werk- troi de salaires supérieurs relève de la seule appré-
gever beoordeeld. ciation de l'employeur.
Zo de werkgever hogere lonen uitkeert, dan moeten Au cas où l'employeur allouerait des salaires supé-
de bij overeenkomst bepaalde verhogingen, inclusief rieurs, les majorations conventionnellement fixées, y
de kwartaalaanpassingen ten gevolge van de kop- compris les adaptations trimestrielles des salaires
peling van de minimumlonen aan het gezondheids- minimums résultant de la liaison à l'indice santé sont
indexcijfer, gevoegd worden bij al de lonen die wer- à ajouter à tous les salaires effectivement payés au
```

### pc124-cao-2014-06-12-wage-scales p-d115634e2d313f82fcc5d572 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
kelijk uitbetaald worden op het ogenblik waarop de moment où la modification survient.
wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een Lorsqu'un ouvrier a obtenu d'un employeur précédent
hoger bon verkregen heeft dan in artikel 4 is vastge- un salaire supérieur à celui prévu dans l'article 4, il
legd, bestaat er voor de nieuwe werkgever geen ver- n'y a pas d'obligation pour le nouvel employeur de lui
plichting hem hetzelfde loon uit te betalen. conférer ce même salaire.
De indienstneming mag bijgevolg altijd geschieden L'embauchage peut donc toujours s'effectuer en ap-
Sectorale loobarema's — CAO — 12/06/2014 — CCT — Barèmes des salaires sectoriels — 3
met strikte toepassing van de bedragen die voorko- pliquant strictement les taux figurant dans l'article 4.
men in artikel 4.
De uitbetaling van het bon aan de arbeiders ge- Le paiement du salaire aux ouvriers est effectué
schiedt normaal v66r het einde van de arbeidsdag normalement avant la fin de la journée de travail au
tijdens dewelke het loon overeenkomstig het arbeids- cours de laquelle la paie a lieu conformément au rè-
reglement wordt betaald. glement de travail.
Onverminderd de bepalingen van de wet van 12 april Sans préjudice des dispositions de la loi du 12 avril
1965 betreffende de bescherming van het bon der 1965 concernant la protection de la rémunération des
werknemers wordt, in geval van afdanking van een travailleurs, le salaire dû, en cas de licenciement d'un
arbeider, het hem verschuldigde bon vereffend op ouvrier, est réglé à l'intéressé à la fin de la période
het einde van de opzeggingstermijn of uiterlijk binnen de préavis ou, au plus tard, dans les quatre jours qui
vier dagen na het einde van deze termijn. suivent la fin de cette période.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Numac : 2015012048
2015012048
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### programme-act-2026 p-74d8ff1a3571aa807755d5f4 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Dossiernummer : 2026053001
Naar boven
Naar boven
```

### programme-act-2026 p-5769e094b53bee7945bbdfe1 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Titel
2026003986
30 MEI 2026. - Programmawet
Bron: Kanselarij van de Eerste Minister
Publicatie: 1 juni 2026
Nummer: 2026003986
bladzijde: 29687
Dossiernummer: 2026-05-30/01
Inwerkingtreding : 1 juni 2026
Erratum :Publicatie van 19 juni 2026, nummer 2026201633, bladzijde 32763 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1981001048 1991003014 1996012650 2000022052 2008202687 2011009491 1927030201 2018040362 2006022888 1969062710 2010A09589 2002021488 1967072702 2004021170 2025005578 2003012302
3 uitvoeringbesluiten
```

### programme-act-2026 p-d216b62af9b6c4206b22a63f (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1e3cfd789c1b168bfd6f9e8b (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Neerlegging-Dépôt: 26109/2013
Regist.-Enregistr.: 11/10/2013
N°: 117345/C0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 september 2013 CCT du 12 septembre 2013
IMMO
Toekenning van Octroi de timbres fidélité
getrouwheidszegels en et de timbres intempéries
weerverletzegels
Hoofdstuk 1 Toepassingsgebied Chapitre 1' - Champ d'application
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-87219bd53a58b6fc85c2ecfa (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereen- Article 1 er. § 1 e. La présente convention collective
komst is van toepassing op de werkgevers en de de travail s'applique aux employeurs et ouvriers
arbeiders van de ondernemingen die onder de des entreprises relevant de la compétence de la
bevoegdheid van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Deze overeenkomst is eveneens van toepassing La présente convention s'applique également aux
op de uitzendkrachten tewerkgesteld bij een intérimaires occupés chez une entreprise visée à
onderneming bedoeld in het le lid, en op het l'alinéa l&, et aux agences d'intérim qui les mettent
uitzendkantoor dat hen ter beschikking stelt. à disposition.
In overeenstemming met de bepaling van artikel 12 Conformément à la disposition de l'article 12 de la
van de wet van 24 juli 1987 betreffende de tijdelijke loi du 24 juillet 1987 sur le travail temporaire, le
arbeid, de uitzendarbeid en het ter beschikking travail intérimaire et la mise de travailleurs à la
stellen van werknemers ten behoeve van disposition d'utilisateurs, cette convention
gebruikers, is deze overeenkomst eveneens van s'applique également aux intérimaires occupés
toepassing op de uitzendkrachten tewerkgesteld bij chez une entreprise visée à l'alinéa 1, et aux
een onderneming bedoeld in het le lid, en op het agences d'intérim qui les mettent à disposition.
uitzendkantoor dat hen ter beschikking stelt.
Deze CAO is niet van toepassing op de La présente convention collective de travail ne
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-4559eda960173cb7f0cdb102 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
tewerkstellingen van personen met een s'applique pas aux occupations des personnes
arbeidsovereenkomst voor studenten, bedoeld in avec un contrat d'occupation d'étudiants, visé au
Titel VII van de wet van 3 juli 1978 betreffende de Titre VII de la loi du 3 juillet 1978 relative aux
arbeidsovereenkomsten. contrats de travail.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-206e94735a37712e7e019199 (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
§ 2. In overeenstemming met artikel 5 van de wet § 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
961711EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in Belgié werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
Getrouwheids en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 1
-
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
Belgié gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-cc1d96d38dc79a178d98b200 (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
inlichtingen aan het voormelde inningsorganisme. perception susmentionné.
Wanneer de buitenlandse werkgever een Lorsque l'employeur étranger sollicite un régime
vergelijkbare regeling inroept, beoordeelt het équivalent, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
niet vergelijkbaar is. Het deelt zijn bevindingen non. Il communique ses constatations à
mee aan de buitenlandse werkgever die slechts l'employeur étranger, lesquelles valent uniquement
gelden onder voorbehoud dat de Inspectie sous réserve que l'Inspection pour le Contrôle des
Toezicht Sociale Wetten geen vaststellingen doet lois sociales n'émette pas de constatations selon
waaruit zou blijken dat zijn arbeiders niet het lesquelles ses ouvriers ne reçoivent pas l'avantage
voordeel ontvangen waarop zij recht hebben. auquel ils ont droit.
Hoofdstuk 2- Bijdragen bestemd voor de Chapitre 2- Cotisations destinées à
toekenning van zegels l'octroi des timbres
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1fb56fdf832ee502b54b5b18 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 2. De in artikel 1 bedoelde ondernemingen Article 2. Les entreprises et les agences d'intérim
en uitzendkantoren zijn het Fonds voor Bestaans- visées à l'article 1 er sont redevables au Fonds de
zekerheid van de Werklieden uit het Bouwbedrijf sécurité d'existence des ouvriers de la construction
een globale bijdrage van 9,12 % verschuldigd, d'une cotisation globale de 9,12% dont 9% sont
waarvan 9 % bestemd is voor de toekenning van destinés à l'octroi de timbres fidélité à leurs
getrouwheidszegels aan hun arbeiders en 0,12 % ouvriers et 0,12% à couvrir les frais de gestion.
om de beheerskosten te dekken.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-29a693436467980c32bf0ae8 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 3. De ondernemingen die bedoeld zijn Article 3. Les entreprises visées à l'article 1 er,
onder artikel 1, le lid, en die gerangschikt zijn in de alinéa 1, et classées dans la catégorie A, indice-
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries —2
categorie A, kengetal-bouw 024 of in de categorie construction 024 ou dans la catégorie B, indice-
B, kengetal-bouw 054, overeenkomstig artikel 5, 10 construction 054, conformément à l'article 5, 1° et
en 2° van de collectieve arbeidsovereenkomst van 2° de la convention collective de travail du 5 juillet
5 juli 2001 tot vaststelling van het bedrag van de 2001 fixant le montant de la cotisation au Fonds de
bijdrage aan het Fonds voor Bestaanszekerheid sécurité d'existence des ouvriers de la
van de Werklieden uit het Bouwbedrijf, zijn aan dit construction, sont en outre redevables à ce Fonds
Fonds bovendien een bijdrage verschuldigd van d'une cotisation de 2,10%, dont 2% sont destinés à
2,10 %, waarvan 2% bestemd is voor de l'octroi de timbres intempéries à leurs ouvriers et
toekenning van de weerverletzegels aan hun 0,10% à couvrir les frais de gestion.
arbeiders en 0,10% om de beheerskosten te
dekken.
Deze bijdrage is ook verschuldigd door de Cette cotisation est également due par les
uitzendkantoren voor de arbeiders die zij ter agences d'intérim pour les ouvriers qu'elles
beschikking stellen van gebruikers die mettent à la disposition d'utilisateurs classés dans
gerangschikt zijn in de categorie A, kengetal-bouw la catégorie A, indice-construction 024 ou dans la
024 of in de categorie B, kengetal-bouw 054, catégorie B, indice-construction 054, confor-
overeenkomstig artikel 5, 10 en 2° van de mément à l'article 5, 1° et 2° de la convention
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a8853fa094cd01972aa43f72 (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
collectieve arbeidsovereenkomst van 5 juli 2001 tot collective de travail du 5 juillet 2001 fixant le
vaststelling van het bedrag van de bijdrage aan het montant de la cotisation au Fonds de sécurité
Fonds voor Bestaanszekerheid van de Werklieden d'existence des ouvriers de la construction.
uit het Bouwbedrijf.
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1er. La présente CCT est applicable aux
werkgevers en de arbeiders van de employeurs et aux ouvriers des entreprises qui
ondernemingen die behoren tot het Paritair Comité ressortissent à la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
Deze cao heeft tot doel de cao van 12 september La présente CCT a pour but de modifier la CCT du
2013 betreffende de toekenning van 12 septembre 2013 relative à l'octroi des timbres
getrouwheidszegels en weerverletzegels fidélité et des timbres intempéries (numéro
(registratienummer: 117345/CO/124000) te d'enregistrement: 117345/CO/124000) afin de
wijzigen ten einde te bepalen dat buitenlandse déterminer que des employeurs étrangers satisfont
werkgevers door het verrichten van de Limosa- automatiquement à leur obligation de s'inscrire à
aangifte automatisch voldoen aan hun I'OPOC en faisant la déclaration Limosa.
inschrijvingsplicht bij POOK.
Hoofdstuk 2 ~ Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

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

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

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

### pc124-cao-2019-02-14-stamps p-aa7fe89b8fc30ba3f2df7fd7 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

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

### pc124-cao-2019-02-14-stamps p-9d63293b9d4e6ce0dfc6d6d8 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 4. Deze cao treedt in werking op 1 januari Article 4. La présente CCT entre en vigueur le 1er
2019. janvier 2019.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
september 2013 die zij wijzigt. précitée du 12 septembre 2013 qu'elle modifie.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 3
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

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

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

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

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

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

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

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

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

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

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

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

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab, lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### pc124-cao-2026-07-16-flexi-jobs p-21bf352c5b2fae000b3f8bb1 (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/CO/ CO/1240000).
1240000).
```

### pc124-cao-2026-07-16-flexi-jobs p-d0887930aeafcb8e61b6de9f (cited by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
CAO flexi-jobs -16/07/2026 - CCT flexi-jobs - 4
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomstdooreen ondernemingbedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-07-16-flexi-jobs p-a039de929563cba248f2d3cd (context by lk-5c310816-4b14-4b71-a387-b8a6f34ce1ab)

```text
artikel 1 zijn bijgevolg uitgesloten van aile conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### pc124-cao-2014-06-12-working-time-organisation p-acc7bbf57f64b7e2fda1c1e9 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation
vakbondsafvaardiging hebben en op 30 juni van syndicale et qui occupent moins de 50 travailleurs,
het aan de toetreding voorafgaande jaar minder déclarés à l'O.N.S.S. au 30 juin de l'année qui
dan 50 aan de R.S.Z. aangegeven werknemers précède celle de l'adhésion, utilisent le formulaire
fewerkstellen, gebruiken het ad hoc- d'adhésion ad hoc intitulé "acte d'adhésion".
toetredingsformulier met het opsc h rift
"toetredingsakte".
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### pc124-cao-2014-06-12-working-time-organisation p-e531cf2d67ec3bc7c84428b0 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
Artikel 8. In de ondernemingen bedoeld bij artikel Article 8. Pour les entreprises visées à l'article 7,
7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun
arbeider een kopie van de behoorlijk ingevulde de ses ouvriers une copie de l'acte d'adhésion
toetredingsakte. dûment complété.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde Pendant 8 jours à dater de la communication visée
overhandiging, houdt de werkgever een register ter à l'alinéa 1, l'employeur tient à la disposition des
beschikking van de arbeiders waarin ze hun ouvriers un registre où ceux-ci peuvent consigner
opmerkingen kunnen optekenen. leurs observations.
Gedurende deze termijn van 8 dagen kan de Pendant ce même délai de 8 jours, l'ouvrier ou son
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —3
d.*:‹ • ey //.." /e /ffleekewe; /A: Fee.afeeigeeelMV"
arbeider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de lnspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn Au terme du délai de 8 jours visé au paragraphe 2,
van 8 dagen: l'employeur:
• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;
```

### pc124-cao-2014-06-12-working-time-organisation p-d8adf89176f884dcb1eed993 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
toetredingsakte;
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 er se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-9df649aa6ff5733ce7b86891 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
... 1 I/ /7 //I" /.. /L I/// wee.
récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143
heures maximum par année.
4. Durée de validité de l'acte d'adhésion3
Cet acte d'adhésion est valable
D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un
nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis
de la loi du 16 mars 1971 dans l'entreprise.
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction. Il entre en vigueur le
5. Déclarations de l'employeur
Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la
procédure de consultation des ouvriers de l'entreprise a été appliquée conformément
```

### pc124-cao-2014-06-12-working-time-organisation p-6a4e6bb684fc0f9040f26060 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
aux dispositions de l'article 7 de la CCT du 12 juin 2014.
Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte
d'adhésion approuvé par le Comité restreint de la Commission paritaire de la
construction.
6. Annexes
Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant
la procédure de consultation organisée par l'article 7 de la CCT du 12 juin 2014.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à , le
(signature et identité de l'employeur ou de son délégué)
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
"e#M1 OWM ed rd:Tee/m.:aiméom, e /ee
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsovereenkomst van ...m 1
van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in
tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden
verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor
het Bouwbedrijf, ter attentie van:
```

### pc124-cao-2014-06-12-working-time-organisation p-1a3a759d24ed8328955d1db2 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2014-06-12-working-time-organisation p-1182da4cc16037ac6cd8124c (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion)"
2. Mise en œuvre de l'article 26bis, §1erbis de la loi du 16 mars 1971 sur le travail
(augmentation de la limite interne)
En exécution de l'article 26bis, §ebis de la loi du 16 mars 1971 sur le travail, la limite
interne est portée de 91 heures à 143 heures maximum sur base annuelle.
3. Mise en oeuvre de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail
(augmentation du quota d'heures supplémentaires)
En exécution de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail, la limite
interne de 91 heures est portée à 143 heures pour autant que les heures
supplémentaires soient fondées sur l'article 25 (surcroît extraordinaire de travail) ou
sur l'article 26, § er, 3° (travaux commandés par une nécessité imprévue) de la loi du
16 mars 1971 sur le travail.
Le nombre d'heures supplémentaires fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1 eI, 3° (travaux commandés par une nécessité
imprévue) de la loi du 16 mars 1971 sur le travail que l'ouvrier peut choisir de ne pas
1 Date de la signature de l'acte d'adhésion dans l'entreprise.
2 Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
zeeeze/ ....... ........
```

### pc124-cao-2014-06-12-working-time-organisation p-e90d85483f36adb78f2e2c2a (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
van de cao van 12 juni 2014, naar de werkgever wordt verzonden.
D voor een duur beperkt tot 2 iaar zonder stilzwiigende verlenging. In dit geval is
een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart
1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het Beperkt
Comité van het Paritair Comité voor het Bouwbedrijf. De akte treedt in werking op
5. Verklarinqen van de werkqever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en
dat de procedure van raadpleging van de arbeiders van de onderneming werd
toegepast overeenkomstig de bepalingen van artikel 7 van de cao van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het
Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, bij het arbeidsreglement
te voegen.
6. Bijlaqen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van
de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd
bij toepassing van artikel 7 van de cao van 12 juni 2014.
lk verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
Opgemaakt op , te
(handtekening en identiteit van de werkgever of zijn gedelegeerde)
```

### pc124-cao-2014-06-12-working-time-organisation p-c71a18cc05c3e7fcdd88258d (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
3 De geldigheidsduur van de toetredingsakte moet worden aangegeven door het juiste vakje zwart te maken.
geeef .
COMMISSION PARITAIRE DE LA CONSTRUCTION
Acte d'adhésion du 1 de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1: Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
n°.
Code postal: Commune:
Téléphone"
Identité de l'employeur 2'
Fonction:
Numéro d'immatriculation à l'O.N.S.S •
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-cao-2014-06-12-working-time-organisation p-b05771bdf817d336a54d6a31 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 3. De cao van 29 september 2005 tot uitvoering § 3. La CCT du 29 septembre 2005 portant
van artikel 26bis van de arbeidswet van 16 maart exécution de l'article 26bis de la loi du 16 mars
1971 (geregistreerd onder het nr. 77062/C0/124) 1971 sur le travail (enregistrée sous le n°
wordt opgeheven op de datum waarop deze cao 77062/C0/124) est abrogée à la date d'entrée en
van kracht wordt. vigueur de cette CCT.
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —6
erefeffe ,e-er/eArozeeeroremiemseeezoemfozeefre>.w?y ,eeeeerewm
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsakte van 1 van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud
(origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter
goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, ter
attentie van:
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. identificatie van de werkqever
Naam en voornaam of handelsnaam•
Woonplaats of maatschappelijke zetel: Straat
```

### pc124-cao-2014-06-12-working-time-organisation p-ee793ac7622b9a3c29ff5127 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
nr •
Postcode• Gemeente:
Telefoon-
ldentiteit van de werkgever2.
Functie:
lnschrijvingsnummer bij de R.S.Z •
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni
van het jaar voorafgaand aan het jaar van
toetreding).
2. Tenuitvoerleqqinq van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerleqqinq van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-fe7437c7a5d96fc606e52fd4 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
Artikel 9. § 1. Voor de ondernemingen bedoeld in Article 9. § ler. Pour les entreprises visées à
```

### pc124-cao-2014-06-12-working-time-organisation p-7d5aaa3f1ac2f5173032ec19 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 5. §1. Zijn de overuren gebaseerd op artikel Article 5. §ler. Lorsque les heures supplémen-
25 (buitengewone vermeerdering van werk) of taires sont fondées sur l'article 25 (surcroît
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-cao-2014-06-12-working-time-organisation p-6e5f04348efbb0f794ad0884 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
artikel 26bis, § ibis en § 2bis, van de l'article 26bis § 1erbis et § 2bis de la loi du 16
arbeidswet van 16 maart 1971. mars 1971 sur travail.
Hoofdstuk 3- Uitvoering van artikel 26bis Chapitre 3- Mise en oeuvre de l'article
van de arbeidswet van 16 maart 1971 26bis de la loi du 16 mars 1971 sur le
travail
```

### pc124-cao-2014-06-12-working-time-organisation p-a0bcdb909fd2de118d0e473e (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 4. De procedure van de toetredingsakte of Article 4. La procédure des actes ou des CCT
van de toetredingsovereenkomsten die door d'adhésion déterminée par les articles 7 et suivants
artikelen 7 en volgende van deze CAO wordt de cette CCT doit être suivie pour porter la limite
bepaald, moet nageleefd worden om de interne interne de 91 heures à 143 heures maximum par
grens in toepassing van artikel 26bis, §1 bis van de année en exécution de l'article 26bis, §1"bis de la
arbeidswet van 16 maart 1971 van 91 uur tot 143 loi du 16 mars 1971 sur le travail.
uur maximum per jaar te verhogen.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-cao-2014-06-12-working-time-organisation p-2b444c0684f87b10b1e0ac6e (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 6. Deze overeenkomst treedt in werking op en
wordt gesloten onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de onderneming:
(naam)
(functie)
(handtekening)
• Voor elke vakbondsorganisatie:
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
COMMISSION PARITAIRE DE LA CONSTRUCTION
Convention d'adhésion du .. de
```

### pc124-cao-2014-06-12-working-time-organisation p-b504ace78b675cc9a7849805 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2014-06-12-working-time-organisation p-947f30e4948809623f756d17 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Article 1 er. Cette convention collective de travail est conclue entre:
• L'entreprise •
- domicile ou siège social :
- code postal • commune •
- téléphone •
- numéro d'immatriculation à l'O.N.S.S. •
- occupant travailleurs (ouvriers et employés) au 30 juin de.
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes: 2
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
Date de la conclusion de la convention d'adhésion dans l'entreprise.
2 Cette convention doit être signée par un représentant de chacune des organisations syndicales
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
```

### pc124-cao-2014-06-12-working-time-organisation p-22bff2fb6029b164e38a19ea (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
artikel 7, paragraaf 3, bezorgt de werkgever een l'article 7, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve délégation syndicale une copie de la convention
toetredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een l'employeur et par un représentant de chacune des
vertegenwoordiger van elk van de vakorganisaties organisations syndicales siégeant au sein de la
die zitting hebben in het Paritair Comité voor het Commission paritaire de la construction et
Bouwbedrijf en die vertegenwoordigd zijn in de représentées au sein de la délégation syndicale de
vakbondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde la convention visée à l'alinéa 1 er est signée par
overeenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins deux
vertegenwoordiger van minstens twee organisations syndicales qui siègent au sein de la
vakorganisaties die zitting hebben in het Paritair Commission paritaire de la construction et qui sont
Comité voor het Bouwbedrijf en die het meest les plus représentatives du personnel ouvrier de
representatief zijn voor het arbeiderspersoneel van l'entreprise.
de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-36d2b6d503811a773a397f8c (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 Commission paritaire de la construction la
ondertekende collectieve toetredingsovereenkomst convention collective d'adhésion signée confor-
naar de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1 er. Cette convention est communiquée
exemplaren opgestuurd, waarbij de kopie door de en double exemplaire, la copie étant certifiée
werkgever voor eensluidend met het origineel is conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-d5ae952339f1b1ba10a2f6fa (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 3. De organisaties die deze CAO hebben § 3. Les organisations signataires de cette CCT
ondertekend, verbinden zich uitdrukkelijk: s'engagent expressément:
• zich principieel niet te verzetten tegen de • à ne pas s'opposer par principe à
verhoging van de interne grens (artikel 26bis, l'augmentation à 143 heures maximum par
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —4
eff2YeEr
eMENrer.4fflexe",020ffle/ //
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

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

### pc124-cao-2019-09-30-overtime p-35148df82e9733aa26c683c8 (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Neerlegging-Dépôt: 22/10/2019
Regist.-Enregistr.: 14/11/2019
W: 155213/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 30 september 2019 CCT du 30 septembre 2019
Uitvoering van artikel 26bis van Exécution de l'article 26bis de la
de arbeidswet van 16 maart 1971 loi du 16 mars 1971 sur le travail
voor bepaalde ondernemingen dans certaines entreprises
die ressorteren onder het Paritair ressortissant à la Commission
Comité voor het Bouwbedrijf Paritaire de la Construction
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artikel1. Deze collectieve arbeidsovereenkomst, is Article 1er• Cette convention collective de travail est
van toepassing op: applicable:
1°de arbeiders en arbeidsters tewerkgesteld door 1 aux ouvriers et ouvrières occupés dans les
0
de ondernemingen die hoofdzakelijk wegenwerken entreprises qui effectuent principalement des
uitvoeren (met uitsluiting van het aanleggen van travaux routiers (à l'exclusion des travaux de pose
ondergrondse leidingen en -kabels) en voor wie de de canalisations souterraines et de câbles) et
overheid oplegt om in het weekend, op feestdagen auxquelles les autorités imposent de travailler le
```

### pc124-cao-2019-09-30-overtime p-983c4adb0deff4873e4f408f (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
of's nachts te werken; week-end, les jours fériés ou la nuit;
20 de werkgevers die de arbeiders en arbeidsters 2 aux employeurs qui occupent
0
des ouvriers et
bedoeld onder 1 tewerkstellen.
0
ouvrières visés au 1 0
•
```

### pc124-cao-2019-09-30-overtime p-2b598563343eeff8ddeafc83 (context by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tot doel artikel26bis van de arbeidswet van 16 pour objet la mise en œuvre de l'article 26bis de la
maart 1971, uit te voeren in de ondernemingen loi du 16 mars 1971 sur le travail dans les
bedoeld in artikel 1. entreprises visées à l'article 1er.
Hoofdstuk 2 - Uitvoering van artikel 26bis Chapitre 2 - Mise en œuvre de l'article
van de arbeidswet van 16 maart 1971 26bis de la loi du 16 mars 1971 sur le
travail
```

### pc124-cao-2019-09-30-overtime p-cc7f4071dd1e6ed5a2da3d6e (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Artikel 3. In uitvoering van artikel 26bis, §1 bis van Article 3. En application de l'article 26bis, §1er bis
de arbeidswet van 16 maart 1971 wordt de interne de la loi du 16 mars 1971 sur le travail, la limite
grens opgetrokken tot 280 uren tijdens de interne est portée à 280 heures sur la période de
referteperiode voor arbeiders tewerkgesteld aan de référence pour les ouvriers occupés à des travaux
in art 1 geviseerde werken. visés à l'article 1er de cette convention.
De referteperiode wordt bepaald conform artikel 5 La période de référence est déterminée
van de collectieve arbeidsovereenkomst van 29 conformément à l'article 5 de la convention
september 2005 - uitvoering van artikel 26bis van collective .de travail du 29 septembre 2005 -
de arbeidswet van 16 maart 1971 exécution de l'article 26bis de la loi du 16 mars 1971
(registratienummer 77062/CO/124). sur le travail (n° d'enregistrement 77062/CO/124).
Wegenwerken - CAO - 30/09/2019 - CCT - travaux routiers-1
Hoofdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2019-09-30-overtime p-05bc3b6005ea6dae6bf31998 (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Artikel 4. Deze collectieve arbeidsovereenkomst Article 4. Cette convention collective est conclue
wordt gesloten voor een onbepaalde tijd. Zij treedt pour une durée indéterminée. Elle entre en vigueur
in werking op 1 juli 2019. Zij kan worden opgezegd le 1er juillet 2019. Elle peut être dénoncée par
door één der partijen met een opzegtermijn van zes chacune des parties moyennant un préavis de six
maanden betekend bij een ter post aangetekende mois notifié par lettre recommandée à la poste
brief gericht aan de Voorzitter van het Paritair adressée au Président de la Commission Paritaire
Comité voor het Bouwbedrijf. de la Construction.
Wegenwerken - CAO - 30/09/2019 - CCT - travaux routiers -2
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-264521b4f463d9654b38b068 (context by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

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

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-21d5653731b15e4cadecc643 (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-b8b08e0a30b6416ccc171901 (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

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

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-00afad57bd0d2751b223ed30 (context by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen die hoofdzakelijk wegenwerken uitvoeren (met uitsluiting van het aanleggen van ondergrondse leidingen en -kabels) en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° tewerkstellen.
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-34a058fb3bd2964a419154f7 (context by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel artikel 26bis van de arbeidswet van 16 maart 1971 uit te voeren in de ondernemingen bedoeld in artikel 1.
HOOFDSTUK II. - Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-ba5e042e084085cb3b25d937 (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Art. 3. In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken.
De referteperiode wordt bepaald conform artikel 5 van de collectieve arbeidsovereenkomst van 29 september 2005 - uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (registratienummer 77062/CO/124).
HOOFDSTUK III. - Slotbepalingen
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-bb4a46d57ffa38260883c5c8 (context by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor een onbepaalde tijd. Zij treedt in werking op 1 juli 2019. Zij kan worden opgezegd door één der partijen met een opzegtermijn van zes maanden betekend bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 maart 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-6b552064db50ca3d1cee19ac (cited by lk-2b2dca7a-afa3-4341-a868-e4bc8458612b)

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

### pc124-cao-2023-06-26-training-employment p-283e85980cab99394e63c678 (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Artikel 15. Het Beheerscomité bedoeld in artikel 23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
Artikel16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
tewerkstelling van jongeren die aan de deeltijdse ou instruments en faveur de l'emploi et de la
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -6
```

### pc124-cao-2023-06-26-training-employment p-111b0a2835a309c10601b91a (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
Titel III. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er. Dispositions générales
Artikel17. § 1. In de ondernemingen bedoeld in Article 17. § 1er. Dans les entreprises visées à
artikel t van deze overeenkomst die minstens 20 l'article 1er de cette convention qui occupent au
werknemers tewerkstellen, wordt het individueel moins 20 travailleurs, le droit individuel à la
recht op opleiding, ingevoerd door hoofdstuk 12 van formation, instauré par le Chapitre 12 de la loi du 3
de wet van 3 oktober 2022 houdende diverse
octobre 2022 portant des dispositions diverses
arbeidsbepalingen, toegepast overeenkomstig de
relatives au travail, est mis en œuvre
bepalingen van deze titellil.
conformément aux dispositions de ce Titre III.
Om te bepalen of de onderneming bedoeld in artikel Pour déterminer si l'entreprise visée à l'article 1er
```

### pc124-cao-2023-06-26-training-employment p-8da58a11db1ffa490d618585 (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
1 van deze overeenkomst de drempel van 20 de cette convention atteint le seuil de 20
werknemers bereikt, moet worden verwezen naar travailleurs, il y a lieu de se référer aux règles
de regels van artikel 50 , § 2, van deze wet. fixées par l'article 50 , § 2 de cette loi.
```

### pc124-cao-2023-06-26-training-employment p-8258c04deb2cd7f9796c69db (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la
groeipad in de zin van artikel 50 van deze wet om trajectoire de croissance au sens de l'article 50 de
een individueel recht op opleiding van 5 dagen te cette loi pour arriver à un droit individuel à la
bereiken voor een voltijdse tewerkgestelde formation de 5 jours pour un travailleur occupé à
werknemer als volgt gedefinieerd: temps plein est définie comme suit:
- van 1 januari 2023 tot 31 december 2025: 2,5 - du 1er janvier 2023 au 31 décembre 2025: 2,5
dagen per jaar, jours par an,
- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours
dagen per jaar, par an,
- van 1 januari 2027 tot 31 december 2027: 3,5 - du 1er janvier 2027 au 31 décembre 2027 : 3,5
dagen per jaar, jours par an,
- van 1 januari 2028 tot 31 december 2028: 4 - du 1er janvier 2028 au 31 décembre 2028: 4 jours
dagen per jaar, par an,
- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5
dagen per jaar, jours par an,
- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours.
Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à
tewerkgesteld en/of die niet door een temps plein et/ou qui ne sont pas couverts par un
arbeidsovereenkomst zijn verbonden gedurende contrat de travail pendant toute l'année calendrier,
het ganse kalenderjaar, wordt het recht op opleiding le droit à la formation est déterminé conformément
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/202832] [2024/202832]
12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à l’organisation
betreffende de organisatie van opleidings- en tewerkstellingsstel- des régimes de formation et d’emploi (1)
sels (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
§ 2. Artikel 1 en de bepalingen van hoofdstuk I van titel III van deze § 2. L’article 1er et les dispositions du chapitre Ier du titre III de cette
overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en
werking op 1 januari 2023. Dit onderdeel van deze overeenkomst kan vigueur le 1er janvier 2023. Cette partie de la convention peut être
worden opgezegd door één der partijen met een opzegtermijn van dénoncée par chacune des parties moyennant un préavis de six mois,
zes maanden betekend bij een ter post aangetekende brief gericht aan notifié par lettre recommandée à la poste adressée au président de la
de voorzitter van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 12 aoù̂t 2024.
12 augustus 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### pc124-cao-2023-06-26-travel p-8a6f3caa73d093cb06cb5991 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
104 tot 129 km € 0,1110 104 à 129 km € 0,1110
130 tot 155 km € 0,1162 130 à 155 km € 0,1162
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 1
156 tot 207 km € 0,1209 156 à 207 km € 0,1209
208 tot 259 km € 0,1236 208 à 259 km € 0,1236
260 km en meer € 0,1261 260 km et plus € 0,1261
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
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

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-170e5d5eb1ec0ea4b82c41d5 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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
Inhoudstafel van 23 januari 2024
Numac : 2023206413
2023206413
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-1c41607ea0aa0faa98ff19c6 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-70c34d53e1085a923e1f6011 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 4. Artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), ingevoegd bij de collectieve arbeidsovereenkomst van 12 juni 2014 (Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf) wordt vervangen door de volgende bepaling :
"Art. 53bis. Bij afwijking van artikel 4, 2° van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, is het toegestaan om in de ondernemingen zoals bedoeld in artikel 1 op zaterdag studenten te werk te stellen. Deze tewerkstelling heeft plaats overeenkomstig de regels betreffende de tewerkstelling van studenten, meer bepaald met betrekking tot de veiligheidsreglementering. Een afzonderlijke collectieve arbeidsovereenkomst regelt de procedureregels en de bijzondere voorwaarden voor deze tewerkstelling.".
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-bc696f8ead638c1101099069 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 5. Artikel 54 van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), vervangen bij de collectieve arbeidsovereenkomst van 8 oktober 2009 (wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie - registratienummer 96322/CO/124), wordt aangevuld met het volgende lid :
"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd). De specifieke machtiging wordt verleend via dezelfde procedure en onder dezelfde voorwaarden als voor de arbeiders die op zaterdag ten dienste staan van het cliënteel, zoals bepaald in het 2de en 3de lid van dit artikel. De arbeiders die ten dienste staan van het cliënteel op zaterdag en tewerkgesteld in bedrijven, bedoeld in artikel 1, die effectief op zaterdag leveren, moeten minimaal het loon van categorie II ontvangen.".
HOOFDSTUK IV. - Wijziging van de collectieve arbeidsovereenkomst van 11 september 2014
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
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

### pc124-cao-2026-03-19-meal-vouchers p-52d8dcbaa9b4068ee33f9e24 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
S?
FEDERALE OVERH El DSDI ENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 199088/CO/124 CAO nr. 199088/CO/124
du 19/03/2026 van 19/03/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l’article 18 et l’article 19, la référence à l’“ar- - In artikel 18 en artikel 19, moet de verwijzing
ticle 16” doit être remplacée par “article 17”. naar “artikel 16” vervangen worden door “ar­
tikel 17”.
Décision du Beslissing van
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
N°: 199088/CO/124
PARITAIR COMITE VOO R HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
```

### pc124-cao-2026-03-19-meal-vouchers p-43ea2a4498700484299dfdf7 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart2026 du 19 mars 2026
Toekenning van maaltijdcheques Octroi des chèques-repas et
en opheffing van de sectorale abrogation des éco-chèques
ecocheques sectoriels
Hoofdstukl -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-03-19-meal-vouchers p-ab4817b012e34dacb7443158 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel 2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
Deze collectieve arbeidsovereenkomst is La présente convention collective de travail ne
evenwel niet van toepassing op de studenten die s’applique pas aux étudiants occupés dans le
tewerkgesteld zijn in het kader van een cadre d'un contrat d’étudiants, visé au titre VII
overeenkomst voor studenten, bedoeld bij titel de la loi du 3 juillet 1978 relative aux contrats de
Vil van de wet 3 juli 1978 op de travail.
arbeidsovereenkomsten.
Wanneer het mogelijk wordt om flexi- Lorsqu'il sera possible de conclure des contrats
jobarbeidsovereenkomsten af te sluiten in de de travail flexi-job dans le secteur, la présente
sector, zal deze collectieve arbeidsovereen­ convention collective de travail ne s'appliquera
komst evenmin van toepassing zijn op de pas non plus aux travailleurs occupés dans le
```

### pc124-cao-2026-03-19-meal-vouchers p-dd02a9367621b1d1f7cb9244 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
arbeiders tewerkgesteld in het kader van een cadre d'un contrat de travail flexi-job.
flexi-jobarbeidsovereenkomst.
```

### pc124-cao-2026-03-19-meal-vouchers p-4b091c15fbf32185936574f9 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst wordt gesloten in overeenstemming met travail est conclue conformément à l'article 10,
```

### pc124-cao-2026-03-19-meal-vouchers p-6ff802cbccae0be6559a8738 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
gelijkwaardig voordeel, kunnen, als zij dit peuvent, si elles conservent intégralement cet
voordeel integraal behouden, dit aanrekenen op avantage, l'imputer sur l'introduction ou
de invoering of verhoging van de l'augmentation des chèques-repas, comme
maaltijdcheques, zoals bepaald in hoofdstuk 2. prévu au chapitre 2. Cette imputation s'effectue
Deze aanrekening gebeurt forfaitair door de de manière forfaitaire en limitant l'introduction
invoering of verhoging van de tussenkomst van ou l'augmentation de l’intervention patronale
de werkgever in het bedrag van de dans le montant des chèques-repas au 1er avril
maaltijdcheque op 1 april 2026 te beperken tôt 2026 à 1,00 euros par chèque.
1,00 euro per chèque.
Hoofdstuk4- Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-03-19-meal-vouchers p-070263b7ddaf80b02f649dce (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 21. Deze collectieve arbeidsovereen­ Article 21. La présente convention collective de
komst treedt in werking op 1 april 2026. travail entre en vigueur le 1er avril 2026.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peutêtre adaptée à tout
aangepast aan bepalingen van andere in het moment aux dispositions d'autres conventions
Paritair Comité voor het Bouwbedrijf gesloten collectives conclues au sein de la Commission
collectieve arbeidsovereenkomsten. paritaire de la construction.
Zij kan door één der partijen worden opgezegd Elle peut être dénoncée par une des parties,
met in achtneming van een opzeggingstermijn moyennant un préavis de six mois. La
van zes maanden. De opzegging wordt betekend dénonciation est signifiée par lettre
bij aangetekend schrijven, gericht aan de recommandée, adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Maaltijdcheques - cao -19/03/2026 - CCT - Chèques repas - 7
```

### pc124-cao-2026-03-19-meal-vouchers p-647fbb9024f784c915911cd3 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
artikel 10, 9° van de wet van 26 juli 1996 tôt 9° de la loi du 26 juillet 1996 relative à la
bevordering van de werkgelegenheid en tôt promotion de l'emploi et à la sauvegarde
preventieve vrijwaring van het concurrentie- préventive de la compétitivité, telle que modifiée
vermogen, zoals gewijzigd door de wet van 19 par la loi du 19 novembre 2025. Elle a pour but
november 2025. Zij heeft tôt doel om met ingang d’introduire des chèques-repas ou, pour les
van 1 april 2026 maaltijdcheques in te voeren of, ouvriers qui reçoivent déjà des chèques-repas
voor de arbeiders die op ondernemingsniveau al au niveau de l’entreprise, d’augmenter
maaltijdcheques ontvangen, de tussenkomst l’intervention patronale dans leur montant à
van de werkgever in het bedrag ervan te partir du 1er avril 2026.
verhogen.
Maaltijdcheques - cao -19/03/2026 - CCT - Chèques repas -1
```

### pc124-cao-2026-03-19-meal-vouchers p-7e80f050e6ad9a880abbbc8a (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 3. Deze collectieve arbeidsovereen- Article 3. La présente convention collective de
komst heeft eveneens tôt doel de collectieve travail a également pour but de mettre fin à la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
betreffende de toekenning van ecocheques relative à l’octroi des éco-chèques (numéro
(registratienummer: 181687/CO/124) te d’enregistrement: 181687/CO/124) au 31 mars
beëindigen op 31 maart 2026. 2026.
Hoofdstuk 2 - Toekennningsmodaliteiten Chapitre 2 - Modalités d’octroi des
van de maaltijdcheques chèques-repas
Afdeling 1. Ondernemingen die nog geen Section 1ère. Entreprises qui n’octroient pas
maaltijdcheques toekennen encore des chèques-repas
```

### pc124-cao-2026-03-19-meal-vouchers p-c35679c5a8d7c9f05b2ecb99 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 4. De ondernemingen bedoeld in artikel 1 Article 4. Les entreprises visées à l'article 1er qui,
die op het ogenblik van de inwerkingtreding van au moment de l'entrée en vigueur de la présente
deze collectieve arbeidsovereenkomst nog geen convention collective de travail, n'accordent pas
maaltijdcheques toekennen aan hun arbeiders, encore de chèques-repas à leurs ouvriers,
kennen vanaf 1 april 2026 maaltijdcheques toe octroient des chèques-repas à leurs ouvriers à
aan hun arbeiders. De tussenkomst van de partir du 1er avril 2026. L’intervention patronale
werkgever in het bedrag van de maaltijdcheque dans le montant du chèque-repas s'élève à 1,50
bedraagt 1,50 euro per chèque. De tussenkomst euros par chèque. L’intervention de l’ouvrier est
van de arbeider bedraagt minstens 1,09 euro per d’au moins 1,09 euros par chèque. La valeur
chèque. De totale nominale waarde van elke nominale totale de chaque chèque-repas est
maaltijdcheque bedraagt bijgevolg minimaal donc de 2,59 euros au minimum.
2,59 euro.
```

### pc124-cao-2026-03-19-meal-vouchers p-45ff0c504ce2c7c6d83d2a66 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 5. Wanneer de organisaties die deze Article 5. Lorsque les organisations signataires
collectieve arbeidsovereenkomst ondertekenen de la présente convention collective de travail
een akkoord bereiken over een structureel parviendront à un accord sur l'équilibre financier
financieel evenwicht van het sectorfonds structurel du fonds sectoriel Constructiv,
Constructiv, moet de in artikel 4 bedoelde l’intervention patronale dans le montant du
tussenkomst van de werkgever in het bedrag van chèque-repas visé à l'article 4 devra être
de maaltijdcheque verhoogd worden met 0,50 augmentée de 0,50 euros (valeur nominale
euro (totale nominale waarde van elke totale de chaque chèque-repas égale à au moins
maaltijdcheque gelijk aan minstens 3,09 euro). 3,09 euros). La date d'entrée en vigueur de cette
De datum van inwerkingtreding van deze augmentation sera le premier jour du mois
verhoging is de eerste dag van de maand volgend suivant la conclusion de l'accord susmentionné
op het bereiken van het voormeld akkoord en zal et sera ratifiée dans une convention collective
bij een aparté collectieve arbeidsovereenkomst, de travail distincte, conclue au sein de la
gesloten in het paritair comité voor het commission paritaire de la construction.
bouwbedrijf, bekrachtigd worden.
Afdeling 2. Ondernemingen die al Section 2. Entreprises qui octroient déjà des
maaltijdcheques toekennen chèques-repas
```

### pc124-cao-2026-03-19-meal-vouchers p-0a9178534f4abdbb81ddb0f9 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 6. De ondernemingen bedoeld in artikel 1 Article 6. Les entreprises visées à l'article 1er, qui
die op het ogenblik van de inwerkingtreding van accordent déjà des chèques-repas à leurs
deze collectieve arbeidsovereenkomst al ouvriers au moment de l'entrée en vigueur de la
maaltijdcheques toekennen aan hun arbeiders, présente convention collective de travail,
kennen vanaf 1 april 2026, naast de octroient à partir du 1er avril 2026, outre
tussenkomstvan de werkgever in het bedrag van l’intervention patronale dans le montant du
de maaltijdcheque bepaald in de collectieve chèque-repas fixé dans les conventions
arbeidsovereenkomsten of individuele overeen- collectives de travail ou les conventions
Maaltijdcheques - cao - 19/03/2026 - CCT - Chèques repas - 2
komsten afgesloten op ondernemingsniveau, individuelles conclues au niveau de l'entreprise,
een bijkomende tussenkomst van de werkgever une intervention supplémentaire de l'employeur
in het bedrag van de maaltijdcheque toe van dans le montant du chèque-repas de 1,50 euros
1,50 euro per chèque. par chèque.
```

### pc124-cao-2026-03-19-meal-vouchers p-a4fd1b67dcd01494d04ce7e4 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 7. Wanneer de organisaties die deze Article 7. Lorsque les organisations signataires
collectieve arbeidsovereenkomst ondertekenen de la présente convention collective de travail
een akkoord bereiken over een structureel parviennent à un accord sur l'équilibre financier
financieel evenwicht van het sectorfonds structurel du fonds sectoriel Constructiv,
Constructiv, wordt de in artikel 6 bedoelde l’intervention supplémentaire de l’employeur
bijkomende tussenkomst van de werkgever in dans le montant du chèque-repas visé à
het bedrag van de maaltijdcheque verhoogd met l'article 6 est augmentée de 0,50 euros par
0,50 euro per chèque. De datum van chèque. La date d'entrée en vigueur de cette
inwerkingtreding van deze verhoging is de eerste augmentation est le premier jour du mois
dag van de maand volgend op het bereiken van suivant la conclusion de l'accord susmentionné
het voormeld akkoord en zal bij een aparté et sera ratifiée dans une convention collective
collectieve arbeidsovereenkomst, gesloten in de travail distincte, conclue au sein de la
het paritair comité voor het bouwbedrijf, commission paritaire de la construction.
bekrachtigd worden.
```

### pc124-cao-2026-03-19-meal-vouchers p-888c7fd5fec87426ba807030 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 8. De in artikel 6 en 7 bedoelde Article 8. Les interventions supplémentaires de
bijkomende tussenkomsten van de werkgever in l'employeur dans le montant du chèque-repas
het bedrag van de maaltijdcheque impliceren visées aux articles 6 et 7 impliquent une
een automatische verhoging van de augmentation automatique de l'intervention
tussenkomst van de werkgever in het bedrag van patronale dans le montant du chèque-repas fixé
de maaltijdcheque bepaald in de collectieve dans les conventions collectives de travail ou les
arbeidsovereenkomsten of individuele overeen- conventions individuelles conclues au niveau de
komsten afgesloten op ondernemingsniveau, l'entreprise, sans que ces conventions doivent
zonder dat deze overeenkomsten dienen te être adaptées. Les entreprises sont toutefois
worden aangepast. Het staat de ondernemingen libres, dans un souci de bonne information des
evenwel vrij om, met het oog op een betere ouvriers, d'adapter leurs conventions et d'y
informatie van de arbeiders, hun overeen­ ajouter les interventions visées aux articles 6 et
komsten aan te passen en de in artikel 6 en 7 7 en renvoyant à la convention collective de
bedoelde tussenkomsten eraan toe te voegen travail sectorielle. Le montant total des
met verwijzing naar de sectorale collectieve interventions patronales dans le montant du
arbeidsovereenkomst. Het totaalbedrag van chèque-repas ne peuttoutefois jamais dépasser
tussenkomsten van de werkgever in het bedrag l'intervention maximale prévue à l'article 19bis
van de maaltijdcheque mag echter nooit meer de l'arrêté royal du 28 novembre 1969 pris en
bedragen dan de maximale tussenkomst exécution de la loi du 27 juin 1969 révisant
bepaald in artikel 19bis van het koninklijk besluit l'arrêté-loi du 28 décembre 1944 concernant la
```

### pc124-cao-2026-03-19-meal-vouchers p-688f0ea84fb8e0c962d40e59 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
van 28 november 1969 tôt uitvoering van de wet sécurité sociale des travailleurs.
van 27 juni 1969 tôt herziening van de besluitwet
van 28 december 1944 betreffende de
maatschappelijke zekerheid der arbeiders.
```

### pc124-cao-2026-03-19-meal-vouchers p-e2b0cecbc9d40bee63c5528b (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 10. De in artikel 6 en 7 bepaalde Article 10. Les interventions supplémentaires
bijkomende tussenkomsten van de werkgever in de l'employeur dans le montant du chèque-
het bedrag van de maaltijdcheques zijn niet van repas fixées aux articles 6 et 7 ne s’appliquent
toepassing op de onderneming bedoeld in pas aux entreprises visées à l'article 1er et aux
```

### pc124-cao-2026-03-19-meal-vouchers p-608c969f4b856e7de5f3268a (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
artikel 1 en op de arbeiders die zij tewerkstellen: ouvriers qu'elles occupent :
Als op ondernemingsniveau maaltijd­ Si au niveau de l'entreprise des chèques-
cheques zijn ingevoerd in de loop van 2026 repas ont été introduits au cours de l’année
voor de inwerkingtreding van deze 2026 avant l’entrée en vigueur de la présente
collectieve arbeidsovereenkomst, op convention collective de travail, à condition
voorwaarde dat de werkgeversbijdrage in het que l’intervention de l’employeur dans le
bedrag van de maaltijdcheque respectie- montant du chèques-repas s’élève
velijk minstens 1,50 euro bedraagt op 1 april respectivement à au moins 1,50 euros au 1er
2026 en 2 euro op de datum die in uitvoering avril 2026 et à 2 euros à la data qui en
van artikel 7 bij een aparté collectieve exécution de l’article 7 sera ratifiée dans une
arbeidsovereenkomst zal bekrachtigd convention collective de travail distincte. A
worden. Zo niet, moet het bedrag van de défaut, le montant de l’intervention de
werkgeversbijdrage tôt deze bedragen l’employeur doit être porté à ces montants
verhoogd worden op de voormelde data. aux dates susmentionnées.
Als op ondernemingsniveau al maaltijd­ Si au niveau de l'entreprise des chèques-
cheques werden toegekend vôér 1 januari repas étaient déjà accordés avant le 1er
2026 en de werkgeversbijdrage in het bedrag janvier 2026 et que l’intervention de
van de maaltijdcheque wordt in de loop van l’employeur dans le montant du chèque-
2026 verhoogd op eerdere ogenblikken dan repas est augmentée au cours de l’année
deze bepaald bij artikel 6 en 7, op 2026 à des moments antérieurs à ceux
```

### pc124-cao-2026-03-19-meal-vouchers p-ce36ffa24b3a33531f618e3d (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
voorwaarde dat deze verhoging of prévus aux articles 6 et 7, à condition que
verhogingen van de werkgeversbijdrage ten cette ou ces augmentations de l’intervention
opzichte van 31 december 2025 minstens de l’employeur, par rapport au 31 décembre
1,50 euro bedragen op 1 april 2026 en 2 euro 2025, s’élèvent à au moins 1,50 euros au 1er
op de datum die in uitvoering van artikel 7 bij avril 2026 et à 2 euros à la data qui en
een aparté collectieve arbeidsovereenkomst exécution de l’article 7 sera ratifiée dans une
zal bekrachtigd worden. Zo niet, moet op de convention collective de travail distincte. A
voormelde data de werkgeversbijdrage défaut, le montant de l’intervention
bijkomend verhoogd worden om het bedrag patronale doit être augmenté de manière
van de voormelde verhogingen te bereiken. supplémentaire aux dates susmentionnées
Maaltijdcheques-cao -19/03/2026- CCT - Chèques repas-4
afin d'atteindre le montant des
augmentations susmentionnées.
```

### pc124-cao-2026-03-19-meal-vouchers p-4d719739a1eabff1dd6727d8 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 11. De maaltijdcheques bedoeld in deze Article 11. Les chèques-repas visés dans la
collectieve arbeidsovereenkomst worden présente convention collective sont octroyés
toegekend in overeenstemming met de conformément aux dispositions de l'article
bepalingen van artikel 19bis van het koninklijk 19bis de l'arrêté royal du 28 novembre 1969 pris
besluit van 28 november 1969 tôt uitvoering van en exécution de la loi du 27 juin 1969 révisant
de wet van 27 juni 1969 tôt herziening van de l'arrêté-loi du 28 décembre 1944 concernant la
besluitwet van 28 december 1944 betreffende sécurité sociale des travailleurs.
de maatschappelijke zekerheid der arbeiders.
```

### pc124-cao-2026-03-19-meal-vouchers p-b3cb95d0a434be2114e5edf4 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 12. Het aantal toegekende Article 12. Le nombre de chèques-repas
maaltijdcheques moet gelijk zijn aan het aantal octroyés doit être égal au nombre de journées
dagen waarop de arbeider effectief effectivement prestées par le travailleur,
arbeidsprestaties levert, zoals bedoeld in het comme prévu à l'article 19bis précité de l'arrêté
voormelde artikel 19bis van het koninklijk besluit royal du 28 novembre 1969.
van 28 november 1969.
Onder de voorwaarden en modaliteiten bepaald Dans les conditions et modalités prévues à
in het voormelde artikel 19bis van het koninklijk l'article 19bis précité de l'arrêté royal du 28
besluit van 28 november 1969 kunnen de novembre 1969, les entreprises dans lesquelles
ondernemingen waarin gelijktijdig verschillende différents régimes de travail sont simultanément
arbeidsregelingen van toepassing zijn een d’application, peuvent appliquer un mode de
alternatieve berekeningswijze toepassen op calcul alternatif basé sur le nombre d'heures
basis van het aantal effectief gepresteerde uren effectivement prestées par l’ouvrier.
van de arbeider.
```

### pc124-cao-2026-03-19-meal-vouchers p-559bf6feb6948fef60e617d7 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 13. De maaltijdcheques worden iedere Article 13. Les chèques-repas sont crédités
maand gecrediteerd op de maaltijdcheque- chaque mois, en une ou plusieurs fois, sur le
rekening van de arbeider, in één of meer keren, compte chèque-repas de l’ouvrier en fonction
in functie van het aantal dagen van die maand du nombre de jours de ce mois pendant lesquels
waarop de arbeider vermoedelijk effectief l’ouvrier est susceptible de fournir effectivement
arbeidsprestaties zal leveren. De onderneming des prestations de travail. L'entreprise
bepaalt het moment of de momenten waarop détermine le ou les moments auxquels le
elke maand de creditering gebeurt. compte est crédité chaque mois.
Uiterlijk de laatste dag van de eerste maand die Au plus tard le dernier jour du premier mois qui
volgt op het kwartaal wordt het aantal chèques suit le trimestre, le nombre de chèques-repas
in overeenstemming gebracht met het aantal est mis en conformité avec le nombre de jours
dagen waarop de arbeider tijdens het kwartaal pendant lesquels l’ouvrier a fourni des
prestaties heeft verricht zoals bepaald in prestations durant le trimestre tel que déterminé
```

### pc124-cao-2026-03-19-meal-vouchers p-482492785ca466ae1b2483d9 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
artikel 12. à l’article 12.
```

### pc124-cao-2026-03-19-meal-vouchers p-d3e370e0832184cbfe16a758 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 14. De arbeider ontvangt een gratis L’article 14. L’ouvrier reçoit gratuitement un
drager (kaart) waardoor hij zijn maaltijdcheques support (carte) lui permettant d'utiliser ses
zal kunnen gebruiken. chèques-repas.
Maaltijdcheques - cao - 19/03/2026 - CCT - Chèques repas - 5
```

### pc124-cao-2026-03-19-meal-vouchers p-719e6cda28f4b3a2a0b8aba6 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 15. De ondernemingen die aan hun Article 15. Les entreprises qui accordent à leurs
arbeiders voordelen toekennen onder de vorm ouvriers des avantages sous la forme
van maaltijdvergoedingen (onkosten- d'indemnités de repas (indemnités de frais), de
vergoeding), het ter beschikking stellen van la mise à disposition de repas ou d’un restaurant
maaltijden of een bedrijfsrestaurant, dienen d'entreprise, doivent tenir compte des
rekening te houden met de bestaande wettelijke restrictions légales et administratives existantes
en administratieve cumulatiebeperkingen. en matière de cumul.
Dit houdt in dat, in voorkomend geval, deze Cela signifie que, le cas échéant, ces entreprises
ondernemingen het nodige moet doen om de doivent prendre les mesures nécessaires afin de
koopkrachtverhoging beoogd door de partijen préserver pour les ouvriers concernés
die deze overeenkomst hebben ondertekend te l'augmentation du pouvoir d'achat visée par les
behouden voor de betrokken arbeiders. parties signataires de cette convention.
```

### pc124-cao-2026-03-19-meal-vouchers p-87c98342b93d743b467cc51a (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 16. Voor aile andere punten niet geregeld Article 16. Pourtous les autres points non réglés
of overgenomen in deze collectieve arbeids- ou repris dans la présente convention collective
overeenkomst gelden de voorwaarden en de travail, les conditions et modalités prévues à
modaliteiten bepaald in het voormelde artikel l'article 19bis précité de l'arrêté royal du 28
19bis van het koninklijk besluit van 28 november novembre 1969 sont applicables.
1969.
Hoofdstuk 3 - Opheffing sectorale Chapitre 3 - Abrogation des éco-chèques
ecocheques sectoriels
```

### pc124-cao-2026-07-02-meal-vouchers p-7292e1c51109f92235094796 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
van de maaltijdcheque patronale dans le montant du chèque-
repas
```

### pc124-cao-2026-07-02-meal-vouchers p-d58f4e682b85b3e007662d37 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 3. De verhoging met 0,50 euro van de Article 3. L’augmentation de 0,50 euros de
(bijkomende) tussenkomst van de werkgever in l’intervention (supplémentaire) de l’employeur
het bedrag van de maaltijdcheque bepaald in de dans le montant du chèque-repas fixée aux
artikelen 5 en 7 van de voormelde collectieve articles 5 et 7 de la convention collective de
arbeidsovereenkomst van 19 maart 2026 treedt travail précitée du 19 mars 2026, entre en
in werking op 1 juli 2026. vigueur le 1er juillet 2026.
Hoofdstuk 3 - Geldigheidsduur Chapitre 3- Durée de validité
```

### pc124-cao-2026-07-02-meal-vouchers p-346290389629cbb40b4c6a05 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 4. Deze collectieve arbeidsovereen­ Article 4. La présente convention collective de
komst treedt in werking op 1 juli 2026. travail entre en vigueur le 1er juillet 2026.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peutêtre adaptée à tout
aangepast aan bepalingen van andere in het moment aux dispositions d'autres conventions
Paritair Comité voor het Bouwbedrijf gesloten collectives conclues au sein de la Commission
collectieve arbeidsovereenkomsten. paritaire de la construction.
Zij kan door één der partijen worden opgezegd Elle peut être dénoncée par une des parties,
met in achtneming van een opzeggingstermijn moyennant un préavis de six mois. La
van zes maanden. De opzegging wordt betekend dénonciation est signifiée par lettre
bij aangetekend schrijven, gericht aan de recommandée, adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Maaltijdcheques - cao - 02/07/2026 - CCT - Chèques repas - 2
```

### pc124-cao-2026-07-02-meal-vouchers p-a1947da78afec2c870728e14 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Neerlegging-Dépôt: 09/07/2026
Regist.-Enregistr.: 16/07/2026
N°: 200904/CO/124
PARITAIR COMITE VOO.R HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 2 juli 2026 du 2 juillet 2026
Uitvoering van de collectieve Exécution de la convention
arbeidsovereenkomst van 19 maart collective de travail du 19 mars
2026 betreffende de toekenning van 2026 relative à l’octroi des
maaltijdcheques en de opheffing chèques-repas et l’abrogation des
van de sectorale ecocheques éco-chèques sectoriels
Hoofdstukl -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-07-02-meal-vouchers p-eec5075ba403689eb191ed54 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel 2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
Deze collectieve arbeidsovereenkomst is La présente convention collective de travail ne
evenwel niet van toepassing op de studenten die s’applique pas aux étudiants occupés dans le
tewerkgesteld zijn in het kader van een cadre d'un contrat d’étudiants, visé au titre VII
overeenkomst voor studenten, bedoeld bij titel de la loi du 3 juillet 1978 relative aux contrats de
VII van de wet 3 juli 1978 op de travail.
arbeidsovereenkomsten.
Deze collectieve arbeidsovereenkomst is La présente convention collective de travail ne
evenmin van toepassing zijn op de arbeiders s'applique pas non plus aux travailleurs occupés
tewerkgesteld in het kader van een flexi- dans le cadre d'un contrat de travail flexi-job.
jobarbeidsovereenkomst.
```

### pc124-cao-2026-07-02-meal-vouchers p-393bd09f547d01a2c28b0a3d (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 2. Gelet op het akkoord dat de Article 2. Vu l’accord conclu par les
organisaties die deze collectieve organisations signataires de la présente
arbeidsovereenkomst ondertekenen hebben convention collective de travail sur un équilibre
bereikt over een structureel financieel financier structurel du fonds sectoriel
evenwicht van het sectorfonds Constructiv, Constructiv, la présente convention collective
heeft deze collectieve arbeidsovereenkomst tôt de travail a pour objet, en exécution de la
doel om, in uitvoering van de collectieve convention collective de travail du 19 mars 2026
arbeidsovereenkomst van 19 maart 2026 relative à l’octroi des chèques-repas et à
betreffende de toekenning van maaltijdcheques l’abrogation des éco-chèques sectoriels
en de opheffing van de sectorale ecocheques (numéro d’enregistrement : 199088/CO/
(registratienummer: 199088/CO/1240000), de 1240000), de fixer la date d’entrée en vigueur de
datum van inwerkingtreding vast te stellen van l’augmentation de l’intervention
Maaltijdcheques - cao - 02/07/2026 - CCT - Chèques repas -1
de verhoging van de (bijkomende) tussenkomst (supplémentaire) de l’employeur dans le
van de werkgever in het bedrag van de montant du chèque-repas telle que prévue aux
maaltijdcheque zoals bepaald in de artikelen 5 articles 5 et 7 de la convention collective de
en 7 van de voormelde collectieve travail précitée du 19 mars 2026.
arbeidsovereenkomst van 19 maart 2026.
Hoofdstuk 2 - Inwerkingtreding verhoging Chapitre 2 - Entrée en vigueur de
werkgeverstussenkomst in het bedrag l’augmentation de l’intervention
```

### pc124-cao-2026-03-19-meal-vouchers p-e9b6265a681f12f73ae821de (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
het verhoogde bedrag vanaf de maand volgend accord sur un équilibre financier structurel du
op een akkoord over een structureel financieel fonds sectoriel Constructiv).
evenwicht van het sectorfonds Constructiv).
Afdeling3. Algemene bepalingen Section 3. Dispositions générales
```

### pc124-cao-2026-03-19-meal-vouchers p-3169ff258316071802e97679 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 9. Als een onderneming bedoeld in Article 9. Si une entreprise visée à l'article 1er
```

### pc124-cao-2026-03-19-meal-vouchers p-871755d01f50db40c9029986 (cited by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
artikel 1 al maaltijdcheques toekent op het octroie déjà des chèques-repas au moment de
ogenblik van de inwerkingtreding van deze l'entrée en vigueur de la présente convention
collectieve arbeidsovereenkomst en daarbij een collective de travail et opère à cet égard une
onderscheid maakt tussen arbeiders op basis distinction entre les ouvriers sur la base de
van objectieve criteria, blijft dit onderscheid van critères objectifs, cette distinction reste
toepassing voor wat betreft het gedeelte van de applicable en ce qui concerne la partie du
maaltijdcheque dat op basis van de collectieve chèque-repas octroyée sur la base de la
arbeidsovereenkomst of individuele overeen- convention collective de travail ou des
Maaltijdcheques - cao -19/03/2026 - CCT - Chèques repas - 3
komsten afgesloten op ondernemingsniveau conventions individuelles conclues au niveau de
wordt toegekend. Aan de arbeiders die nog geen l'entreprise. Les travailleurs qui ne reçoivent pas
maaltijdcheques ontvangen op het ogenblik van encore de chèques-repas au moment de l'entrée
de inwerkingtreding van deze collectieve en vigueur de la présente convention collective
arbeidsovereenkomst, dient het minimale doivent se voir attribuer le montant minimal de
bedrag aan maaltijdcheques zoals bepaald in de chèques-repas, tel que prévu aux articles 4 et 5
artikelen 4 en 5 van deze collectieve arbeids­ de la présente convention collective (à partir du
overeenkomst toegekend te worden (vanaf 1er avril 2026, des chèques-repas d'une valeur
1 april 2026 maaltijdcheques met een nominale nominale de 2,59 euros par chèque avec une
waarde van 2,59 euro per chèque met een intervention patronale de 1,50 euros et le
tussenkomst van de werkgever van 1,50 euro en montant majoré à partir du mois suivant un
```

### pc124-cao-2026-03-19-meal-vouchers p-5b5eac86861813ca585da0f3 (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
Artikel 19. Het principe van de voortgezette Article 19. Le principe de la continuation des
binding van een collectieve arbeids­ effets d'une convention collective de travail qui
overeenkomst die ophoudt uitwerking te cesse de produire ses effets, tel que prévu à
hebben, zoals bepaald in artikel 23 van de wet l'article 23 de la loi du 5 décembre 1968 sur les
van 5 december 1968 betreffende de collectieve conventions collectives de travail et les
arbeidsovereenkomsten en de paritaire commissions paritaires, ne s'applique pas à la
comités, vindt geen toepassing bij de résiliation de la convention collective de travail
beëindiging van de in artikel 16’ bedoelde visée à l'article W. La résiliation de cette
HT H
Maaltijdcheques - cao - 19/03/2026 - CCT - Chèques repas - 6
collectieve arbeidsovereenkomst. De convention collective n'entraîne donc pas le
beëindiging van deze collectieve arbeids­ maintien de ses effets ou son incorporation dans
overeenkomst heeft dus geen doorwerking of les contrats de travail individuels.
incorporatie tôt gevolg in de individuele
arbeidsovereenkomsten.
Artikel20. De ondernemingen die, in toepassing Article 20. Les entreprises qui, en application de
van de voormelde collectieve arbeids­ la convention collective de travail précitée du 26
overeenkomst van 26 juni 2023 betreffende de juin 2023 relative à l’octroi des écochèques, ont
toekenning van ecocheques, de ecocheques converti entièrement ou partiellement les
geheel of gedeeltelijk hebben omgezet in een écochèques en un avantage équivalent,
```

### pc124-cao-2026-10-15-flexi-jobs p-de13593b9f491576e371ae3d (context by lk-ed9c1317-4a97-4e9a-b129-df522db1d617)

```text
opleiding objectief gerechtvaardigd is. objectivement justifiée.
Hoofdstuk 3 - Bijzondere bepalingen met Chapitre 3 - Dispositions particulières
betrekking tot een flexi-job tewerkstelling relatives à une occupation dans le cadre
d'un flexi-job
```

