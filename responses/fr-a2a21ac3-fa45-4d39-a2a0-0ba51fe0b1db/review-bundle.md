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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28

- inputSha256: `647c3101d17b18fde616667bfd45fe2776cef1dc6ab8811f173fd4bc950b091e`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-c87e294c8664ceff8cd2f5ce (context), accidents-at-work-act-1971/p-7e3a03a2cce2cae62d70cb4a (cited), accidents-at-work-act-1971/p-8130f520262c9c5c9d25bf14 (cited), aggravated-risk-royal-decree-2008-12-23/p-ac96cfce11ad9dedc2d639d7 (context), aggravated-risk-royal-decree-2008-12-23/p-5cc193505e32fac60374e7db (cited), aggravated-risk-royal-decree-2008-12-23/p-04840b2de67302517da556f9 (cited), aggravated-risk-royal-decree-2008-12-23/p-59ce7e1e2dbb82c4bdd25920 (cited), aggravated-risk-royal-decree-2008-12-23/p-f55ca840ab0cb059c5067370 (cited), aggravated-risk-royal-decree-2008-12-23/p-135cae1c22c2db7cb82d0f4c (context), accidents-at-work-act-1971/p-a7b22da85c8c694a815bd608 (context), aggravated-risk-royal-decree-2008-12-23/p-023c0d8484e8404dd0739f07 (context), aggravated-risk-royal-decree-2008-12-23/p-0d46555399fe0aae74212d14 (context), aggravated-risk-royal-decree-2008-12-23/p-5bc0c6cca60b8d279063092a (cited), aggravated-risk-royal-decree-2008-12-23/p-84a68b08db3e2bd92d097e8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28","kind":"financial","title":"When Fedris finds an aggravated accident-at-work risk (risk index in the last and one other year of the three-year observation period at least twice the sector index and five times the private-sector index, with at least 2 accidents in those years and 6 in the period, within a yearly cap on selected undertakings), the employer pays a flat-rate prevention contribution of EUR 3,000 plus EUR 2,000 per further 50 full-time equivalents, capped at EUR 15,000 (indexed), used for prevention at that employer; unpaid before 1 February of the following year it carries a 10% surcharge and late interest at the legal rate; an undertaking selected again in the first or second year after a first notification is not treated as an aggravated risk, for the first repeat only if it paid the previous year's contribution and drew up the art. 7 action plan (Accidents at Work Act art. 49bis; royal decree of 23 December 2008 arts. 1, 2, 3/1, 5 and 6)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"gedurende de observatieperiode de frequentie en de ernst van de ongevallen de grens overschrijden, wordt het verzekerd risico als een onevenredig verzwaard risico beschouwd"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"met uitsluiting van het risico voor de ongevallen op de weg naar of van het werk"},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"Fedris stelt het verzwaarde risico vast en brengt dit ter kennis van de betrokken preventiedienst."},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"De preventiedienst of Fedris als een preventie-instituut werd aangesteld brengt dit ter kennis van de werkgever."},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"int Fedris ambtshalve en onverwijld ten laste van deze werkgever een forfaitaire preventie-contributie"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"De werkgever die de forfaitaire preventiecontributie niet gestort heeft voor 1 februari van het jaar dat volgt op de vaststelling, is een opslag, die niet meer dan 10 % van het verschuldigd bedrag mag bedragen, en een verwijlintrest, gelijk aan de wettelijke rentevoet, verschuldigd."},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"De preventiedienst wendt de forfaitaire preventiecontributie aan voor de voorkoming van arbeidsongevallen bij de betrokken werkgever."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"die niet minder mag bedragen dan 3.000 euro en niet meer dan 15.000 euro"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"die niet minder mag bedragen dan tweemaal de gemiddelde ernst en frequentie"},{"id":"e14","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"De preventiedienst brengt bij Fedris verslag uit over de voorgestelde preventiemaatregelen alsook over de naleving door de betrokken werkgever van de genoemde maatregelen en over zijn medewerking."},{"id":"e15","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"Indien er geen preventie-instituut werd aangesteld, int de verzekeringsonderneming onverwijld en zonder tussenpersoon deze contributie."},{"id":"e16","sourceId":"accidents-at-work-act-1971","passageId":"p-7e3a03a2cce2cae62d70cb4a","quote":"en de ongevallen overkomen aan de personen bedoeld in artikel 17 van het koninklijk besluit van 28 november 1969"},{"id":"e17","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5cc193505e32fac60374e7db","quote":"de observatieperiode : een periode van drie kalenderjaren voorafgaand aan het jaar waarin"},{"id":"e19","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-f55ca840ab0cb059c5067370","quote":"wordt vastgesteld op 10 % van het verschuldigd bedrag."},{"id":"e20","sourceId":"accidents-at-work-act-1971","passageId":"p-8130f520262c9c5c9d25bf14","quote":"(1)<W 2023-11-13/08, art. 2, 103; Inwerkingtreding : 08-12-2023>"},{"id":"e21","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-59ce7e1e2dbb82c4bdd25920","quote":"Zij bedraagt 3.000 euro voor de ondernemingen met minder dan 50 voltijdse equivalenten en wordt verhoogd met 2.000 euro per bijkomende schijf van 50 voltijdse equivalenten, maar wordt beperkt tot 15.000 euro."},{"id":"e22","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"in de onderneming de risico-index op jaarbasis in het laatste kalenderjaar en in een ander kalenderjaar van de observatieperiode [3 minstens tweemaal de risico-index van de activiteitensector waartoe de onderneming behoort]3 bedraagt en minstens vijfmaal de risico-index van de"},{"id":"e23","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"en er in de loop van deze beide kalenderjaren minstens 2 arbeidsongevallen gebeurden en minstens 6 in de loop van de observatieperiode."},{"id":"e24","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"De risico-index is gelijk aan de som van de frequentie en de ernst, gedeeld door het arbeidsvolume dat wordt uitgedrukt in voltijdse equivalenten."},{"id":"e25","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"wordt de toepassing van dit besluit voor het jaar 2009 beperkt tot de 100 ondernemingen waarvan de risico-index de grootste afwijking vertoont in het laatste jaar van de observatieperiode ten opzichte van deze van de activiteitensector waartoe zij behoren. In 2010 en vanaf 2011 zal dit aantal op respectievelijk 150 en 200 gebracht worden. [3 Vanaf 2021 wordt het cijfer van 200 verhoogd met het aantal ondernemingen dat in het jaar voorafgaand aan het betreffende jaar is geselecteerd, maar dat om welke reden dan ook uiteindelijk van de lijst van ondernemingen met een verhoogd risico is geschrapt.]3"},{"id":"e26","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"Bij ontstentenis blijft het aantal van het vorige jaar van kracht."},{"id":"e30","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5cc193505e32fac60374e7db","quote":"dat een tijdelijke ongeschiktheid van minstens 4 dagen veroorzaakt, de dag van het ongeval niet meegerekend, of het overlijden van een persoon"},{"id":"e35","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5cc193505e32fac60374e7db","quote":"of het overlijden van een persoon die voor de onderneming arbeid verricht krachtens een arbeidsovereenkomst of via een uitzendbureau of een opleiding voor betaalde arbeid"},{"id":"e36","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"De frequentie is het totale aantal arbeidsongevallen dat werd geregistreerd in de loop van de observatieperiode, vermenigvuldigd met 4."},{"id":"e37","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"De ernst is het aantal ten gevolge van arbeidsongevallen werkelijk verloren kalenderdagen, beperkt tot 120 dagen per arbeidsongeval. Voor een dodelijk ongeval worden 120 dagen in rekening gebracht."},{"id":"e38","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"De Minister die bevoegd is voor de Arbeidsongevallen heeft de mogelijkheid om dit aantal, na advies van het"},{"id":"e39","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5bc0c6cca60b8d279063092a","quote":"Het verzekerde risico, dat het jaar na een [2 eerste]2 notificatie opnieuw behoort tot het aantal ondernemingen bedoeld in artikel 2, laatste lid, wordt niet als verzwaard risico behandeld op voorwaarde dat de onderneming haar contributie voor het vorige jaar heeft betaald en het actieplan bedoeld in artikel 7 heeft opgesteld."},{"id":"e40","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5bc0c6cca60b8d279063092a","quote":"Mocht het verzekerde risico het tweede jaar na de eerste notificatie opnieuw behoren tot het aantal ondernemingen bedoeld in artikel 2, laatste lid, wordt het opnieuw niet als verzwaard risico behandeld."},{"id":"e41","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5bc0c6cca60b8d279063092a","quote":"(1)<Ingevoegd bij KB 2010-11-23/03, art. 3, 002; Inwerkingtreding : 26-11-2010>"},{"id":"e42","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5bc0c6cca60b8d279063092a","quote":"(2)<KB 2012-12-04/02, art. 1, 004; Inwerkingtreding : 21-12-2012>"},{"id":"e43","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-5cc193505e32fac60374e7db","quote":"(5)<KB 2024-02-21/05, art. 1, 010; Inwerkingtreding : 16-03-2024>"},{"id":"e44","sourceId":"aggravated-risk-royal-decree-2008-12-23","passageId":"p-04840b2de67302517da556f9","quote":"(4)<KB 2024-02-21/05, art. 2, 010; Inwerkingtreding : 16-03-2024>"}],"actor":{"text":"Employer whose insured risk Fedris has found to be an aggravated risk, after notification by the prevention service of its insurer or, where a prevention institute has been appointed, by Fedris.","evidenceIds":["e3","e4"]},"action":{"text":"Pays the flat-rate prevention contribution, collected by the insurer or, where a prevention institute has been appointed, by Fedris; the prevention service uses it to prevent accidents at work at that employer and reports to Fedris on the proposed prevention measures and on the employer's compliance and cooperation.","evidenceIds":["e5","e15","e7","e14"]},"conditions":[{"text":"The risk is aggravated when, excluding commuting accidents and accidents of the persons referred to in art. 17 of the royal decree of 28 November 1969, the frequency and severity of accidents during the observation period exceed the limit set by royal decree, which may not be lower than twice the average severity and frequency. The implementing royal decree of 23 December 2008 sets the observation period at the three calendar years before the year of Fedris' finding.","evidenceIds":["e1","e2","e9","e16","e17"]},{"text":"Under art. 2 of the implementing royal decree, an insured risk counts as aggravated only if the undertaking's yearly risk index, in the last calendar year and in one other calendar year of the observation period, is at least twice the risk index of its activity sector and at least five times that of the private sector, and 'in de loop van deze beide kalenderjaren minstens 2 arbeidsongevallen' occurred and at least 6 during the observation period. Whether the 2 accidents are required in each of those years or across both together is not settled by the Dutch wording; the French text was not read.","evidenceIds":["e22","e23"]},{"text":"The risk index is the sum of frequency and severity divided by the work volume in full-time equivalents; frequency is the number of accidents recorded in the observation period multiplied by 4; severity is the calendar days actually lost, capped at 120 per accident, with 120 days counted for a fatal accident. Only accidents at work (excluding commuting) causing at least 4 days of temporary incapacity, not counting the day of the accident, or death, of a person working for the undertaking under an employment contract, through a temporary employment agency or in training for paid work are counted (art. 1, 7°, in force 16 March 2024), so accidents of agency workers count for the user undertaking.","evidenceIds":["e24","e30","e35","e36","e37"]},{"text":"Selection is capped each year: when more undertakings meet the test than the yearly number (100 in 2009, 150 in 2010, 200 from 2011, raised from 2021 by the number of undertakings selected the previous year but later removed from the list), the decree applies only to those whose risk index deviates most from their sector in the last year of the observation period; the Minister for accidents at work may change the number by ministerial decree, otherwise the previous year's number stays. Whether a ministerial decree changed the number for a given year was not checked.","evidenceIds":["e25","e26","e38"]}],"exceptions":[{"text":"Royal decree art. 3/1: an insured risk that, the year after a first notification, again falls within the undertakings selected under art. 2, last paragraph, is not treated as an aggravated risk, provided the undertaking paid its contribution for the previous year and drew up the action plan referred to in art. 7. If it again falls within the selected undertakings in the second year after the first notification, it is again not treated as an aggravated risk; that sentence states no condition. The text says nothing about a selection in the third year or later after the first notification, which stays unknown. Inserted by the royal decree of 23 November 2010 (in force 26 November 2010) and amended by the royal decree of 4 December 2012 (in force 21 December 2012), according to the Justel footnotes.","evidenceIds":["e39","e40","e41","e42"]}],"timing":[{"text":"A contribution not paid before 1 February of the year after the finding carries a surcharge of at most 10% (set at 10% by the implementing royal decree) and late interest at the legal rate.","evidenceIds":["e6","e19"]},{"text":"Art. 49bis in its current wording was replaced by the law of 13 November 2023, in force 8 December 2023, according to the Justel footnote.","evidenceIds":["e20"]}],"quantities":[{"text":"The Act lets the King set the flat-rate contribution between EUR 3,000 and EUR 15,000, linked to the consumer price index; the implementing royal decree of 23 December 2008 sets it at EUR 3,000 for undertakings with fewer than 50 full-time equivalents, plus EUR 2,000 per further bracket of 50, capped at EUR 15,000 (amounts before indexation).","evidenceIds":["e8","e21"]}],"limitations":["Source: Accidents at Work Act of 10 April 1971 (accidents-at-work-act-1971), Justel consolidated Dutch text as archived. The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Also cites the implementing royal decree of 23 December 2008 (aggravated-risk-royal-decree-2008-12-23, Justel consolidated text as archived) for the observation period, the risk-index selection test and yearly cap (art. 2), the repeat-selection exception (art. 3/1), the amounts and the surcharge; the current indexed amounts and any ministerial decree changing the yearly number of selected undertakings were not verified. Commencement of art. 49bis is taken from the Justel footnote in the neighbouring passage.","Relevance for Flie: accident records per employer feed the insurer's and Fedris' statistics; Flie would not compute or predict an aggravated-risk finding.","Who collects the contribution, and whether the art. 49ter contract extension applies, depends on whether a prevention institute has been appointed, with the agreement of the management committee, for the employers of the employer's joint committee (for construction, PC 124); this was not checked and stays unknown.","Not covered here: the selected undertaking's objection under royal decree art. 4/1, which suspends collection (lk-2c1925f8-e4ec-4bd8-820a-98f982952705); the statutory extension of the insurance contract under art. 49ter (lk-b7a7c7b6-7952-4e14-9f33-b0cbcd631d14); the insurer's follow-up under royal decree art. 4 and the action plan under art. 7, which have no record yet.","LR5 improvement 2026-12-11: split from the compound record lk-5ed8cda8-5d99-47b7-b533-594df109662d, which two blind Opus initial reviews (run-lr5-opus-w1-ca34-a and -b) found bundled the art. 49bis finding and contribution with the art. 49ter insurance-contract rules and the art. 4/1 objection. This record keeps the finding and contribution; it adds the persons counted under art. 1, 7° (including temporary agency workers), the frequency and severity definitions, and states the 'beide kalenderjaren' accident minimum as unsettled instead of 'in each year'. The original keeps its text and history.","LR5 improvement 2026-12-11: after two blind Opus final reviews (run-lr5-opus-w1-finC-a and -b), added the royal decree art. 3/1 exception for an undertaking selected again in the first or second year after a first notification, which the record omitted.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5ed8cda8-5d99-47b7-b533-594df109662d","evidenceIds":["e1","e5","e22","e23"],"note":"Atomic successor: the art. 49bis aggravated-risk finding and flat-rate contribution with the royal decree's selection test, amounts and surcharge."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-16","evidenceIds":["e43","e44"],"note":"Royal decree of 23 December 2008, arts. 1 and 2: latest markers are the royal decree of 21 February 2024, in force on 16 March 2024. Art. 49bis of the Accidents at Work Act has its wording since 8 December 2023. Earlier versions of the scheme applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6

- inputSha256: `97e524a6d6cb2cc1169534638d34732f80e969b0dad22b9cbb8ee71a381ea867`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-7778f8fe16f386697a37e368 (cited), architect-profession-act-1939-02-20/p-ab9dc17ed161902501003b33 (cited), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6","kind":"prohibition","title":"Architect Act of 20 February 1939, art. 2 § 4 (wording of art. 20 of the Act of 9 May 2019, in force 1 July 2019): nobody, natural or legal person, may practise the architect profession without being insured under the Act of 31 May 2017 on compulsory ten-year civil liability insurance in construction and the Act on compulsory professional civil liability insurance in construction (date left blank in the consolidated text; footnote to the Act of 9 May 2019)","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Niemand mag het beroep van architect uitoefenen zonder verzekerd te zijn, overeenkomstig de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector, alsook de wet van betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector."},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"(3)<W 2019-05-09/16, art. 20, 012; Inwerkingtreding : 01-07-2019>"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"(2)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>"},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"}],"actor":{"text":"Anyone practising the architect profession ('niemand'), including legal persons allowed to practise under § 2 (wording of the Act of 3 May 2024, in force 22 June 2024).","evidenceIds":["e1","e4","e5"]},"action":{"text":"Must not practise the architect profession without insurance under the 2017 ten-year liability insurance act and the professional civil liability insurance act.","evidenceIds":["e1"]},"timing":[{"text":"The present wording of § 4 comes from art. 20 of the Act of 9 May 2019 and applies from 1 July 2019 (footnote 3). The footnotes also name art. 20 of the Act of 31 May 2017, in force 1 July 2018 (footnote 2), but no text in the consolidated article carries that mark, so the earlier wording cannot be read from the archive.","evidenceIds":["e2","e3"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (text updated to 12 June 2024), archived as architect-profession-act-1939-02-20. Force on 15 December 2026 and later amendments were not verified.","The consolidated text leaves the date of the professional liability insurance act blank ('de wet van betreffende'); footnote (3) points to the Act of 9 May 2019. The insurance duties themselves, their scope and any exemptions they contain are in separate sources (ten-year-liability-insurance-act-2017, construction-liability-insurance-act-2019) with their own propositions (for example lk-0e7bd236, lk-aaa10c49); they were not read for this proposition, so whether a given architect activity is covered is unknown from this record.","Who may practise at all is in art. 2 § 1 (separate proposition lk-19314cbc-c248-4d54-a970-487f6bd9cbfa) and § 2 (legal persons, wording from 22 June 2024).","For Flie: a site record may hold the architect's insurance certificate reference supplied by the office; Flie does not verify insurance cover.","LR5 improvement 2026-12-15: split from lk-7a1e42a3-1564-4ff3-90da-949e99797935, which two blind Opus reviews (run-lr5-opus-w6-fefa-a and -b) found joined the § 1 entitlement and the § 4 insurance prohibition; this record states § 4 alone, as a prohibition that also reaches legal persons practising under § 2.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7a1e42a3-1564-4ff3-90da-949e99797935","evidenceIds":["e1","e2","e3"],"note":"Atomic successor (art. 2 § 4) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e5","e2"],"note":"Start of the present art. 2, § 2, of the Architect Act of 20 February 1939 on legal persons, to which this record refers. Art. 2, § 4, itself has its present wording since 1 July 2019."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-157f0adf-9c09-4fd3-a2fd-f4b4415ebf81

- inputSha256: `3ef9c04db0bfe94c55df7b95fde59b55f2e858d9f68bea879bbfc9d500a826f2`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-7778f8fe16f386697a37e368 (cited), architect-profession-act-1939-02-20/p-ab9dc17ed161902501003b33 (cited), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-157f0adf-9c09-4fd3-a2fd-f4b4415ebf81","kind":"obligation","title":"Architect Act of 20 February 1939, art. 2, § 2 (wording of the Act of 3 May 2024, in force 22 June 2024): a legal person may practise the architect profession only if (1°) more than half of its management body are authorised and registered architects (or architect legal persons with an authorised permanent representative) and no member of the management body is a contractor of public or private works or an architect-official, (2°) its object is architect services and only compatible activities, (3°) more than half of the shares and voting rights are held by authorised and registered architects or architect legal persons and the shares may not be held by contractors of public or private works or architect-officials, (4°) it holds no participations in companies or legal persons whose object or activities are incompatible with the profession and (5°) it is registered on a roll of the Order of Architects; after the death of a qualifying person it has six months to comply, and the Order's council withdraws the authorisation of a legal person that no longer complies","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"meer dan vijftig procent van het geheel van de leden van het bestuursorgaan die optreden in naam en voor rekening van de rechtspersoon, zijn natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"geen enkel lid van het bestuursorgaan is aannemer van openbare of private werken of architect-ambtenaar;"},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"overeenkomstig het Wetboek van vennootschappen en verenigingen vermeldt zijn voorwerp het verlenen van diensten die behoren tot de uitoefening van het beroep van architect"},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"meer dan vijftig procent van de aandelen en van de stemrechten zijn in het bezit van natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen"},{"id":"e6","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de aandelen mogen in het bezit zijn van natuurlijke of rechtspersonen met uitsluiting van de aannemers van openbare of private werken en van de architecten-ambtenaren, die gemeld zijn bij de raad van de Orde van architecten;"},{"id":"e7","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de rechtspersoon bezit geen deelnemingen in andere vennootschappen en/of rechtspersonen waarvan het voorwerp en/of de activiteiten onverenigbaar zijn met het beroep van architect;"},{"id":"e8","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de rechtspersoon is ingeschreven op"},{"id":"e9","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"beschikt die rechtspersoon over een termijn van zes maanden om zich in regel te stellen met die voorwaarden. Gedurende die termijn mag de rechtspersoon het beroep van architect verder uitoefenen."},{"id":"e10","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"trekt de raad van de Orde van architecten de toelating om het beroep van architect uit te oefenen in indien de rechtspersoon niet langer voldoet aan de voorwaarden om het beroep van architect uit te oefenen."},{"id":"e11","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"}],"actor":{"text":"Legal persons with legal personality that practise or wish to practise the architect profession; the council of the Order of Architects (withdrawal).","evidenceIds":["e1","e10"]},"action":{"text":"Meet the five conditions of art. 2, § 2, first paragraph, as long as the legal person practises the profession: in particular keep contractors of public or private works and architect-officials off the management body and out of the shareholding, and hold no participations in companies whose object or activities are incompatible with the profession.","evidenceIds":["e1","e3","e6","e7"]},"conditions":[{"text":"Management: more than 50% of the members of the management body acting for the legal person are natural persons authorised to practise and registered on a roll of the Order or a list of trainees, or authorised and registered architect legal persons whose permanent representative is authorised and registered; no member is a contractor of public or private works or an architect-official.","evidenceIds":["e2","e3"]},{"text":"Object: under the Code of companies and associations, the object states architect services and, where relevant, other activities that are not incompatible with the profession.","evidenceIds":["e4"]},{"text":"Shares: more than 50% of the shares and voting rights are held by authorised and registered natural persons or architect legal persons; the shares may be held by natural or legal persons excluding contractors of public or private works and architect-officials, 'die gemeld zijn bij de raad van de Orde van architecten' (notified to the Order's council). Whether that notification requirement attaches to all shareholders or only to the persons named just before is not clear from the text.","evidenceIds":["e5","e6"]},{"text":"No participations in other companies or legal persons whose object or activities are incompatible with the profession, and registration on a roll of the Order of Architects.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"If, through the death of a natural person counted under 1° or 3°, the legal person no longer meets the conditions but at least one such person (or a self-employed architect), authorised and registered, performs the professional acts, it has six months to comply and may keep practising meanwhile.","evidenceIds":["e9"]}],"timing":[{"text":"Wording from art. 2 of the Act of 3 May 2024, in force 22 June 2024; the earlier wording and any transitional rules of the Act of 3 May 2024 for existing architect legal persons are not in the archive and stay unknown.","evidenceIds":["e11"]},{"text":"Six months after the death of a qualifying person to regularise.","evidenceIds":["e9"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (architect-profession-act-1939-02-20; text updated to 12 June 2024, last amendment Act of 3 May 2024 in force 22 June 2024; Act in force 4 April 1939). The extractor renders some accented characters and paragraph signs as U+FFFD; quotes avoid them. Force on 16 December 2026 and later amendments were not verified. Art. 13 is shown only as '<overgangsbepaling>' (transitional provision) without text.","Related: art. 2, § 3 lets only the persons of § 2, first paragraph, 1°, perform management acts directly related to the profession or represent the legal person in acts concerning it; art. 2, § 4 requires insurance (lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6); art. 6 makes the profession incompatible with being a contractor (separate record). 'Architect-official' is not defined in art. 2; art. 5 restricts officials of the State, provinces, municipalities and public institutions from acting as architects outside their functions.","For Flie: a construction company should keep the architect as a separate party of a site; Flie does not check the shareholding or registration of an architect company. No rule is derived.","LR5 improvement 2026-12-16: split from the compound record lk-a7163e7d-c744-4b58-a599-e08dcae2f116, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found joined art. 6 with the legal-person conditions of art. 2, § 2 and left out the architect-official exclusion, the 4° participation rule, the notification wording and the six-month regularisation; this record states art. 2, § 2 in full.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a7163e7d-c744-4b58-a599-e08dcae2f116","evidenceIds":["e1","e3","e6"],"note":"Atomic successor: art. 2, § 2 (conditions for an architect legal person)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e11"],"note":"Start of art. 2, § 2, of the Architect Act of 20 February 1939 as worded by art. 2 of the Act of 3 May 2024. An earlier wording applied before that date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19314cbc-c248-4d54-a970-487f6bd9cbfa

- inputSha256: `d8e80aa633fcb5977f52ce4a95fb0d156db80b5fde0afdd079d8233a31f362db`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-7778f8fe16f386697a37e368 (cited), architect-profession-act-1939-02-20/p-ab9dc17ed161902501003b33 (cited), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19314cbc-c248-4d54-a970-487f6bd9cbfa","kind":"definition","title":"Architect Act of 20 February 1939, art. 2 § 1 (restored by the Act of 15 February 2006, in force 1 July 2007): the natural persons who may practise the architect profession are those authorised to bear the title of architect under art. 1, engineers graduated under the laws on academic degrees or with a diploma from a Belgian university or an equated institution, and officers of the engineering corps or artillery from the application school; the list is not exhaustive, since § 2 (wording from 22 June 2024) also allows legal persons meeting five conditions and § 5 sets a language requirement for beneficiaries of recognised professional qualifications","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Art. 2.<Hersteld bij W 2006-02-15/45, art. 3, 006; Inwerkingtreding : 01-07-2007> § 1. Mogen het beroep van architect uitoefenen :"},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de personen die ertoe worden gemachtigd de titel van architect overeenkomstig artikel 1 te voeren;"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de ingenieurs die gediplomeerd werden overeenkomstig de wetten op het toekennen der academische graden;"},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de ingenieurs, die hun diploma bekomen hebben aan een Belgische universiteit, zoals zij bepaald werd bij de genoemde wetten, of in een daarmede gelijkgestelde instelling;"},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"de officieren der genie of der artillerie die uit de applicatieschool komen."},{"id":"e6","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"},{"id":"e7","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"5° de rechtspersoon is ingeschreven op één van de tabellen van de Orde van architecten."},{"id":"e8","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"De begunstigden van de erkenning van beroepskwalificaties moeten beschikken over de talenkennis die voor de uitoefening van het beroep van architect in België vereist is.)"},{"id":"e9","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"}],"actor":{"text":"Natural persons who wish to practise the architect profession.","evidenceIds":["e1"]},"action":{"text":"May practise the architect profession if they fall within one of the four § 1 categories.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Categories: (1) persons authorised to bear the title of architect under art. 1; (2) engineers graduated under the laws on academic degrees; (3) engineers with a diploma from a Belgian university as defined by those laws or from an equated institution; (4) officers of the engineering corps or artillery from the application school.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"Not exhaustive: under § 2 (Act of 3 May 2024, in force 22 June 2024) a legal person may also practise the profession if it meets the five listed conditions, including registration on a roll of the Order of Architects.","evidenceIds":["e6","e7","e9"]},{"text":"Beneficiaries of recognised professional qualifications must have the language knowledge required for practising in Belgium (§ 5).","evidenceIds":["e8"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (text updated to 12 June 2024, last amendment Act of 3 May 2024 in force 22 June 2024), archived as architect-profession-act-1939-02-20. Art. 2 was restored by the Act of 15 February 2006 (in force 1 July 2007 per the article heading). Force on 15 December 2026 and later amendments were not verified.","The conditions for bearing the title under art. 1, registration with the Order of Architects for natural persons (Act of 26 June 1963) and the incompatibility rules are outside this paragraph and were not read for this proposition; § 2's five conditions for legal persons are only summarised.","The insurance prohibition of § 4, which applies to everyone who practises, is in the separate proposition lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6.","For Flie: a site record may hold the architect's identity as supplied by the office; Flie does not verify who may practise as an architect.","LR5 improvement 2026-12-15: split from lk-7a1e42a3-1564-4ff3-90da-949e99797935, which two blind Opus reviews (run-lr5-opus-w6-fefa-a and -b) found joined the § 1 entitlement and the § 4 insurance prohibition; § 2 (legal persons) and § 5 (language knowledge) are added so the § 1 list does not read as exhaustive.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from architect-profession-act-1939-02-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7a1e42a3-1564-4ff3-90da-949e99797935","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor (art. 2 § 1) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e9"],"note":"Start of the latest wording of art. 2 of the Architect Act of 20 February 1939 on which this record relies (Act of 3 May 2024). Art. 2, § 1, itself applies since 1 July 2007."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5fe552ea-b232-4b39-9d89-19cff799effc

- inputSha256: `12f5419ce19ecc98b5a2931a0573a18aee494c812a25098b6337d057d9b1ab8b`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-87223fdbb060612463d5769a (context), architect-profession-act-1939-02-20/p-654988714ded6618ceecc162 (cited), architect-profession-act-1939-02-20/p-2e28ad0b963933d984e016e5 (context), architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-7778f8fe16f386697a37e368 (cited), architect-profession-act-1939-02-20/p-ab9dc17ed161902501003b33 (cited), architect-profession-act-1939-02-20/p-7b04968ea3a439e26f2f9302 (context), architect-profession-act-1939-02-20/p-248c97b0030d6ae283d48ba1 (cited), architect-profession-act-1939-02-20/p-2ad471bdb7b670d44a8c8b7b (context), architect-profession-act-1939-02-20/p-7dc524ad72e237ef25b30b1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fe552ea-b232-4b39-9d89-19cff799effc","kind":"prohibition","title":"Architect Act of 20 February 1939, art. 6: practising the profession of architect is incompatible with practising as a contractor of public or private works","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-654988714ded6618ceecc162","quote":"Art. 6. Het uitoefenen van het beroep van architect is onvereenigbaar met dat van aannemer van openbare of private werken."},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Mogen het beroep van architect uitoefenen :"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7778f8fe16f386697a37e368","quote":"Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:"},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-248c97b0030d6ae283d48ba1","quote":"Inwerkingtreding : 4 april 1939"},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-ab9dc17ed161902501003b33","quote":"(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>"}],"actor":{"text":"Anyone practising the architect profession: the natural persons of art. 2, § 1, and, as a reading, legal persons allowed to practise under art. 2, § 2.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not practise the architect profession and the activity of contractor of public or private works at the same time.","evidenceIds":["e1"]},"timing":[{"text":"Original wording of the Act, in force since 4 April 1939; art. 6 is not in the archived change list.","evidenceIds":["e4"]}],"limitations":["Source: Justel consolidated Dutch text of the Act of 20 February 1939 on the protection of the title and profession of architect (architect-profession-act-1939-02-20; text updated to 12 June 2024, last amendment Act of 3 May 2024 in force 22 June 2024; Act in force 4 April 1939). The extractor renders some accented characters and paragraph signs as U+FFFD; quotes avoid them. Force on 16 December 2026 and later amendments were not verified. Art. 13 is shown only as '<overgangsbepaling>' (transitional provision) without text.","The Act does not define 'aannemer' nor say whether employment by a contractor or a design-and-build arrangement is covered; case law, the Order's deontological rules and Constitutional Court judgment no. 31/2017 (lk-02ac03a7-a9e6-4d9a-aeb8-0ea53d99161f) were not researched for this record, so those situations stay unknown.","For legal persons, art. 2, § 2 separately keeps contractors off the management body and out of the shareholding (separate record). Practising requires registration with the Order (Act of 26 June 1963, art. 5; lk-21bc765f-e615-4abd-a257-d3775ca82f8b). No sanction for breaching art. 6 is set in the 1939 Act; deontological sanctions were not researched.","For Flie: a construction company should keep the architect as a separate party of a site; Flie should not present a contractor's own staff as the site architect. No rule is derived.","LR5 improvement 2026-12-16: split from the compound record lk-a7163e7d-c744-4b58-a599-e08dcae2f116, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found joined art. 6 with the legal-person conditions of art. 2, § 2; this record states art. 6 alone.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a7163e7d-c744-4b58-a599-e08dcae2f116","evidenceIds":["e1"],"note":"Atomic successor: art. 6 (incompatibility with being a contractor)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e4","e5"],"note":"Start of the present art. 2, § 2, of the Architect Act of 20 February 1939, because this record also covers the legal persons named there. The incompatibility in art. 6 itself applies since 4 April 1939."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6cd2a290-5da2-4450-bd34-a2c904979403

- inputSha256: `a7033cb71a29d6d39e0e56df4f49df7077513ade41bbace42915f42d5f86e62f`
- dependencyDigests: `{}`
- passages: architect-profession-act-1939-02-20/p-dd7bad8285a725caf2c541d6 (context), architect-profession-act-1939-02-20/p-7bd549fb4afb15abe674fff2 (cited), architect-profession-act-1939-02-20/p-5b40e1967740c43e7ac9787f (context), architect-profession-act-1939-02-20/p-452a4db420631fbcd121b8ce (context), architect-profession-act-1939-02-20/p-703159d59cb01216ba73bebc (cited), architect-profession-act-1939-02-20/p-c72a398812f5c41c2c8d4889 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cd2a290-5da2-4450-bd34-a2c904979403","kind":"prohibition","title":"Architect Act of 20 February 1939, arts. 1, § 1 and 10, first and second paragraphs: no one may bear the title of architect without the diploma the Act requires (art. 1 adds EU and other recognised qualifications); whoever publicly assumes the title without being entitled is punished by a fine of 200 to 1,000 euro, and whoever publicly alters the title he bears by deleting or adding words by a fine of 100 to 500 euro; for facts from 1 September 2026 each fine is read as a level 1 penalty whose minimum and maximum are those amounts multiplied by 8 (Criminal Code art. 78, § 1), for earlier facts the amounts are increased by the surcharges applicable at the time of the facts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7bd549fb4afb15abe674fff2","quote":"Niemand mag den titel voeren van architect, (...), indien hij niet in het bezit is van een diploma, waaruit blijkt dat hij met goed gevolg de examenproeven heeft afgelegd, welke vereischt zijn voor het bekomen van dit diploma."},{"id":"e2","sourceId":"architect-profession-act-1939-02-20","passageId":"p-7bd549fb4afb15abe674fff2","quote":"mogen de onderdanen van de lidstaten van de Europese Unie alsook de andere staten waarop richtlijn 2005/36/EG van het Europees Parlement en de Raad van 7 september 2005 betreffende de erkenning van beroepskwalificaties"},{"id":"e3","sourceId":"architect-profession-act-1939-02-20","passageId":"p-703159d59cb01216ba73bebc","quote":"Wie zich, zonder daartoe gerechtigd te zijn, in het openbaar den titel van architect toekent, wordt gestraft met een geldboete van 200 tot 1,000 (euro)."},{"id":"e4","sourceId":"architect-profession-act-1939-02-20","passageId":"p-703159d59cb01216ba73bebc","quote":"Wordt gestraft met een geldboete van 100 tot 500 (euro), hij die in het openbaar den door hem gevoerden titel verandert door een schrapping of toevoeging van woorden."},{"id":"e5","sourceId":"architect-profession-act-1939-02-20","passageId":"p-703159d59cb01216ba73bebc","quote":"<W 2006-02-15/45, art. 5, 006; Inwerkingtreding : 01-07-2007>"},{"id":"e6","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e7","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e8","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Anyone who publicly assumes the title of architect without being entitled to it, or publicly alters the title he bears (art. 10 punishes the person who assumes or alters the title, not whoever calls someone else an architect).","evidenceIds":["e3","e4"]},"action":{"text":"Does not publicly use the title of architect without being entitled to it, and does not publicly alter the title by deleting or adding words.","evidenceIds":["e3","e4","e1"]},"conditions":[{"text":"Entitlement to the title: the diploma required by the Act (art. 1, § 1).","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 1, §§ 2 to 5 also entitle nationals of EU member states and other states covered by Directive 2005/36/EC with a qualification listed in annex 1b, and holders of qualifications recognised under §§ 2/1 to 5, to bear the title in Belgium (not restated in detail).","evidenceIds":["e2"]}],"timing":[{"text":"The euro amounts of art. 10, first and second paragraphs, come from art. 5 of the Act of 15 February 2006, in force 1 July 2007.","evidenceIds":["e5"]},{"text":"Book I of the Criminal Code (Act of 29 February 2024) is in force from 1 September 2026 (art. 38 of that Act); the conversion of art. 78, § 1 applies to facts from that date, and the surcharges of the Act of 5 March 1952 to facts dating from before it.","evidenceIds":["e14","e10","e11"]}],"quantities":[{"text":"Statutory amounts of art. 10: unlawful use of the title, fine of 200 to 1,000 euro; altering the title, fine of 100 to 500 euro.","evidenceIds":["e3","e4"]},{"text":"Facts from 1 September 2026: art. 10 is a special criminal law that sets no penalty level, and each maximum is a fine of more than 25 euro, so each penalty is read as a level 1 penalty (Criminal Code art. 78, § 1, first paragraph, 9°; Act of 5 March 1952, art. 1, third paragraph, in force 1 September 2026, refers to art. 78, § 1, second paragraph); the minimum and maximum fine are the statutory amounts multiplied by 8: 1,600 to 8,000 euro for unlawful use and 800 to 4,000 euro for altering the title (arithmetic on the quoted rule, not amounts stated in a saved text). Within the level, the judge imposes no heavier penalty than the special law sets (art. 78, § 6). Mitigating circumstances cannot be admitted for such a penalty unless the special law declares art. 85 of the Criminal Code of 8 June 1867 applicable (art. 78, § 5).","evidenceIds":["e3","e4","e7","e8","e9","e10","e12","e13"]},{"text":"Facts before 1 September 2026: the statutory amounts are increased by the surcharges (opdeciemen) of art. 1 of the Act of 5 March 1952 applicable at the time of the facts (art. 78, § 1, second paragraph, second sentence). The archived consolidation shows only the wording in force from 1 September 2026 ('2,5 opdecimes'), not the number applicable before; the increased amount was not computed.","evidenceIds":["e11","e6","e8"]}],"limitations":["Quoted from the Justel consolidation of the Act of 20 February 1939 (architect-profession-act-1939-02-20, Dutch, text updated to 12 June 2024; in force 4 April 1939) and the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05, text updated to 1 April 2026). Justel annotates art. 1 § 1 with a 1990 royal decree it marks as annulled by Council of State judgment no. 47.482 of 17 May 1994 and with the Act of 15 February 2006; the wording quoted is Justel's and its history was not traced. Art. 13 is shown only as '<overgangsbepaling>' without text. Force on 16 December 2026 was not verified. The extractor renders some accented characters as U+FFFD.","The paragraphs of art. 1 on EU and third-country qualifications were not analysed in detail.","Art. 10, third paragraph (fine for breaching the art. 4 duty to call on an architect) has a different offender and is stated with that duty in lk-6d292207-ef99-486d-8fdc-0b5d02c312dc. Unlawful practice (practising without registration with the Order) is a separate offence under art. 53 of the Act of 26 June 1963 (lk-21bc765f-e615-4abd-a257-d3775ca82f8b). Art. 11 punishes issuing false architect diplomas (not restated).","Register: filed under REG-600e2dda-9c52-4d23-9743-554e20fddcca like the other propositions on the Act of 20 February 1939; the review decisions on P1-111 to P1-115 found that no register entry clearly covers the protection of the architect's title and profession. That is for the register owner; no register was edited here.","For Flie: a job title 'architect' on a company or worker profile is the company's own entry; Flie shows the title only as the company entered it and checks nothing.","LR5 improvement 2026-12-16: split from the compound record lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3, which two blind Opus initial reviews (run-lr5-opus-w8-58a7-a and -b, package lp-58a7aea2d560a08c9ca49124) found bundled the title reservation and its fines with the art. 4 fine, the civil liability of legal persons and the Order's reporting duty; this record keeps art. 1, § 1 and art. 10, first and second paragraphs, and notes the criminal surcharges.","Penalty conversion read in arts. 38 and 78 of the Act of 29 February 2024 introducing Book I of the Criminal Code (criminal-code-book-1-introduction-act-2024-02-29, Justel text updated to 2 April 2026) and art. 1 of the Act of 5 March 1952. Art. 78, § 5 excludes mitigating circumstances for penalties read under § 1, first paragraph, 6° to 9°, unless the special law declares art. 85 of the Criminal Code of 8 June 1867 applicable; the archived text of the 1939 Act shows no such provision (searched for 'verzachtende' and 'artikel 85'). Not analysed: whether the judge may choose another level 1 penalty of art. 36 or 38 (for example a work penalty) instead of the fine, Criminal Code art. 2 on the milder later law for facts straddling 1 September 2026, and any amendment to art. 78 that Justel had not processed. Parliamentary readings of a multiplication by 10 are recorded with the sibling record lk-c84eba02-7a88-47ab-9628-d8678885c5e0 and open-question conflict row 49; the instruments read here say 8.","Art. 10, first and second paragraphs, stay together: both punish the public use of the same reserved title by its bearer, and their fines are stated separately in the quantities.","LR5 improvement 2026-12-16: two blind Opus final reviews (run-lr5-opus-w8-58a72-fin-a and -b, package lp-679701c966823f6530c08f34) found the fines stated only as amounts before the criminal surcharges, which is the regime for facts before 1 September 2026; this record now states the conversion under Criminal Code art. 78, § 1 (level 1, amounts multiplied by 8) for later facts and the surcharges for earlier facts, with the Criminal Code passages as evidence.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d381f601-52f4-4f51-a519-d5ce1a64a1a3","evidenceIds":["e3","e1"],"note":"Atomic successor: art. 1, § 1 with art. 10, first and second paragraphs (title reservation and its fines)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e14","e8"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e551883e-2571-4601-acbf-b6278b63907b

- inputSha256: `79aae99bc6df6b630d43c2e65c802cf9c7380114aca89ec3ddbcf9471b63d190`
- dependencyDigests: `{}`
- passages: asbestos-codex-amendment-royal-decree-2025-12-19/p-0cc1987e56eea22086438cbd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-045c78685d1a0fd3205db4b9 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1c0597f8381199cfb901d061 (context), wellbeing-at-work-code-2017/p-4e4f01eb526b1ad531c43eb0 (context), wellbeing-at-work-code-2017/p-2e65a4932c593fd34a3007b8 (cited), wellbeing-at-work-code-2017/p-02b0afdd69b184871f300396 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-2f41f5821c2721574073d81c (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-2ff7f308878bf1748fbdc56b (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-1d6e007c77b9d4ce3a49fc49 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-270648b9b1fac96c59be320f (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-44e17037c1a653c7cacf7409 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-521d555cba5c97866f08f22b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e551883e-2571-4601-acbf-b6278b63907b","kind":"obligation","title":"Codex on well-being at work art. VI.3-18, first and second paragraphs (second paragraph replaced by royal decree of 19 December 2025, art. 13): airborne asbestos measurements are performed by laboratories recognised under book II, title 6 for the art. VI.3-19 method, which must also be accredited for that method under NBN EN ISO/IEC 17025 by 20 December 2029 at the latest; from 21 December 2029 the words setting that date are repealed (art. 60), leaving the accreditation requirement","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e9","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-045c78685d1a0fd3205db4b9","quote":"Dit besluit treedt in werking op 22 december 2025."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2e65a4932c593fd34a3007b8","quote":"De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode."},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-2ff7f308878bf1748fbdc56b","quote":"Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029."},{"id":"e12","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-44e17037c1a653c7cacf7409","quote":"worden de woorden \", en dit uiterlijk op 20 december 2029\" opgeheven met ingang van 21 december 2029."}],"actor":{"text":"Laboratories recognised under book II, title 6 of the Codex for determining the airborne asbestos fibre concentration by the art. VI.3-19 method.","evidenceIds":["e10"]},"action":{"text":"Are also accredited for that method under NBN EN ISO/IEC 17025.","evidenceIds":["e11"]},"conditions":[{"text":"The airborne asbestos measurements are performed by such recognised laboratories.","evidenceIds":["e10"]}],"timing":[{"text":"Accreditation at the latest on 20 December 2029; art. 60 of the decree repeals the words ', en dit uiterlijk op 20 december 2029' from 21 December 2029, so the accreditation requirement remains without a date. The decree is in force from 22 December 2025.","evidenceIds":["e11","e12","e9"]}],"limitations":["Source: royal decree of 19 December 2025 amending the Codex on well-being at work with regard to asbestos (asbestos-codex-amendment-royal-decree-2025-12-19), archived Justel text of the amending decree. Its art. 64 sets entry into force on 22 December 2025; the FPS guidance states it was published in the Belgian Official Gazette on 30 December 2025. The Justel consolidated Codex is also archived (wellbeing-at-work-code-2017) and shows book VI, titles 3 and 4, and annexes VI.3-4 and VI.4-2 as amended by this decree; annex VI.3-2 is not reproduced there (image not included). Unamended surrounding provisions not named in this proposition were not read. Later amendments were not verified.","The extracted text replaces accented characters, the degree sign and the section sign with a replacement character; quotes are cut to avoid them, so some stop mid-sentence. Read the original before relying on the wording.","Art. VI.3-18, first paragraph, is quoted from the archived consolidated Codex (wellbeing-at-work-code-2017); the laboratory recognition rules of book II, title 6, and the standards themselves were not read. The third paragraph of art. VI.3-18 (the laboratory's sampling strategy under NBN EN 689) is not part of this proposition.","Relevance for Flie: low; Flie does not check laboratory recognition or accreditation. A company may record the laboratory named on a measurement report as its own entry.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: created as an atomic successor of lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef, split because the GPT-6.2 final review of 14 December (ATOMICITY, SPLIT disposition) found that record bundled the art. VI.3-19 measurement method, the art. VI.3-25 individual sample duration (stated in lk-943f9b75-a7fa-4831-a465-2c9797f136e6) and the art. VI.3-18 laboratory accreditation, which have different actors and transition dates."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","actors":["Recognised laboratory"],"activities":["Airborne asbestos measurement"],"evidenceIds":["e10","e11"],"limits":"No independent verification of laboratory-recognition rules, technical standards or later amendments; specialist measurements are not decided by Flie."},"coverage":{"dependencies":{"status":"PARTIAL","justification":"The recognition requirements and referenced technical standards were not read in full."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef","evidenceIds":["e10"],"note":"Atomic successor: the art. VI.3-18 laboratory recognition and accreditation deadline (arts. 13 and 60 of the decree), a separate actor and date."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e9"],"note":"Art. 64 of the royal decree of 19 December 2025: in force from 22 December 2025, including the replaced second paragraph of art. VI.3-18 of the Codex. The words \"by 20 December 2029 at the latest\" on accreditation are deleted from 21 December 2029; the accreditation duty continues."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75

- inputSha256: `5cdd842cc29fe516b023779ced18685666ff18093473ac708ab194849c000ac7`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (context), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75","kind":"financial","title":"Guaranteed wages when construction work already started is interrupted by bad weather","actor":{"text":"Worker in an enterprise within the decree's activity-specific construction joint committee scope.","evidenceIds":["e1","e2"]},"action":{"text":"Entitled to the normal daily wage that would have been earned had the daily task been completed, subject to the payment mechanism and exceptions in articles 2 and 4.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Fit for work when travelling to work; able to commence the normal task on arrival; ongoing work then cannot continue due to bad weather.","evidenceIds":["e2"]}],"exceptions":[{"text":"Strike excluded; article 2 provides conditional half payment by the employer and article 4 provides a specific release from that payment.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Interruption occurs after the worker starts the task.","evidenceIds":["e2"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.","Do not equate this situation with work that cannot start at all, or with temporary unemployment entitlement; verify article 27 of the Employment Contracts Act and RVA E29.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-10-01","evidenceIds":["e5","e6"],"note":"Start of arts. 1bis and 2 of the royal decree of 16 December 1981 on bad-weather wages in construction, as inserted or replaced by the royal decree of 3 May 1999. The other quoted articles have no later marker. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326

- inputSha256: `6f3f22f0154a91d13b6a3b2b6c58dc0eda757f1ef63a34c4a920df2869de0357`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (context), employment-contracts-act-1978/p-642f10cfc4578c5f1d10b986 (context), employment-contracts-act-1978/p-cf30d417bb184a66a5246af7 (cited), employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context), unemployment-royal-decree-1991/p-754a243ed6ab447205274a03 (cited), unemployment-royal-decree-1991/p-d7957e4052cbcde3a8e9c21c (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (context), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (cited), employment-contracts-act-1978/p-00f7f97073566f20f03da580 (context), rva-infoblad-t79-construction/p-ea09e9f3f7c411ac05b9cfd2 (context), rva-infoblad-t79-construction/p-05c6a2eb389e35a2ba2bd8c2 (cited), rva-infoblad-t79-construction/p-7d35827c6b2e802af8e9836b (context), rva-infoblad-e29-construction-bad-weather/p-b4db2647c73d9e8a612fd5f7 (context), rva-infoblad-e29-construction-bad-weather/p-47f8b176d38b7634e7e44e4f (cited), rva-infoblad-e29-construction-bad-weather/p-4f5931b4d355a7a1ea494416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326","kind":"exception","title":"Construction (PC 124) bad-weather day on which the worker, on arriving at the site, cannot start: no wage, because the royal decree of 16 December 1981 (art. 1bis, derogating from art. 27 of the Employment Contracts Act) gives the wage only to a worker who could start and then had to stop; RVA guidance T79 and E29, not law, says the employer may still put him on bad-weather temporary unemployment that day, which art. 50, first paragraph, of the Act (suspension on condition that the worker was warned not to come) does not expressly provide for","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"voor het bouwbedrijf ressorteren met de volgende normale activiteit:"},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"In afwijking van artikel 27, eerste lid, 2"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-cf30d417bb184a66a5246af7","quote":"hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-cf30d417bb184a66a5246af7","quote":"De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comit"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-754a243ed6ab447205274a03","quote":"krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-14098c14dd502a9c0e98ccc2","quote":"Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden."},{"id":"e11","sourceId":"rva-infoblad-t79-construction","passageId":"p-05c6a2eb389e35a2ba2bd8c2","quote":"U hebt dan geen recht op gewaarborgd loon en uw werkgever kan u die dag nog tijdelijk werkloos stellen."},{"id":"e12","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-47f8b176d38b7634e7e44e4f","quote":"De arbeider heeft daarentegen geen recht op loon wanneer die bij aankomst op de werf vaststelt dat die door het slechte weer niet kan werken."},{"id":"e13","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-47f8b176d38b7634e7e44e4f","quote":"U kunt de werknemer voor die dag nog tijdelijk werkloos stellen wegens slecht weer."},{"id":"e14","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-47f8b176d38b7634e7e44e4f","quote":"De werknemer heeft recht op het gewone loon als die het werk heeft kunnen aanvatten, maar in de loop van de dag moest stopzetten door het slechte weer."},{"id":"e15","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-47f8b176d38b7634e7e44e4f","quote":"De werknemer mag die dag niet meer tijdelijk werkloos worden gesteld wegens slecht weer."},{"id":"e16","sourceId":"rva-infoblad-t79-construction","passageId":"p-05c6a2eb389e35a2ba2bd8c2","quote":"De mobiliteitsvergoeding mag u cumuleren met uw uitkering."},{"id":"e17","sourceId":"rva-infoblad-e29-construction-bad-weather","passageId":"p-47f8b176d38b7634e7e44e4f","quote":"Die specifieke regeling bestaat enkel voor de werknemers uit de bouwsector."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-cf30d417bb184a66a5246af7","quote":"(1)<W 2017-03-05/03, art. 71, 085; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"Employer and manual worker of an undertaking under the joint committee for construction (PC 124) with one of the normal activities listed in art. 1 of the royal decree of 16 December 1981, where the worker, fit for work when leaving, finds on arriving at the site that bad weather prevents starting work.","evidenceIds":["e1","e2","e4"]},"action":{"text":"No wage is due for that day: art. 27, first paragraph, 2°, of the Act of 3 July 1978 gives the day's wage both to a worker who cannot start and to one who cannot continue, and lets the King derogate; the royal decree of 16 December 1981, art. 1bis (in force 1 October 1999), derogating from art. 27, first paragraph, 2°, gives the wage only to a worker who, on arriving at the site, can start his normal task but cannot continue because of bad weather. Read a contrario, the worker who cannot start has no right to wage, the reading art. 46, § 2, of the unemployment royal decree presupposes for the mobility allowance (same reading as lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c). RVA guidance T79 and E29 (not law) state the same result and add that the employer may still put the worker on bad-weather temporary unemployment for that day.","evidenceIds":["e6","e7","e3","e4","e5","e8","e9","e11","e12","e13"]},"conditions":[{"text":"Unreconciled statutory condition: art. 50, first paragraph, of the Act suspends the contract for bad weather only where the work becomes impossible and on condition that the worker was warned not to present himself. No archived binding text was found that lets the employer suspend for bad weather a worker who already presented himself on site (the royal decree of 16 December 1981, the royal decree of 14 November 2011 and arts. 44, 46 and 71 of the unemployment royal decree were read). The RVA's position that the employer may still put him on temporary unemployment that day is guidance; whether the day is a day of suspension is left to the company and its advisor, and Flie must not decide it.","evidenceIds":["e10","e13","e11"]},{"text":"Contrast, held in other records: a worker who could start and had to stop during the day because of bad weather keeps the wage (art. 1bis; lk-36428353-3c0d-4ff2-bf67-f3ee0bdf5174), the employer may pay half the normal wage for the unworked hours if the construction workers' Fund for Security of Existence pays the complement (art. 2; lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d), and that wage day gives no unemployment benefit (lk-f8dfc0e2-d965-49cf-989f-904a3ef06ceb). E29 (guidance) says the worker may then no longer be put on bad-weather temporary unemployment that day.","evidenceIds":["e4","e14","e15"]}],"exceptions":[{"text":"Mobility allowance: under art. 46, § 2, of the unemployment royal decree, the PC 124 mobility allowance is not wage if it relates to a day on which the worker who cannot start work has no right to wage under the decrees implementing art. 27 (lk-a9bf747c-b5a0-440c-a329-e59e35c98e8c). T79 and E29 (guidance) say it may be combined with the benefit and that this regime exists only for construction workers; the binding scope is PC 124 (art. 46, § 2) and the activities of art. 1 of the 1981 decree.","evidenceIds":["e8","e9","e16","e17","e1"]}],"limitations":["Binding sources: royal decree of 16 December 1981 on the wages of construction workers for hours lost to bad weather (bad-weather-wages-royal-decree-1981, Justel text updated to 23 June 1999; art. 1bis inserted by the royal decree of 3 May 1999 from 1 October 1999); Act of 3 July 1978, arts. 27 and 50 (employment-contracts-act-1978); royal decree of 25 November 1991, art. 46, § 2 (unemployment-royal-decree-1991). Amendments after the archived copies were not verified. The extraction renders some characters as U+FFFD, so quotes stop before them.","Guidance sources: RVA information sheets T79 and E29 (archive title: update of 16 June 2026); administrative guidance (INSTRUCTION), not legislation.","Conflict between law text and guidance (art. 50, first paragraph, warning condition versus the RVA's statement that the worker may still be put on temporary unemployment that day): Flie computes no wage and does not decide suspension, so under D-047877e9 it is documentation only; no open-question entry exists yet for it.","The eC3.2 marking practice for that day is held in lk-dc12224a-efcf-4a36-88b7-96e794d1cdd5.","For Flie: Flie may record facts (departure, arrival, start, stop, weather note) for the employer's review; it must not decide which case applies, compute the wage or put a worker on temporary unemployment.","LR5 improvement 2026-12-16: split from lk-b1b3e561-23f9-4802-9a22-b682c5c1f75c after two blind Opus initial reviews (run-lr5-opus-w15-7a37-a and -b, package lp-7a37b6bf131c4338a8877791) found the original compound and led by RVA guidance although the binding texts are archived. This successor holds the wage and suspension position for a day on which the worker cannot start, led by the binding texts.","Research proposition, not validated; empty collections mean not recorded, not that none exist. Not legal advice; no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b1b3e561-23f9-4802-9a22-b682c5c1f75c","evidenceIds":["e4"],"note":"Atomic successor: wage and suspension for a construction worker who cannot start because of bad weather."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e18"],"note":"Latest marker among the quoted texts: art. 27 of the Employment Contracts Act of 3 July 1978 (Act of 5 March 2017, art. 71). The rule that a worker who cannot start has no wage is older (royal decree of 16 December 1981, art. 1bis, from 1 October 1999). The RVA sheets T79 and E29 are guidance without a start date of their own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d

- inputSha256: `bd94c8ba19cc44fc5b4fd6ab2a184e1c2fc0beea0561297fbfb52e2faec68be2`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (context), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d","kind":"financial","title":"Conditional employer half-payment for unworked bad-weather hours","actor":{"text":"Employer of a worker covered by article 1.","evidenceIds":["e1","e2"]},"action":{"text":"May pay half the normal wage for unworked hours only where the construction workers' subsistence security fund pays the complement.","evidenceIds":["e2"]},"conditions":[{"text":"Worker fit on presenting for work; cannot continue work already in progress due to bad weather; fund pays complement.","evidenceIds":["e2"]}],"exceptions":[{"text":"Article 4 releases the employer from the article 2 payment if the worker disregards the specified instructions that day: stopping, resumption, availability or article 3(2) tasks.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Applies to hours not worked following interruption.","evidenceIds":["e2"]}],"quantities":[{"text":"One half (50%) of normal wage for unworked hours, not half of the entire day's wage.","evidenceIds":["e2"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Archived metadata indicates entry into force on 16 January 1982; articles 1bis and 2 show amendment effective 1 October 1999. Current applicability and effective period for this proposition remain unverified. No executable rule; empty collections do not imply absence.","Verify fund coverage, relevant employer categories, weather-stamp arrangements, actual payroll method, and relationship to guaranteed wage and unemployment. Never reduce wages on the basis of weather data alone. Official corroboration: https://www.socialsecurity.be/employer/instructions/drs/fr/latest/instructions/onemrva/scenario_06/what.html and https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector---slecht-weer.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"1° de stopzetting van het werk;\n2° de hervatting van het werk;\n3° het ter beschikking blijven van de werkgever;\n4° de vervulling van de in artikel 3, tweede lid, bedoelde taken."},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-10-01","evidenceIds":["e5"],"note":"Start of art. 2 of the royal decree of 16 December 1981 on bad-weather wages in construction, as inserted or replaced by the royal decree of 3 May 1999. The other quoted articles have no later marker. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd

- inputSha256: `366f7cd2ccf852464c5d42a87a797b32287486f800355f7cedc387c499fa81d5`
- dependencyDigests: `{}`
- passages: bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd","kind":"obligation","title":"Bad-weather wage in construction (royal decree of 16 December 1981, art. 3): the employer or its delegate decides whether bad weather requires the work to stop, the decision that gives rise to the bad-weather wage payment, with full discretion over when work resumes and over requiring the worker to stay available for reasonable tasks under shelter or with suitable protective clothing","actor":{"text":"The employer or its delegate, in an undertaking whose employers and manual workers fall under the decree (art. 1: undertakings under the Joint Committee for construction with one of the listed normal activities).","evidenceIds":["e1","e2"]},"action":{"text":"Decides whether bad weather entails suspension of the work; that decision is what gives rise to the bad-weather wage payment of the decree (art. 3, first paragraph). With full discretion, it also decides when the work must resume and may require the worker to remain at its disposal to perform any task that can reasonably be imposed under the employment contract, either in a sheltered place or after being given suitable protective clothing (art. 3, second paragraph).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The payment concerned is the bad-weather wage: under art. 1bis, the full wage the worker would have earned for a normal working day, for a worker who was fit for work when leaving for work, found on presenting at the site that he could start his normal task, but cannot continue the work in progress because of bad weather (except in case of strike); under art. 2, the employer may instead pay half the normal wage for the hours not worked if the Subsistence Security Fund for construction workers (Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf) pays the complement. Arts. 1bis and 2 derogate from art. 27, first paragraph, of the Act of 3 July 1978.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"The employer is released from the art. 2 payment if, during the day concerned, the worker fails to follow the instructions given to him on stopping the work, resuming the work, remaining at the employer's disposal or performing the tasks of art. 3, second paragraph (art. 4).","evidenceIds":["e8"]}],"timing":[{"text":"Arts. 1bis and 2 in their current wording were inserted or replaced by the royal decree of 3 May 1999 with effect from 1 October 1999; art. 3 carries no amendment marker in the archived consolidated text.","evidenceIds":["e9","e10"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-ca3b14dd28deca3687ea9f5a80444c30; reading of archived consolidated royal decree 16 December 1981, NUMAC 1982000051. Article 1 lists specific normal activities; PC 124 membership alone is not sufficient. Check complete list including continuation, applicable collective agreements, the authentic publication and later amendments.","Arts. 1, 1bis, 2, 3 and 4 were read in the archived consolidated text (NUMAC 1982000051); archived metadata gives entry into force on 16 January 1982. Art. 3 still refers to the payment 'bedoeld in artikel 1', although since 1 October 1999 art. 1 is the scope article and the payments are in arts. 1bis and 2; the cross-reference is kept as written and not silently corrected. Art. 4 names only the art. 2 payment; whether it also releases the employer from the art. 1bis wage is not stated.","Art. 3 does not govern temporary unemployment for bad weather under art. 50 of the Act of 3 July 1978 or the RVA practice in leaflet E29; those are separate records. Separate workplace safety obligations apply; this proposition does not permit unsafe continuation or autonomous suspension by software. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: the record stated only who decides, without the payment effect of the decision, the second paragraph (discretion over resumption and the duty to stay available for reasonable tasks) and art. 4. Rebuilt from arts. 1, 1bis, 2, 3 and 4 of the decree: title, action, condition (statutory conditions of arts. 1bis and 2 instead of 'bad weather affects work'), exception (art. 4) and timing added; kind changed from definition to obligation (the indicative 'beslist' assigns the decision to the employer or its delegate). The former limitation on unverified applicability was replaced by what was read.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from bad-weather-wages-royal-decree-1981 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e, which stated the same second paragraph of art. 3, was merged into this record; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit"},{"id":"e2","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e3","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft"},{"id":"e4","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat"},{"id":"e5","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij"},{"id":"e6","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e7","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e8","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"(Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>)"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"<KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999>"}],"authorityType":"LEGISLATION","relationships":[{"type":"MERGED_FROM","target":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e","evidenceIds":["e4","e5"],"note":"lk-0644e5e9-19fc-4cca-9af0-314d7f0a862e stated art. 3, second paragraph, of the same decree from the same passage; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-10-01","evidenceIds":["e9","e10"],"note":"Start of arts. 1bis and 2 of the royal decree of 16 December 1981 on bad-weather wages in construction, as inserted or replaced by the royal decree of 3 May 1999. The other quoted articles have no later marker. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735

- inputSha256: `bd8dd558516138cb8ae1875e59796289a4a7c2d87050041641a6e25394082b66`
- dependencyDigests: `{}`
- passages: breyne-royal-decree-1971/p-c699fa85d64d0f60e462b33c (context), breyne-royal-decree-1971/p-4fa2c82794f4e6d9b0d50113 (cited), breyne-royal-decree-1971/p-80dad8864506a1c31f96ab8c (context), breyne-act-1971/p-f94fe6b290f994a59390da77 (context), breyne-act-1971/p-6ac752381d367e4d1758e586 (cited), breyne-act-1971/p-29430db3af518c9d0eac314f (context), breyne-royal-decree-1971/p-1a83f2905525796014d3bcff (context), breyne-royal-decree-1971/p-6773ce067ac301f9c31860bc (cited), breyne-royal-decree-1971/p-b8b8036ab7b68bba8070ad1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735","kind":"threshold","title":"Royal decree of 21 October 1971 implementing the Breyne Act, art. 1 §§ 1-4 (with Act art. 8): contracts under art. 1, first paragraph, of the Act state the land price included in the total price; the price is that on the day of signature; at most 80% of the building price (total price less land, or the total price of renovation or extension works) may be revised for changes in wages with social charges and in material prices, the wage part on at most 50% of the building price, using the latest changes before the works covered by the instalment started; wages follow the average hourly wage of skilled, trained workers and labourers set by the national joint committee for construction for the site's area plus a total social charges percentage, materials a monthly construction materials index","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"breyne-royal-decree-1971","passageId":"p-4fa2c82794f4e6d9b0d50113","quote":"21 OKTOBER 1971. - [Koninklijk besluit houdende uitvoering van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen.]"},{"id":"e2","sourceId":"breyne-act-1971","passageId":"p-6ac752381d367e4d1758e586","quote":"Art. 8. De prijs waarvan sprake is in artikel 7, e, is de prijs op de dag van de ondertekening van de overeenkomst."},{"id":"e3","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"De overeenkomsten bedoeld in artikel 1, eerste lid, van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, vermelden benevens de totale prijs de daarin begrepen prijs van het terrein."},{"id":"e4","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"a) in de gevallen bedoeld in artikel 1, eerste lid, van de wet van 9 juli 1971 : de totale prijs verminderd met de prijs van het terrein;"},{"id":"e5","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"b) in de gevallen bedoeld in artikel 1, tweede lid, van deze wet : de totale prijs van de verbouwings- of uitbreidingswerken.)"},{"id":"e6","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"De prijs van het gebouw is ten hoogste voor 80 pct. vatbaar voor herziening omwille van de schommelingen van de lonen en daarop betrekking hebbende sociale lasten, en omwille van de schommelingen van de prijs van de in het bouwwerk gebruikte of verwerkte materialen, grondstoffen of produkten."},{"id":"e7","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"Voor de toepassing van de in dit artikel bedoelde herziening wordt rekening gehouden met de laatste schommelingen van de lonen, sociale lasten, materialen, grondstoffen en produkten, opgenomen vooraleer de werken waarop de gevraagde gedeeltelijke betaling betrekking heeft, aangevat werden."},{"id":"e8","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"De herziening omwille van de schommelingen van de lonen en van de sociale lasten mag ten hoogste op een gedeelte dat 50 pct. van de prijs van het gebouw niet overschrijdt, berekend worden."},{"id":"e9","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"onder schommelingen van de lonen en sociale lasten, de schommelingen gebaseerd op het gemiddeld uurloon, gevormd door het gemiddelde van de lonen der geschoolde werklieden, geoefende werklieden en handlangers, zoals die door het Nationaal Paritair Comit"},{"id":"e10","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"van de bouwbedrijf vastgesteld zijn voor de categorie die overeenstemt met de plaats waar de bouwplaats van de aanneming gelegen is. De lonen worden verhoogd met het door (het Ministerie van Verkeer en Infrastructuur) aangenomen totaal percentage van de sociale lasten en verzekeringen;"},{"id":"e11","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"onder schommelingen van de prijzen der materialen, grondstoffen of produkten, de schommelingen gebaseerd op het maandelijks indexcijfer, berekend op basis van een jaarlijks verbruik van de voornaamste materialen en grondstoffen door het bouwbedrijf op de binnenlandse markt."},{"id":"e12","sourceId":"breyne-act-1971","passageId":"p-6ac752381d367e4d1758e586","quote":"De Koning bepaalt de modaliteiten van de herziening van de prijs."},{"id":"e13","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"Dit indexcijfer is bepaald door de Commissie van de prijslijst der bouwmaterialen"},{"id":"e14","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"<KB 1993-09-21/33, art. 2, 002; Inwerkingtreding : 01-10-1993>"},{"id":"e15","sourceId":"breyne-royal-decree-1971","passageId":"p-6773ce067ac301f9c31860bc","quote":"<KB 1993-09-21/33, art. 3, 002; Inwerkingtreding : 01-10-1993>"}],"actor":{"text":"Parties to a Breyne contract (seller or contractor applying a price revision, buyer or principal).","evidenceIds":["e1","e3"]},"action":{"text":"State the land price within the total price (contracts under art. 1, first paragraph, of the Act) and limit any price revision to the permitted share of the building price and the permitted indices, under the rules the King sets.","evidenceIds":["e3","e6","e8","e12"]},"conditions":[{"text":"The building price is the total price less the land price (art. 1, first paragraph, of the Act) or the total price of the renovation or extension works (art. 1, second paragraph).","evidenceIds":["e4","e5"]},{"text":"Wage changes follow the average hourly wage of skilled workers, trained workers and labourers set by the national joint committee for construction for the category of the site's location, increased by the total social charges and insurance percentage accepted by the ministry; material changes follow the monthly index based on the construction sector's annual use of the main materials, an index set by the Commission for the price list of building materials.","evidenceIds":["e9","e10","e11","e13"]}],"timing":[{"text":"The contract price is the price on the day of signature; a revision uses the latest changes recorded before the works covered by the requested instalment started.","evidenceIds":["e2","e7"]}],"quantities":[{"text":"At most 80% of the building price is revisable; the wage and social-charge revision is calculated on at most 50% of the building price.","evidenceIds":["e6","e8"]}],"limitations":["Research package rq-153ee471e7b041a0791dc754028a46df (breyne-royal-decree-1971). Assigned passages p-4fa2c82794f4e6d9b0d50113, p-6773ce067ac301f9c31860bc; Act art. 8 (p-6ac752381d367e4d1758e586) read as context.","Source: Justel consolidated Dutch text of the royal decree of 21 October 1971 implementing the Breyne Act (text updated to 28 September 2012). Force on 9 December 2026 and later amendments were not verified. The extractor renders some accented characters and paragraph signs as U+FFFD.","The bodies named for the indices (ministry departments, the commission for the price list of building materials) and the current publication of the wage and material indices were not verified; administrative successors may apply.","9 December 2026 follow-up: FPS Economy publishes the values S and s (average construction wage plus social charges and insurance) and the material indices (I-2021 and I+, K1, K2, public works indicators) for price revisions in construction: see lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5 (circular 544.901 summary, values for 1 October to 31 December 2026) and lk-6de3eb08-94ab-4eb7-9db9-66ad7fe25380 (index page as on 9 December 2026). Both are guidance, not law, and the values hold for the fourth quarter of 2026 only; whether these publications are the indices the 1971 decree names (wages of the national joint committee for construction with the ministry's social charges percentage, a monthly materials index) was not verified.","For Flie: a price-revision preview for office invoicing could show the revisable share and the indices chosen by the office; Flie must not publish index values as official and should keep the contract price date and the instalment's works start date as office data.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-10-01","evidenceIds":["e14","e15"],"note":"Latest start among the quoted parts: art. 1 § 1 and § 4 of the royal decree of 21 October 1971 stand in their wording from 1 October 1993 (royal decree of 21 September 1993, arts. 2 and 3). The other quoted parts, and art. 8 of the Breyne Act, carry no amendment marker and are older. The 2002 change to § 5 is not part of this record. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e443b7a-a838-49e6-bc39-aef11b96edf0

- inputSha256: `fb44898f5da4784ef8ca2cc5d67da9a3a8a12cee89421367b85f4c59a4df6ebf`
- dependencyDigests: `{}`
- passages: brussels-permit-architect-exemption-decree-2008-11-13/p-db0bb2f1749e89875efc5ab2 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-c2adae1cee1cda323e11772a (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-0e95b367331f279d2ec168fc (context), brussels-permit-architect-exemption-decree-2008-11-13/p-eb380777c7ae2c5dbf8d9a47 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-ea56402e727ca0623c3f48da (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-00497fea829106ce42467fa0 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-c889e7848d8e8dcddba54c8b (context), brussels-permit-architect-exemption-decree-2008-11-13/p-4fde1a6d29d3040e813bc005 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-8c1fe541d3168cad2da40c76 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-0fc3876de3f1eb27b73cb973 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-ce7fcf1f81da0c2b3b71390e (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-04b46c697b514cd6e7709021 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-951dad7813f780a083785661 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-a3d2c3a76695614b9abacfe3 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-21fe23f1cbda8418867e241c (context), brussels-permit-architect-exemption-decree-2008-11-13/p-f1ab2392814b4b65766fd8e6 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-7303f2cee5669f7f83ad1af7 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-bb06dd5292c261fe8ad6b5b5 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-caf8e26458cf33da772f752f (context), brussels-permit-architect-exemption-decree-2008-11-13/p-88ea535575bf5d8228de593e (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-02691b0302e8e5dcaddd0edb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e443b7a-a838-49e6-bc39-aef11b96edf0","kind":"exception","title":"Brussels government decree of 13 November 2008, arts. 4/1/1, 23 and 32/1: for property not under a protection measure, no architect is required for a detached outbuilding not intended for housing, trade or industry under the conditions of art. 21, 1°, b (courtyard and garden area, at most 9 m², at most 3.00 m high), for fences or a partition wall between two properties, antennas, masts and solar collectors without solving a stability problem, an uncovered swimming pool or sports ground, changes to openings or windows without solving a stability problem, the acts of BWRO art. 98 § 1, 6° to 10°, and the insulation works of art. 21/1; and, where they deviate from no plan, regulation or allotment permit, for modular site installations to continue an activity during the works, signs on site hoardings, heavy pruning and certain tree works, and small public toilets","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-c2adae1cee1cda323e11772a","quote":"TITEL II. - BEPALINGEN DIE VAN TOEPASSING ZIJN OP GOEDEREN DIE NIET HET VOORWERP ZIJN VAN EEN BESCHERMINGSMAATREGEL."},{"id":"e2","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"Art. 23.De medewerking van een architect is niet verplicht voor :"},{"id":"e3","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"elk alleenstaand bijgebouw dat niet bestemd is voor bewoning, handel of industrie, onder de in artikel 21, 1"},{"id":"e4","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-4fde1a6d29d3040e813bc005","quote":"b) de constructie van een nevengebouw, vrijstaand van het hoofd- of de bijgebouwen en dat niet voor bewoning bestemd is, voor zover :"},{"id":"e5","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-4fde1a6d29d3040e813bc005","quote":"- het in het gebied voor koeren en tuinen gelegen is;"},{"id":"e6","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-4fde1a6d29d3040e813bc005","quote":"- de oppervlakte ervan, met inbegrip van het projectievlak van het dak op de grond, niet meer dan 9 m2 bedraagt;"},{"id":"e7","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-4fde1a6d29d3040e813bc005","quote":"- de totale hoogte niet meer dan 3,00 m bedraagt en het hellend vlak van 45"},{"id":"e8","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"het optrekken van afsluitingen of van een scheidingsmuur tussen twee eigendommen;"},{"id":"e9","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"het plaatsen van antennes, masten, pylonen, windmolens en andere gelijksoortige structuren, alsook het plaatsen van schotelantennes of zonnecollectoren, voor zover ze niet de oplossing van een stabiliteitsprobleem inhouden;"},{"id":"e10","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"het bouwen van een niet overdekt zwembad of sportterrein;"},{"id":"e11","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"de wijziging van de openingen of ramen, voor zover deze niet de oplossing van een stabiliteitsprobleem inhoudt;"},{"id":"e12","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"van het BWRO vermelde handelingen en werken;"},{"id":"e13","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"de isolatiewerken bedoeld in artikel 21/1.]1"},{"id":"e14","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ce7fcf1f81da0c2b3b71390e","quote":"worden de volgende handelingen en werken vrijgesteld van een stedenbouwkundige vergunning op voorwaarde dat ze geen stabiliteitswerken inhouden:"},{"id":"e15","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ce7fcf1f81da0c2b3b71390e","quote":"de plaatsing, op het hellend dak, van een isolatie en van bijhorende afwerkingsbekledingen, evenals van de noodzakelijke verbindingsstukken, voor zover:"},{"id":"e16","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ce7fcf1f81da0c2b3b71390e","quote":"de vervanging van de bekleding van een plat dak, evenals de eventuele verhoging ervan, om isolatie, een dak met een tijdelijke buffercapaciteit van regenwater, of een niet-toegankelijk extensief groendak te kunnen plaatsen;"},{"id":"e17","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ce7fcf1f81da0c2b3b71390e","quote":"de plaatsing van isolatie en een afwerkingsbekleding, evenals van de noodzakelijke verbindingsstukken op een mandelige muur of een gevel die niet zichtbaar is vanaf de openbare ruimte,"},{"id":"e18","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-a3d2c3a76695614b9abacfe3","quote":"Art. 4/1/1. [1 Voor zover ze niet afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, worden volgende handelingen en werken vrijgesteld van"},{"id":"e19","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-a3d2c3a76695614b9abacfe3","quote":"van de medewerking van een architect en van het advies van Leefmilieu Brussel:"},{"id":"e20","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-a3d2c3a76695614b9abacfe3","quote":"de plaatsing van vaste installaties van het modulaire en/of lichte type, om een activiteit voort te zetten die plaatsvindt in een gebouw dat het voorwerp van werken uitmaakt, gedurende de hele werf;"},{"id":"e21","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-a3d2c3a76695614b9abacfe3","quote":"de plaatsing van uithang- of reclameborden op de omheiningen of op de werfzeilen van het stedenbouwkundige project dat op het perceel loopt"},{"id":"e22","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-a3d2c3a76695614b9abacfe3","quote":"tijdens de duur van de werken indien deze langer dan zes maanden duren.]1"},{"id":"e23","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-7303f2cee5669f7f83ad1af7","quote":"van het advies van de gemachtigde ambtenaar of van de gemeente en van de medewerking van een architect:"},{"id":"e24","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-7303f2cee5669f7f83ad1af7","quote":"het grondig snoeien van een hoogstam;"},{"id":"e25","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-7303f2cee5669f7f83ad1af7","quote":"voor personen met een beperkte mobiliteit, voor zover:"},{"id":"e26","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-7303f2cee5669f7f83ad1af7","quote":"* hun oppervlakte 9 m2 niet overschrijdt;"},{"id":"e27","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-88ea535575bf5d8228de593e","quote":"Art. 2/4. [1 De lijst van vrijstellingen van de huidige titel is niet van toepassing op de handelingen en werken, opgenomen in de bijlagen A en B van het BWRO,"},{"id":"e28","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ea56402e727ca0623c3f48da","quote":"(1)<BESL 2022-03-17/09, art. 34ter, 007; Inwerkingtreding : 30-04-2022>"},{"id":"e29","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-a3d2c3a76695614b9abacfe3","quote":"(1)<Ingevoegd bij BESL 2022-03-17/09, art. 12, 007; Inwerkingtreding : 30-04-2022>"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the exemptions are set by the Brussels government.","evidenceIds":["e2","e19"]},"action":{"text":"For the listed permit-requiring works the cooperation of an architect is not compulsory.","evidenceIds":["e2","e19","e23"]},"conditions":[{"text":"Title II, which holds these articles, applies to property that is not under a protection measure.","evidenceIds":["e1"]},{"text":"A detached outbuilding not intended for housing, trade or industry, under the conditions of art. 21, 1°, b: a detached annex not intended for housing, located in the courtyard and garden area, of at most 9 m² including the roof projection, at most 3.00 m high and within a 45° plane from the top of the party walls.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"Erecting fences or a partition wall between two properties; placing antennas, masts, pylons, wind turbines and similar structures, dish antennas or solar collectors, provided they do not involve solving a stability problem; building an uncovered swimming pool or sports ground; changing openings or windows provided this does not involve solving a stability problem; the acts and works mentioned in BWRO art. 98 § 1, 6° to 10°.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The insulation works referred to in art. 21/1: insulation and finishing cladding on a pitched roof, replacing (and possibly raising) a flat-roof covering for insulation, a rainwater buffer roof or a non-accessible extensive green roof, and insulation with finishing cladding on a party wall or a façade not visible from the public space; art. 21/1 itself requires that they involve no stability works and sets further conditions.","evidenceIds":["e13","e14","e15","e16","e17"]},{"text":"Where they deviate from no zoning plan, planning regulation or allotment permit: placing fixed modular or light installations to continue, for the whole duration of the site, an activity in a building under works; and placing signs or advertising boards on the hoardings or site sheeting of the project on the plot, during the works if they last longer than six months.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"Where they deviate from no zoning plan, planning regulation or allotment permit: heavy pruning of a tall tree; the further works of art. 32/1, 2° and 3° (felling dead or unhealthy tall trees in certain green areas, and soil changes that may endanger a tall tree; not quoted here); and building or placing public toilets accessible to persons with reduced mobility of at most 9 m² (with further conditions).","evidenceIds":["e23","e24","e25","e26"]}],"exceptions":[{"text":"The exemptions of this title do not apply to acts and works listed in annexes A and B of the BWRO (projects subject to impact assessment).","evidenceIds":["e27"]}],"timing":[{"text":"Signs on site hoardings or sheeting: during the works, if these last longer than six months (art. 4/1/1, 2°).","evidenceIds":["e22"]}],"quantities":[{"text":"Outbuilding: at most 9 m² and 3.00 m high (art. 21, 1°, b, referred to by art. 23, 1°); public toilets: at most 9 m² (art. 32/1, 4°).","evidenceIds":["e6","e7","e26"]}],"limitations":["Research follow-up of 9 December 2026 for lk-6d292207-ef99-486d-8fdc-0b5d02c312dc. Passages read: Title II heading, arts. 2/4, 4/1/1, 21 (p-4fde1a6d29d3040e813bc005, point 1°, b), 21/1, 23 and 32/1; art. 27 (no architect for advertising installations and signs) and BWRO art. 98 § 1 (brussels-planning-code-cobat-2004: 6° relief change, 7° deforestation, 8° felling or harming tall trees, 9° clearing protected vegetation, 10° habitual land use for storage or parking) read as context.","Source: Justel consolidated Dutch text of the Brussels government decree of 13 November 2008, text updated to 10 August 2026. The extractor renders the degree and paragraph signs as U+FFFD, so some quotes stop before such a character (art. 23, 1° and 6°; art. 21, 1°, b, last indent). Force on 9 December 2026 not verified.","Two readings, not resolved here: art. 21, 1°, b, and art. 21/1 exempt the outbuilding and insulation works from a permit altogether, so the architect exemption of art. 23, 1° and 7°, would matter only where a permit is still needed (for example because the works deviate from a plan or regulation, or a condition of art. 21 or 21/1 other than those art. 23 refers to is not met). Which conditions art. 23 carries over was not settled; the company or its architect decides.","Property under a protection measure is governed by Title III, not read here. 'Stabiliteitsprobleem' and 'stabiliteitswerken' are not defined in the articles read.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which ground) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-30","evidenceIds":["e28","e29"],"note":"Start of Art. 4/1/1 and of the present Art. 23 of the Brussels Government Decree of 13 November 2008 (Decree of 17 March 2022). The change of 20 August 2026 touches only articles this record does not quote. How the change affects pending permit applications is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-74bd296f-1606-40b8-a761-b8ea6e159d91

- inputSha256: `ff4bfea8c65b7ef29fd0b37a7ef9a83855495f6fa940bb71bf5cf82269de8fdb`
- dependencyDigests: `{}`
- passages: brussels-permit-architect-exemption-decree-2008-11-13/p-843086a326e43747f3127256 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-74ac8d96c29d746356e25aa4 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-26926864abd3fbeadcc0d0cd (context), brussels-permit-architect-exemption-decree-2008-11-13/p-db0bb2f1749e89875efc5ab2 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-c2adae1cee1cda323e11772a (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-0e95b367331f279d2ec168fc (context), brussels-permit-architect-exemption-decree-2008-11-13/p-d4b57a028a72d89856fcbd56 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-ee2bd35eac5e8123a6e5eb77 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-33993cc7479d1abd9722e332 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-2e67e56ba7978d259f4a842d (context), brussels-permit-architect-exemption-decree-2008-11-13/p-d795a82bbeae99ce20d3a557 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-ec5fa4e20c2c23dc599c0837 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-f548c591b81d7d17d55a829b (context), brussels-permit-architect-exemption-decree-2008-11-13/p-7d342304ce20278832ba6c5f (context), brussels-permit-architect-exemption-decree-2008-11-13/p-3a4499a667118a09effc51e9 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-56025e1d84d6d47b7375571a (context), brussels-permit-architect-exemption-decree-2008-11-13/p-9a8ed2f96ff3b8f7b7c3e7b2 (context), brussels-permit-architect-exemption-decree-2008-11-13/p-87b72179196eebe833f76f04 (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-c889e7848d8e8dcddba54c8b (context), brussels-permit-architect-exemption-decree-2008-11-13/p-caf8e26458cf33da772f752f (context), brussels-permit-architect-exemption-decree-2008-11-13/p-88ea535575bf5d8228de593e (cited), brussels-permit-architect-exemption-decree-2008-11-13/p-02691b0302e8e5dcaddd0edb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74bd296f-1606-40b8-a761-b8ea6e159d91","kind":"exception","title":"Brussels government decree of 13 November 2008, arts. 10/1, 11, 13/1, 15 and 19: for property not under a protection measure, no architect is required for interior conversion and fitting-out works without stability works and without changing the building volume or architectural appearance; for a permit-requiring change of use or destination when no works are needed or the interior works involve no stability works (and, under art. 13/1, for changes on a floor area below 200 m² that need no works requiring a permit); and for demolishing annexes added to the main building, attached or detached, without stability works for the buildings kept","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-74ac8d96c29d746356e25aa4","quote":"13 NOVEMBER 2008. - [Besluit van de Brusselse Hoofdstedelijke Regering van 13 november 2008 tot bepaling van de handelingen en werken die vrijgesteld zijn van een stedenbouwkundige vergunning"},{"id":"e2","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-74ac8d96c29d746356e25aa4","quote":"(NOTA : Raadpleging van vroegere versies vanaf 02-12-2008 en tekstbijwerking tot 10-08-2026)"},{"id":"e3","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-c2adae1cee1cda323e11772a","quote":"TITEL II. - BEPALINGEN DIE VAN TOEPASSING ZIJN OP GOEDEREN DIE NIET HET VOORWERP ZIJN VAN EEN BESCHERMINGSMAATREGEL."},{"id":"e4","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ee2bd35eac5e8123a6e5eb77","quote":"Art. 11.De medewerking van een architect is niet vereist voor de verbouwingswerken binnen het gebouw en de inrichtingswerken voor lokalen, voor zover [1 geen stabiliteitswerken]1 en evenmin een wijziging van het bouwvolume of het architecturaal aanzicht inhoude."},{"id":"e5","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-d4b57a028a72d89856fcbd56","quote":"De handelingen en werken voor de plaatsing of de verwijdering van interieurvoorzieningen en de handelingen en werken voor verbouwings- en inrichtingswerken binnen het gebouw die niet beantwoorden aan de voorwaarden, voorzien in de artikelen 9 en 10, worden vrijgesteld van"},{"id":"e6","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-d4b57a028a72d89856fcbd56","quote":"en van de medewerking van een architect, voor zover ze:"},{"id":"e7","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-d4b57a028a72d89856fcbd56","quote":"* geen stabiliteitswerken inhouden;"},{"id":"e8","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-d4b57a028a72d89856fcbd56","quote":"* niet leiden tot de wijziging van het bouwvolume of tot de wijziging van de architecturale aanblik van het gebouw;"},{"id":"e9","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-d4b57a028a72d89856fcbd56","quote":"* niet onderworpen zijn aan het advies van de overlegcommissie en/of een openbaar onderzoek, of enkel vereist zijn met toepassing van artikel 207 van het BWRO of op basis van de bepalingen van een stedenbouwkundige verordening, een bestemmingsplan of een richtplan van aanleg.]1"},{"id":"e10","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ec5fa4e20c2c23dc599c0837","quote":"Art. 15.De medewerking van een architect is niet verplicht voor de wijziging van gebruik onderworpen aan een vergunning of van bestemming van het geheel of van een deel van een goed indien voor deze wijziging geen werken vereist zijn of indien de verbouwingswerken binnen het gebouw en de werken voor de inrichting van lokalen [1 geen stabiliteitswerken]1 inhouden."},{"id":"e11","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-3a4499a667118a09effc51e9","quote":"Indien ze geen enkele afwijking inhouden van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, en geen werken vergen die een stedenbouwkundige vergunning vereisen, worden de bestemmings- of gebruikswijzigingen van het hele goed of van een deel ervan waarvoor een vergunning nodig is, vrijgesteld van"},{"id":"e12","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-3a4499a667118a09effc51e9","quote":"en van de medewerking van een architect, voor zover:"},{"id":"e13","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-3a4499a667118a09effc51e9","quote":"* en de vloeroppervlakte waarop de verandering plaatsvindt, kleiner is dan 200 m2.]1"},{"id":"e14","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-87b72179196eebe833f76f04","quote":"Art. 19.De medewerking van een architect is niet vereist voor de afbraak van aan het hoofdgebouw toegevoegde bijgebouwen, ertegen of vrijstaand, voor zover deze [1 geen stabiliteitswerken]1 voor de behouden gebouwen inhoudt."},{"id":"e15","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-88ea535575bf5d8228de593e","quote":"Art. 2/4. [1 De lijst van vrijstellingen van de huidige titel is niet van toepassing op de handelingen en werken, opgenomen in de bijlagen A en B van het BWRO,"},{"id":"e16","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-74ac8d96c29d746356e25aa4","quote":"Inwerkingtreding : 12 december 2008"},{"id":"e17","sourceId":"brussels-permit-architect-exemption-decree-2008-11-13","passageId":"p-ee2bd35eac5e8123a6e5eb77","quote":"(1)<BESL 2022-03-17/09, art. 21bis, 007; Inwerkingtreding : 30-04-2022>"}],"actor":{"text":"The applicant or building owner who would otherwise have to call on an architect; the exemptions are set by the Brussels government.","evidenceIds":["e1","e4"]},"action":{"text":"For the listed permit-requiring works and changes the cooperation of an architect is not required.","evidenceIds":["e4","e6","e10","e12","e14"]},"conditions":[{"text":"Title II, which holds these articles, applies to property that is not under a protection measure.","evidenceIds":["e3"]},{"text":"Interior conversion works and fitting-out of premises: no architect, provided they involve no stability works and no change of the building volume or architectural appearance (art. 11).","evidenceIds":["e4"]},{"text":"Placing or removing interior fittings and interior conversion and fitting-out works that do not meet the conditions of arts. 9 and 10: exempt from an architect (and certain opinions) provided they involve no stability works, do not change the building volume or architectural appearance, and are not subject to the consultation committee or a public inquiry other than under art. 207 of the BWRO or a planning regulation or plan (art. 10/1).","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"A permit-requiring change of use or destination of all or part of a property: no architect if no works are needed or if the interior conversion and fitting-out works involve no stability works (art. 15).","evidenceIds":["e10"]},{"text":"A permit-requiring change of destination or use that deviates from no plan, regulation or allotment permit and needs no works requiring a permit is also exempt from an architect where it is subject to the consultation committee or a public inquiry only under a planning regulation or plan, and the floor area concerned is below 200 m² (art. 13/1).","evidenceIds":["e11","e12","e13"]},{"text":"Demolishing annexes added to the main building, attached or detached: no architect provided the demolition involves no stability works for the buildings kept (art. 19).","evidenceIds":["e14"]}],"exceptions":[{"text":"The exemptions of this title do not apply to acts and works listed in annexes A and B of the BWRO (projects subject to impact assessment).","evidenceIds":["e15"]}],"timing":[{"text":"Read in the Justel consolidation updated to 10 August 2026; the decree entered into force on 12 December 2008, and the amendment notes under the articles read give 30 April 2022 as the latest change to them (for example the stability wording of art. 11).","evidenceIds":["e2","e16","e17"]}],"quantities":[{"text":"Floor area of the change of destination or use below 200 m² (art. 13/1).","evidenceIds":["e13"]}],"limitations":["Research follow-up of 9 December 2026 for lk-6d292207-ef99-486d-8fdc-0b5d02c312dc. Passages read: title (p-74ac8d96c29d746356e25aa4), Title II heading (p-c2adae1cee1cda323e11772a), arts. 2/4, 10/1, 11, 13/1, 15, 19; arts. 9, 10, 13, 14/1 and 18 as context.","Source: Justel consolidated Dutch text of the Brussels government decree of 13 November 2008 (Gazette of 2 December 2008), text updated to 10 August 2026. The extractor renders some characters as U+FFFD; quotes avoid them. Arts. 10/1, 13/1 and the stability wording of arts. 11, 15 and 19 date from the decree of 17 March 2022 (in force 30 April 2022). Force on 9 December 2026 not verified.","Property under a protection measure is governed by Title III (arts. 34 and following, with its own architect exemptions, e.g. arts. 34/3, 35/24, 35/27), which was not read for this proposition. 'Stabiliteitswerken' is not defined in the articles read; whether a job involves stability works is a professional assessment.","For Flie: Flie does not decide whether a permit or an architect is required. A project or site may record the company's or the architect's own assessment (architect involved or not, and on which ground) as office data; no rule, block or warning is built on this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-30","evidenceIds":["e17"],"note":"Latest marker in the quoted parts of the Brussels Government Decree of 13 November 2008 (Decree of 17 March 2022). The change of 20 August 2026 touches only articles this record does not quote. How the change affects pending permit applications is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff

- inputSha256: `1eb980191cf1a1f1ea3e469a1cc3b471b4179c327c46b33073dec393966bbc5f`
- dependencyDigests: `{"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9": "7d3131486ea0dba7c85ee0c6985622028239ca454ae965139e313d60fddf2597", "lk-886536e8-1d87-4ceb-ba59-5147768b4eb7": "33322fec53637ab37d4dee50bdde41f468e47f9a20dbd3968f18aa51812c0faa", "lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d": "b15a1c85df89fec4fee6234ab59f8c19c8ecec9dddee8554b910b54f779fa734"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-3774fafcbc0b9839e628f5ac (context), brussels-pesticides-ordinance-2013-06-20/p-2e55146f8688f0cda92cdeec (cited), brussels-pesticides-ordinance-2013-06-20/p-424575264146dd2b902e9266 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff","kind":"prohibition","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 22, b): whoever does not respect the training conditions prescribed in arts. 13 to 16 of the ordinance and its implementing decrees is punished with the penalty of art. 31, § 1 of the Brussels environmental enforcement code, without prejudice to the federal powers to control phytolicences","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;"},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid"},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"Whoever does not respect the training conditions prescribed in arts. 13 to 16 and the implementing decrees.","evidenceIds":["e1"]},"action":{"text":"Is punished with the penalty of art. 31, § 1 of the Brussels Code of inspection, prevention, establishment and punishment of environmental offences and environmental liability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without prejudice to the federal powers to control phytolicences.","evidenceIds":["e1"]}],"timing":[{"text":"According to Justel's note on art. 22, the reference to art. 31, § 1 of that code comes from art. 132 of the ordinance of 8 May 2014 and is in force since 1 January 2015; the note also refers to art. 159 of that ordinance, which was not read.","evidenceIds":["e3"]},{"text":"Arts. 13 to 16, whose training conditions are punished, entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e4","e5"]}],"limitations":["Art. 31, § 1 of the code is not archived and was not read; the penalty's level and any amendment of it are UNKNOWN.","Arts. 132 and 159 of the Brussels ordinance of 8 May 2014 (ORD 2014-05-08/54) are not archived and were not read. The date 1 January 2015 rests on the publisher's note only; any commencement or transitional condition in art. 159 is UNKNOWN.","Art. 24, § 1, 3° of the same ordinance added an offence in the same words to art. 33 of the ordinance of 25 March 1999 on environmental offences (new 23°; read in passage p-6a6d9eca9c5cf9649730bca8). Whether that provision still exists, and how it relates to art. 22, is UNKNOWN.","The text punishes breach of 'de voorwaarden ... inzake de opleiding' (training conditions) prescribed in arts. 13 to 16. Whether this also covers lacking the knowledge of art. 13, § 1, first paragraph itself (lk-c17e11fe-48b9-4d5b-b170-4d412109012e), or breach of the examination and proof rules of arts. 13, § 1, second and third paragraphs, and 14, § 1 (lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609), is not stated and stays UNKNOWN. The training rules are in lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d and lk-886536e8-1d87-4ceb-ba59-5147768b4eb7.","Art. 22, a) and c) (use, handling and storage rules) are outside this record.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7).","LR5 improvement 2026-12-23, second pass (findings of claude-20261223-r217a): attributed the date to Justel and named the unread art. 159, mentioned the parallel offence of art. 24, § 1, 3°, and linked art. 15. This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: the offence of art. 22, b)."},{"type":"DEPENDS_ON","target":"lk-886536e8-1d87-4ceb-ba59-5147768b4eb7","evidenceIds":["e1"],"note":"Art. 13, § 1, fourth paragraph and art. 16 are among the training conditions punished."},{"type":"DEPENDS_ON","target":"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9","evidenceIds":["e1"],"note":"Art. 14, § 2 is among the training conditions punished."},{"type":"DEPENDS_ON","target":"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d","evidenceIds":["e1"],"note":"Training conditions of art. 15."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e5","e4"],"note":"Arts. 13 to 16 of the Brussels ordinance of 20 June 2013 entered into force together with the Brussels phytolicence training decree of 2017, on 19 May 2017. The penalty wording of art. 22 is older (1 January 2015). Justel also refers there to art. 159 of the ordinance of 8 May 2014, which was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609

- inputSha256: `76315f83ac90b04e00cf2d483d2578cbae092c175009df882791799c65d7377e`
- dependencyDigests: `{"lk-c17e11fe-48b9-4d5b-b170-4d412109012e": "f885cf1c2c185ad60092dffc3d6f02f250ff78d4f030fe6e781a5f29d3164f3b"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-34a0f060d14d5696b9b7cb32 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-3b29656c30d8fcd8d5f76907 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-8500c178114b0084da7cbfeb (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, arts. 13, § 1, second and third paragraphs, and 14, § 1 (in force 19 May 2017): except for the P2s licence (specific professional use), thorough knowledge is shown by passing the basic examination in the six years before the phytolicence application; holders of the diplomas of art. 31 of the royal decree of 19 March 2013 that are less than six years old are also deemed to have it; there is a separate basic examination for each of the P3, P2, NP and P1 licences","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik)."},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie."},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :"},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e9","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"(1)<KB 2019-02-27/20, art. 11, 002; Inwerkingtreding : 15-04-2019>"}],"actor":{"text":"A person subject to the knowledge requirement of art. 13, § 1, first paragraph who applies for a P3, P2, NP or P1 phytolicence.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Shows the thorough knowledge of the annex II subjects by passing the basic examination of art. 14 for the licence type concerned, or is deemed to have it as holder of a diploma referred to in art. 31 of the royal decree of 19 March 2013.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Examination: passed in the six years before the phytolicence application is filed.","evidenceIds":["e1"]},{"text":"Diploma: dates from less than six years ago.","evidenceIds":["e2"]},{"text":"Passing the basic examination for the type concerned gives access to the P3 (distribution/advice), P2 (professional use), NP (distribution/advice of products for non-professional use) or P1 (assistant professional use) licence; one examination is organised per type.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The P2s licence (specific professional use) is excepted from proof by the basic examination, not from the knowledge requirement; the federal decree provides an examination before a jury for that licence.","evidenceIds":["e1","e5","e6"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Six years: maximum age of the passed examination at the application, and age the diploma must be below.","evidenceIds":["e1","e2"]}],"limitations":["P2s route: the ordinance names none. The federal royal decree of 19 March 2013, art. 32 (wording in force 15 April 2019), requires for that licence an examination before a jury and an existing P2 or P3 licence, among other conditions; stated in lk-b3abddd1-7d2e-4d94-9039-8a706817e531.","The ordinance does not state the date from which the age of the diploma is counted; UNKNOWN. Federal art. 31 also accepts an older examination or diploma with proof of art. 38 training activities; the Brussels text read here has no such rule, and how the two relate is not resolved here.","Passing gives access to the licence, not the licence itself: grant is federal (lk-b3abddd1-7d2e-4d94-9039-8a706817e531). Organisation of the examination and the 70 % pass mark: lk-12a93317-035f-45da-97e2-b21706992adc.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: how the knowledge is shown (arts. 13, § 1, second and third paragraphs, and 14, § 1)."},{"type":"DEPENDS_ON","target":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","evidenceIds":["e5"],"note":"The proof rule shows the knowledge required by art. 13, § 1, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-15","evidenceIds":["e7","e8","e9"],"note":"Latest start among the parts used: the present wording of art. 32 of the royal decree of 19 March 2013 on the examination jury, in force 15 April 2019. Arts. 13 to 16 of the Brussels ordinance of 20 June 2013 entered into force together with the Brussels phytolicence training decree of 2017, on 19 May 2017. An earlier wording of art. 32 may have applied between the two dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1613e42d-8905-475c-8a15-abc902afe187

- inputSha256: `e723d2b6fee17b15be4b4ceca444df0ffcc895a3f2a1decfc8e487741882a55a`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (context), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (cited), brussels-pesticides-ordinance-2013-06-20/p-00b2259bb0e695f92572d6c4 (context), brussels-pesticides-ordinance-2013-06-20/p-fda1fd6b42cd36682f3d954f (context), brussels-pesticides-ordinance-2013-06-20/p-a6209e93d625d5422b09899d (cited), brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-6872354fed11a95f092e08ef (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1613e42d-8905-475c-8a15-abc902afe187","kind":"obligation","title":"Brussels pesticides ordinance art. 10: public access restriction and advance notice","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e16","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Die informatieve aanplakking wordt ten minste vierentwintig uur"},{"id":"e17","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek."},{"id":"e44","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten"},{"id":"e45","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 ge"},{"id":"e60","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018"},{"id":"e61","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is."},{"id":"e62","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico"},{"id":"e63","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing."},{"id":"e64","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek"},{"id":"e65","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e66","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"}],"actor":{"text":"Not named: art. 10 is worded impersonally (access 'is verboden', areas 'worden afgeschermd'). Attributing the duties to the owner and/or manager of the treated area (the actor of art. 9, § 4 and art. 11) or to the person applying the products is an inference.","evidenceIds":["e44","e45"]},"action":{"text":"For a use permitted under art. 6, § 2 (transitional, ended 31 December 2018) or art. 9, § 1, the part of the places of arts. 6 to 8 that the general public visits is closed to everyone but those applying the products for the treatment and until the re-entry period ends; the areas to be treated there are marked off, and a notice is posted at the entrance or nearby at least twenty-four hours before, giving the date, the product and the planned duration of the access ban; notices and markings stay in place until the access ban ends (art. 10).","evidenceIds":["e44","e45","e16","e17","e61"]},"conditions":[{"text":"The art. 6, § 2 trigger is historical: the transitional use in public spaces was allowed until 31 December 2018 at the latest, so only uses under art. 9, § 1 still trigger art. 10 under the ordinance itself.","evidenceIds":["e60"]},{"text":"Extended by the Brussels government decree of 6 June 2024, art. 4 (lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7): for every use in a publicly accessible space of plant protection products other than low-risk ones, permitted under decree art. 2, § 2 or art. 3, §§ 1 and 3, the conditions of art. 10 apply. A publicly accessible space (decree art. 1, 9°) is any space accessible to persons, wholly or partly, including private-law parts insofar as they are made accessible to the public on a recurring basis. Decree art. 4 enters into force on the first day of the thirteenth month after publication in the Belgian Gazette (published 17 July 2024; by our count 1 August 2025, the text gives no calendar date).","evidenceIds":["e62","e63","e64","e65","e66"]}],"limitations":["Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-11: actor marked as an inference (art. 10 names no addressee); added that notices and markings remain until the access ban ends; marked the art. 6, § 2 trigger as expired on 31 December 2018; added the extension of art. 10 to any permitted non-low-risk use in a publicly accessible space by art. 4 of the decree of 6 June 2024 (from its application date, computed not verified), recorded in lk-cb2e1073-29db-4f17-a645-f226e914ad10.","LR5 improvement 2026-12-16: the DEPENDS_ON relationship pointed at lk-cb2e1073-29db-4f17-a645-f226e914ad10, which has been split; its art. 4 successor lk-d40e2153-569b-4cf6-a904-4353a7bbb9d7 already stores DEPENDS_ON to this record (art. 4 of the decree of 6 June 2024 applies the conditions of art. 10 of the ordinance), so the reverse edge was removed rather than retargeted, which would have created a dependency cycle; conditions[1] now names lk-d40e2153 as a cross-reference (the art. 2, § 2 and art. 3, §§ 1 and 3 uses that art. 4 refers to are in lk-dd42f0e2-9cb3-4a54-b8a2-8d07f64cf59d). The 2026-12-11 line above refers to the pre-split record. Art. 10 of the ordinance and arts. 1, 4 and 8 of the decree were re-read in the archived texts; no other change."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e44","e45","e16","e17"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e65","e66"],"note":"Latest start among the parts used: the Brussels decree of 6 June 2024. Art. 8 of the Brussels decree of 6 June 2024 brings its arts. 2 to 4 into force on the first day of the thirteenth month after publication; publication was on 17 July 2024, which gives 1 August 2025 by our count. Art. 10 of the ordinance itself applies since 21 June 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e

- inputSha256: `23c979b61fa33a632ca49d06fff2d7deb15ced6ca98aad75bebead10a39f4e9a`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "d0ee7a344301711098144875e6fed99b89b5b33c44d11ce665093a1727c36605"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-a6209e93d625d5422b09899d (context), brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (cited), brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (context), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-54c6428dcc29edf62d96a294 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-f8472ad5ad8e3b9464339b53 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-446ff841f1256994ff843794 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-3b9b9a2d18feb320c241ce6e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a5c55e3ec9739a6bf12c034b (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-9f0486a9efbb3b6f222c0044 (context), brussels-pesticides-ordinance-2013-06-20/p-00b2259bb0e695f92572d6c4 (cited), brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-143011d593a70e980a6778ec (context), brussels-pesticides-ordinance-2013-06-20/p-4299080add5173e6187c5818 (cited), brussels-pesticides-ordinance-2013-06-20/p-3ced0e3f30a1d7375d8e15a5 (cited), brussels-pesticides-ordinance-2013-06-20/p-f183c373c77664fab40c9c12 (context), brussels-pesticides-ordinance-2013-06-20/p-5d48c59415cf473c959c9d70 (context), brussels-pesticides-ordinance-2013-06-20/p-d029bb7f3bc369966b4fff5e (cited), brussels-pesticides-ordinance-2013-06-20/p-fc1c12800cab1386207daa4e (cited), brussels-pesticides-ordinance-2013-06-20/p-59a4b2971862d61d2408f1fb (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-15d13d934b36a9bb3671938e (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-180df51dda5bcc5f252becfe (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-628544ef645a1ebcce64f842 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e","kind":"prohibition","title":"Brussels pesticides ordinance art. 7 § 1: vulnerable-group and annex IV protection distances","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e8","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-38f9e4b2d42d8eac05223ce0","quote":"Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen."},{"id":"e11","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"},{"id":"e12","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e23","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-38f9e4b2d42d8eac05223ce0","quote":"Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen."},{"id":"e24","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-38f9e4b2d42d8eac05223ce0","quote":"Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen."},{"id":"e33","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"In afwijking op de artikelen 6, "},{"id":"e34","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"met naleving van de beginselen van ge"},{"id":"e35","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De gebruikte pesticiden mogen geen symbool T of C dragen"},{"id":"e36","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"},{"id":"e14","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"vergewist de eigenaar en/of beheerder van het te behandelen gebied zich ervan dat de persoon die de pesticiden toepast :"},{"id":"e38","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"slechts pesticiden gebruikt wanneer de beschikbare niet-chemische methoden ondoeltreffend blijken;"},{"id":"e15","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013"},{"id":"e39","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"de voorkeur geeft aan niet-chemische alternatieve methoden;"},{"id":"e40","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"geschikt materiaal gebruikt dat verwaaiing beperkt, dat goed afgesteld is en in goede staat is;"},{"id":"e41","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"zich richt naar de aanbevelingen vermeld op het etiket en de verpakking van de gebruikte producten;"},{"id":"e42","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"bepaalde bufferzones respecteert;"},{"id":"e43","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"alle andere geschikte maatregelen treft om te vermijden dat schade wordt toegebracht aan het leefmilieu."},{"id":"e60","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"worden aangevuld met onderstaande voorwaarden"},{"id":"e61","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel"},{"id":"e62","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert"},{"id":"e63","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"},{"id":"e64","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"},{"id":"e65","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9"},{"id":"e70","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, "},{"id":"e71","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"is de toegang tot het deel van de in de artikelen 6 tot en met 8"},{"id":"e72","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-e02b8e1a163ac751fedb2a9c","quote":"Die informatieve aanplakking wordt ten minste vierentwintig uur"},{"id":"e73","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-00b2259bb0e695f92572d6c4","quote":"moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt"},{"id":"e74","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-4299080add5173e6187c5818","quote":"met uitzondering van de artikelen 7 en 13 tot en met 16"},{"id":"e75","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-3ced0e3f30a1d7375d8e15a5","quote":"Artikel 7 treedt in werking op de datum die door de Regering wordt vastgelegd en ten laatste op 1 maart 2014."},{"id":"e76","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-d029bb7f3bc369966b4fff5e","quote":"speelplaatsen en ruimten waar leerlingen gewoonlijk samenkomen binnen scholen of internaten;"},{"id":"e77","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-d029bb7f3bc369966b4fff5e","quote":"ruimten waar kinderen gewoonlijk samenkomen binnen kinderdagverblijven of kinderopvangstructuren."},{"id":"e78","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-d029bb7f3bc369966b4fff5e","quote":"speelterreinen voor kinderen;"},{"id":"e79","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-d029bb7f3bc369966b4fff5e","quote":"terreinen ingericht voor de consumptie van drank en voedsel, met inbegrip van de voor het publiek toegankelijke infrastructuren op deze terreinen."},{"id":"e80","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-d029bb7f3bc369966b4fff5e","quote":"ziekenhuiscentra en ziekenhuizen;"},{"id":"e81","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-fc1c12800cab1386207daa4e","quote":"gezondheidscentra;"},{"id":"e82","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-fc1c12800cab1386207daa4e","quote":"revalidatiecentra;"},{"id":"e83","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-fc1c12800cab1386207daa4e","quote":"instellingen voor de opvang of huisvesting van bejaarden;"},{"id":"e84","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-fc1c12800cab1386207daa4e","quote":"instellingen voor de opvang van volwassenen met een handicap of een ernstige ziekte."},{"id":"e85","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-d029bb7f3bc369966b4fff5e","quote":"Deel C."},{"id":"e86","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e87","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"}],"actor":{"text":"User of plant protection products on or near covered places in Brussels.","evidenceIds":["e8","e23","e24"]},"action":{"text":"Does not apply pesticides at Annex IV A/B sites or within the strict distance limits stated in Article 7, § 1, subject to the parcel boundary and applicable Article 9 derogation.","evidenceIds":["e8","e23","e24"]},"conditions":[{"text":"Article 7, § 1 prohibits application on Annex IV part A sites and at distances strictly less than 50 metres from them; on part B sites and at distances strictly less than 10 metres from them; and at distances strictly less than 50 metres from reception or accommodation buildings for vulnerable groups in part C establishments. None of these prohibitions extends beyond the respective parcel boundary.","evidenceIds":["e8","e23","e24"]},{"text":"Annex IV places: part A, playgrounds and areas where pupils usually gather in schools or boarding schools, and areas where children usually gather in day nurseries or childcare structures; part B, children's playgrounds and grounds laid out for consuming food and drink, including the infrastructure on them open to the public; part C (establishments whose reception or accommodation buildings for vulnerable groups trigger the 50 m distance), hospital centres and hospitals, private care institutions, health centres, rehabilitation centres, institutions for the reception or accommodation of the elderly and institutions for the reception of adults with a disability or a serious illness.","evidenceIds":["e76","e77","e78","e79","e85","e80","e81","e82","e83","e84"]}],"exceptions":[{"text":"By derogation from art. 6, § 1, art. 7, § 1 and art. 8, § 1, a) to c) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting the principles of integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms). The products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the buffer zones of art. 8, § 2. The derogation is available only subject to the cumulative conditions of art. 9, § 4: the owner and/or manager of the area to be treated makes sure that the person applying the pesticides uses them only when the available non-chemical methods prove ineffective, holds at least a P2 phytolicence ('Professioneel gebruik') under the royal decree of 19 March 2013, follows the integrated pest management principles of annex I and prefers non-chemical alternatives, uses suitable, well-adjusted drift-limiting equipment in good condition, follows the label and packaging recommendations, respects the buffer zones of art. 8, § 2 and takes all other appropriate measures to avoid harm to the environment. Since 27 July 2024 the decree of 6 June 2024, art. 5, adds that the owner and/or manager makes sure the user reports the exceptional use to Leefmilieu Brussel beforehand by e-mail (date, enterprise number of the applying company, art. 9, § 1 reason and product name) at least 2 working days before the planned date (owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016 and lk-4d4a3ce7-a6df-4837-8799-10fb30a52b11). Under decree art. 2, § 2 (in force from the first day of the thirteenth month after publication on 17 July 2024), products other than low-risk ones may be used in the Region only under the conditions of art. 9, §§ 1 and 4 (see lk-cb2e1073-29db-4f17-a645-f226e914ad10). Every use under art. 9, § 1 also triggers art. 10 (no public access to the treated part of places visited by the public during treatment and the re-entry period; demarcation and a notice posted at least 24 hours before use) and art. 11 (the manager of the treated area keeps a register of the pesticides used for at least three years).","evidenceIds":["e33","e11","e34","e12","e35","e36","e13","e14","e38","e15","e39","e40","e41","e42","e43","e60","e61","e62","e63","e64","e65","e70","e71","e72","e73"]}],"timing":[{"text":"Art. 7 did not enter into force on publication with the rest of the ordinance (art. 26); it entered into force on the date set by the Government and at the latest on 1 March 2014. The exact Government date was not verified.","evidenceIds":["e74","e75"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: exact thresholds checked against archived Dutch Article 7, § 1 and French published-text reproduction (NUMAC 2013031469). At exactly 50 m or 10 m the distance-only trigger is not met; A/B site, other bans and Article 7, § 2 drift-prevention duties remain separate. Verify existing coverage of § 2 before creating any proposition. Acceptance probes: just below and exactly at each threshold, on A/B site, beyond parcel. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Implementing decrees other than the decree of 6 June 2024 not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-15: added the annex IV parts A to C places (archived annex 4) as a condition and the art. 26 entry into force of art. 7 (at the latest 1 March 2014) as timing; the stale 'Annex IV not fully reviewed' note is replaced.","LR5 improvement 2026-12-15: the art. 9 derogation now states its cumulative art. 9, § 4 conditions, the decree of 6 June 2024 (arts. 2 and 5) and the art. 10 and 11 duties attached to every derogated use, verified against the archived texts; DEPENDS_ON lk-85eaf370 added."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e8","e23","e24","e33","e11","e34","e12","e35","e36","e13"],"note":"Independently applicable research claim retaining original version-bound evidence."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e33","e14","e60"],"note":"The art. 9, § 1 derogation stated in the exceptions is subject to the art. 9, § 4 conditions and the decree of 6 June 2024, art. 5 notice, owned by lk-85eaf370."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e86","e87"],"note":"Latest start among the parts used: the derogation condition in art. 2 § 2 of the Brussels decree of 6 June 2024. Art. 8 of the Brussels decree of 6 June 2024 brings its arts. 2 to 4 into force on the first day of the thirteenth month after publication; publication was on 17 July 2024, which gives 1 August 2025 by our count. Art. 7 of the ordinance itself applies since 1 March 2014 at the latest (art. 26); the protection distances are therefore older than this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5

- inputSha256: `3fe35973491039e79c5b6cd5f3aaddc9b35e3c82af29808a815a834115731416`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (cited), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (context), brussels-pesticides-ordinance-2013-implementing-decrees-list/p-327e80dfb2f98facfbf1cc90 (context), brussels-pesticides-ordinance-2013-implementing-decrees-list/p-a043fc1fd96bc65b77229c23 (cited), brussels-pesticides-ordinance-2013-implementing-decrees-list/p-c2e47eef04fe77f63f1de67e (context), brussels-pesticides-ordinance-2013-06-20/p-4cdd161b90bdf70b8a012acb (context), brussels-pesticides-ordinance-2013-06-20/p-385ff5f152cb361659184870 (cited), brussels-pesticides-ordinance-2013-06-20/p-3500fa6254da5b6a1d55161d (context), brussels-pesticides-ordinance-2013-06-20/p-143011d593a70e980a6778ec (context), brussels-pesticides-ordinance-2013-06-20/p-4299080add5173e6187c5818 (cited), brussels-pesticides-ordinance-2013-06-20/p-3ced0e3f30a1d7375d8e15a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5","kind":"prohibition","title":"Brussels pesticides ordinance art. 8 § 2: mandatory buffer zones without derogation","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e9","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"langs oppervlaktewater op een minimale breedte van zes meter vanaf de top van de oever"},{"id":"e10","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"langs onverbouwbare terreinen met een bedekking die met een regenwaterverzamelleiding zijn verbonden, en dat tot een breedte van"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e31","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"die niet lager mag zijn dan de hoogte gedefinieerd in de erkenningsakte van elk pesticide"},{"id":"e32","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"stroomopwaarts van mulle terreinen die permanent onverbouwd blijven en waarnaar het water afvloeit vanwege een hellingshoek van meer dan of gelijk aan 10 %"},{"id":"e47","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"en die grenzen aan oppervlaktewater of een onverbouwbaar terrein met een bedekking die met een regenwaterverzamelleiding is verbonden, over een breedte van één meter vanaf de breuklijn van de helling."},{"id":"e48","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"Het gebruik van pesticiden is verboden in :"},{"id":"e49","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2a9724fa23b8b82b6541042a","quote":"De Regering kan de lijst van gebieden bedoeld in de paragrafen 1 en 2 aanvullen"},{"id":"e50","sourceId":"brussels-pesticides-ordinance-2013-implementing-decrees-list","passageId":"p-a043fc1fd96bc65b77229c23","quote":"23 november 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het verbod op pesticiden in zones met risico's voor het aquatische milieu en aquatische niet-doelwitorganismen"},{"id":"e51","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-385ff5f152cb361659184870","quote":"Inwerkingtreding : 21 juni 2013"},{"id":"e52","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-4299080add5173e6187c5818","quote":"Art. 26.Deze ordonnantie treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van de artikelen 7 en 13 tot en met 16."}],"actor":{"text":"User of plant protection products near protected surface water or covered drainage surfaces and slopes.","evidenceIds":["e9","e10","e32"]},"action":{"text":"Respects statutory no-pesticide buffer zones, with no art. 9 derogation.","evidenceIds":["e9","e10","e13","e31","e32"]},"conditions":[{"text":"Article 8, § 2 regional buffer zones without Article 9 derogation: (1) at least six metres from the bank crest along surface water and no less than the product-authorisation width; (2) one metre along non-cultivable paved terrain connected to a rainwater collection network; (3) one metre measured from the break in slope, upstream of permanently uncultivated loose soil subject to runoff because of a slope of at least 10%, and contiguous with surface water or non-cultivable paved terrain connected to a rainwater collection network.","evidenceIds":["e9","e31","e10","e32","e13","e47"]},{"text":"Separate prohibitions, not buffers: art. 8, § 1 forbids pesticide use in listed protected groundwater and nature areas (record lk-e71d8c46-fb83-4d27-a029-e9bc6920b6d7), and the Government may add areas to the lists of §§ 1 and 2 (art. 8, § 3); the Brussels Government decree of 23 November 2017 on the prohibition of pesticides in zones at risk for the aquatic environment (NUMAC 2017031729) is listed as such an implementing decree, but its text is not archived. Being outside an art. 8, § 2 buffer zone is therefore not by itself permission to apply pesticides.","evidenceIds":["e48","e49","e50"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: archived Dutch Article 8, § 2 and French published-text reproduction (NUMAC 2013031469) corroborate adjacency, permanent uncultivated loose soil and slope-break measurement. These are regional prohibitions, not a universal safe distance. Federal Royal Decree 19 March 2013 (NUMAC 2013024124), Articles 7–9, separately distinguishes application methods and product authorisations: absent a specified buffer the default is 3 m for non-downward spraying (Article 8, 4°), 1 m for cases 3° and 5°; Article 9/1, inserted by the decree of 3 June 2025 (NUMAC 2025004441), adds specified 75% drift reduction requirements effective 1 January 2026. Verify authentic current federal sources, applicability and existing dependencies before operational use; do not infer regional exceptions from federal ones. Acceptance probes: isolated slope versus contiguous slope, exactly 10%, larger authorisation width, different spray directions. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. Concerns plant protection products, not all biocides.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","LR5 improvement 2026-12-15: following the GPT-6.2 final review of 14 December (COVERAGE), a condition now separates the three art. 8, § 2 buffer zones (unchanged: at least six metres along surface water and not less than the authorisation width; one metre along connected paved terrain; one metre from the break of slope of at least 10%) from the art. 8, § 1 protected-area prohibitions and the Government's power to extend both lists, and states that being outside a buffer is not permission. The decree of 23 November 2017 (NUMAC 2017031729) is only listed in the archived Justel implementing-decree list; its content and any change it made to art. 8 are unknown here. The archived art. 8, § 2, 1° still refers to the product authorisation under the royal decree of 28 February 1994; which authorisation instrument applies today was not verified.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-pesticides-ordinance-2013-06-20 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378","evidenceIds":["e9","e10","e32","e13","e31"],"note":"Independently applicable research claim retaining original version-bound evidence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-06-21","evidenceIds":["e51","e52"],"note":"Art. 26 of the Brussels ordinance of 20 June 2013 brings it into force on publication, 21 June 2013, except for art. 7 and arts. 13 to 16. Art. 8 is not among the exceptions and carries no amendment marker. The later decree the record mentions is only a cross-reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-58723dbc-9bbd-469f-a54c-3a797d0b1307

- inputSha256: `330a0d95b11d84a6e13547f71f5dcdd800732028c7f7874a36c82ca60a79561a`
- dependencyDigests: `{"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016": "d0ee7a344301711098144875e6fed99b89b5b33c44d11ce665093a1727c36605"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fda1fd6b42cd36682f3d954f (context), brussels-pesticides-ordinance-2013-06-20/p-a6209e93d625d5422b09899d (cited), brussels-pesticides-ordinance-2013-06-20/p-38f9e4b2d42d8eac05223ce0 (context), brussels-pesticides-ordinance-2013-06-20/p-bf2dd94b6642619e7a4bf07d (cited), brussels-pesticides-ordinance-2013-06-20/p-0a1f19539edb0305a8de14f4 (cited), brussels-pesticides-ordinance-2013-06-20/p-25e3f72f67a680327647333f (context), brussels-pesticides-ordinance-2013-06-20/p-2a9724fa23b8b82b6541042a (context), brussels-pesticides-ordinance-2013-06-20/p-530588b0b53446604caf5345 (cited), brussels-pesticides-ordinance-2013-06-20/p-e02b8e1a163ac751fedb2a9c (context), brussels-pesticides-ordinance-2013-06-20/p-94f415f804cd415240b43158 (cited), brussels-pesticides-ordinance-2013-06-20/p-9df7df5c1615dade78606365 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-ffefc435d93281376bda9034 (context), brussels-plant-protection-low-risk-decree-2024-06-06/p-a92553b65c94b748fa7e75e3 (cited), brussels-plant-protection-low-risk-decree-2024-06-06/p-7c5cb27cd05c03ebf250cdbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58723dbc-9bbd-469f-a54c-3a797d0b1307","kind":"prohibition","title":"Brussels pesticides ordinance art. 6, § 1, first paragraph: no one may use pesticides that are plant protection products (art. 2 with art. 3, 4°, a); biocides are outside the ordinance) in public spaces as defined in art. 3, 14°; fully from 1 January 2019 after the art. 6, § 2 transition, subject only to the restricted art. 9, § 1 derogation","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"Het is verboden om pesticiden te gebruiken in openbare ruimten."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de parken en plantsoenen;"},{"id":"e6","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;"},{"id":"e7","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt"},{"id":"e11","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"mogen bepaalde pesticiden gebruikt worden omwille van de volksgezondheid of de openbare veiligheid, het natuurbehoud of de bescherming van het plantaardige erfgoed"},{"id":"e12","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"in laatste instantie, voor de beperkte en lokale behandeling met een sproeislang of een rugsproeier op de volgende soorten :"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"Er wordt geen enkele afwijking toegestaan in de bufferzones bedoeld in artikel 8"},{"id":"e19","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-a6209e93d625d5422b09899d","quote":"Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019"},{"id":"e33","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"In afwijking op de artikelen 6, "},{"id":"e34","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"met naleving van de beginselen van ge"},{"id":"e35","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"De gebruikte pesticiden mogen geen symbool T of C dragen"},{"id":"e36","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-530588b0b53446604caf5345","quote":"of geen pictogram(men) SGH05, SGH06 of SGH08 dragen"},{"id":"e60","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;"},{"id":"e61","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;"},{"id":"e62","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;"},{"id":"e63","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"a) de gewasbeschermingsmiddelen gedefinieerd in 5"},{"id":"e64","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"b) de biociden gedefinieerd in 6"},{"id":"e65","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;"},{"id":"e66","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e67","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"}],"actor":{"text":"Anyone who uses pesticides that are plant protection products (art. 2 with art. 3, 4°, a) and 5°) in a public space, including professional users such as operators, employers, self-employed persons and their subcontractors in any sector (art. 3, 9°). Biocides (art. 3, 4°, b)) are outside the ordinance under art. 2, so their use is not covered by this prohibition; whether other instruments restrict biocide use in public spaces is unknown here. A construction contractor working in a public space is bound by this prohibition whether or not it is a manager of public spaces.","evidenceIds":["e1","e66","e63","e64","e65"]},"action":{"text":"Does not use pesticides in public spaces.","evidenceIds":["e1"]},"conditions":[{"text":"Public spaces (art. 3, 14°) are: a) parks and public gardens; b) the property referred to in art. 1 of the Forest Code of 19 December 1854, regardless of area; c) verges, banks and other public-domain land forming part of or belonging to the road, motorways, railways, tram tracks and bus lanes included; d) banks of watercourses, ponds, marshes or any other waters belonging to the public domain; e) land, public domain or not, of which an authority is owner, usufructuary, lessee, holder of a building right (opstalhouder) or tenant and which is used for public purposes or belongs to a building used for public purposes.","evidenceIds":["e5","e60","e6","e61","e7"]},{"text":"Excluded from point e): tree nurseries and horticultural installations intended exclusively for public services, public-domain institutions whose purpose is agricultural or horticultural production, research and teaching, and the places and buildings listed in annex IV of the ordinance (annex IV places are governed by art. 7 instead; annex IV itself was not reviewed).","evidenceIds":["e62"]}],"exceptions":[{"text":"Art. 9, § 1 derogation (owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016): by derogation from art. 6, § 1 (and art. 7, § 1 and art. 8, § 1, a) to c)) only, certain pesticides may be used for public health or safety, nature conservation or plant heritage, respecting integrated pest management, as a last resort, for limited and local treatment with a spray lance or knapsack sprayer of the listed species (certain thistles and docks, invasive species, harmful organisms); the products may not bear the T or C symbol or the SGH05, SGH06 or SGH08 pictograms. No derogation is allowed in the art. 8, § 2 buffer zones. The derogation applies only if all cumulative art. 9, § 4 conditions and the prior notice under the decree of 6 June 2024 (art. 5) are met, as stated and evidenced in lk-85eaf370-389b-474a-8ec2-2b7c8c49e016; this record does not establish them.","evidenceIds":["e33","e11","e34","e12","e35","e36","e13"]}],"timing":[{"text":"The transitional use in public spaces was allowed until 31 December 2018 at the latest; the ban applies fully from 1 January 2019.","evidenceIds":["e3","e19"]}],"limitations":["GPT-6.2 draft correction 2026-12-11: Article 3, 14° checked against archived Dutch text and French published-text reproduction (NUMAC 2013031469). Verify the referenced Forest Code and current Annex IV; exclusions from this definition do not imply permission to apply pesticides. Acceptance probes: public-domain bank, forest property of any area, exclusively public-service nursery, Annex IV site. Independent final-digest review required.","Brussels ordinance of 20 June 2013; archived consolidation updated to 18 June 2014, later amendments not exhaustively excluded. Annex IV and implementing decrees not fully reviewed. In that consolidation art. 3, 4° defines pesticides as plant protection products (a) and biocides (b), but art. 2 (unamended in the archive) applies the ordinance only to pesticides that are plant protection products within the meaning of art. 3, 4°, a); later amendments of art. 2 or of the definition were not verified.","Source and context limitations of the historical parent remain applicable; re-read original, surrounding provisions, annexes and authentic current legislation. No executable rule.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: created as an atomic successor of lk-7628c901-a4fc-45d2-9b44-5be09e802fd4, split because the GPT-6.2 final review of 14 December (ATOMICITY, SPLIT disposition) found that record bundled the general prohibition on any user, the affirmative duty of public-space managers and the art. 9 derogation; the derogation is not duplicated but bound to lk-85eaf370-389b-474a-8ec2-2b7c8c49e016 by DEPENDS_ON.","LR5 improvement 2026-12-15: scope corrected after the blind final reviews of package lp-2d0b03e0b93c4a404d0eaeac (SCOPE, MAJOR): the title and actor said the ban covers plant protection products and biocides, but art. 2 of the archived ordinance limits it to plant protection products (art. 3, 4°, a)); art. 2 is now quoted (e66) and biocides are stated to be outside this prohibition."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7628c901-a4fc-45d2-9b44-5be09e802fd4","evidenceIds":["e1"],"note":"Atomic successor: the general prohibition on any user in art. 6, § 1, first paragraph, which the original bundled with the manager's duty and the derogation."},{"type":"DEPENDS_ON","target":"lk-85eaf370-389b-474a-8ec2-2b7c8c49e016","evidenceIds":["e33","e13"],"note":"The art. 9, § 1 derogation named in the exceptions is subject to the cumulative art. 9, § 4 conditions and the decree of 6 June 2024, art. 5 notice, owned by lk-85eaf370-389b-474a-8ec2-2b7c8c49e016."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-27","evidenceIds":["e67"],"note":"Latest start among the parts used: the prior notice of art. 5 of the Brussels decree of 6 June 2024, on which the exception relies, in force 27 July 2024. The ban itself is older: the ordinance is in force since 21 June 2013 and the record gives 1 January 2019 for full application."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### accidents-at-work-act-1971 p-c87e294c8664ceff8cd2f5ce (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 49.<W 1992-12-30/40, art. 57, 020; Inwerkingtreding : 19-01-1993> (De werkgever is verplicht een arbeidsongevallenverzekering aan te gaan bij een verzekeringsonderneming, die :
1° toegelaten is tot de arbeidsongevallenverzekering of de arbeidsongevallenverzekering mag beoefenen in België door middel van een bijkantoor of in vrije dienstverrichting [1 overeenkomstig de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen]1;
2° voldoet aan alle regels en voorwaarden gesteld door deze wet.) <W 2001-08-10/54, art. 9, 040; Inwerkingtreding : 17-09-2001>
De duur van de verzekeringsovereenkomst mag niet langer zijn dan één jaar; deze duur moet, indien nodig, worden verlengd met de periode die de datum van het ingaan van de overeenkomst scheidt van 1 januari van het jaar dat erop volgt.
Behalve wanneer één der partijen zich er tegen verzet door een aangetekende brief die tenminste drie maanden vóór de vervaldag van de overeenkomst ter post is afgegeven, wordt deze stilzwijgend verlengd voor opeenvolgende periodes van een jaar. (Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten waarvan de duur korter is dan één jaar.) <W 1998-02-22/43, art. 7, 027; Inwerkingtreding : 13-03-1998>
(Met wederzijds akkoord van de werkgever en de verzekeringsonderneming kan de duur van één jaar bedoeld in het tweede en derde lid, vastgesteld worden op drie jaar.) <W 2006-12-27/32, art. 176, 053; Inwerkingtreding : 01-01-2009>
De Koning bepaalt de voorwaarden, de wijze en de termijnen waarop aan de verzekeringsovereenkomst een einde wordt gemaakt.
In de gevallen waarin de (verzekeringsonderneming) zich het recht voorbehoudt de overeenkomst na het zich voordoen van een schadegeval op te zeggen, beschikt de verzekeringnemer over hetzelfde recht. Deze bepaling is niet van toepassing op de verzekeringsovereenkomsten met een duur van drie jaar gesloten met (ondernemingen waarvan het jaargemiddelde van het personeelsbestand meer dan honderd bedraagt of die een loonvolume laten verzekeren van meer dan honderd maal het maximum basisjaarloon bedoeld bij artikel 39.) <W 1998-02-22/43, art. 8, 027; Inwerkingtreding : 13-03-1998> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
De (verzekeringsonderneming) dekt alle bij de artikelen 7 en 8 vastgestelde risico's voor alle werknemers in dienst van een werkgever en voor alle werkzaamheden waarvoor zij door die werkgever zijn tewerkgesteld. <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
(De werkgever behoudt echter de mogelijkheid om het personeel van verschillende exploitatiezetels en om al het huispersoneel in zijn dienst te verzekeren bij afzonderlijke (verzekeringsondernemingen).) <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001> <W 2001-07-19/38, art. 10, 037; Inwerkingtreding : 01-01-2003>
(De werkgever die tevens arbeidsongevallen verzekert, dient de verplichte ongevallenverzekering voor zijn werknemers af te sluiten bij een (verzekeringsonderneming) met wie hij juridisch of commercieel geen enkele binding heeft.) <W 1998-02-22/43, art. 9, 026; Inwerkingtreding : 01-01-1998> <W 2001-08-10/54, art. 35, 040; Inwerkingtreding : 17-09-2001>
----------
(1)<W 2016-03-13/07, art. 682, 084; Inwerkingtreding : 23-03-2016; zie ook art. 756>
```

### accidents-at-work-act-1971 p-7e3a03a2cce2cae62d70cb4a (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 49bis.[1 § 1. Wanneer, met uitsluiting van het risico voor de ongevallen op de weg naar of van het werk en de ongevallen overkomen aan de personen bedoeld in artikel 17 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gedurende de observatieperiode de frequentie en de ernst van de ongevallen de grens overschrijden, wordt het verzekerd risico als een onevenredig verzwaard risico beschouwd, hierna "verzwaard risico" genoemd.
§ 2. Fedris stelt het verzwaarde risico vast en brengt dit ter kennis van de betrokken preventiedienst.
De betrokken preventiedienst is de preventiedienst van de betrokken verzekeringsonderneming, tenzij, na akkoord van het beheerscomité voor de arbeidsongevallen, een preventie-instituut hiermee belast werd voor de werkgevers die op grond van hun hoofdactiviteit behoren tot het ressort van eenzelfde paritair comité, zoals bedoeld in de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De preventiedienst of Fedris als een preventie-instituut werd aangesteld brengt dit ter kennis van de werkgever.
Wanneer een preventie-instituut werd aangesteld, int Fedris ambtshalve en onverwijld ten laste van deze werkgever een forfaitaire preventie-contributie. Indien er geen preventie-instituut werd aangesteld, int de verzekeringsonderneming onverwijld en zonder tussenpersoon deze contributie.
Indien Fedris belast wordt met de inning van de forfaitaire contributie betaalt het met dit bedrag de acties ter preventie van arbeidsongevallen bij de betrokken werkgevers bepaald in § 3, tweede lid.
§ 3. De werkgever die de forfaitaire preventiecontributie niet gestort heeft voor 1 februari van het jaar dat volgt op de vaststelling, is een opslag, die niet meer dan 10 % van het verschuldigd bedrag mag bedragen, en een verwijlintrest, gelijk aan de wettelijke rentevoet, verschuldigd.
De preventiedienst wendt de forfaitaire preventiecontributie aan voor de voorkoming van arbeidsongevallen bij de betrokken werkgever.
§ 4. De preventiedienst brengt bij Fedris verslag uit over de voorgestelde preventiemaatregelen alsook over de naleving door de betrokken werkgever van de genoemde maatregelen en over zijn medewerking. Een verslag hierover wordt voorgelegd aan het beheerscomité voor de arbeidsongevallen na advies van het Technisch comité voor de preventie. Fedris stelt de informatie ter beschikking van de Algemene Directie Toezicht op het Welzijn op het Werk van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, op voordracht van de ministers die de arbeidsongevallen en de verzekeringsovereenkomsten onder hun bevoegdheid hebben:
1° de in de eerste paragraaf bedoelde frequentie, ernst, grens, die niet minder mag bedragen dan tweemaal de gemiddelde ernst en frequentie, en duur van de observatieperiode;
2° de berekening, de periode van aanrekening en de wijze van toepassing van de forfaitaire preventiecontributie, die niet minder mag bedragen dan 3.000 euro en niet meer dan 15.000 euro. Deze bedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de door de Koning bepaalde wijze;
3° voor welke ondernemingen, rekening houdend met een minimum aantal arbeidsongevallen die overkomen zijn tijdens de observatieperiode, de forfaitaire preventiecontributie kan geïnd worden;
4° de nadere regels voor de vaststelling en de kennisgeving aan de preventiedienst door Fedris, alsook voor de wijze van rapportering aan Fedris;
5° de nadere regels voor de kennisgeving van het verzwaard risico aan de werkgever;
6° de nadere regels van kennisgeving van de voorgestelde preventiemaatregelen aan de werkgever, de interne of de externe preventieadviseurs en, naargelang van het geval, het comité voor preventie en bescherming op het werk, de syndicale afvaardiging of de werknemers zoals bedoeld in hoofdstuk VIII van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
7° het bedrag en de toepassingsvoorwaarden van de in paragraaf 3 bedoelde opslag;
8° de nadere regels voor de toepassing van dit artikel in geval van tewerkstelling van uitzendkrachten;
9° de voorwaarden en modaliteiten volgens dewelke een bezwaar kan ingediend worden bij het beheerscomité voor de arbeidsongevallen alsook de voorwaarden volgens dewelke dit bezwaar de inning van de forfaitaire preventiecontributie schorst;
10° de voorwaarden waaronder een preventie-instituut kan aangesteld worden voor de werkgevers behorend tot het ressort van eenzelfde paritair comité.]1
```

### accidents-at-work-act-1971 p-8130f520262c9c5c9d25bf14 (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
----------
(1)<W 2023-11-13/08, art. 2, 103; Inwerkingtreding : 08-12-2023>
```

### aggravated-risk-royal-decree-2008-12-23 p-ac96cfce11ad9dedc2d639d7 (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Tekst
```

### aggravated-risk-royal-decree-2008-12-23 p-5cc193505e32fac60374e7db (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Artikel 1.Voor de toepassing van dit besluit wordt verstaan onder :
1° de wet : de arbeidsongevallenwet van 10 april 1971;
2° de verzekeringsonderneming : de verzekeringsonderneming bedoeld in artikel 49 van de wet en [3 Fedris]3 wanneer het de taken bedoeld in artikel 58, § 1, 1° en 3°, van de wet uitvoert;
3° [2 Fedris : het Federaal agentschap voor beroepsrisico's;]2
[4 3°bis. het beheerscomité: het beheerscomité voor de arbeidsongevallen van Fedris;
3°ter. het preventie-instituut: het preventie-instituut bedoeld in art. 49bis, tweede lid van de wet;]4
4° het verzwaard risico : het onevenredig verzwaard risico bedoeld in artikel 49bis, eerste lid, van de wet;
5° de observatieperiode : een periode van drie kalenderjaren voorafgaand aan het jaar waarin [3 Fedris]3 de vaststellingen doet;
6° de contributie : de forfaitaire preventiecontributie bedoeld in artikel 49bis van de wet;
7° [5 het arbeidsongeval : het arbeidsongeval zoals bedoeld in artikel 7 van de wet, met uitsluiting van het ongeval op de weg naar en van het werk zoals bedoeld in artikel 8 van de wet, dat een tijdelijke ongeschiktheid van minstens 4 dagen veroorzaakt, de dag van het ongeval niet meegerekend, of het overlijden van een persoon die voor de onderneming arbeid verricht krachtens een arbeidsovereenkomst of via een uitzendbureau of een opleiding voor betaalde arbeid zoals bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971.]5
----------
(1)<KB 2010-11-23/03, art. 1, 002; Inwerkingtreding : 26-11-2010>
(2)<KB 2017-11-23/22, art. 201, 006; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 202, 006; Inwerkingtreding : 01-01-2017>
(4)<KB 2019-09-19/05, art. 1, 007; Inwerkingtreding : 12-10-2019>
(5)<KB 2024-02-21/05, art. 1, 010; Inwerkingtreding : 16-03-2024>
```

### aggravated-risk-royal-decree-2008-12-23 p-04840b2de67302517da556f9 (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 2.[1 Een verzekerd risico wordt als een verzwaard risico beschouwd indien :
- in de onderneming de risico-index op jaarbasis in het laatste kalenderjaar en in een ander kalenderjaar van de observatieperiode [3 minstens tweemaal de risico-index van de activiteitensector waartoe de onderneming behoort]3 bedraagt en minstens vijfmaal de risico-index van de privésector
- en er in de loop van deze beide kalenderjaren minstens 2 arbeidsongevallen gebeurden en minstens 6 in de loop van de observatieperiode.
De risico-index is gelijk aan de som van de frequentie en de ernst, gedeeld door het arbeidsvolume dat wordt uitgedrukt in voltijdse equivalenten.
De frequentie is het totale aantal arbeidsongevallen dat werd geregistreerd in de loop van de observatieperiode, vermenigvuldigd met 4.
De ernst is het aantal ten gevolge van arbeidsongevallen werkelijk verloren kalenderdagen, beperkt tot 120 dagen per arbeidsongeval. Voor een dodelijk ongeval worden 120 dagen in rekening gebracht.]1
Het arbeidsvolume uitgedrukt in voltijdse equivalenten wordt berekend op grond van alle arbeidsprestaties aangegeven aan de instelling belast met de inning van de socialezekerheidsbijdragen, met uitsluiting van de zuiver fictieve prestaties [4 door de betrokken onderneming zelf of door het uitzendbureau voor de werknemers die zij ter beschikking heeft gesteld van de inlenende onderneming]4.
De activiteitensector wordt bepaald door de NACE-code van de werkgever, beperkt tot vier cijfers. Telt een aldus bepaalde sector minder dan 10 ondernemingen of minder dan 1000 voltijdse equivalenten, dan wordt de activiteitensector bepaald door de tot drie cijfers beperkte NACE-code van de werkgever.
De eerste observatieperiode loopt over de kalenderjaren 2006, 2007 en 2008.
Indien voor het betrokken jaar het aantal ondernemingen waarvan het verzekerd risico als een verzwaard risico beschouwd wordt, meer dan 100 bedraagt, wordt de toepassing van dit besluit voor het jaar 2009 beperkt tot de 100 ondernemingen waarvan de risico-index de grootste afwijking vertoont in het laatste jaar van de observatieperiode ten opzichte van deze van de activiteitensector waartoe zij behoren. In 2010 en vanaf 2011 zal dit aantal op respectievelijk 150 en 200 gebracht worden. [3 Vanaf 2021 wordt het cijfer van 200 verhoogd met het aantal ondernemingen dat in het jaar voorafgaand aan het betreffende jaar is geselecteerd, maar dat om welke reden dan ook uiteindelijk van de lijst van ondernemingen met een verhoogd risico is geschrapt.]3 De Minister die bevoegd is voor de Arbeidsongevallen heeft de mogelijkheid om dit aantal, na advies van het [2 beheerscomité voor de arbeidsongevallen]2, bij een ministerieel besluit genomen vóór 31 mei van het jaar, te wijzigen. Bij ontstentenis blijft het aantal van het vorige jaar van kracht.
----------
(1)<KB 2015-11-25/01, art. 1, 005; Inwerkingtreding : 27-11-2015>
(2)<KB 2017-11-23/22, art. 205, 006; Inwerkingtreding : 01-01-2017>
(3)<KB 2021-10-10/01, art. 1, 008; Inwerkingtreding : 28-10-2021>
(4)<KB 2024-02-21/05, art. 2, 010; Inwerkingtreding : 16-03-2024>
```

### aggravated-risk-royal-decree-2008-12-23 p-59ce7e1e2dbb82c4bdd25920 (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 5.De contributie is verschuldigd voor het jaar waarin de verzekeringsonderneming [1 of [2 Fedris]2]1 overeenkomstig artikel 4 het bestaan van een verzwaard risico notificeert aan de werkgever.
De contributie wordt zonder tussenpersoon betaald aan de betrokken verzekeringsonderneming [1 of [2 aan Fedris]2]1. Indien echter op 1 januari van het erop volgend jaar een verzekeringscontract aanvangt bij een andere verzekeringsonderneming, dient de betaling vanaf die datum te geschieden aan deze laatste verzekeringsonderneming.
[2 Fedris kan, in afwijking van het tweede lid, de invordering van de onbetaalde contributie, opslag en verwijlintresten toevertrouwen aan de Administratie van de Federale Overheidsdienst Financiën belast met de inning en invordering van fiscale en niet-fiscale schulden overeenkomstig artikel 3 en volgende van de domaniale wet van 22 december 1949.
De door de bovengenoemde Administratie ingevorderde bedragen worden aan Fedris overgemaakt onder aftrek van de eventuele kosten.]2
De contributie wordt forfaitair vastgesteld op basis van de grootte van de onderneming. Zij bedraagt 3.000 euro voor de ondernemingen met minder dan 50 voltijdse equivalenten en wordt verhoogd met 2.000 euro per bijkomende schijf van 50 voltijdse equivalenten, maar wordt beperkt tot 15.000 euro. Het aantal voltijdse equivalenten vastgesteld overeenkomstig artikel 2, vijfde lid, is dat van het laatste jaar van de observatieperiode.
De bedragen bedoeld in het vorig lid en in artikel 49bis, zesde lid, van de wet worden op 1 januari van ieder jaar en voor het eerst op 1 januari 2010 gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen overeenkomstig de bepalingen van het koninklijk besluit van 20 juli 2000 betreffende de uniformering van de spilindexen in de sociale materies ter gelegenheid van de invoering van de euro. De voormelde bedragen zijn gekoppeld aan de vereffeningscoëfficiënt van kracht op 1 januari 2009.
----------
(1)<KB 2019-09-19/05, art. 5, 007; Inwerkingtreding : 12-10-2019>
(2)<KB 2023-11-26/03, art. 2, 009; Inwerkingtreding : 16-12-2023>
```

### aggravated-risk-royal-decree-2008-12-23 p-f55ca840ab0cb059c5067370 (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 6. De opslag bedoeld in artikel 49bis, derde lid, van de wet wordt vastgesteld op 10 % van het verschuldigd bedrag.
```

### aggravated-risk-royal-decree-2008-12-23 p-135cae1c22c2db7cb82d0f4c (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 6/1. [1 De voorzitter van het paritair comité dat een preventie-instituut wenst in de plaats te stellen van een verzekeringsonderneming, richt daartoe een gemotiveerde aanvraag aan het beheerscomité met vermelding van de naam en het adres van het preventie-instituut en de categorieën van werkgevers waarvoor het preventie-instituut zal optreden.
De beslissing van het beheerscomité wordt meegedeeld aan de voorzitter van het paritair comité. Als de beslissing positief is, vermeldt de mededeling tevens de datum vanaf wanneer het preventie-instituut kan optreden en geeft Fedris hiervan kennis aan alle verzekeringsondernemingen.]1
----------
(1)<Ingevoegd bij KB 2019-09-19/05, art. 6, 007; Inwerkingtreding : 12-10-2019>
```

### accidents-at-work-act-1971 p-a7b22da85c8c694a815bd608 (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 49ter.<Ingevoegd bij W 2006-07-13/68, art. 55; Inwerkingtreding : 01-01-2009> In afwijking van artikel 49, tweede lid, wordt, wanneer het verzekerd risico als een verzwaard risico beschouwd wordt, de duur die de verzekeringsovereenkomst nog te lopen heeft op 1 januari die volgt op de kennisgeving aan de in artikel 49bis, tweede lid, bedoelde werkgever, van rechtswege gebracht op drie jaar. De stilzwijgende verlenging gebeurt op basis van de initiële duur van de overeenkomst. Indien op 1 januari de werkgever verzekerd is bij een andere verzekeringsonderneming dan die waaraan [1 Fedris]1 kennis gegeven heeft van het verzwaard risico, neemt deze onderneming volgens de door de Koning bepaalde nadere regels de rechten en plichten in verband met het verzwaard risico over.
In afwijking van de [3 [4 artikelen 85, § 1 en 86, § 1]4 van de wet van 4 april 2014 betreffende de verzekeringen]3 kan, vanaf de in artikel 49bis, tweede lid, bedoelde kennisgeving door [1 Fedris]1 en tot het einde van de periode van verlenging van rechtswege, deze overeenkomst niet het voorwerp zijn van een verzet tegen de stilzwijgende verlenging, noch opgezegd worden wegens het zich voordoen van een schadegeval.
Ten minste drie maanden voor het einde van het derde jaar van de verlenging van rechtswege kan de verzekeringsonderneming, overeenkomstig de bij de [3 de artikelen 84 en 85 van de wet van 4 april 2014 betreffende de verzekeringen]3 bepaalde nadere regels, de overeenkomst opzeggen of een herziening van de premievoet voorstellen, zelfs als er tijdens deze periode een nieuwe kennisgeving van een verzwaard risico is geweest.
De verzekeringsonderneming stelt de werkgever in kennis van alle gevolgen die de toepassing van het artikel heeft op zijn contractuele verplichtingen.
[2 Dit artikel is niet van toepassing wanneer een preventie-instituut belast werd met de opvolging van een verzwaard risico voor de werkgevers behorend tot het ressort van een zelfde paritair comité.]2
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
(2)<W 2019-04-07/06, art. 17, 094; Inwerkingtreding : 27-01-2019>
(3)<W 2018-12-21/49, art. 33, 095; Inwerkingtreding : 27-01-2019>
(4)<W 2024-03-21/22, art. 10, 104; Inwerkingtreding : 12-04-2024>
```

### aggravated-risk-royal-decree-2008-12-23 p-023c0d8484e8404dd0739f07 (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 4/1.[1 [5 De ondernemingen zoals bedoeld in artikel 2, laatste lid, hebben de mogelijkheid om met een aangetekende brief een gemotiveerd bezwaar aan te tekenen bij het beheerscomité voor de arbeidsongevallen vóór de vervaldag van de betaling van de forfaitaire contributie.
Een bezwaar kan worden ingediend indien :
1° de toestand van verzwaard risico uit activiteiten voortkomt die verschillen van de activiteiten die door de andere ondernemingen uit de activiteitensector waartoe ze behoren uitgeoefend worden;
2° het risico dat aan de oorsprong lag van deze toestand verdwenen is uit de onderneming op het moment van de notificatie;
3° de onderneming voldoende maatregelen heeft genomen om arbeidsongevallen te voorkomen. Dit bezwaar is ontvankelijk als de onderneming het bewijs levert :
a) van aantoonbare maatregelen inzake ongevallenpreventie de afgelopen 3 jaar;
b) dat de afgelopen drie jaar risicoanalyses en specifieke ongevalsanalyses werden gemaakt in de onderneming en op basis daarvan preventiemaatregelen werden genomen;
c) dat over de maatregelen in a) en b) overlegd werd met het comité voor de preventie en bescherming op het werk of, bij gebrek daaraan, de vakbondsafvaardiging indien aanwezig in de onderneming;
d) dat, indien bij de specifieke ongevalsanalyses onder punt b) vermeld, tekorten in de opleiding werden vastgesteld, opleidingen in dit verband werden georganiseerd, met vermelding van de nominatieve lijst van de deelnemers en de lesgevers en de gedane investeringen;
e) dat eventuele andere investeringen in preventie werden gedaan.
4° de situatie van een verzwaard risico het gevolg is van een of meer ongevallen waarop het preventiebeleid van de onderneming geen enkele invloed kan hebben aangezien de oorzaak ervan totaal buiten de onderneming ligt en deze laatste over geen enkel middel beschikt om het ongeval te voorkomen. Dit bezwaar is ontvankelijk als de onderneming na herberekening van haar risico-index, met uitsluiting van de ongevallen waarvoor het bezwaar is ingediend, niet meer voldoet aan de criteria voor selectie als verzwaarde risico.]5
[4 Fedris geeft de betrokken verzekeringsonderneming of het preventie-instituut onmiddellijk kennis van de datum waarop het bezwaar ingediend werd en stuurt hen een kopie van het gemotiveerd bezwaar.]4
Het bezwaar schorst de inning van de forfaitaire contributie vanaf de indiening van het beroep tot de datum van de notificatie van de beslissing van het [3 beheerscomité voor de arbeidsongevallen]3.
[2 Fedris]2 deelt op dezelfde datum en per aangetekende brief, binnen drie maanden na de datum van de indiening van het bezwaar de beslissing van het [3 beheerscomité voor de arbeidsongevallen]3 mee aan de werkgever en aan de betrokken verzekeringsonderneming [4 of het preventie-instituut]4.]1
----------
(1)<Ingevoegd bij KB 2011-11-30/02, art. 1, 003; Inwerkingtreding : 17-12-2011>
(2)<KB 2017-11-23/22, art. 202, 006; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 205, 006; Inwerkingtreding : 01-01-2017>
(4)<KB 2019-09-19/05, art. 4, 007; Inwerkingtreding : 12-10-2019>
(5)<KB 2021-10-10/01, art. 2, 008; Inwerkingtreding : 28-10-2021>
```

### aggravated-risk-royal-decree-2008-12-23 p-0d46555399fe0aae74212d14 (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 3.[1 Fedris]1 stelt jaarlijks vast of het verzekerd risico een verzwaard risico is op grond van de gegevens bedoeld in artikel 2, eerste lid, van het koninklijk besluit van 16 december 1987 houdende organisatie en werking van een centrale gegevensbank bij [2 Fedris]2 en in bovengenoemd artikel 2, vijfde en zesde lid.
[1 Fedris]1 stelt de betrokken verzekeringsonderneming [3 en het preventie-instituut]3 vóór 30 november van het jaar schriftelijk in kennis van de verzwaarde risico's met vermelding van de identiteit en de grootte van de onderneming zoals bedoeld in artikel 5, derde lid, de reden waarom het een verzwaard risico betreft en de gegevens waarop de berekening gebaseerd is. [1 Fedris]1 bezorgt de werkgever en de diensten belast met het toezicht op het welzijn op het werk een afschrift van deze kennisgeving. De verzekeringsonderneming [3 en het preventie-instituut melden]3 de ontvangst van de kennisgeving per kerende post aan [2 Fedris]2.
De betrokken verzekeringsonderneming is deze die op het ogenblik van de kennisgeving door [1 Fedris]1 de werkgever [4 voor wie het verzwaard risico geldt]4 op 1 januari van het daaropvolgend jaar verzekert op grond van het repertorium bedoeld in artikel 2, tweede lid, b, van het bovengenoemde koninklijk besluit van 16 december 1987.
Indien de betrokken verzekeringsonderneming op 1 januari van het daaropvolgend jaar de werkgever [4 voor wie het verzwaard risico geldt]4 niet meer verzekert, stelt zij [1 Fedris]1 daarvan onverwijld in kennis, die dan schriftelijk de nieuwe verzekeringsonderneming verwittigt.
----------
(1)<KB 2017-11-23/22, art. 202, 006; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 204, 006; Inwerkingtreding : 01-01-2017>
(3)<KB 2019-09-19/05, art. 2, 007; Inwerkingtreding : 12-10-2019>
(4)<KB 2024-02-21/05, art. 3, 010; Inwerkingtreding : 16-03-2024>
```

### aggravated-risk-royal-decree-2008-12-23 p-5bc0c6cca60b8d279063092a (cited by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 3/1.[1 Het verzekerde risico, dat het jaar na een [2 eerste]2 notificatie opnieuw behoort tot het aantal ondernemingen bedoeld in artikel 2, laatste lid, wordt niet als verzwaard risico behandeld op voorwaarde dat de onderneming haar contributie voor het vorige jaar heeft betaald en het actieplan bedoeld in artikel 7 heeft opgesteld.]1
[2 Mocht het verzekerde risico het tweede jaar na de eerste notificatie opnieuw behoren tot het aantal ondernemingen bedoeld in artikel 2, laatste lid, wordt het opnieuw niet als verzwaard risico behandeld.]2
----------
(1)<Ingevoegd bij KB 2010-11-23/03, art. 3, 002; Inwerkingtreding : 26-11-2010>
(2)<KB 2012-12-04/02, art. 1, 004; Inwerkingtreding : 21-12-2012>
```

### aggravated-risk-royal-decree-2008-12-23 p-84a68b08db3e2bd92d097e8d (context by lk-cce2c42b-3ecf-489a-8e89-2ad42e177d28)

```text
Art. 4.[1 § 1. Binnen dertig dagen na de ontvangst van de kennisgeving van Fedris bedoeld in artikel 3 notificeert de betrokken verzekeringsonderneming met een aangetekende brief het bestaan van een verzwaard risico aan de werkgever.
De brief van de verzekeringsonderneming vermeldt de elementen opgenomen in de kennisgeving van Fedris, de berekening van de contributie, de termijn voor betaling en de gevolgen op de contractuele verplichtingen zoals die uit de toepassing van artikel 49ter van de wet voortvloeien.
§ 2. Als een preventie-instituut werd aangesteld, notificeert Fedris binnen de dertig dagen na de kennisgeving aan het preventie-instituut bedoeld in artikel 3 met een aangetekende brief het bestaan van een verzwaard risico aan de werkgever.
De brief van Fedris vermeldt de berekening van de contributie, de termijn voor betaling, de informatie met betrekking tot de betaling en het feit dat er na betaling een samenwerking zal worden opgezet met het aangewezen preventie-instituut om een preventieplan op te stellen voor een periode van 3 jaar.]1
----------
(1)<KB 2023-11-26/03, art. 1, 009; Inwerkingtreding : 16-12-2023>
```

### architect-profession-act-1939-02-20 p-5b40e1967740c43e7ac9787f (context by lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6, lk-157f0adf-9c09-4fd3-a2fd-f4b4415ebf81, lk-19314cbc-c248-4d54-a970-487f6bd9cbfa, lk-5fe552ea-b232-4b39-9d89-19cff799effc, lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
4° de aanvrager die voldoet aan de eisen van artikel 2, § 3, van de wet van 12 februari 2008 tot instelling van een nieuw algemeen kader voor de erkenning van EG-beroepskwalificaties, waar met een opleidingstitel wordt gelijkgesteld elke in een derde land afgegeven opleidingstitel, wanneer de houder ervan in het beroep van architect een beroepservaring van drie jaar heeft op het grondgebied van de lidstaat die de betrokken opleidingstitel heeft erkend en indien die lidstaat deze beroepservaring bevestigt;) <W 2008-11-21/50, art. 2, 5°, 009; Inwerkingtreding : 21-02-2009>
(§ 6. De architecten, begunstigden van de erkenning van beroepskwalificaties, hebben het recht gebruik te maken van academische titels die hun verleend zijn in de lidstaat van oorsprong, en eventueel van de afkorting daarvan, in de taal van de lidstaat van herkomst. Deze titel wordt gevolgd door de naam en de plaats van de instelling of van de examencommissie die de titel heeft verleend. Wanneer een academische titel van de lidstaat van oorsprong kan worden verward met een titel waarvoor een aanvullende opleiding is vereist die de begunstigde niet heeft gevolgd, kan de Orde van Architecten voorschrijven dat de begunstigde een academische titel van de lidstaat van oorsprong voert in een passende vorm.) <W 2008-11-21/50, art. 2, 6°, 009; Inwerkingtreding : 21-02-2009>
[1 § 7. De bepalingen betreffende het waarschuwingsmechanisme en elektronische procedures bedoeld in de artikelen 27/1 en 27/2 van de wet van 12 februari 2008 tot instelling van een algemeen kader voor de erkenning van EU-beroepskwalificaties zijn van toepassing.]1
----------
(1)<W 2017-07-21/32, art. 2, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2021-08-29/23, art. 3, 013; Inwerkingtreding : 07-10-2021>
```

### architect-profession-act-1939-02-20 p-7778f8fe16f386697a37e368 (cited by lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6, lk-157f0adf-9c09-4fd3-a2fd-f4b4415ebf81, lk-19314cbc-c248-4d54-a970-487f6bd9cbfa, lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Art. 2.<Hersteld bij W 2006-02-15/45, art. 3, 006; Inwerkingtreding : 01-07-2007> § 1. Mogen het beroep van architect uitoefenen :
1° de personen die ertoe worden gemachtigd de titel van architect overeenkomstig artikel 1 te voeren;
2° de ingenieurs die gediplomeerd werden overeenkomstig de wetten op het toekennen der academische graden;
3° de ingenieurs, die hun diploma bekomen hebben aan een Belgische universiteit, zoals zij bepaald werd bij de genoemde wetten, of in een daarmede gelijkgestelde instelling;
4° de officieren der genie of der artillerie die uit de applicatieschool komen.
§ 2. [4 Een rechtspersoon die over rechtspersoonlijkheid beschikt, mag het beroep van architect uitoefenen indien hij aan de volgende voorwaarden beantwoordt:
1° meer dan vijftig procent van het geheel van de leden van het bestuursorgaan die optreden in naam en voor rekening van de rechtspersoon, zijn natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en ingeschreven zijn op één van de tabellen van de Orde van architecten en van wie de vaste vertegenwoordiger in de zin van artikel 2:55 van het Wetboek van vennootschappen en verenigingen zelf ook gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs; geen enkel lid van het bestuursorgaan is aannemer van openbare of private werken of architect-ambtenaar;
2° overeenkomstig het Wetboek van vennootschappen en verenigingen vermeldt zijn voorwerp het verlenen van diensten die behoren tot de uitoefening van het beroep van architect en, in voorkomend geval, de andere activiteiten die mogen uitgeoefend worden en die niet onverenigbaar mogen zijn met de uitoefening van het beroep van architect;
3° meer dan vijftig procent van de aandelen en van de stemrechten zijn in het bezit van natuurlijke personen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten of op een lijst van stagiairs en/of van rechtspersonen die gemachtigd zijn het beroep van architect uit te oefenen en die ingeschreven zijn op één van de tabellen van de Orde van architecten; de aandelen mogen in het bezit zijn van natuurlijke of rechtspersonen met uitsluiting van de aannemers van openbare of private werken en van de architecten-ambtenaren, die gemeld zijn bij de raad van de Orde van architecten;
4° de rechtspersoon bezit geen deelnemingen in andere vennootschappen en/of rechtspersonen waarvan het voorwerp en/of de activiteiten onverenigbaar zijn met het beroep van architect;
5° de rechtspersoon is ingeschreven op één van de tabellen van de Orde van architecten.
Wanneer wegens het overlijden van een natuurlijke persoon bedoeld in het eerste lid, 1° of 3°, de rechtspersoon niet meer beantwoordt aan de voorwaarden om het beroep van architect uit te oefenen maar ten minste een van de natuurlijke personen bedoeld in het eerste lid, 1° of 3°, gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs of een zelfstandige architect is die gemachtigd is het beroep van architect uit te oefenen en ingeschreven is op één van de tabellen van de Orde van architecten of op een lijst van stagiairs, de handelingen uitoefent die tot het beroep behoren, beschikt die rechtspersoon over een termijn van zes maanden om zich in regel te stellen met die voorwaarden. Gedurende die termijn mag de rechtspersoon het beroep van architect verder uitoefenen.
Onverminderd het tweede lid, trekt de raad van de Orde van architecten de toelating om het beroep van architect uit te oefenen in indien de rechtspersoon niet langer voldoet aan de voorwaarden om het beroep van architect uit te oefenen. De intrekking van de toelating om het beroep van architect uit te oefenen, heeft de weglating van de tabel van de Orde van architecten tot gevolg.]4
§ 3. [4 Onder de leden van het bestuursorgaan van de rechtspersoon mogen enkel de personen bedoeld in paragraaf 2, eerste lid, 1°, voor de toepassing van deze wet, in het kader van hun mandaat bestuurshandelingen verrichten die rechtstreeks verband houden met de uitoefening van het beroep van architect of de rechtspersoon vertegenwoordigen in rechtshandelingen die het beroep van architect betreffen.
Onverminderd de verplichtingen van de rechtspersoon om de deontologische regels na te leven, zijn die personen ook onderworpen aan de deontologische regels in het kader van de verrichting van die handelingen.]4
§ 4. [3 Niemand mag het beroep van architect uitoefenen zonder verzekerd te zijn, overeenkomstig de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid in de bouwsector, alsook de wet van betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid in de bouwsector.]3
(§ 5. De begunstigden van de erkenning van beroepskwalificaties moeten beschikken over de talenkennis die voor de uitoefening van het beroep van architect in België vereist is.) <W 2008-11-21/50, art. 3, 009; Inwerkingtreding : 21-02-2009>
[1 De controles bedoeld om de talenkennis bedoeld in het eerste lid na te gaan kunnen worden opgelegd indien er een ernstige en concrete twijfel over bestaat of de beroepsbeoefenaar over voldoende talenkennis beschikt voor de beroepswerkzaamheden die hij wil uitoefenen.
Deze controles mogen slechts worden uitgevoerd na de erkenning van de beroepskwalificatie.
De Orde van architecten verzekert zich ervan dat de controle evenredig is met de uit te oefenen activiteit.]1
```

### architect-profession-act-1939-02-20 p-ab9dc17ed161902501003b33 (cited by lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6, lk-157f0adf-9c09-4fd3-a2fd-f4b4415ebf81, lk-19314cbc-c248-4d54-a970-487f6bd9cbfa, lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
----------
(1)<W 2017-07-21/32, art. 3, 011; Inwerkingtreding : 11-08-2017>
(2)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
(3)<W 2019-05-09/16, art. 20, 012; Inwerkingtreding : 01-07-2019>
(4)<W 2024-05-03/40, art. 2, 014; Inwerkingtreding : 22-06-2024>
```

### architect-profession-act-1939-02-20 p-7dc524ad72e237ef25b30b1c (context by lk-07e75b96-4a82-47d0-b9cf-ca092b3a74e6, lk-157f0adf-9c09-4fd3-a2fd-f4b4415ebf81, lk-19314cbc-c248-4d54-a970-487f6bd9cbfa, lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Art. 3. (opgeheven) <W 18-02-1977, art. 13>
```

### architect-profession-act-1939-02-20 p-87223fdbb060612463d5769a (context by lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Art. 5. <W12-06-69, Enig artikel> De ambtenaars en beambten van de Staat, de provincies, de gemeenten en de openbare instellingen mogen, buiten hun functies niet als architect optreden.
Van die bepaling wordt afgeweken ten behoeve van de architecten die een der voornoemde hoedanigheden slechts verkrijgen op grond van een onderwijstaak voor een vak dat verband houdt met de architectuur of de bouwtechniek.
(Van die bepaling wordt eveneens afgeweken ten voordele van de architecten-ambtenaren die de plannen van hun persoonlijke woning willen opstellen en ondertekenen en toezicht willen uitoefenen op de desbetreffende bouwwerken.) <W02-04-76, Enig artikel>
```

### architect-profession-act-1939-02-20 p-654988714ded6618ceecc162 (cited by lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Art. 6. Het uitoefenen van het beroep van architect is onvereenigbaar met dat van aannemer van openbare of private werken.
```

### architect-profession-act-1939-02-20 p-2e28ad0b963933d984e016e5 (context by lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Art. 6/1. [1 § 1. Elke architect die de activiteiten van vastgoedmakelaar bedoeld in artikel 2, 5° en 7°, van de wet van 11 februari 2013 houdende organisatie van het beroep van vastgoedmakelaar uitoefent, maakt een onderscheid tussen zijn eigen gelden en derdengelden.
De gelden die architecten in de uitoefening van het beroep van vastgoedmakelaar ontvangen ten behoeve van cliënten of derden, worden gestort op een of meer rekeningen geopend op hun naam of op naam van hun vennootschap, met vermelding van hun of haar hoedanigheid. Die rekening of rekeningen worden geopend overeenkomstig de regels vastgesteld door het Beroepsinstituut van vastgoedmakelaars voor de architecten die ook ingeschreven zijn bij het Beroepsinstituut van vastgoedmakelaars, met toepassing van artikel 34 van het door de nationale raad van de Orde van architecten vastgestelde Reglement van beroepsplichten zoals goedgekeurd door het koninklijk besluit van 16 november 2022, of door de Orde van architecten voor de architecten die enkel ingeschreven zijn bij de Orde van architecten overeenkomstig hetzelfde artikel 34.
De architect die het beroep van vastgoedmakelaar uitoefent, verhandelt de gelden van cliënten of derden via de in het tweede lid bedoelde rekening. Hij verzoekt cliënten en derden steeds om deze gelden uitsluitend op deze rekening te storten.
Het beheer van de in het tweede lid bedoelde rekening berust uitsluitend bij de architect die het beroep van vastgoedmakelaar uitoefent, onverminderd de aanvullende regels inzake verhandeling van gelden van cliënten of derden vastgesteld, naargelang het geval, overeenkomstig de bevoegdheidsverdeling bepaald in het tweede lid, door het Beroepsinstituut van vastgoedmakelaars of door de Orde van architecten.
§ 2. De in paragraaf 1 bedoelde rekeningen omvatten de derdenrekeningen en de rubriekrekeningen.
De derdenrekening is een globale rekening waarop gelden worden ontvangen of beheerd die naar cliënten of derden doorgestort moeten worden.
De rubriekrekening is een geïndividualiseerde rekening geopend met betrekking tot een bepaald dossier of voor een bepaalde cliënt.
§ 3. De derdenrekening en de rubriekrekening zijn rekeningen geopend bij een door de Nationale Bank van België op grond van de wet van 25 april 2014 op het statuut van en het toezicht op kredietinstellingen vergunde instelling of bij de Deposito- en Consignatiekas en die minstens voldoen aan de volgende voorwaarden:
1° de derdenrekening en de rubriekrekening mogen nooit een debetsaldo vertonen;
2° op een derdenrekening of een rubriekrekening mag geen krediet, in welke vorm ook, worden toegestaan; die rekeningen kunnen nooit tot zekerheid dienen;
3° elke schuldvergelijking, fusie of bepaling van eenheid van rekening tussen de derdenrekening, de rubriek-rekening en andere bankrekeningen is uitgesloten; nettingovereenkomsten kunnen op deze rekeningen geen toepassing vinden.
Naargelang het geval, overeenkomstig de bevoegdheidsverdeling bepaald in paragraaf 1, tweede lid, kan het Beroepsinstituut van vastgoedmakelaars of de Orde van architecten aanvullende regels inzake de verhandeling van gelden van cliënten of derden vaststellen.
§ 4. Behoudens uitzonderlijke omstandigheden of, wat de architect die het beroep van vastgoedmakelaar-rentmeester uitoefent betreft, andersluidende overeenkomst, stort de architect die het beroep van vastgoedmakelaar uitoefent de op zijn derdenrekening ontvangen gelden zo vlug als mogelijk door aan de rechthebbende.
Ingeval de architect die het beroep van vastgoedmakelaar uitoefent om gegronde redenen de gelden niet binnen vier maanden na ontvangst aan de rechthebbende kan overmaken, stort hij ze op een rubriekrekening.
Onverminderd de toepassing van dwingende rechtsregels, is het tweede lid niet van toepassing indien het totaal van de bedragen ontvangen voor rekening van eenzelfde persoon of bij gelegenheid van eenzelfde verrichting of per dossier 2.500 euro niet te boven gaat. De Koning kan dit bedrag om de twee jaar aanpassen, rekening houdend met de economische toestand. Die aanpassing geldt vanaf 1 januari van het jaar volgend op de bekendmaking van het aanpassingsbesluit.
§ 5. De Koning kan de nadere regels vaststellen met betrekking tot het beheer, de toegang, de controle en het toezicht op de in paragraaf 2 bedoelde rekeningen.
Naargelang het geval, overeenkomstig de bevoegdheidsverdeling bepaald in paragraaf 1, tweede lid, wordt door het Beroepsinstituut van vastgoedmakelaars of de Orde van architecten een toezichtregeling ingevoerd en georganiseerd, waarin minstens wordt bepaald door wie, waarop, wanneer en hoe toezicht wordt gehouden op de naleving van de paragrafen 1 tot 4, voor wat de rubriekrekeningen en de derdenrekeningen betreft, met uitzondering van de rekeningen die beheerd worden in het kader van een gerechtelijk mandaat. Die toezichtregeling bepaalt in het bijzonder de sancties en maatregelen die in geval van overtreding genomen kunnen worden. Ze doet geen afbreuk aan andere wettelijke bepalingen die voorzien in een toezicht op de gelden ontvangen op de in paragraaf 2 bedoelde rekeningen.
§ 6. Alle sommen, ongeacht het bedrag ervan, die door de gerechtigde niet zijn teruggevorderd, noch aan hem zijn overgemaakt twee jaar na de afsluiting van het dossier naar aanleiding waarvan zij door de architect die het beroep van vastgoedmakelaar uitoefent werden ontvangen, worden door de architect die het beroep van vastgoedmakelaar uitoefent in de Deposito- en Consignatiekas gestort. De termijn wordt geschorst zolang deze sommen het voorwerp uitmaken van een rechtsgeding.
De in het eerste lid bedoelde deposito's worden ingeschreven op naam van de gerechtigde(n) die door de architect die het beroep van vastgoedmakelaar uitoefent, worden aangewezen. Ze worden door de Deposito- en Consignatiekas ter beschikking van de gerechtigde(n) gehouden tot het verstrijken van de termijn bedoeld in artikel 22 van de wet van 11 juli 2018 op de Deposito- en Consignatiekas.]1
----------
```

### architect-profession-act-1939-02-20 p-7b04968ea3a439e26f2f9302 (context by lk-5fe552ea-b232-4b39-9d89-19cff799effc)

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
Dossiernummer : 1939022030
Naar boven
Naar boven
```

### architect-profession-act-1939-02-20 p-248c97b0030d6ae283d48ba1 (cited by lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Titel
1939022050
20 FEBRUARI 1939. - Wet op de bescherming van den titel en van het beroep van architect. (NOTA : Raadpleging van vroegere versies vanaf 28-07-1990 en tekstbijwerking tot 12-06-2024)
Publicatie: 25 maart 1939
Nummer: 1939022050
bladzijde: 1942
Dossiernummer: 1939-02-20/30
Inwerkingtreding : 4 april 1939
13 gearchiveerde versies
20 uitvoeringbesluiten
```

### architect-profession-act-1939-02-20 p-2ad471bdb7b670d44a8c8b7b (context by lk-5fe552ea-b232-4b39-9d89-19cff799effc)

```text
Inhoudstafel
```

### architect-profession-act-1939-02-20 p-dd7bad8285a725caf2c541d6 (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Tekst
```

### architect-profession-act-1939-02-20 p-7bd549fb4afb15abe674fff2 (cited by lk-6cd2a290-5da2-4450-bd34-a2c904979403; excerpt; retrieve the complete passage with source.passages)

```text
Artikel 1.(§ 1. Niemand mag den titel voeren van architect, (...), indien hij niet in het bezit is van een diploma, waaruit blijkt dat hij met goed gevolg de examenproeven heeft afgelegd, welke vereischt zijn voor het bekomen van dit diploma.) <KB 1990-07-06/31, art. 1, 002; Inwerkingtreding : 07-08-1990, vernietigd bij het arrest nr 47.482 van 17 mei 1994 van de Raad van State, B.St. 29-07-1994, blz. 19.599> <W 2006-02-15/45, art. 2, 1°, 006; Inwerkingtreding : 01-07-2007>
§ 2. [1 Onverminderd de §§ 1 en 4 en de artikelen 7 en 12 van deze wet, mogen de onderdanen van de lidstaten van de Europese Unie alsook de andere staten waarop richtlijn 2005/36/EG van het Europees Parlement en de Raad van 7 september 2005 betreffende de erkenning van beroepskwalificaties, laatst gewijzigd bij richtlijn 2013/55/EU van het Europees Parlement en de Raad van 20 november 2013, van toepassing is, hierna "de lidstaten" genoemd, in België de titel van architect voeren als zij in het bezit zijn van een diploma, een certificaat of een andere titel zoals bedoeld in bijlage 1b bij deze wet, zoals bijgewerkt in de gedelegeerde handelingen van de Europese Commissie gepubliceerd in het Publicatieblad van de Europese Unie. Het nemen van een gedelegeerde handeling wordt vermeld op de website business.belgium.be en de website van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie.]1
§ 2/1. [1 De Belgische bevoegde autoriteit]1 erkent de in bijlage 2, a, bedoelde opleidingstitels van architect die door de andere lidstaten zijn afgegeven ter afsluiting van een opleiding waarmee uiterlijk gedurende het in de genoemde bijlage opgenomen referentieacademiejaar is begonnen, ook al voldoen deze titels niet aan de in bijlage 1 a, bedoelde minimumeisen. De Belgische Staat kent aan deze titels hetzelfde rechtsgevolg toe met betrekking tot de toegang tot en de uitoefening van de beroepswerkzaamheden van architect op zijn grondgebied als aan de door hemzelf afgegeven opleidingstitels van architect.
De verklaringen van de bevoegde autoriteiten van de Bondsrepubliek Duitsland als bewijs van de respectieve gelijkwaardigheid van de na 8 mei 1945 door de bevoegde autoriteiten van de Duitse Democratische Republiek afgegeven opleidingstitels aan de in bijlage 2 a 
[... 4471 characters after]
```

### architect-profession-act-1939-02-20 p-452a4db420631fbcd121b8ce (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 9.
<Opgeheven bij W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
```

### architect-profession-act-1939-02-20 p-703159d59cb01216ba73bebc (cited by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 10. Wie zich, zonder daartoe gerechtigd te zijn, in het openbaar den titel van architect toekent, wordt gestraft met een geldboete van 200 tot 1,000 (euro). <W 2006-02-15/45, art. 5, 006; Inwerkingtreding : 01-07-2007>
Wordt gestraft met een geldboete van 100 tot 500 (euro), hij die in het openbaar den door hem gevoerden titel verandert door een schrapping of toevoeging van woorden. <W 2006-02-15/45, art. 5, 006; Inwerkingtreding : 01-07-2007>
(Overtreding van artikel 4, eerste lid, wordt gestraft met geldboete van tweehonderd frank tot duizend frank.) <W04-06-69, Enig artikel>
```

### architect-profession-act-1939-02-20 p-c72a398812f5c41c2c8d4889 (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 11.Wordt gestraft met een gevangenisstraf van acht dagen tot drie maanden en met een geldboete van 200 tot 1,000 (euro), of met een van die straffen alleen, hij die, zonder daartoe gerechtigd te zijn, uitreikt of zich aanbiedt voor het uitreiken van de diploma's, getuigschriften of om het even welke attesten, welke den titel van architect, met of zonder nadere bepaling, toekennen, of welke door de bewoordingen waarin zij zijn opgesteld, het uiterlijk voorkomen hebben van het diploma van architect. <W 2006-02-15/45, art. 5, 006; Inwerkingtreding : 01-07-2007>
De diploma's of getuigschriften worden verbeurdverklaard en vernietigd.
Hoofdstuk VII van het eerste boek van het Wetboek van Strafrecht alsmede artikel 85 van hetzelfde Wetboek zijn toepasselijk op dit misdrijf.
[1 ...]1
----------
(1)<W 2017-05-31/02, art. 20, 010; Inwerkingtreding : 01-07-2018>
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-6cd2a290-5da2-4450-bd34-a2c904979403)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-0cc1987e56eea22086438cbd (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 63. In de bijlage VI.3-4 van dezelfde codex, vervangen bij dit besluit, wordt de zin "Voor metingen uitgevoerd volgens de norm NBN T96-102 bedraagt de minimum monsternemingsduur vier uur en het minimaal aangezogen volume 0,48 kubieke meter." telkens opgeheven met ingang van 21 december 2027.
HOOFDSTUK VI. - Inwerkingtreding
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-045c78685d1a0fd3205db4b9 (cited by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 64. Dit besluit treedt in werking op 22 december 2025.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1c0597f8381199cfb901d061 (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 65. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 4 augustus 1996,
Belgisch Staatsblad van 18 september 1996;
Wet van 7 april 1999,
Belgisch Staatsblad van 20 april 1999;
Wet van 10 januari 2007,
Belgisch Staatsblad van 6 juni 2007;
Wet van 28 februari 2014,
Belgisch Staatsblad van 28 april 2014;
Wet van 20 december 2020,
Belgisch Staatsblad van 30 december 2020;
Codex over het welzijn op het werk,
Belgisch Staatsblad van 2 juni 2017;
Koninklijk besluit van 14 mei 2019,
Belgisch Staatsblad van 11 juni 2019.
BIJLAGEN.
Art. N1. Bijlage 1.
BIJLAGE I BIJ HET KONINKLIJK BESLUIT VAN 19 DECEMBER 2025 TOT WIJZIGING VAN DE CODEX OVER HET WELZIJN OP HET WERK MET BETREKKING TOT ASBEST
```

### wellbeing-at-work-code-2017 p-4e4f01eb526b1ad531c43eb0 (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. VI.3-17.Afhankelijk van de resultaten van de risicoanalyse laat de werkgever, om de naleving van de grenswaarde te waarborgen, de concentratie aan asbestvezels in de lucht op de arbeidsplaats meten.
[1 Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.]1
----------
(1)<KB 2025-12-19/29, art. 12, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-2e65a4932c593fd34a3007b8 (cited by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. VI.3-18.De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-18.TOEKOMSTIG_RECHT.
De metingen worden uitgevoerd door laboratoria die, in toepassing van de bepalingen van boek II, titel 6, erkend zijn voor de bepaling van de asbestvezelconcentratie in de lucht overeenkomstig de in artikel VI.3-19 vermelde methode.
[2 Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025 [3 ...]3.]2
[1 Het laboratorium stelt voorafgaand aan de werken een monsternemingsstrategie op. Deze strategie bepaalt het minimum aantal te nemen monsters en de bemonsteringsvoorwaarden. Ze wordt opgesteld overeenkomstig de bepalingen in hoofdstuk 5.2 van de norm NBN EN 689: 2018+AC: 2019.]1
----------
(1)<KB 2023-02-12/02, art. 6, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 13, 033; Inwerkingtreding : 22-12-2025>
(3)<KB 2025-12-19/29, art. 60, 033; Inwerkingtreding : 21-12-2029>
```

### wellbeing-at-work-code-2017 p-02b0afdd69b184871f300396 (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. VI.3-19.[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
Art. VI_3-19.TOEKOMSTIG_RECHT.
[1 De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
[2 ...]2]1
----------
(1)<KB 2025-12-19/29, art. 14, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 61, 033; Inwerkingtreding : 21-12-2027>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2f41f5821c2721574073d81c (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 12. In artikel VI.3-17 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Deze metingen worden vooraf gepland en regelmatig uitgevoerd tijdens elke specifieke operationele fase.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-2ff7f308878bf1748fbdc56b (cited by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 13. In artikel VI.3-18 van dezelfde codex wordt het tweede lid vervangen als volgt:
"Deze laboratoria zijn tevens voor de methode bedoeld in het eerste lid, geaccrediteerd overeenkomstig de norm NBN EN ISO/IEC 17025, en dit uiterlijk op 20 december 2029.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-1d6e007c77b9d4ce3a49fc49 (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 14. Artikel VI.3-19 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-19.- De meting van het asbestgehalte in de lucht op de arbeidsplaats wordt verricht volgens de norm NBN ISO 14966:2021 of een andere alternatieve methode die gelijkwaardige of nauwkeurigere resultaten oplevert.
De gebruikte debieten en de monsternemingsduur zijn afhankelijk van monsternemingsstrategie. De monsternemingsduur bedraagt minstens 4 uur en is eveneens voldoende om een bepaalbaarheidsgrens van 1000 vezels/m3 te garanderen.
Wanneer een monsternemingsduur van 4 uur niet mogelijk is wegens de beperkte duur van de werkzaamheden is een kortere monsternemingsduur toegestaan, op voorwaarde dat een verhoogd monsternemingsdebiet wordt gebruikt.
In afwijking van het eerste lid mag de meting van het asbestgehalte in de lucht op de arbeidsplaats tot en met 20 december 2027 worden verricht volgens de norm NBN T96-102* "Werkplaatsatmosferen - Bepaling van de asbestvezelconcentratie - Membraanfiltermethode met optische fasecontrastmicroscopie" of elke andere methode die gelijkwaardige resultaten oplevert.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-270648b9b1fac96c59be320f (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 59. In artikel VI.3-2 van dezelfde codex, wordt de bepaling onder 4/1°, ingevoegd bij dit besluit, opgeheven met ingang van 21 december 2029.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-44e17037c1a653c7cacf7409 (cited by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 60. In artikel VI.3-18, tweede lid van dezelfde codex, vervangen door dit besluit, worden de woorden ", en dit uiterlijk op 20 december 2029" opgeheven met ingang van 21 december 2029.
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-521d555cba5c97866f08f22b (context by lk-e551883e-2571-4601-acbf-b6278b63907b)

```text
Art. 61. In artikel VI.3-19 van dezelfde codex, vervangen door dit besluit, wordt het vierde lid opgeheven met ingang van 21 december 2027.
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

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

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-368b19e2-0ae9-4bf8-9d4f-760ca1b92c75, lk-c22ab872-6239-4cd7-83e4-885f6a4e9a1d, lk-f68b8a13-c7c5-4c7b-8bc5-20b97b19e0bd)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

### employment-contracts-act-1978 p-642f10cfc4578c5f1d10b986 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 26. De door overmacht ontstane gebeurtenissen hebben de be�indiging van de overeenkomst niet tot gevolg wanneer zij slechts tijdelijk de uitvoering van de overeenkomst schorsen.
Het faillissement of het kennelijk onvermogen van de werkgever, evenals de tijdelijke of definitieve sluiting van een onderneming die voortvloeit uit de maatregelen getroffen bij toepassing van de wetgeving op de reglementering betreffende de vrijwaring van het leefmilieu [1 of met toepassing van het Sociaal Strafwetboek]1, zijn op zichzelf geen gevallen van overmacht die een einde maken aan de verplichtingen der partijen.
----------
(1)<W 2010-06-06/06, art. 18, 070; Inwerkingtreding : 07-2011>
```

### employment-contracts-act-1978 p-cf30d417bb184a66a5246af7 (cited by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 27.[1 � 1.]1 Recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, heeft de werknemer die (op het ogenblik dat hij zich naar het werk begeeft), geschikt is om te werken en : <W 1978-07-18/33, art. 4, 011>
1� die, zich normaal naar zijn werk begevend, met vertraging of niet op de plaats van het werk aankomt, op voorwaarde dat die vertraging of die afwezigheid te wijten is aan een oorzaak die overkomen is op de weg naar het werk en die onafhankelijk is van zijn wil;
2� die, buiten het geval van staking, wegens een oorzaak die onafhankelijk is van zijn wil, hetzij de arbeid niet kan beginnen wanneer hij zich normaal op de plaats van het werk had begeven, hetzij de arbeid, waaraan hij bezig was, niet kan voortzetten.
(3� die, zo hij niet voldoet aan de voorwaarden om bij volmacht te stemmen, afwezig is van het werk gedurende de tijd die noodzakelijk is om zijn plicht als kiezer op het Belgische grondgebied te vervullen.) <W 1985-07-18/33, art. 4, 011>
De Koning, kan, na eensluidend en eenparig advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad van de bepalingen van het vorige lid afwijken.
[1 � 2. In geval van toepassing van een glijdend rooster zoals bepaald bij artikel 20ter van de arbeidswet van 16 maart 1971, zal het loon dat verschuldigd is op basis van � 1 worden berekend op basis van de gemiddelde dagelijkse arbeidsduur.]1
----------
(1)<W 2017-03-05/03, art. 71, 085; Inwerkingtreding : 01-02-2017>
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### unemployment-royal-decree-1991 p-754a243ed6ab447205274a03 (cited by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 46.<KB 2006-07-28/33, art. 3, 154; Inwerkingtreding : 01-08-2006> § 1. Wordt voor de toepassing van artikel 44 inzonderheid als loon beschouwd :
1° het loon gewaarborgd door de wetgeving met betrekking tot de arbeidsovereenkomsten, door een collectieve arbeidsovereenkomst die de onderneming bindt en door de wetgeving betreffende de bezoldiging door een openbare overheid;
2° het loon voor feestdagen, vervangingsdagen van een feestdag en feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
3° het vakantiegeld;
4° de bezoldiging voor een schoolvakantieperiode, ontvangen door de leerkracht, tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap;
5° de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, [4 met inbegrip van de vergoedingen in het kader van het niet-concurrentiebeding en van de uitwinningsvergoeding,]4 met uitzondering van de vergoeding wegens morele schade en de vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering;
6° [5 de voordelen die worden toegekend aan de werknemer in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, ongeacht de betalingswijze en het tijdstip waarop deze voordelen worden toegekend;]5
[3 7° de vergoeding bedoeld in artikel 19, § 1, vijfde lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]3
De Minister kan na advies van het beheerscomité bepalen :
1° het tijdstip waarop de werkloze de dagen gedekt door vakantiegeld of door de bezoldiging bedoeld in het eerste lid, 3° en 4° moet uitputten alsmede de wijze waarop het aantal dagen dat door deze bezoldiging gedekt is wordt berekend;
2° in welke gevallen en onder welke voorwaarden het voordeel bedoeld in het eerste lid, 6°, niet als loon wordt beschouwd.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding voor morele schade, de vergoeding toegekend ter compensatie van de extra-patrimoniale schade die het gevolg is van een foutief gedrag in hoofde van de gewezen werkgever, en die dus niet in de plaats kan treden van de voordelen toegekend in het kader van een normale ontslagregeling.
Voor de toepassing van het eerste lid, 5°, wordt beschouwd als een vergoeding die toegekend wordt ter aanvulling van de werkloosheidsuitkering, de vergoeding of het gedeelte van de vergoeding, toegekend ingevolge de uitdiensttreding van een onvrijwillig werkloze, indien de navermelde voorwaarden vervuld zijn :
- de vergoeding werd door de partijen niet als opzeggingsvergoeding aangemerkt;
- de vergoeding of het gedeelte van de vergoeding kan niet in de plaats treden van de voordelen toegekend in het kader van een normale ontslagregeling, aangezien deze laatste voordelen daadwerkelijk werden toegekend.
[4 ...]4
§ 2. Voor de toepassing van artikel 44 wordt de werknemer geacht een loon te hebben ontvangen voor de dagen inhaalrust.
De mobiliteitsvergoeding die toegekend wordt aan de werkman die ressorteert onder het paritair comité van het bouwbedrijf, wordt niet als loon beschouwd, indien zij betrekking heeft op een dag waarvoor de werkman die het werk niet kan aanvatten, krachtens de uitvoeringsbesluiten van artikel 27, tweede lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, geen recht heeft op loon.
§ 3. Worden voor de toepassing van artikel 44 niet beschouwd als loon, de inkomsten voortvloeiend uit :
1° een mandaat van gemeenteraadslid of een mandaat van provincieraadslid;
```

### unemployment-royal-decree-1991 p-d7957e4052cbcde3a8e9c21c (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
2° een mandaat van lid van een openbaar centrum voor maatschappelijk welzijn;
3° een functie van rechter in sociale zaken;
4° [8 ...]8
5° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
[6 6° een mandaat van lid van het bijzonder comité voor de sociale dienst, krachtens het Vlaams decreet over het lokaal bestuur van 22 december 2017;]6
[7 7° een mandaat als lid van een adviesorgaan in de culturele sectoren aangewezen door de gemeenschappen krachtens de decreten die die sectoren regelen, of een mandaat als lid van de Commissie Kunstenaars ingesteld bij de programmawet (I) van 24 december 2002, tot een totaalbedrag van 1225,32 euro per jaar toegekend voor één of meerdere mandaten.
Het mandaat wordt aangegeven volgens de regels bepaald door de Rijksdienst op het ogenblik van de uitkeringsaanvraag of later, uiterlijk op de laatste dag van de kalendermaand die volgt op deze van de eerste uitoefening van het mandaat in de loop van een maand waarvoor een werkloosheidsuitkering wordt gevraagd.
Het bedrag van 1225,32 euro wordt gekoppeld aan de spilindex 103,14, geldend op 1 juni 1999 (basis 1996 = 100), volgens de regels bepaald in artikel 113.]7
[1 § 4. Voor de toepassing van § 1, eerste lid, 5°, wordt de vergoeding waarop de werknemer aanspraak kan maken uit hoofde van de beëindiging van de arbeidsovereenkomst, met uitzondering van de vergoeding wegens morele schade en de vergoeding toegekend ter aanvulling van de werkloosheidsuitkering, geacht een aantal maanden te dekken dat wordt vastgesteld overeenkomstig deze paragraaf.
[3 De door de werkgever verschuldigde bedragen, in voorkomend geval samengeteld]3, exclusief het bedrag dat in voorkomend geval toegekend wordt aan de werknemer in toepassing van de wetgeving inzake jaarlijkse vakantie, en exclusief het bedrag dat betrekking heeft op een eindejaarspremie, wordt gedeeld door het normale loon waarop de werknemer gerechtigd zou zijn voor een tewerkstelling gedurende één maand.
Het voormelde resultaat wordt geproportioneerd indien het bedrag betrekking heeft op een periode waarvoor de werknemer normaal recht zou gehad hebben op één van de hierna vermelde uitkeringen, indien de arbeidsovereenkomst niet ware beëindigd :
1° een onderbrekingsuitkering ingevolge een vermindering van de arbeidsprestaties, voor zover de vergoeding die aan de werknemer verschuldigd is, niet werd berekend op het loon dat vooraf gaat aan de vermindering;
2° de deeltijdse werknemer met behoud van rechten die een inkomensgarantie-uitkering geniet;
3° [2 de vrijwillig deeltijdse werknemer die gedurende de werkhervatting in toepassing van artikel 104, § 1bis, gerechtigd is op een inkomensgarantie-uitkering;]2
4° de deeltijdse werknemer bedoeld in het koninklijk besluit van 30 juli 1994 betreffende het halftijds brugpensioen.
De proportionering geschiedt door het voormelde resultaat :
1° te vermenigvuldigen met de factor Q, zoals bedoeld in artikel 99, 1°, en te delen door de wekelijkse arbeidsduur die voorafging aan de vermindering, in de hypothese bedoeld in het vorige lid, 1°;
2° te vermenigvuldigen met de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding in de hypotheses bedoeld in het vorige lid, 2° en 4°;
3° te vermenigvuldigen met Q/(S x n/12), in functie van de tewerkstellingsbreuk Q/S, zoals bedoeld in artikel 99, 1° en 2°, die geldt op het tijdstip van de uitdiensttreding, in de hypotheses bedoeld in het vorige lid, 3°. In dit geval correspondeert "n" met het aantal halve uitkeringen waarop de werknemer gerechtigd is overeenkomstig artikel 103.
De rest van het resultaat van de berekening overeenkomstig de vorige leden wordt omgezet naar een aantal kalenderdagen door vermenigvuldiging met 30, waarbij het resultaat van deze laatste berekening wordt afgerond naar de hogere eenheid.]1
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (cited by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-00f7f97073566f20f03da580 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Art. 51.� 1. (Op advies van het paritair comit� of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1� de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2� de duur van de nieuwe regeling;
3� het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1�, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2� de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1� de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
� 2. Bij ontstentenis van de bij � 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1� hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2� het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3� de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### rva-infoblad-t79-construction p-ea09e9f3f7c411ac05b9cfd2 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Online diensten
Uw dossier online ABVV Uw dossier online ACV Uw dossier online HVW Uw dossier online SYNOVA
T79
Laatste update : 16.06.2026
```

### rva-infoblad-t79-construction p-05c6a2eb389e35a2ba2bd8c2 (cited by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Welke controlekaart wordt gebruikt in de bouwsector?
U moet altijd, vanaf de eerste dag van de maand, een controlekaart tijdelijke werkloosheid invullen.
Sinds 01.01.2025 moet de controlekaart tijdelijke werkloosheid (eC3.2) verplicht elektronisch worden ingevuld, via de portaalsite van de sociale zekerheid of via de app eC3.2 die beschikbaar is in de appstore van uw smartphone.
Hieruit volgt dat u geen gebruik meer kan maken van de papieren controlekaarten C3.2A-BOUW en dat uw werkgever u geen papieren controlekaarten meer mag overhandigen.
Vanaf de eerste dag van de maand moet u de elektronische controlekaart eC3.2 invullen volgens de instructies vermeld in de legende, zelfs indien u niet tijdelijk werkloos wordt gesteld.
Belangrijk is dat u elke arbeid op uw controlekaart aanduidt, en dit vóór de aanvang van de arbeid. De de dagen waarop u tijdelijk werkloos bent, laat u blanco.
Meer uitleg over het invullen van de elektronische controlekaart, vindt u in het infoblad T71.
Speciale situatie in geval van tijdelijke werklooshed wegens slecht weer: u moet de arbeid niet aanduiden wanneer u naar de werf vertrekt. Stelt u bij uw aankomst op de werf vast dat u niet kan beginnen werken wegens slecht weer, dan mag u die dag op de eC3.2 blanco laten. U hebt dan geen recht op gewaarborgd loon en uw werkgever kan u die dag nog tijdelijk werkloos stellen. De mobiliteitsvergoeding mag u cumuleren met uw uitkering.
Indien u tijdelijk werkloos bent gesteld, moet u, op het einde van de maand, de elektronische eC3.2 verzenden naar uw uitbetalingsinstelling (ABVV, ACV, HVW, SYNOVA).
Indien u niet tijdelijk werkloos bent gesteld, moet u de kaart niet verzenden.
Indien u tijdelijk werkloos bent gesteld, verricht uw werkgever, na afloop van de maand, een elektronische aangifte (via www.socialsecurity.be, ASR scenario 5 ‘Maandelijkse aangifte van de uren tijdelijke werkloosheid of uren schorsing bedienden’ of via batch ) met vermelding van het aantal uren dat u tijdelijk werkloos bent gesteld. Hij overhandigt u, ter informatie, een print van de elektronische aangifte die u kunt bewaren.
Aan de hand van de verzonden elektronische controlekaart eC3.2 en de ASR scenario 5, kunnen de uitbetalingsinstelling en de RVA het aantal uitkeringen berekenen waarop u recht heeft.
```

### rva-infoblad-t79-construction p-7d35827c6b2e802af8e9836b (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
En de elektronische aangifte – ASR scenario 2 “Aangifte vaststellen recht op tijdelijke werkloosheid of schorsing bedienden”?
Uw werkgever verricht een ASR scenario 2 via de portaalsite van de sociale zekerheid (www.socialsecurity.be) of per batch:
bij uw eerste tijdelijke werkloosheid in uw onderneming;
indien u opnieuw tijdelijk werkloos wordt gesteld na een onderbreking van uw uitkeringen tijdelijke werkloosheid van minstens 36 maanden;
indien u opnieuw tijdelijk werkloos wordt gesteld na een wijziging van uw contractuele arbeidsduur (bijv. indien u deeltijds gaat werken of in loopbaanonderbreking of tijdskrediet gaat);
bij de eerste tijdelijke werkloosheid na 30/09 (in functie van de eventuele jaarlijkse herziening van het bedrag van de uitkering).
Deze ASR doet dienst als uitkeringsaanvraag en laat toe het dagbedrag van uw uitkering te berekenen.
In geval van staking of lock-out, doet de werkgever de ASR op uw vraag.
De werkgever bezorgt u, ter informatie, een kopie van de elektronische aangifte.
U moet vervolgens zo snel mogelijk contact opnemen met uw uitbetalingsinstelling (ABVV, ACV, HVW, SYNOVA) om een formulier C3.2-werknemer (aanvraag om uitkeringen tijdelijke werkloosheid) in te vullen. Deze aanvraag kan eventueel ook elektronisch gebeuren. De uitbetalingsinstelling zal de ASR scenario 2 ophalen.
De uitkeringsaanvraag moet op het werkloosheidsbureau toekomen uiterlijk op het einde van de tweede maand die volgt op de maand waarin u tijdelijk werkloos wordt gesteld.
In geval van staking of lock-out moet de uitkeringsaanvraag op het werkloosheidsbureau toekomen ten laatste op het einde van de zesde maand die volgt op de maand tijdens welke u tijdelijk werkloos werd gesteld.
Indien de aanvraag wordt ingediend door uw uitbetalingsinstelling (bij een facultatieve codeherziening of bij een wijziging van uw tewerkstellingsbreuk), moet de aanvraag toekomen op het werkloosheidsbureau op het einde van de 36ste maand die volgt op de maand waarin u tijdelijk werkloos wordt gesteld.
```

### rva-infoblad-e29-construction-bad-weather p-b4db2647c73d9e8a612fd5f7 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Wanneer kunt u een beroep doen op tijdelijke werkloosheid?
Wanneer de arbeiders door slecht weer niet meer kunnen werken, kunt u hen tijdelijk werkloos stellen wegens slecht weer, op voorwaarde dat u de nodige formaliteiten naleeft.
Onder slecht weer worden de weersomstandigheden verstaan waarvan u in uw mededeling aan de RVA aantoont dat ze, gezien de aard van het werk, de uitvoering onmogelijk maken.
Voorbeelden:
Vorst of hevige regenval, waardoor metselwerken of ruwbouwwerken onmogelijk worden.
Er moet een rechtstreeks oorzakelijk verband bestaan tussen het slechte weer en de werken die worden uitgevoerd.
Wanneer slecht weer een indirecte oorzaak is waardoor er niet kan worden gewerkt, kunt u eventueel een andere vorm van tijdelijke werkloosheid aanvragen, zoals overmacht.
Voorbeeld:
Als door het slechte weer bepaalde grondstoffen niet tijdig kunnen worden geleverd, kunnen de arbeiders die daardoor zonder werk vallen, tijdelijk werkloos gesteld worden wegens overmacht.
```

### rva-infoblad-e29-construction-bad-weather p-47f8b176d38b7634e7e44e4f (cited by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
In welke gevallen heeft de werknemer recht op loon?
De werknemer heeft recht op het gewone loon als die het werk heeft kunnen aanvatten, maar in de loop van de dag moest stopzetten door het slechte weer.
Voor de niet-gepresteerde uren mag u een verminderd loon betalen.
De werknemer mag die dag niet meer tijdelijk werkloos worden gesteld wegens slecht weer.
De arbeider heeft daarentegen geen recht op loon wanneer die bij aankomst op de werf vaststelt dat die door het slechte weer niet kan werken.
De werknemer hoeft die dag niet aan te geven als arbeidsdag op de controlekaart eC3.2. U kunt de werknemer voor die dag nog tijdelijk werkloos stellen wegens slecht weer.
De mobiliteitspremie die de werknemer eventueel nog kan krijgen voor die dag wordt niet als loon beschouwd en mag worden gecumuleerd met uitkeringen tijdelijke werkloosheid.
Die specifieke regeling bestaat enkel voor de werknemers uit de bouwsector.
```

### rva-infoblad-e29-construction-bad-weather p-4f5931b4d355a7a1ea494416 (context by lk-70481de4-c9bd-4a01-8b26-92d9ed8c9326)

```text
Geprogrammeerde winteropleidingen in de bouwsector
Dit specifieke stelsel, dat enkel geldt voor werknemers onder paritair comité 124 (dus niet voor uitzendkrachten, die onder PC 322 vallen), biedt de mogelijkheid om uitkeringen tijdelijke werkloosheid wegens slecht weer toe te kennen tijdens een opleiding van maximaal 4 weken per werknemer. Dit kan enkel in de periode van 1 december tot en met 31 maart.
Omdat het om een vorm van tijdelijke werkloosheid wegens slecht weer gaat, moet de werknemer het overeenkomstige vakje op de controlekaart leeg laten.
In de mededeling van de eerste effectieve werkloosheidsdag moet u het adres vermelden van de werf waar de werknemer normaal tewerkgesteld zou zijn als die de winteropleiding niet zou volgen.
In de ASR scenario 5 moet u 'slecht weer' aangeven als reden van de tijdelijke werkloosheid.
In de rubriek 'winteropleiding' vermeldt u de begin- en de einddatum van de winteropleiding.
De dagen geprogrammeerde winteropleiding die vallen in de verplichte week werkhervatting worden niet gelijkgesteld met een werkhervatting.
Als een werknemer inhaalrustdagen heeft opgebouwd (bijvoorbeeld door overuren), moeten die eerst worden opgenomen voordat die tijdelijk werkloos kan worden gesteld door slecht weer om een geplande winteropleiding te volgen.
Een werknemer kan niet voor een halve dag tijdelijk werkloos worden gesteld. Dit betekent dat enkel volledige dagen winteropleiding vergoed kunnen worden als dagen van tijdelijke werkloosheid door slecht weer.
```

### breyne-royal-decree-1971 p-c699fa85d64d0f60e462b33c (context by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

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
Dossiernummer : 1971102130
Naar boven
Naar boven
```

### breyne-royal-decree-1971 p-4fa2c82794f4e6d9b0d50113 (cited by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Titel
1971102106
21 OKTOBER 1971. - [Koninklijk besluit houdende uitvoering van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen.](Opschrift vervangen door KB 1993-09-21/33, art. 1, 002; Inwerkingtreding : 01-10-1993) (NOTA : Raadpleging van vroegere versies vanaf 01-10-1993 en tekstbijwerking tot 28-09-2012)
Publicatie: 4 november 1971
Nummer: 1971102106
bladzijde: 13116
Dossiernummer: 1971-10-21/30
Inwerkingtreding : onbepaald (ART. (6))
3 gearchiveerde versies
2 uitvoeringbesluiten
```

### breyne-royal-decree-1971 p-80dad8864506a1c31f96ab8c (context by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Inhoudstafel
```

### breyne-act-1971 p-f94fe6b290f994a59390da77 (context by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Art. 7. De overeenkomsten bedoeld in artikel 1 alsmede de beloften voor zodanige overeenkomsten moeten :
a) de identiteit van de eigenaar van de grond en van de bestaande opstallen vermelden;
b) de datum van uitgifte van de bouwvergunning en de voorwaarden van die vergunning vermelden (of de overeenkomst omtrent de opschortende voorwaarde van het bekomen van een bouwvergunning; in dit laatste geval dient de aanvrager van de bouwvergunning zich ertoe te verbinden zijn medecontractant in het bezit te stellen van een voor eensluidend verklaard afschrift van deze vergunning en van de voorwaarden ervan, binnen de maand na de ontvangst van kennisgeving van de beslissing nopens de bouwaanvraag;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
(bbis) (vermelden of de koper of opdrachtgever de overeenkomst al dan niet afhankelijk maakt van de opschortende voorwaarde van het bekomen van een financiering voor een minimaal vastgesteld bedrag aan te bepalen voorwaarden; deze opschortende voorwaarde kan nooit langer gelden dan drie maanden, te rekenen vanaf de datum van afsluiting van de overeenkomst;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
c) de nauwkeurige beschrijving inhouden van de privatieve en van de gemeenschappelijke gedeelten die het voorwerp uitmaken van de overeenkomst;
d) (als bijlage, de nauwkeurige plannen en gedetailleerde bestekken omvatten van de werken waarop de overeenkomst betrekking heeft. De wijze waarop en de materialen waarmee deze werken zullen worden uitgevoerd moeten uitdrukkelijk vermeld worden en eventueel of en onder welke voorwaarden hiervan kan worden afgeweken. Deze plannen en bestekken dienen ondertekend te zijn door een tot de uitoefening van dat beroep in Belgi� toegelaten architect en, indien het een appartement betreft, dient een afschrift van de in authentieke vorm opgemaakte basisakte en van het reglement van mede�igendom toegevoegd te worden;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
De afwezigheid van deze bijlagen in de authentieke akte kan gedekt worden door de verklaring van de notaris, in deze akte, dat deze documenten in het bezit van de partijen zijn;
e) (de totale prijs van het huis of van het appartement of, in het desbetreffende geval, de totale prijs van de verbouwing of de uitbreiding) alsmede de wijze van betaling opgeven; vermelden dat de prijs kan worden herzien; (Deze prijs omvat alle werken die nodig zijn voor de normale bewoonbaarheid;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
(ebis) het bestaan vermelden van de gewestelijke overheidstegemoetkomingen inzake huisvesting en als bijlage van de overeenkomst de desbetreffende basisvoorwaarden meedelen;) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
f) de aanvangsdatum van de werken, de uitvoerings- of leveringstermijn en de schadevergoedingen wegens vertraging in de uitvoering of levering vermelden; deze vergoedingen moeten minstens met een normale huurprijs (van het afgewerkte goed waarop de overeenkomst betrekking heeft) overeenstemmen; <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
g) de wijze bepalen waarop de oplevering geschiedt;
h) de erkenning van partijen bevatten dat zij sedert vijftien dagen kennis hebben van de in dit artikel vermelde gegevens en stukken.
De Koning kan de minimumvoorwaarden bepalen waaraan de bepalingen van dit artikel moeten beantwoorden.
(De overeenkomst vermeldt in ieder geval in een afzonderlijk lid, in andere en vette lettertekens, dat de koper of opdrachtgever het recht heeft de nietigheid van de overeenkomst of de nietigheid van een met de wet strijdig beding in te roepen bij niet-nakoming van de bepalingen van of krachtens de artikelen 7 en 12, waarvan de tekst integraal in de overeenkomst moet worden opgenomen.) <W 1993-05-03/36, art. 3, 002; Inwerkingtreding : 01-10-1993>
```

### breyne-act-1971 p-6ac752381d367e4d1758e586 (cited by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Art. 8. De prijs waarvan sprake is in artikel 7, e, is de prijs op de dag van de ondertekening van de overeenkomst.
De Koning bepaalt de modaliteiten van de herziening van de prijs.
```

### breyne-act-1971 p-29430db3af518c9d0eac314f (context by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Art. 9. De eindoplevering van het werk mag niet geschieden dan na verloop van een jaar sedert de voorlopige oplevering, met dien verstande dat de eindoplevering van de gemeenschappelijke gedeelten, met inbegrip van de toegangen, reeds heeft plaatsgehad, zodat een normale bewoonbaarheid verzekerd is.
```

### breyne-royal-decree-1971 p-1a83f2905525796014d3bcff (context by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Tekst
```

### breyne-royal-decree-1971 p-6773ce067ac301f9c31860bc (cited by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Artikel 1. § 1. (De overeenkomsten bedoeld in artikel 1, eerste lid, van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen, vermelden benevens de totale prijs de daarin begrepen prijs van het terrein.
Voor de toepassing van dit besluit wordt als prijs van het gebouw beschouwd :
a) in de gevallen bedoeld in artikel 1, eerste lid, van de wet van 9 juli 1971 : de totale prijs verminderd met de prijs van het terrein;
b) in de gevallen bedoeld in artikel 1, tweede lid, van deze wet : de totale prijs van de verbouwings- of uitbreidingswerken.) <KB 1993-09-21/33, art. 2, 002; Inwerkingtreding : 01-10-1993>
De prijs van het gebouw is ten hoogste voor 80 pct. vatbaar voor herziening omwille van de schommelingen van de lonen en daarop betrekking hebbende sociale lasten, en omwille van de schommelingen van de prijs van de in het bouwwerk gebruikte of verwerkte materialen, grondstoffen of produkten.
§ 2. Voor de toepassing van de in dit artikel bedoelde herziening wordt rekening gehouden met de laatste schommelingen van de lonen, sociale lasten, materialen, grondstoffen en produkten, opgenomen vooraleer de werken waarop de gevraagde gedeeltelijke betaling betrekking heeft, aangevat werden.
§ 3. De herziening omwille van de schommelingen van de lonen en van de sociale lasten mag ten hoogste op een gedeelte dat 50 pct. van de prijs van het gebouw niet overschrijdt, berekend worden.
§ 4. Voor de toepassing van dit artikel worden verstaan:
1° onder schommelingen van de lonen en sociale lasten, de schommelingen gebaseerd op het gemiddeld uurloon, gevormd door het gemiddelde van de lonen der geschoolde werklieden, geoefende werklieden en handlangers, zoals die door het Nationaal Paritair Comité van de bouwbedrijf vastgesteld zijn voor de categorie die overeenstemt met de plaats waar de bouwplaats van de aanneming gelegen is. De lonen worden verhoogd met het door (het Ministerie van Verkeer en Infrastructuur) aangenomen totaal percentage van de sociale lasten en verzekeringen; <KB 1993-09-21/33, art. 3, 002; Inwerkingtreding : 01-10-1993>
2° onder schommelingen van de prijzen der materialen, grondstoffen of produkten, de schommelingen gebaseerd op het maandelijks indexcijfer, berekend op basis van een jaarlijks verbruik van de voornaamste materialen en grondstoffen door het bouwbedrijf op de binnenlandse markt. Dit indexcijfer is bepaald door de Commissie van de prijslijst der bouwmaterialen, dit zetelt in het Ministerie van Economische Zaken.
(§ 5. De in het contract overeengekomen totale prijs van de verbouwings- of uitbreidingswerken bedoeld in artikel 1, tweede lid, van de wet van 9 juli 1971, moet ten minste 80 % bedragen van de verkoopprijs van het onroerend goed waarvan de eigendom wordt overgedragen en moet hoger zijn dan (18.600 EUR).) <KB 1993-09-21/33, art. 4, 002; Inwerkingtreding : 01-10-1993> <KB 2000-07-20/56, art. 12, 003; Inwerkingtreding : 01-01-2002>
```

### breyne-royal-decree-1971 p-b8b8036ab7b68bba8070ad1e (context by lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735)

```text
Art. 2. § 1. De oplevering van een werk ingevolge een in artikel 1 van dezelfde wet bedoelde overeenkomst, moet aan de volgende minimumvoorwaarden beantwoorden.
Zowel de voorlopige als de eindoplevering van de werken wordt slechts bewezen door een schriftelijke en tegensprekelijk tussen partijen opgemaakte akte.
De weigering om tot de oplevering over te gaan wordt samen met de redenen waarop zij steunt ter kennis van de verkoper of aannemer gebracht bij een ter post aangetekende brief.
§ 2. (De bewoning of het in gebruik nemen van het gebouw of van de verbouwde of uitgebreide gedeelten ervan, geldt echter als vermoeden dat de koper of opdrachtgever stilzwijgend de voorlopige oplevering aanvaardt, behoudens tegenbewijs.) <KB 1993-09-21/33, art. 5, 002; Inwerkingtreding : 01-10-1993>
De koper of de opdrachtgever wordt vermoed de werken voorlopig of definitief, naargelang van het geval, te aanvaarden, indien hij het geschreven verzoek van de verkoper of aannemer, de oplevering op een gestelde datum te doen, zonder gevolg heeft gelaten en indien hij binnen vijftien dagen nadat hij door de verkoper of aannemer daartoe bij deurwaarders-exploot werd aangemaand, op de daarin gestelde datum, voor de oplevering niet verschenen is. Deze bepaling is niet van toepassing op de oplevering van gemeenschappelijke gedeelten van een gebouw.
§ 3. De verkoper of de aannemer die eigenaar blijft van een gedeelte van het gebouw dat hij oplevert, bij de oplevering van de gemeenschappelijke gedeelten geen der aan de mede-eigendom verbonden rechten uit.
Indien voor de geldigheid van de voorlopige oplevering of van de eindoplevering van gemeenschappelijke gedeelten, de aanwezigheid van een van de mede-eigenaars is vereist en deze verzuimt te verschijnen binnen de redelijke termijn die de verkoper of aannemer hem bij deurwaardersexploot heeft gesteld, beslist, wat hem betreft, de rechtbank over de oplevering.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-db0bb2f1749e89875efc5ab2 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Artikel 1.[1 Voor de toepassing van dit besluit dient te worden verstaan onder:
1° "bestuur": het bestuur belast met stedenbouw en het bestuur belast met monumenten en landschappen ;
2° "hoogstamboom": boom waarvan de stam op 1,50 m van de grond een omtrek van minstens 40 cm heeft en die ten minste 4,00 m hoog is;
3° "architecturaal aspect": geheel van de kenmerken van de volumes en van het buitenomhulsel van een gebouw dat bijdraagt tot de architecturale samenstelling van het geheel; Als het betrokken gebouw een beschermd goed is, dient men onder " architecturaal aspect " echter het volgende te verstaan: het geheel van kenmerken zowel aan de binnen- als aan de buitenkant van het gebouw die bijdragen tot de architecturale compositie, de volumetrie, de samenhang en de harmonie van het gebouw;
4° "advies van de overlegcommissie": advies van de overlegcommissie zoals bedoeld in artikel 9 van het BWRO;
5° "advies van de koninklijke commissie voor monumenten en landschappen": advies van de Koninklijke Commissie voor Monumenten en Landschappen zoals bedoeld in artikel 11 van het BWRO;
6° "advies van de gemeente": advies van het college van burgemeester en schepenen vereist krachtens het BWRO;
7° "advies van de gemachtigde ambtenaar": advies van de ambtenaar van het Bestuur bedoeld in artikel 5 van het BWRO;
8° "fietssuggestiestrook": de fietsstrook, aangegeven met visgraatmarkering waarop auto's mogen rijden;
9° "beschermd goed" of "goed dat het voorwerp uitmaakt van een beschermingsmaatregel": monument, geheel van onroerende goederen, landschap of archeologisch opgravingsterrein dat beschermd is of op de bewaarlijst ingeschreven staat of dat het voorwerp uitmaakt van een procedure tot bescherming of tot inschrijving op de bewaarlijst, met toepassing van titel V van het BWRO;
10° "BWRO": het Brussels Wetboek van Ruimtelijke Ordening goedgekeurd bij besluit van de Regering van 9 april 2004 en bekrachtigd door de ordonnantie van 13 mei 2004;
11° "handelszaak": het geheel van lokalen, toegankelijk voor het publiek, waarin diensten worden verleend of roerende goederen worden verkocht, met inbegrip van de bijbehorende kantoren en lokalen;
12° "bijkomende werken onderworpen aan een stedenbouwkundige vergunning": werken uitgevoerd door dezelfde aanvrager en die gebeuren binnen de perimeter van een aanvraag tot stedenbouwkundige vergunning die in behandeling is, of die andere werken impliceren waarvoor een vergunning zou zijn vereist;
13° "energie uit hernieuwbare bronnen": energie uit niet-fossiele, hernieuwbare bronnen, met name windenergie, zonne-energie (thermische en fotovoltaïsche zonne-energie) en geothermische energie, [2 osmotische energie,]2 omgevingsenergie, getijdenenergie, golfenergie en andere energievormen uit de zee, hydro-elektrische energie, de biomassa, stortgassen, gassen uit afvalwaterzuiveringsinstallaties en biogas;
14° " muurfresco " : een kunstwerk verwezenlijkt op een gevel van een bouwwerk met artistiek karakter;
15° "woning": geheel van lokalen die voor de huisvesting of voor de bewoning door een of meer personen werden ontworpen, voor zover er geen andere bestemming wettelijk werd gevestigd, met inbegrip van rusthuizen en erkende of gesubsidieerde verblijfplaatsen, en met uitzondering van hotelinrichtingen;
16° "Minister": de Minister bevoegd voor stedenbouw en monumenten en landschappen;
17° "beschermde delen van een beschermd goed": bijzondere elementen of delen van een beschermd goed die specifiek beoogd worden door een beschermingsmaatregel;
18° "dakloze": de persoon, bedoeld in artikel 2, 1° van de Brusselse ordonnantie van 14 juni 2018 betreffende de noodhulp aan en de inschakeling van daklozen;
19° "gemarkeerd fietspad": het fietspad zoals gedefinieerd in artikel 74 van de Wegcode;
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-c2adae1cee1cda323e11772a (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
20° "GBP": Gewestelijk Bestemmingsplan;
21° "profiel": dwarse doorsnede tussen rooilijnen die dient om de structuur (technisch) en het gebruik (functioneel) van de weg te bepalen;
22° "project van tijdelijk gebruik als gevolg van een uitzonderlijke nood": project dat tijdelijke handelingen en werken impliceert, en als voorziening van collectief belang of van openbare dienst dient om een antwoord te bieden op een noodsituatie, een crisis of uitzonderlijke noden, en op initiatief van een publiekrechtelijk persoon;
23° "identieke restauratie": binnen de grenzen van het begrip restauratie als bedoeld in artikel 98, § 1, 11° van het BWRO, het opknappen volgens de regels van de kunst van een deel of het geheel van een beschermd goed als het erom gaat het goed in kwestie of de betrokken delen ervan te behouden in de laatst gekende hedendaagse toestand, zonder hun aanzicht te wijzigen en zonder de geringste wijziging van hun volume of materialen;
24° "historische restauratie": binnen de grenzen van het begrip restauratie als bedoeld in artikel 98, § 1, 11° van het BWRO, het opknappen volgens de regels van de kunst van een deel of het geheel van een beschermd goed als het erom gaat het te herstellen in een gekende staat daterend van vóór de laatst gekende hedendaagse staat van het goed in kwestie of de betrokken delen ervan, wat eventueel een wijziging van hun huidige aanzicht met zich mee kan brengen;
25° "DBDMH" : de Brusselse Hoofdstedelijke Dienst voor Brandweer en Dringende Medische Hulp zoals opgericht bij de ordonnantie van 19 juli 1990 houdende oprichting van de Brusselse Hoofdstedelijke Dienst voor Brandweer en Dringende Medische Hulp;
26° "vloeroppervlakte": som van de overdekte vloeren met een vrije hoogte van ten minste 2,20 meter van alle lokalen, behalve de lokalen gelegen beneden het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn.
De vloerafmetingen worden buitenwerks gemeten tussen de onbeklede buitenwanden van de gevelmuren, met dien verstande dat de vloeren worden geacht door te lopen, zonder rekening te houden met de onderbreking ervan door scheidingswanden en binnenmuren, of door kokers, trappenhuizen en liftschachten;
27° "onderhoudssnoei van hoogstambomen": snoeihandelingen die het voortbestaan van de boom niet in gevaar brengen en die gericht zijn op het regelmatig snoeien van een boom, met uitzondering van grondige snoei, teneinde de oorspronkelijke omvang, vorm en groeikracht van de boom te behouden, door dode of zieke takken van de boom af te zagen en door enkele van zijn gezonde en levende takken af te zagen, op voorwaarde dat:
* de gezonde en levende afgezaagde takken een omtrek van niet meer dan 22 cm hebben;
* OF de snoei niet leidt tot de verwijdering van meer dan een derde van de boomkruin verdeeld over heel de kroon;
* EN de snoei het silhouet van de boom niet verandert indien de boom waarop de snoei betrekking heeft, een opmerkelijke boom is;
28° "grondige snoei van hoogstambomen": de snoeihandelingen die het voortbestaan van een boom in gevaar kunnen brengen, zoals koppen, omzagen, sluiten, kroonverkleining, afsnijden van gesteltakken, aanpassingssnoei met verwijdering van een begrensd deel van de kroon om de kroon aan de plaatselijke omstandigheden aan te passen, omvormingssnoei waarbij de vorm van de kroon of de structuur en/of de samenstelling van de boomvegetatie ingrijpend wordt gewijzigd;
29° "extensief groendak": groendak waarop extensieve vegetatie groeit (mos, vetkruid, winterharde planten...), met een dun substraat dat weinig onderhoud vraagt, en met een hellingsgraad van 2 % tot 70 %, meestal ontoegankelijk of beperkt toegankelijk.]1
----------
(1)<BESL 2022-03-17/09, art. 2, 007; Inwerkingtreding : 30-04-2022>
(2)<BESL 2026-07-09/28, art. 6, 008; Inwerkingtreding : 20-08-2026>
TITEL II. - BEPALINGEN DIE VAN TOEPASSING ZIJN OP GOEDEREN DIE NIET HET VOORWERP ZIJN VAN EEN BESCHERMINGSMAATREGEL.
HOOFDSTUK I. - Tijdelijke installaties en werven.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-0e95b367331f279d2ec168fc (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 2. Dit hoofdstuk is van toepassing op de goederen die niet het voorwerp zijn van een beschermingsmaatregel.
Afdeling 2. [1 - Gemeenschappelijke bepalingen en verplichte kennisgevingen.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 4, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-eb380777c7ae2c5dbf8d9a47 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 22.Voor zover ze niet afwijken van een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvergunning zijn de volgende handelingen en werken vrijgesteld van het advies van de gemachtigde ambtenaar of, in het geval van een aanvraag ingediend overeenkomstig artikel [2 123/2 van het BWRO]2, van het advies van de gemeente :
1° de handelingen en werken waarvoor een vergunning wordt opgelegd door een stedenbouwkundige verordening, terwijl dit niet het geval is voor het " BWRO ";
2° de handelingen en werken inzake de bouw, verbouwing of wijziging aan de buitenkant van het gebouw :
- waarvoor noch het advies van de overlegcommissie noch de speciale regelen van openbaarmaking vereist zijn of deze slechts vereist zijn in toepassing van de voorschriften van een gemeentelijke stedenbouwkundige verordening of een bijzonder bestemmingsplan;
- en voor zover, indien er sprake is van een vergroting van de vloeroppervlakte, deze kleiner is dan 200 m2;
3° de bouw van een scheidingsmuur tussen twee eigendommen;
4° de plaatsing van schotelantennes of daarmee gelijkgestelde antennes voor de ontvangst van televisieprogramma's en voor privé-gebruik die niet in [3 artikel 21, 4°,]3 bedoeld zijn;
5° de plaatsing van zonne- of fotovoltaïsche [1 of daarmee gelijkgestelde]1 panelen die niet in [3 de artikelen 33/2, 1° en 2°, en 33/3, 1°, ]3 bedoeld zijn;
6° [1 mits aan de onder 2° opgesomde voorwaarden is voldaan]1 de wijzing van de kleur van andere gevels dan deze bedoeld in [3 artikel 21, 10°]3;
7° [1 mits aan de onder 2° opgesomde voorwaarden is voldaan]1 het cementeren en de wijziging van het materiaal voor de bekleding van andere gevels dan deze bedoeld in [3 artikel 21, 11°]3;
8° het aanleggen, per eigendom, van een niet overdekt sportterrein, voor zover het zich minstens op 3,00 meter van elke eigendomsgrens bevindt en de afmetingen ervan 45,00 x 25,00 meter niet overschrijden;
9° het niet ondergronds plaatsen van water- of brandstofketels, voor zover die installaties verbonden zijn met de infrastructuur die nodig is voor de inrichting van de eigendom en niet voor een handelsactiviteit bestemd zijn;
10° het gewoonlijk gebruik van een terrein voor :
a) de plaatsing van één enkele mobiele installatie die voor bewoning kan worden gebruikt;
b) de aanleg van een parkeer- of opslagzone voor minder dan 10 voertuigen of van een opslagplaats van minder dan 60 m3 schroot of materialen;
----------
(1)<BESL 2011-04-07/09, art. 16, 002; Inwerkingtreding : 21-05-2011>
(2)<BESL 2022-03-17/09, art. 34, 007; Inwerkingtreding : 30-04-2022>
(3)<BESL 2022-03-17/09, art. 34bis, 007; Inwerkingtreding : 30-04-2022>
Afdeling 3. - Handelingen en werken vrijgesteld van de medewerking van een architect.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-ea56402e727ca0623c3f48da (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 23.De medewerking van een architect is niet verplicht voor :
1° elk alleenstaand bijgebouw dat niet bestemd is voor bewoning, handel of industrie, onder de in artikel 21, 1°, b, vastgelegde voorwaarden;
2° het optrekken van afsluitingen of van een scheidingsmuur tussen twee eigendommen;
3° het plaatsen van antennes, masten, pylonen, windmolens en andere gelijksoortige structuren, alsook het plaatsen van schotelantennes of zonnecollectoren, voor zover ze niet de oplossing van een stabiliteitsprobleem inhouden;
4° het bouwen van een niet overdekt zwembad of sportterrein;
5° de wijziging van de openingen of ramen, voor zover deze niet de oplossing van een stabiliteitsprobleem inhoudt;
6° de onder artikel 98, § 1, 6°, 7°, 8°, 9° en 10° van het BWRO vermelde handelingen en werken;
[1 7° de isolatiewerken bedoeld in artikel 21/1.]1
----------
(1)<BESL 2022-03-17/09, art. 34ter, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK VIII. - Reclame en uithangborden.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-00497fea829106ce42467fa0 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 24. Dit hoofstuk is van toepassing op de reclame- en uithangborden.
Afdeling 1. - Handelingen en werken vrijgesteld van een stedenbouwkundige vergunning.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-c889e7848d8e8dcddba54c8b (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 20. Dit hoofdstuk is van toepassing op de inrichtingen constructies, verbouwingen en wijzigingen aan de buitenkant van het gebouw.
Afdeling 1. - Handelingen en werken vrijgesteld van een stedenbouwkundige vergunning.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-4fde1a6d29d3040e813bc005 (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 21.Voor zover ze niet afwijken van een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvergunning, worden de volgende handelingen en werken vrijgesteld van een stedenbouwkundige vergunning :
1° in het gebied voor koeren en tuinen en in de achteruitbouwstrook, voor zover er geen wijziging van het bodemreliëf van meer dan 50 cm uit voortvloeit :
a) de inrichtingen zoals wegen, terrassen, omheiningen evenals de plaatsing van voorzieningen voor huishoudelijk, recreatief of decoratief gebruik, overeenkomstig een bestemming van deze gebieden, voor zover :
- in de achteruitbouwstrook, hun totale hoogte niet meer bedraagt dan 1,00 m;
- in het gebied voor koeren en tuinen, hun totale hoogte niet meer bedraagt dan 3,00 m en het hellend vlak van 45° ten opzichte van de waterpaslijn dat loopt vanaf de top van de mandelige muren of, bij gebrek aan een muur, vanaf een hoogte van 1,50 m loodrecht op de mandelige grens, niet overschrijdt; deze hoogte kan op 4,50 m worden gebracht voor de plaatsing van toestellen die nodig zijn voor het uitoefenen van spelen, in een openbare groene ruimte of een voorziening van collectief belang of van openbare diensten zoals door het GBP bepaald;
- in het geval van water- of brandstofketels, mangaten, kanaliseringen, bekabelingen en individuele installaties voor waterinfiltratie of sanering, ze ondergronds worden geplaatst;
- in het geval van een niet overdekt zwembad, het zich in het gebied voor koeren en tuinen bevindt en de oppervlakte ervan niet meer dan 20 m2 bedraagt. Het zwembad moet daarenboven op een afstand van minstens 2 meter van de aanpalende eigendommen gelegen zijn;
- in het geval van een siervijver, deze zich in het gebied voor koeren en tuinen bevindt en de oppervlakte ervan niet meer dan 20 m2 bedraagt. De siervijver moet daarenboven op een afstand van minstens 2 meter van de aanpalende eigendommen gelegen zijn;
b) de constructie van een nevengebouw, vrijstaand van het hoofd- of de bijgebouwen en dat niet voor bewoning bestemd is, voor zover :
- het in het gebied voor koeren en tuinen gelegen is;
- de oppervlakte ervan, met inbegrip van het projectievlak van het dak op de grond, niet meer dan 9 m2 bedraagt;
- de totale hoogte niet meer dan 3,00 m bedraagt en het hellend vlak van 45° ten opzichte van de waterpaslijn dat loopt vanaf de top van de mandelige muren of, bij gebrek aan een muur, vanaf een hoogte van 1,50 m loodrecht op de mandelige grens, niet overschrijdt;
2° op een dak met een helling van minder dan 45° ten opzichte van de waterpaslijn, de plaatsing van lichtkoepels, dakvensters of glasramen die in het vlak van het dak zijn gerealiseerd, voor zover :
- wanneer het om een hellend dak gaat, hun gecumuleerde oppervlakte niet meer bedraagt dan 20 % van de dakhelling;
3° [5 ...]5
[5 3°]5de plaatsing [5 of de verwijdering]5, tegen de gevel, van technisch of decoratief materieel [5 ...]5 zoals huisnummers, bellen, diverse kasten met een verticale oppervlakte van minder dan 0,1 m2, steunen voor klimplanten of bloembakken, installatie voor buitenverlichting, brievenbussen, asbakken, evenals naamplaten voor vrije beroepen en gedenk- of historische platen, voor zover hun uitsprong minder bedraagt dan 12 cm;
[5 4°]5 de plaatsing van schotelantennes of daarmee gelijkgestelde antennes voor de ontvangst van televisieprogramma's en voor privé-gebruik, voor zover ze niet zichtbaar zijn vanaf de openbare ruimte [2 en ze zich niet op minder dan 10 meter van een beschermd goed bevinden]2 :
- ofwel op het dak wanneer ze dezelfde kleur als de gevel hebben of doorschijnend zijn;
- ofwel tegen de gevel, wanneer ze dezelfde kleur als de gevel hebben of doorschijnend zijn;
- en hun oppervlakte 40 d m2 of minder bedraagt.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-8c1fe541d3168cad2da40c76 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
[5 5°]5 de verwijdering van schotelantennes of daarmee gelijkgestelde antennes;
[5 6°]5 de plaatsing [5 of de verwijdering]5 van schoorstenen of luchtkokers voor huishoudelijk gebruik, regenpijpen, markiezen, luiken, voor zover die inrichtingen niet zichtbaar zijn vanaf de openbare ruimte;
[5 7°]5 de vervanging van ramen, glaswerk, winkelramen, inkomdeuren, inrij- en garagepoorten, voor zover :
- de oorspronkelijke vormen, met inbegrip van de welvingen, zichtbare indelingen en de raamstijlen en -vleugels behouden blijven;
- het architecturaal aanzicht van het gebouw niet gewijzigd wordt;
[5 8°]5 het aanbrengen, wegwerken of wijzigen van openingen en ramen, voor zover :
- de desbetreffende gevel niet gelegen is in de vrijwaringszone van een goed dat beschermd is of waarvoor de procedure tot bescherming loopt;
- deze openingen niet zichtbaar zijn vanaf de openbare ruimte;
- de werken [5 geen stabiliteitswerken inhouden]5.
[5 9°]5 de plaatsing, vervanging of verwijdering van kasten voor rolluiken of zonneschermen gelegen op de gelijkvloerse verdieping van een handelszaak, voor zover deze niet meer dan 12 cm uitsteken ten opzichte van de gevel, de breedte van de inrichting de vensteropening niet overschrijdt, en de desbetreffende gevel niet gelegen is in de vrijwaringszone van een goed dat beschermd is of waarvoor de procedure tot bescherming loopt;
[5 10°]5 [5 de wijziging van de kleur van een gevel of de uitvoering van een muurschildering op een gevel, voor zover het niet de voorgevel betreft en de betreffende gevel niet op minder dan 20 meter van een beschermd goed staat;]5
[5 11°]5 het cementeren en de wijziging van het materiaal voor de bekleding van de gevels die niet zichtbaar zijn vanaf de openbare ruimte, voor zover de desbetreffende gevel niet gelegen is in de vrijwaringszone van een goed dat beschermd is of waarvoor de procedure tot bescherming loopt;
[3 13° [5 ...]5
[5 12°]5 [5 de plaatsing van bewakingscamera's tegen een bestaande gevel of topgevel voor zover :
- deze het architecturale aanzicht van het gebouw of dat van de mandelige gebouwen niet ontsieren;
- ze dezelfde kleur hebben als de bekleding van de gevel of de topgevel;
- ze een uitsprong hebben van minder dan 12 cm indien ze lager geplaatst worden dan 4 meter boven de grond;]5]3
[4 15° [5 ...]5]4
----------
(1)<BESL 2011-04-07/09, art. 12, 002; Inwerkingtreding : 21-05-2011>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-0fc3876de3f1eb27b73cb973 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
(2)<BESL 2011-04-07/09, art. 13, 002; Inwerkingtreding : 21-05-2011>
(3)<BESL 2011-04-07/09, art. 15, 002; Inwerkingtreding : 21-05-2011>
(4)<BESL 2014-05-23/12, art. 1, 006; Inwerkingtreding : 05-09-2014>
(5)<BESL 2022-03-17/09, art. 26, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-ce7fcf1f81da0c2b3b71390e (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 21/1. [1 Voor zover ze niet afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, worden de volgende handelingen en werken vrijgesteld van een stedenbouwkundige vergunning op voorwaarde dat ze geen stabiliteitswerken inhouden:
1° de plaatsing, op het hellend dak, van een isolatie en van bijhorende afwerkingsbekledingen, evenals van de noodzakelijke verbindingsstukken, voor zover:
* de materialen en kleuren van de oorspronkelijke afwerkingsbekleding worden behouden;
* de plaatsing niet tot een vermindering leidt van de netto lichtdoorlatende oppervlakte van het vertrek dat regelmatig bestemd is als woning onder het dak;
* de handelingen en werken geen betrekking hebben op een goed dat zich op minder dan 20 m van een beschermd goed bevindt;
2° de vervanging van de bekleding van een plat dak, evenals de eventuele verhoging ervan, om isolatie, een dak met een tijdelijke buffercapaciteit van regenwater, of een niet-toegankelijk extensief groendak te kunnen plaatsen;
3° de plaatsing van isolatie en een afwerkingsbekleding, evenals van de noodzakelijke verbindingsstukken op een mandelige muur of een gevel die niet zichtbaar is vanaf de openbare ruimte, voor zover de handelingen en werken geen betrekking hebben op een goed dat zich op minder dan 20 m van een beschermd goed bevindt.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 27, 007; Inwerkingtreding : 30-04-2022>
Afdeling 1bis. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen voorgeschreven bij artikel 237 van het BWRO, van de speciale regelen van openbaarmaking, van het advies van de gemachtigde ambtenaar en van het advies van Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 28, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-04b46c697b514cd6e7709021 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 21/2. [1 Zelfs als ze een afwijking inhoudt van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, wordt de plaatsing van een isolatie en van bijhorende afwerkingsbekleding, evenals van de noodzakelijke verbindingsstukken, op een mandelige muur of een gevel die vanaf de openbare ruimte zichtbaar is, vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen voorgeschreven bij artikel 237 van het BWRO, van de speciale regelen van openbaarmaking, van het advies van de gemachtigde ambtenaar of van de gemeente en van het advies van Leefmilieu Brussel, voor zover:
* de overschrijding aan de voorgevels aan de straat niet groter is dan 0,14 m;
* de overschrijding aan de zijgrenzen van het terrein niet groter is dan 0,30 m;
* de handelingen en werken geen betrekking hebben op een goed dat zich op minder dan 20 m van een beschermd goed bevindt.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 29, 007; Inwerkingtreding : 30-04-2022>
Afdeling 1ter. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen voorgeschreven bij artikel 237 van het BWRO, van de speciale regelen van openbaarmaking, van het advies van de gemachtigde ambtenaar of van de gemeente.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 30, 007; Inwerkingtreding : 09-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-951dad7813f780a083785661 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 4/1.[1 Zelfs indien ze [2 ...]2 afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, zijn " modulaire " bouwwerken bestemd voor de gewestelijke openbare huisvesting in de zin van artikel 2, § 2 van de Brusselse Huisvestingscode van tijdelijke aard voor een termijn van [2 vijf jaar,]2 vrijgesteld van het advies [2 van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO,]2 evenals van de speciale regelen van openbaarmaking en van het advies van de overlegcommissie . " Deze woningen zijn bestemd voor het tijdelijke onthaal van de bewoners die het voorwerp uitmaken van renovatiewerkenen dit gedurende de duur van de werken.]1
----------
(1)<Ingevoegd bij BESL 2014-06-25/04, art. 4, 005; Inwerkingtreding : 05-09-2014>
(2)<BESL 2022-03-17/09, art. 10, 007; Inwerkingtreding : 30-04-2022>
Afdeling 3. [1 - Handelingen en werken vrijgesteld van het advies van de overlegcommissie, van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO, van het openbaar onderzoek, van het advies van de gemachtigde ambtenaar of van de gemeente, van de medewerking van een architect en van het advies van Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 11, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-a3d2c3a76695614b9abacfe3 (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 4/1/1. [1 Voor zover ze niet afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, worden volgende handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, voorgeschreven bij artikel 237 van het BWRO, van een openbaar onderzoek, van het advies van de gemachtigde ambtenaar of van de gemeente, van de medewerking van een architect en van het advies van Leefmilieu Brussel:
1° de plaatsing van vaste installaties van het modulaire en/of lichte type, om een activiteit voort te zetten die plaatsvindt in een gebouw dat het voorwerp van werken uitmaakt, gedurende de hele werf;
2° de plaatsing van uithang- of reclameborden op de omheiningen of op de werfzeilen van het stedenbouwkundige project dat op het perceel loopt of die verband houden met de culturele activiteit of de activiteit van openbaar belang van het gebouw waarop de werken betrekking hebben, tijdens de duur van de werken indien deze langer dan zes maanden duren.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 12, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK III. - Handelingen en werken aan wegen.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-21fe23f1cbda8418867e241c (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 5. Dit hoofdstuk is van toepassing op de handelingen en werken aan wegen
Afdeling 1. [1 - Handelingen en werken vrijgesteld van een stedenbouwkundige vergunning]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 13, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-f1ab2392814b4b65766fd8e6 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 32.Voor zover ze niet afwijken van een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvergunning, zijn de volgende handelingen en werken vrijgesteld van een stedenbouwkundige vergunning :
1° [2 de onderhoudssnoei van hoogstammen;]2
2° [2 buiten groengebied met hoogbiologische waarde, groengebied en Natura 2000-gebied, het vellen van hoogstammen die dood zijn of in slechte gezondheid verkeren;]2
[2 2bis° in alle zones:
- de handelingen en werken conform de toepassing van een beheerplan of van een beheerreglement, aangenomen in uitvoering van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, of van een plan van aanleg met toepassing van het Boswetboek, met inbegrip van het vellen van hoogstammen;
- de plaatsing van voorzieningen voor het waterbeheer die de bodem geenszins ondoorlaatbaar maakt en die tijdelijke wateropslag, en de doorlaatbaarheid van de bodems mogelijk maakt, in de eerste plaats door middel van beplanting, en bij het ontbreken hiervan op minerale wijze;]2
3° in de groengebieden, zoals bepaald in het gewestelijk bestemmingsplan, met uitzondering van de gebieden met hoogbiologische waarde, de wijziging van het wegdek, de plaatsing en de vervanging van banken, tafels, vuilnisbakken, plantenbakken, de restauratie van de oevers van vijvers en rivieren of de wijziging van het waterniveau van vijvers;
4° [1 op een bestaand speelplein, de plaatsing, de vervanging]1 en/of de verwijdering van de speelvoorzieningen voor kinderen.
----------
(1)<BESL 2011-04-07/09, art. 28, 002; Inwerkingtreding : 21-05-2011>
(2)<BESL 2022-03-17/09, art. 38, 007; Inwerkingtreding : 30-04-2022>
Afdeling 1bis. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen voorgeschreven bij artikel 237 van het BWRO, van een openbaar onderzoek, van het advies van de gemachtigde ambtenaar of van de gemeente, van het advies van de overlegcommissie, en van de medewerking van een architect.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 39, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-7303f2cee5669f7f83ad1af7 (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 32/1. [1 Voor zover ze niet afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, worden volgende handelingen en werken vrijgesteld van het advies van de overlegcommissie, van het advies van de Koninklijke Commissie voor Monumenten en Landschappen voorgeschreven bij artikel 237 van het BWRO, van een openbaar onderzoek, van het advies van de gemachtigde ambtenaar of van de gemeente en van de medewerking van een architect:
1° het grondig snoeien van een hoogstam;
2° in groengebied met hoogbiologische waarde, in groengebied en Natura 2000-gebied, het vellen van hoogstammen die dood zijn of in slechte gezondheid verkeren;
3° de wijziging van de bodem die het voortbestaan van een hoogstamboom in gevaar kan brengen doordat deze wijziging plaatsvindt binnen een omtrek van de boom die overeenkomt met viermaal de diameter van de stam gemeten op een hoogte van 1,5 m, zoals het ondoorlaatbaar maken van de grond, bodemverdichting, afgraven van de bodem tot een diepte van meer dan dertig centimeter, overbelasting van de bodem tot boven het niveau van de bodem vóór de werkzaamheden, afgraving of opvulling die leidt tot het afsnijden van de wortels of het ingraven van de wortelhals;
4° de bouw of de plaatsing van sanitair voor het publiek en toegankelijk voor personen met een beperkte mobiliteit, voor zover:
* hun oppervlakte 9 m2 niet overschrijdt;
* de onmiddellijke omgeving van de constructie een harde bestrating heeft;
* een vuilnisbak in de onmiddellijke nabijheid wordt geplaatst.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 40, 007; Inwerkingtreding : 30-04-2022>
Afdeling 2. - Handelingen en werken vrijgesteld van het advies van de gemachtigde ambtenaar of van het advies van de gemeente.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-bb06dd5292c261fe8ad6b5b5 (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0)

```text
Art. 33.Voor zover ze niet afwijken van een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvergunning, zijn de volgende handelingen en werken vrijgesteld van het advies van de gemachtigde ambtenaar of, in het geval van een aanvraag ingediend overeenkomstig artikel [2 123/2 van het BWRO]2, van het voorafgaand advies van het college van burgemeester en schepenen :
1° de aanlegwerken overeenkomstig de gewoonlijke bestemming van een tuin, die krachtens artikel 21, 1° niet vrijgesteld zijn van de vergunning;
2° het vellen van hoogstammen dat krachtens [1 artikel 32, 1° en 2°]1 niet van stedenbouwkundige vergunning is vrijgesteld;
3° de bouw van een ander zwembad dan dat bedoeld onder artikel 21, 1°;
4° in de groengebieden, de parkgebieden zoals bepaald in het gewestelijk bestemmingsplan of de begraafplaatsgebieden zoals bepaald in het gewestelijk bestemmingsplan, het tracé van de wegen, de plaatsing en de vervanging van openbare verlichtingsinstallaties.
----------
(1)<BESL 2011-04-07/09, art. 29, 002; Inwerkingtreding : 21-05-2011>
(2)<BESL 2022-03-17/09, art. 40bis, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK XI. [1 - Energie uit hernieuwbare bronnen.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 41, 007; Inwerkingtreding : 09-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-caf8e26458cf33da772f752f (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 2/3. [1 De vrijstellingen van het advies van de overlegcommissie, van het openbaar onderzoek en van het advies van de gemachtigde ambtenaar, niettegenstaande het feit dat de betreffende handelingen en werken een afwijking impliceren van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, doen geen afbreuk aan en stellen niet vrij van de toepassing van artikel 126, § 10, van het BWRO.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 4, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-88ea535575bf5d8228de593e (cited by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 2/4. [1 De lijst van vrijstellingen van de huidige titel is niet van toepassing op de handelingen en werken, opgenomen in de bijlagen A en B van het BWRO, evenmin als, wat hoofdstuk Ibis betreft, op de handelingen en werken opgenomen in de bijlagen I en II van de richtlijn 2011/92/EU van het Europees Parlement en de Raad van 13 december 2011 betreffende de milieueffectbeoordeling van bepaalde openbare en particuliere projecten.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 4, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK Ibis. [1 - Tijdelijke handelingen en werken.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 5, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-02691b0302e8e5dcaddd0edb (context by lk-0e443b7a-a838-49e6-bc39-aef11b96edf0, lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 2/5. [1 Dit hoofdstuk is van toepassing op tijdelijke handelingen en werken.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 5, 007; Inwerkingtreding : 30-04-2022>
Afdeling 1. [1 - Handelingen en werken vrijgesteld van stedenbouwkundige vergunning.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 5, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-843086a326e43747f3127256 (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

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
Dossiernummer : 2008111337
Naar boven
Naar boven
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-74ac8d96c29d746356e25aa4 (cited by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Titel
2008031599
13 NOVEMBER 2008. - [Besluit van de Brusselse Hoofdstedelijke Regering van 13 november 2008 tot bepaling van de handelingen en werken die vrijgesteld zijn van een stedenbouwkundige vergunning, van het advies van de gemachtigde ambtenaar, van de gemeente, van de Koninklijke Commissie voor Monumenten en Landschappen, van Brussel Mobiliteit, van Leefmilieu Brussel, van de overlegcommissie, evenals van de speciale regelen van openbaarmaking of van de medewerking van een architect] <BESL 2022-03-17/09, art. 1, 007; Inwerkingtreding : 30-04-2022> <BESL 2011-04-07/09, art. 31, 002; Inwerkingtreding : 21-05-2011>(NOTA : Raadpleging van vroegere versies vanaf 02-12-2008 en tekstbijwerking tot 10-08-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 december 2008
Nummer: 2008031599
bladzijde: 63257
Dossiernummer: 2008-11-13/37
Inwerkingtreding : 12 december 2008
Deze tekst wijzigt de volgende tekst:
2003031346
7 gearchiveerde versies
5 uitvoeringbesluiten
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-26926864abd3fbeadcc0d0cd (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Inhoudstafel
TITEL I. - DEFINITIES.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-d4b57a028a72d89856fcbd56 (cited by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 10/1. [1 De handelingen en werken voor de plaatsing of de verwijdering van interieurvoorzieningen en de handelingen en werken voor verbouwings- en inrichtingswerken binnen het gebouw die niet beantwoorden aan de voorwaarden, voorzien in de artikelen 9 en 10, worden vrijgesteld van het advies van de gemachtigde ambtenaar en van de gemeente, van het advies van de overlegcommissie, bedoeld in artikel 207, § 3 van het BWRO betreffende de goederen die werden opgenomen in de inventaris van het bouwkundige erfgoed, en van de medewerking van een architect, voor zover ze:
* geen stabiliteitswerken inhouden;
* niet leiden tot de wijziging van het bouwvolume of tot de wijziging van de architecturale aanblik van het gebouw;
* niet onderworpen zijn aan het advies van de overlegcommissie en/of een openbaar onderzoek, of enkel vereist zijn met toepassing van artikel 207 van het BWRO of op basis van de bepalingen van een stedenbouwkundige verordening, een bestemmingsplan of een richtplan van aanleg.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 21, 007; Inwerkingtreding : 30-04-2022>
Afdeling 3. - Handelingen en werken vrijgesteld van de medewerking van een architect.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-ee2bd35eac5e8123a6e5eb77 (cited by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 11.De medewerking van een architect is niet vereist voor de verbouwingswerken binnen het gebouw en de inrichtingswerken voor lokalen, voor zover [1 geen stabiliteitswerken]1 en evenmin een wijziging van het bouwvolume of het architecturaal aanzicht inhoude.
----------
(1)<BESL 2022-03-17/09, art. 21bis, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK V. - De bestemmingsveranderingen en de gebruiksveranderingen onderworpen aan een vergunning.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-33993cc7479d1abd9722e332 (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 12. Dit hoofdstuk is van toepassing op de Bestemmingsveranderingen en de gebruiksveranderingen onderworpen aan een vergunning.
Afdeling 1. - Handelingen en werken vrijgesteld van een stedenbouwkundige vergunning.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-2e67e56ba7978d259f4a842d (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 10.De handelingen en werken inzake verbouwing en inrichting binnen het gebouw worden vrijgesteld van het advies van de gemachtigde ambtenaar of, in het geval van een aanvraag ingediend overeenkomstig artikel [1 123/2 van het BWRO]1, van het advies van de gemeente, voor zover :
1° ze geen afwijking op een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvergunning inhouden;
2° ze noch het advies van de overlegcommissie noch de speciale regelen van openbaarmaking vereisen of deze slechts vereist zijn in toepassing van de voorschriften van een gemeentelijke stedenbouwkundige verordening of een bijzonder bestemmingsplan;
3° indien er sprake is van een vergroting van de vloeroppervlakte, deze niet groter is dan 200 m2;
----------
(1)<BESL 2022-03-17/09, art. 19bis, 007; Inwerkingtreding : 30-04-2022>
Afdeling 2bis. [1 - Handelingen en werken vrijgesteld van het advies van de gemachtigde ambtenaar of van de gemeente, van het advies van de overlegcommissie, bedoeld in artikel 207, § 3 van het BWRO met betrekking tot de goederen die werden opgenomen in de inventaris van het onroerend erfgoed, en van de medewerking van een architect.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 20, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-d795a82bbeae99ce20d3a557 (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 14/1.[1 De bestemmingswijzigingen van een plat dak tot een terras worden vrijgesteld [2 van het advies van de Koninklijke Commissie voor Monumenten en Landschappen voorgeschreven bij artikel 237 van het BWRO, van het advies van de gemachtigde ambtenaar of van de gemeente, van het advies van de overlegcommissie en van het advies van Leefmilieu Brussel]2, voor zover deze geen enkele afwijking van een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvergunning met zich meebrengen.]1
----------
(1)<Ingevoegd bij BESL 2011-04-07/09, art. 10, 002; Inwerkingtreding : 21-05-2011>
(2)<BESL 2022-03-17/09, art. 25ter, 007; Inwerkingtreding : 30-04-2022>
Afdeling 3. - Handelingen en werken vrijgesteld van de medewerking van een architect.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-ec5fa4e20c2c23dc599c0837 (cited by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 15.De medewerking van een architect is niet verplicht voor de wijziging van gebruik onderworpen aan een vergunning of van bestemming van het geheel of van een deel van een goed indien voor deze wijziging geen werken vereist zijn of indien de verbouwingswerken binnen het gebouw en de werken voor de inrichting van lokalen [1 geen stabiliteitswerken]1 inhouden.
----------
(1)<BESL 2022-03-17/09, art. 25quater, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK VI. - Afbraak zonder wederopbouw.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-f548c591b81d7d17d55a829b (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 16. Dit hoofdstuk is van toepassing op de afbraak zonder wederopbouw.
Afdeling 1. - Handelingen en werken vrijgesteld van een stedenbouwkundige vergunning.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-7d342304ce20278832ba6c5f (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 13.Voor zover ze niet afwijken van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning [1 en dat ze niet de uitvoering vereisen van werken die onderworpen zijn aan een stedenbouwkundige vergunning]1, worden de volgende handelingen en werken vrijgesteld van een stedenbouwkundige vergunning :
1° [1 de bestemmingswijziging van een deel van een woning om er de activiteit van een vrij beroep onder te brengen, met inbegrip van de medische en de paramedische beroepen,van een bedrijf voor de levering van intellectuele diensten, voor de levering van materiële diensten en/of immateriële goederen die afzonderlijk worden uitgeoefend, zonder afbreuk aan het uitvoerende personeel, of voor individuele lessen voor zover deze activiteiten horen bij de hoofdverblijfplaats van de persoon die de activiteit uitoefent of bij de hoofdverblijfplaats van een van de vennoten of bestuurders van de rechtspersoon die deze activiteit uitoefent, en dat de vloeroppervlakte die voor deze activiteiten bestemd wordt:
* hetzij kleiner is dan of gelijk is aan 75 m2;
* hetzij groter is dan 75 m2 en kleiner is dan of gelijk is aan 200 m2, voor zover in dit geval de vloeroppervlakte wordt beperkt tot 45 % van de totale woningoppervlakte;]1
2° de wijziging van de bestemming in de bouw- of stedenbouwkundige vergunning vermelde bestemming van een of bepaalde voor huisvesting bestemde kamers op voorwaarde dat deze kamers voor huisvesting bestemd blijven en dat het aantal of de indeling van de woningen niet gewijzigd zouden worden.
----------
(1)<BESL 2022-03-17/09, art. 22, 007; Inwerkingtreding : 30-04-2022>
Afdeling 1bis. [1 - Handelingen en werken vrijgesteld van het advies van de gemachtigde ambtenaar of van de gemeente, van de speciale regelen van openbaarmaking, van het advies van de overlegcommissie bedoeld in artikel 207, § 3 van het BWRO met betrekking tot de goederen die werden opgenomen in de inventaris van het onroerende erfgoed, en van de medewerking van een architect.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 23, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-3a4499a667118a09effc51e9 (cited by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 13/1. [1 Indien ze geen enkele afwijking inhouden van een bestemmingsplan, van een stedenbouwkundige verordening of van een verkavelingsvergunning, en geen werken vergen die een stedenbouwkundige vergunning vereisen, worden de bestemmings- of gebruikswijzigingen van het hele goed of van een deel ervan waarvoor een vergunning nodig is, vrijgesteld van het advies van de gemachtigde ambtenaar of van de gemeente, van het openbaar onderzoek, van het advies van de overlegcommissie en van de medewerking van een architect, voor zover:
* deze wijzigingen enkel onderworpen zijn aan het advies van de overlegcommissie en/of aan een openbaar onderzoek met toepassing van de bepalingen van een stedenbouwkundige verordening, een bestemmingsplan of een richtplan van aanleg,
* en de vloeroppervlakte waarop de verandering plaatsvindt, kleiner is dan 200 m2.]1
----------
(1)<Ingevoegd bij BESL 2022-03-17/09, art. 24, 007; Inwerkingtreding : 30-04-2022>
Afdeling 2. [1 - Handelingen en werken vrijgesteld van het advies van de Koninklijke Commissie voor Monumenten en Landschappen, vereist bij artikel 237 van het BWRO, van het advies van de gemachtigde ambtenaar of van het advies van de gemeente, van het advies van de overlegcommissie en van het advies van Leefmilieu Brussel.]1
----------
(1)<BESL 2022-03-17/09, art. 25, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-56025e1d84d6d47b7375571a (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 14.
<Opgeheven bij BESL 2022-03-17/09, art. 25bis, 007; Inwerkingtreding : 30-04-2022>
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-9a8ed2f96ff3b8f7b7c3e7b2 (context by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 18.De afbraak van bijgebouwen zonder wederopbouw niet bedoeld door [1 artikel 17]1 wordt vrijgesteld van het advies van de gemachtigde ambtenaar of, in het geval van een aanvraag ingediend overeenkomstig artikel [2 123/2 van het BWRO]2, van het advies van de gemeente, voor zover :
1° dit geen afwijking inhoudt op een bestemmingsplan, een stedenbouwkundige verordening of een verkavelingsvegunning;
2° de bij deze afbraak betrokken vloeroppervlakte niet meer bedraagt dan 200 m2;
----------
(1)<BESL 2011-04-07/09, art. 11, 002; Inwerkingtreding : 21-05-2011>
(2)<BESL 2022-03-17/09, art. 25quinquies, 007; Inwerkingtreding : 30-04-2022>
Afdeling 3. - Handelingen en werken vrijgesteld van de medewerking van een architect.
```

### brussels-permit-architect-exemption-decree-2008-11-13 p-87b72179196eebe833f76f04 (cited by lk-74bd296f-1606-40b8-a761-b8ea6e159d91)

```text
Art. 19.De medewerking van een architect is niet vereist voor de afbraak van aan het hoofdgebouw toegevoegde bijgebouwen, ertegen of vrijstaand, voor zover deze [1 geen stabiliteitswerken]1 voor de behouden gebouwen inhoudt.
----------
(1)<BESL 2022-03-17/09, art. 25quater, 007; Inwerkingtreding : 30-04-2022>
HOOFDSTUK VII. - Inrichtingen, constructies, verbouwingen en wijzigingen aan de buitenkant van het gebouw.
```

### brussels-pesticides-ordinance-2013-06-20 p-3774fafcbc0b9839e628f5ac (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff)

```text
Art. 21. § 1. De Regering stelt de lijst op van de risico-indicatoren bedoeld om het gebruik van pesticiden op te volgen.
§ 2. Ze wijst met name de prioritaire punten aan, zoals werkzame stoffen, teelten, gebieden of praktijken die een specifieke aandacht vereisten, net als de goede praktijken die als voorbeeld genoemd kunnen worden om de doelstellingen van deze ordonnantie te bereiken.
HOOFDSTUK 8. - Strafsancties
```

### brussels-pesticides-ordinance-2013-06-20 p-2e55146f8688f0cda92cdeec (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff)

```text
Art. 22.Wordt bestraft [1 de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
a) de artikelen 6 tot en met 12 van de ordonnantie en de uitvoeringsbesluiten schendt;
b) onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;
c) de voorschriften niet naleeft inzake de hantering en opslag van pesticiden, net als de verwerking van de verpakking en restanten van producten gedefinieerd in de artikelen 19 en 20 van de ordonnantie en de uitvoeringsbesluiten.
----------
(1)<ORD 2014-05-08/54, art. 132, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
HOOFDSTUK 9. - Vergoedingen
```

### brussels-pesticides-ordinance-2013-06-20 p-424575264146dd2b902e9266 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff)

```text
Art. 23. De Regering kan een vergoeding opleggen bedoeld tot dekking voor de werkelijke kosten voor de organisatie van het basisexamen en de opleidingen bedoeld in de artikelen 13 tot en met 16 van deze ordonnantie en de uitvoeringsbesluiten.
HOOFDSTUK 10. - Wijzigings-, opheffings- en slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 19. § 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, § 1, 1° tot 6° van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 21. De minister die bevoegd is voor Leefmilieu, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Opleidingsprogramma.
(Beeld niet opgenomen om technische redenen, zie B.St. van 09-05-2017, p. 55602)
Art. N2. Bijlage 2. - Modaliteiten voor de organisatie van basisopleidingen en aanvullende opleidingsactiviteiten
Deel A. - Opstellen van het lesmateriaal 1. Het Instituut stelt voor elk type fytolicentie een syllabus samen die de stof opgenomen in het bijhorende opleidingsprogramma behandelt.
2. De syllabus wordt op een zodanige manier opgesteld dat elke themamodule apart gestudeerd kan worden; de syllabi voor module P3 zijn evenwel opgemaakt als aanvulling op de modules P2. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van het type fytolicentie in kwestie. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
3. Het Instituut voorziet ook aanvullend didactisch materiaal, zoals slideshows en multimediapresentaties, die de inhoud uit de syllabi op een overzichtelijke en visuele wijze voorstellen.
4. Voorts zal het Instituut de syllabi en al het didactisch materiaal regelmatig actualiseren, in functie van de ontwikkelingen binnen de betreffende materie en in het bijzonder van de wetenschappelijke en technische vooruitgang. Desgevallend licht het de opleidingsinstellingen erover in dat er een nieuwe versie van de syllabi en van het didactisch materiaal beschikbaar is.
5. Het Instituut stelt de syllabi en het bijhorende didactische materiaal vrij ter beschikking op zijn website.
Deel B. - Organisatie van de basisopleidingen 1. De opleidingsinstelling gebruikt uitsluitend de syllabi die het Instituut aanbiedt op zijn website. Die syllabi waarborgen de eenvormigheid van de inhoud van de basisopleidingen erkend door het Brussels Hoofdstedelijk Gewest en mogen niet gewijzigd worden.
2. De opleidingsinstelling mag wel het didactisch materiaal dat het Instituut aanbiedt, aanpassen. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling mag, op uitnodiging van het Instituut, suggereren welke aanpassingen ze eventueel als nodig acht aan de syllabi en aan het didactisch materiaal dat haar ter beschikking is gesteld.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele opleiding, door herhaaldelijk en op de manier die zij als de meest efficiënte beschouwt, de aanwezigheden op te nemen.
5. De opleidingsinstelling mag de opleidingen P2 "Professioneel gebruik" en P3 "Distributie/Voorlichting" gelijktijdig organiseren voor de gemeenschappelijke modules.
Deel C. - Organisatie van aanvullende opleidingsactiviteiten 1. De opleidingsinstelling maakt schriftelijk lesmateriaal op voor de opleidingsactiviteit die ze inricht. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van de activiteit. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
2. Bij herhaling van een activiteit met naleving van de erkenningsvoorwaarden, houdt de opleidingsinstelling het schriftelijk lesmateriaal actueel, teneinde rekening te houden met de ontwikkelingen binnen de materie, in het bijzonder met de wetenschappelijke en technische vooruitgang. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling stelt het schriftelijke lesmateriaal ter beschikking van de deelnemers voorafgaand aan en uiterlijk bij het begin van de activiteit. Bijkomend schriftelijk materiaal, zoals verslagen van gesprekken of handelingen van colloquia, kunnen tevens ter beschikking worden gesteld van de deelnemers tot 60 werkdagen na de activiteit.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele activiteit, door de aanwezigheden op te nemen bij het begin en het einde ervan, op de manier die zij als de meest efficiënte beschouwt.
5. De opleidingsinstelling bezorgt een kopie van het schriftelijke lesmateriaal aan het Instituut, dat het ter beschikking stelt op zijn website.
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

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
Dossiernummer : 2017033118
Naar boven
Naar boven
```

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Titel
2017011564
31 MAART 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 9 mei 2017
Nummer: 2017011564
bladzijde: 55593
Dossiernummer: 2017-03-31/18
Inwerkingtreding : 19 mei 2017
Deze tekst wijzigt de volgende tekst:
2013031469
```

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van geïntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 13. § 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
§ 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 14. § 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
§ 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
§ 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-34a0f060d14d5696b9b7cb32 (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 31. Om in aanmerking te komen voor een toekenning van een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik ", " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ", moet de aanvrager de volgende voorwaarden verenigen :
1° een natuurlijk persoon zijn;
2° meerderjarig zijn;
3° een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de bepaalde fytolicentie omvat.
De grondige kennis wordt aangetoond door middel van slagen voor een examen dat deze onderwerpen omhelst of door middel van het behalen van een diploma of getuigschrift dat deze onderwerpen omhelst.
Een persoon die niet slaagt voor het examen kan zich slechts opnieuw voor dit examen aanbieden nadat hij de in artikel 33 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
Indien het succesvol afgelegde examen of het behaalde diploma of getuigschrift langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een bepaalde fytolicentie werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten, naargelang de fytolicentie die wordt aangevraagd, aan te tonen.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-3b29656c30d8fcd8d5f76907 (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 32.[1 Om in aanmerking te komen voor een toekenning van een fytolicentie " Specifiek professioneel gebruik ", moet de aanvrager de volgende voorwaarden verenigen :
1° een natuurlijk persoon zijn;
2° minstens eenentwintig jaar oud zijn;
3° een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de fytolicentie " Specifiek professioneel gebruik " omvat;
4° beschikken over een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :
a) een ambtenaar van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu;
b) een ambtenaar van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze jury kan een beroep doen op de medewerking van andere bevoegde personen.
De Dienst regelt de inrichting, de samenstelling en de werking van de jury alsmede de wijze waarop het examen verloopt.
Indien het succesvol afgelegde examen langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een fytolicentie " Specifiek professioneel gebruik " werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten aan te tonen.]1
----------
(1)<KB 2019-02-27/20, art. 11, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-8500c178114b0084da7cbfeb (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 33.[1 De basisopleiding betreffende de fytolicentie "Distributie/Voorlichting producten voor niet-professioneel gebruik", "Assistent professioneel gebruik", "Professioneel gebruik", of "Distributie/Voorlichting" duurt respectievelijk minimaal zestien, zestien, zestig en honderdtwintig uur en omvat minstens de onderwerpen in bijlage 3, rekening houdend met de taken en de verantwoordelijkheden van de houder van de fytolicentie.]1
----------
(1)<KB 2019-02-27/20, art. 12, 002; Inwerkingtreding : 15-04-2019>
```

### brussels-pesticides-ordinance-2013-06-20 p-530588b0b53446604caf5345 (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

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

### brussels-pesticides-ordinance-2013-06-20 p-e02b8e1a163ac751fedb2a9c (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Art. 10. § 1. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2 en 9, § 1 is de toegang tot het deel van de in de artikelen 6 tot en met 8 geïdentificeerde plaatsen die door het grote publiek bezocht worden, verboden voor andere personen dan deze belast met de toepassing van de producten, en dat voor de duur van de behandeling tot het verstrijken van de heropeningstermijn zoals, desgevallend, gedefinieerd in de erkenningsakte van het product conform het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik.
§ 2. Voorafgaand aan de behandeling met pesticiden, worden de te behandelen gebieden gelegen op de in de artikelen 6 tot en met 8 geïdentificeerde en door het grote publiek bezochte plaatsen afgeschermd met een afbakening en wordt er door middel van aanplakking aan het publiek aangekondigd dat de toegang tot deze gebieden verboden is.
Die informatieve aanplakking wordt ten minste vierentwintig uur vóór het gebruik van het product opgehangen bij de ingang van de plaatsen waar de te behandelen gebieden gelegen zijn of in de nabijheid van deze gebieden. Deze aankondiging vermeldt de datum van de behandeling, het gebruikte product en de geplande duur van het toegangsverbod voor het publiek.
De aankondigingen en afbakeningen blijven aanwezig tot de termijn van het toegangsverbod voor het publiek verstreken is.
§ 3. De Regering kan de modaliteiten voor de aanplakking en afbakening, bedoeld in dit artikel, bepalen.
```

### brussels-pesticides-ordinance-2013-06-20 p-00b2259bb0e695f92572d6c4 (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 11. Voor elk gebruik van pesticiden toegestaan conform de artikelen 6, § 2, en 9, § 1, moet de beheerder van het behandelde gebied, ten minste drie jaar lang, een register bijhouden van de pesticiden die hij gebruikt, met vermelding van de naam van het pesticide, de datum van gebruik, de gebruikte dosis, het gebied en het gewas waarvoor het pesticide werd gebruikt, conform artikel 67 van verordening nr. 1107/2009/EG.
Afdeling 4. - Algemene bepaling
```

### brussels-pesticides-ordinance-2013-06-20 p-fda1fd6b42cd36682f3d954f (context by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Art. 5. § 1. De Regering legt het gewestelijk reductieprogramma voor pesticiden vast en publiceert het in het Belgisch Staatsblad.
§ 2. De Regering herbekijkt het gewestelijk reductieprogramma om de vijf jaar. De wijzigingen aangebracht aan het gewestelijk reductieprogramma worden in het Belgisch Staatsblad gepubliceerd.
§ 3. De bepalingen met betrekking tot de procedure van het openbaar onderzoek zoals vermeld in de ordonnantie van 18 maart 2004 betreffende de milieueffectenbeoordeling van bepaalde plannen en programma's zijn van toepassing bij de aanneming en herziening van het gewestelijk reductieprogramma.
Samen met het openbaar onderzoek legt de Regering het ontwerpprogramma ter advies voor aan de instanties die zij aanduidt.
De adviezen worden binnen de dertig dagen na het verzoek van het Instituut meegedeeld. Het ontbreken van een advies staat gelijk met een gunstig advies. Minstens de helft van de termijn van dertig dagen valt buiten de schoolvakantieperiodes.
HOOFDSTUK 3. - Principes van toepassing op het gebruik van pesticiden
Afdeling 1. - In openbare ruimten
```

### brussels-pesticides-ordinance-2013-06-20 p-a6209e93d625d5422b09899d (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Art. 6. § 1. Het is verboden om pesticiden te gebruiken in openbare ruimten.
De beheerder van openbare ruimten dient andere technieken te gebruiken dan pesticiden.
§ 2. In afwijking op paragraaf 1, en zonder afbreuk te doen aan de bijzondere verbodsbepalingen die vastgelegd zijn in artikel 8, is het gebruik van pesticiden toegestaan tot uiterlijk 31 december 2018, mits de volgende voorwaarden in acht genomen worden :
1° uiterlijk 31 december 2014 de opstelling van een plan betreffende het gebruik van pesticiden in openbare ruimten. Het plan geeft een opsomming van de maatregelen vereist om een progressieve vermindering van het gebruik van pesticiden in openbare ruimten in de praktijk te brengen tot uiterlijk 31 december 2018. Het plan beschrijft ook de overwogen maatregelen om het verbod op het gebruik van pesticiden in openbare ruimten na te leven uiterlijk 1 januari 2019, onder voorbehoud van de afwijkingen die bepaald zijn in artikel 9 van deze ordonnantie. De minimale inhoud van het plan en de procedure voor de aanvraag van een afwijking worden door de Regering vastgelegd;
2° de naleving van de beginselen van geïntegreerde gewasbescherming bedoeld in bijlage I;
3° het gebruik van pesticiden blijft beperkt tot de volgende toepassingen :
a) de bescherming en de verzorging, d.m.v. plaatselijke behandeling, van sierplanten;
b) het onderhoud van terreinen met een andere bedekking dan een plantenbedekking die niet verbonden zijn met een regenwaterverzamelleiding en niet grenzen aan oppervlaktewater of waterpartijen (vijver, poel, gracht, afwateringskanaal,...);
4° het gebruik van pesticiden die niet ingedeeld zijn bij de classificaties " giftig of zeer giftig " (symbool T of T+) ", " corrosief (symbool C) " en/of " schadelijk, irriterend en/of sensibiliserend (symbool X) " zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of geen pictogram(men) SGH05 tot en met SGH08 dragen zoals opgelegd door de verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006.
Zijn er geen efficiënte producten op de markt anders dan deze bedoeld in lid 1, dan mogen de insecticiden gebruikt conform paragraaf 2, 3°, a) en b) voor de bescherming van sierplanten toch tot de classificatie " schadelijk of irriterend (symbool X) " behoren zoals gedefinieerd in het koninklijk besluit van 24 mei 1982 houdende reglementering van het in de handel brengen van stoffen die gevaarlijk kunnen zijn voor de mens of voor zijn leefmilieu en het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan of een of meer pictogrammen SGH05 of SG07 dragen zoals opgelegd in verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van verordening (EG) nr. 1907/2006;
5° de verpakking of het etiket van de gebruikte pesticiden bevat geen :
a) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel A van deze ordonnantie;
b) verwijzing naar een van de risicozinnen bedoeld in bijlage III, deel B van deze ordonnantie, geen vermelding " Niet gebruiken in de omgeving van waterpartijen en waterlopen " noch het symbool N (of SGH09) " gevaarlijk voor het leefmilieu ", tenzij het product :
i) een insecticide is dat conform § 2, 3°, a) en b), gebruikt wordt voor de bescherming van sierplanten;
ii) een herbicide is dat conform § 2, 3°, b), gebruikt wordt voor het onderhoud van terreinen met een andere bedekking dan een plantenbedekking;
6° de aanstelling door de beheerder van openbare ruimten van ten minste één natuurlijke persoon verantwoordelijk voor de aankopen, het beheer van het pesticidelokaal, het toepassingsmateriaal en voor de ontwikkeling van alternatieven voor pesticiden die minstens beschikt over een fytolicentie type P2 (Professioneel gebruik) conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen.
§ 3. De Regering mag de gebruiksvoorwaarden bedoeld in paragraaf 2 aanvullen.
Afdeling 2. - In kwetsbare gebieden met een verhoogd risico
```

### brussels-pesticides-ordinance-2013-06-20 p-38f9e4b2d42d8eac05223ce0 (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Art. 7. § 1. Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel A, van deze ordonnantie en op minder dan 50 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op de plaatsen vermeld in bijlage IV, deel B, van deze ordonnantie en op minder dan 10 meter van deze plaatsen zonder dat dit verbod van toepassing is over de perceelgrens heen.
Het gebruik van pesticiden is verboden op minder dan 50 meter van onthaal- of verblijfsgebouwen van kwetsbare groepen gelegen in een van de inrichtingen vermeld in bijlage IV, deel C, van deze ordonnantie zonder dat dit verbod van toepassing is over de perceelgrens heen.
§ 2. De eigenaar en/of beheerder van de ruimten en gebouwen bedoeld in bijlage IV treffen de geschikte maatregelen opdat de pesticiden die zij gebruiken niet kunnen verwaaien en deze plaatsen en gebouwen bereiken.
De Regering mag de geschikte maatregelen bepalen om de in het vorige lid bedoelde verwaaiing tegen te gaan.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-9f0486a9efbb3b6f222c0044 (context by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 3. § 1. In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie.
§ 2. In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan zonder andere voorwaarden dan die welke desgevallend worden vastgesteld in de federale mededeling die volgt op de goedkeuring van de stof overeenkomstig artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad.
§ 3. In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan om bepaalde andere gewasbeschermingsmiddelen dan deze bedoeld in de artikelen 2 en 3, § 1, te gebruiken, om als laatste redmiddel te strijden tegen de schadelijke organismen die hij bepaalt, wanneer een dergelijke maatregel nodig is wegens een uitzonderlijke noodsituatie op het vlak van gewasbescherming die niet met andere redelijke middelen kan worden bestreden. De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-54c6428dcc29edf62d96a294 (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 4. Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico, toegestaan overeenkomstig artikel 2, § 2, of artikel 3, §§ 1 en 3, zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing.
HOOFDSTUK II. - Toevoeging van gebruiksvoorwaarden in artikel 9, § 4, van de ordonnantie
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-f8472ad5ad8e3b9464339b53 (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 5. De gebruiksvoorwaarden zoals vastgesteld in artikel 9, § 4, van de ordonnantie worden aangevuld met onderstaande voorwaarden:
- de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9, § 1, van de ordonnantie en de naam van het product, ten minste 2 werkdagen vóór de geplande datum van gebruik.
De Minister kan het formaat en de communicatiekanalen voor deze kennisgeving bepalen.
HOOFDSTUK III. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-6872354fed11a95f092e08ef (context by lk-1613e42d-8905-475c-8a15-abc902afe187)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-3b9b9a2d18feb320c241ce6e (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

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

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a5c55e3ec9739a6bf12c034b (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 2. § 1. Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest.
§ 2. In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9, §§ 1 en 4, van de ordonnantie.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-15d13d934b36a9bb3671938e (context by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 7. In artikel 8, tweede lid, van hetzelfde besluit worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden ", dan is de hantering" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
HOOFDSTUK 4. - Slotbepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-180df51dda5bcc5f252becfe (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 8. De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-628544ef645a1ebcce64f842 (context by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de drieënzeventigste maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-ffefc435d93281376bda9034 (context by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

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

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a92553b65c94b748fa7e75e3 (cited by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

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

### brussels-plant-protection-low-risk-decree-2024-06-06 p-7c5cb27cd05c03ebf250cdbd (context by lk-1613e42d-8905-475c-8a15-abc902afe187, lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-pesticides-ordinance-2013-06-20 p-2a9724fa23b8b82b6541042a (cited by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5, lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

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

### brussels-plant-protection-low-risk-decree-2024-06-06 p-446ff841f1256994ff843794 (context by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Art. 6. In artikel 5, tweede lid, van het besluit van de regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden "dan is de opslag" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
```

### brussels-pesticides-ordinance-2013-06-20 p-143011d593a70e980a6778ec (context by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
Art. 25. De Regering is bevoegd om de technische verwijzingen naar symbolen, risicozinnen en werkzame stoffen van pesticiden vermeld in de artikelen 6 en 9 van deze ordonnantie aan te passen, alsook de bijlagen bij deze ordonnantie, om te voldoen aan de wijzigingen aangebracht aan Richtlijn 2009/128/EG en andere Europese teksten betreffende pesticiden en aan de wijzigingen aangebracht aan het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik, aan het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan en aan de andere teksten inzake pesticiden aangenomen door de federale wetgever.
```

### brussels-pesticides-ordinance-2013-06-20 p-4299080add5173e6187c5818 (cited by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
Art. 26.Deze ordonnantie treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van de artikelen 7 en 13 tot en met 16.
```

### brussels-pesticides-ordinance-2013-06-20 p-3ced0e3f30a1d7375d8e15a5 (cited by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e, lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
Artikel 7 treedt in werking op de datum die door de Regering wordt vastgelegd en ten laatste op 1 maart 2014.
De artikelen 13 tot en met 16 van de ordonnantie treden in werking op de datum die wordt vastgelegd door de Regering, die voor de toepassing van deze bepalingen een overgangsregeling kan vastleggen.
(NOTA : Inwerkingtreding van artikelen 13 tot 16 vastgesteld op 19-05-2017 door BESL 2017-03-31/18, art. 20)
BIJLAGEN.
Art. N1. Bijlage 1. - Algemene beginselen van geïntegreerde gewasbescherming
1. De voorkoming en/of vernietiging van schadelijke organismen moet worden verwezenlijkt of in de hand gewerkt onder meer en met name door :
- gewasrotatie;
- gebruik van adequate teelttechnieken (bijvoorbeeld vals-zaaibedtechniek, zaaitijd en -dichtheid, onderzaaien, conserverende bodembewerking, snoeien en direct inzaaien);
- gebruik, waar passend, van resistente/tolerante cultivars en standaard-/gecertificeerd zaai- en plantgoed;
- gebruik van evenwichtige bemesting, kalkbemesting en irrigatie-/drainagepraktijken;
- het voorkomen van de verspreiding van schadelijke organismen door middel van hygiënemaatregelen (bijvoorbeeld door een regelmatige reiniging van machines en apparatuur);
- bescherming en bevordering van belangrijke nuttige organismen, bijvoorbeeld door adequate beheersmaatregelen of het gebruik van ecologische infrastructuur in en buiten de productiegebieden.
2. Schadelijke organismen moeten worden gemonitord met passende methoden en instrumenten, indien beschikbaar. Tot deze instrumenten behoren, waar mogelijk, veldobservaties en wetenschappelijk verantwoorde waarschuwings-, voorspellings- en vroegdiagnosesystemen, alsmede het ter harte nemen van advies van gekwalificeerde beroepsadviseurs.
3. Op grond van de resultaten van de monitoring moet de professionele gebruiker besluiten of en wanneer hij beheersmaatregelen treft. Strenge en wetenschappelijk verantwoorde drempelwaarden zijn essentiële componenten bij de besluitvorming. Waar mogelijk, moet vóór de behandeling van schadelijke organismen rekening worden gehouden met voor de regio, specifieke gebieden, gewassen en bijzondere klimatologische omstandigheden vastgestelde drempelwaarden.
4. Duurzame biologische, fysische, en andere niet-chemische methoden verdienen de voorkeur boven chemische methoden indien hiermee de schadelijke organismen op bevredigende wijze worden bestreden.
5. De gebruikte pesticiden moeten zo doelgericht mogelijk zijn en zo min mogelijk neveneffecten hebben voor de menselijke gezondheid, niet-doelwitorganismen en het milieu.
6. De professionele gebruiker moet het gebruik van pesticiden en andere vormen van ingrijpen beperken tot een noodzakelijk niveau, bijvoorbeeld door kleinere doses, een lagere toepassingsfrequentie of gedeeltelijke toepassingen, op grond van de overweging dat het risico voor de gewassen aanvaardbaar is en de pesticiden de kans op resistentie van de populaties schadelijke organismen niet verhogen.
7. Wanneer het risico op resistentie tegen een beheersmaatregel bekend is en wanneer het niveau van schadelijke organismen dusdanig is dat meerdere toepassingen van pesticiden op de gewassen noodzakelijk zijn, moeten de beschikbare strategieën ter voorkoming van resistentie worden uitgevoerd om de werking van de producten te behouden. Dit kan het gebruik van diverse pesticiden met verschillende werking inhouden.
8. Op basis van de registers over het gebruik van pesticiden en van de monitoring van schadelijke organismen moet de professionele gebruiker zich een oordeel vormen over het succes van de toegepaste beheersmaatregelen.
Art. N2. Bijlage 2. - Opleidingsonderwerpen als bedoeld in de artikelen 13 tot en met 16
```

### brussels-pesticides-ordinance-2013-06-20 p-f183c373c77664fab40c9c12 (context by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
1. Alle relevante wetgeving betreffende pesticiden en het gebruik ervan.
2. Het bestaan en de risico's van illegale (nagemaakte) gewasbeschermingsmiddelen en de methoden om dergelijke producten te identificeren.
3. De aan pesticiden verbonden gevaren en risico's en hoe die kunnen worden vastgesteld en beheerst, met name :
a) risico's voor de mens (bedieners van toepassingsapparatuur, omwonenden, omstanders, personen die een behandeld gebied betreden en personen die behandelde producten hanteren of consumeren) en hoe die worden verhoogd door factoren zoals roken;
b) symptomen van pesticidevergiftiging en eerstehulpmaatregelen;
c) risico's voor andere plantensoorten dan de doelsoort en voor nuttige insecten, de wilde fauna, de biodiversiteit en het milieu in het algemeen.
4. Geïntegreerde gewasbeschermingsstrategie-ën en -technieken, geïntegreerde gewasbeheerstrategieën en -technieken en beginselen van biologische landbouw, methoden voor biologische bestrijding van schadelijke organismen, informatie betreffende de algemene beginselen en gewas- en sectorspecifieke richtsnoeren inzake geïntegreerde gewasbescherming.
5. Een eerste kennismaking met vergelijkend onderzoek voor gebruikers, teneinde professionele gebruikers te helpen tussen alle toegestane producten voor de bestrijding van een gegeven schadelijk organisme in een gegeven situatie de beste keuze te maken uit pesticiden met de minste neveneffecten voor de menselijke gezondheid, niet-doelorganismen en het milieu.
6. Maatregelen om de risico's voor de mens, niet-doelwitorganismen en het milieu zoveel mogelijk te beperken : doeltreffend lezen en begrijpen van het etiket, veilige werkpraktijken voor de opslag, de hantering en de vermenging van pesticiden en voor de verwijdering van lege verpakkingen, ander verontreinigd materiaal en pesticideoverschotten (met inbegrip van mengsels uit tanks), in geconcentreerde dan wel in verdunde vorm; aanbevolen manieren om de blootstelling van bedieners van toepassingsapparatuur te beperken (materiaal voor persoonlijke bescherming).
7. Waterverontreiniging : risicogebaseerde aanpak waarbij rekening wordt gehouden met de lokale afwateringsvariabelen zoals klimaat, soort bodem en gewas, en reliëf.
8. Procedures voor het gebruiksklaar maken van toepassingsapparatuur, met inbegrip van het kalibreren, en voor de bediening ervan met minimaal risico voor de gebruiker, andere mensen, niet-doelsoorten (dieren zowel als planten), de biodiversiteit en het milieu, met inbegrip van watervoorraden.
9. Het gebruik van toepassingsapparatuur en het onderhoud daarvan, alsook specifieke spuittechnieken (bijvoorbeeld kleinvolumeverspuiting en gebruik van spuitdoppen die verwaaiing tegengaan), en voorts de doelstellingen van de technische controle van spuitapparatuur die in gebruik zijn en manieren om de spuitkwaliteit te verbeteren. Specifieke risico's die verbonden zijn aan handapparatuur voor de toepassing van pesticiden of rugspuiten, en de desbetreffende risicobeheersmaatregelen.
10. Noodmaatregelen ter bescherming van de menselijke gezondheid en het milieu, met inbegrip van watervoorraden, in het geval van onbedoelde verliezen, verontreiniging en extreme weersomstandigheden met risico op wegspoelen van pesticiden.
11. Speciale zorg in beschermingsgebieden ingesteld op grond van de artikelen 6 en 7 van Richtlijn 2000/60/EG.
12. Gezondheidsbewaking en contactpunten voor het rapporteren van eventuele of te verwachten incidenten.
13. Registratie van elk gebruik van pesticiden, conform de toepasselijke wetgeving.
14. Kennis van de morfologie en de fysiologie van planten, ziekten en schadelijke organismen.
15. Indelen en identificeren van de meest voorkomende onkruidsoorten, ziekten, schadelijk organismen en symptomen op basis van typevoorbeelden.
16. Risico's en gevaren verbonden met pesticiden die worden gebruikt voor behandelingen in tuinen en ten aanzien van sierplanten.
Art. N3. Bijlage 3. - Waarschuwingszinnen
```

### brussels-pesticides-ordinance-2013-06-20 p-5d48c59415cf473c959c9d70 (context by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
R18/EUH018 Kan bij gebruik een ontvlambaar/ontplofbaar damp-luchtmengsel vormen
R19/EUH019 Kan ontplofbare peroxiden vormen
R29/EUH029 Vormt giftig gas in contact met water
R30 Kan bij gebruik licht ontvlambaar worden
R31/EUH031 Vormt giftig gassen in contact met zuren
R32/EUH032 Vormt zeer giftige gassen in contact met zuren
R39/H370,EUH070 Gevaar voor ernstige onherstelbare effecten
R40/EUH070 Carcinogene effecten zijn niet uitgesloten - onvoldoende bewijzen
R45/H350 Kan kanker veroorzaken
R46/H340 Kan erfelijke genetische schade veroorzaken
R48/H372,H373 Gevaar voor ernstige schade aan de gezondheid bij langdurige blootstelling
R48/21 - H373 Schadelijk : gevaar voor ernstige schade aan de gezondheid bij langdurige blootstelling bij aanraking met de huid
R48/20/21 - H373 Schadelijk : gevaar voor ernstige schade aan de gezondheid bij langdurige blootstelling bij inademing en aanraking met de huid
R48/21/22 - H373 Schadelijk : gevaar voor ernstige schade aan de gezondheid bij langdurige blootstelling bij aanraking met de huid en opname door de mond
R48/20/21/22 - H373 Schadelijk : gevaar voor ernstige schade aan de gezondheid bij langdurige blootstelling bij inademing, aanraking met de huid en opname door de mond.
R49/H350i Kan kanker veroorzaken bij inademing
R60/H360F Kan de vruchtbaarheid schaden
R61/H360D Kan het ongeboren kind schaden
R62/H361f Mogelijk gevaar voor verminderde vruchtbaarheid
R63/H361d Mogelijk gevaar voor beschadiging van het ongeboren kind
```

### brussels-pesticides-ordinance-2013-06-20 p-d029bb7f3bc369966b4fff5e (cited by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
R60/61 - H360FD
R60/63 - H360Fd
R61/62 - H360Df
R62/63 - H361fd
R64/H362 Kan schadelijk zijn (voor baby's) via de borstvoeding
R68/H371 Onherstelbare effecten zijn niet uitgesloten
Deel B.
R50/H400 Zeer giftig voor in het water levende organismen
R51/H411 Giftig voor in het water levende organismen
R53/H413 Kan in het aquatisch milieu op lange termijn schadelijke effecten veroorzaken
Art. N4. Bijlage 4. - Plaatsen en inrichtingen voor de opvang of huisvesting van kwetsbare groepen
Deel A.
- speelplaatsen en ruimten waar leerlingen gewoonlijk samenkomen binnen scholen of internaten;
- ruimten waar kinderen gewoonlijk samenkomen binnen kinderdagverblijven of kinderopvangstructuren.
Deel B.
- speelterreinen voor kinderen;
- terreinen ingericht voor de consumptie van drank en voedsel, met inbegrip van de voor het publiek toegankelijke infrastructuren op deze terreinen.
Deel C.
- ziekenhuiscentra en ziekenhuizen;
- privézorginstellingen;
```

### brussels-pesticides-ordinance-2013-06-20 p-fc1c12800cab1386207daa4e (cited by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
- gezondheidscentra;
- revalidatiecentra;
- instellingen voor de opvang of huisvesting van bejaarden;
- instellingen voor de opvang van volwassenen met een handicap of een ernstige ziekte.
```

### brussels-pesticides-ordinance-2013-06-20 p-59a4b2971862d61d2408f1fb (context by lk-1dc8a4c9-dc89-48ce-8f39-e095733cd52e)

```text
Parlementaire werkzaamheden
Gewone zitting 2012-2013. - Parlement. - Documenten. - Ontwerp van ordonnantie, A-384/1. - Verslag, A-384/2. - Integraal verslag. - Bespreking en aanneming. Vergadering van vrijdag 31 mei 2013.
```

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-327e80dfb2f98facfbf1cc90 (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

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

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-a043fc1fd96bc65b77229c23 (cited by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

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

### brussels-pesticides-ordinance-2013-implementing-decrees-list p-c2e47eef04fe77f63f1de67e (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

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

### brussels-pesticides-ordinance-2013-06-20 p-4cdd161b90bdf70b8a012acb (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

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
Dossiernummer : 2013062002
Naar boven
Naar boven
```

### brussels-pesticides-ordinance-2013-06-20 p-385ff5f152cb361659184870 (cited by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
Titel
2013031469
20 JUNI 2013. - Ordonnantie betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest(NOTA : Raadpleging van vroegere versies vanaf 21-06-2013 en tekstbijwerking tot 18-06-2014)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 21 juni 2013
Nummer: 2013031469
bladzijde: 40062
Dossiernummer: 2013-06-20/02
Inwerkingtreding : 21 juni 2013
Deze tekst heeft de volgende teksten gewijzigd:
2004031163 1973C71207 1999031155
1 gearchiveerde versie
17 uitvoeringbesluiten
```

### brussels-pesticides-ordinance-2013-06-20 p-3500fa6254da5b6a1d55161d (context by lk-2eb0dc24-67bf-4c16-913b-117b2a1c9df5)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-pesticides-ordinance-2013-06-20 p-bf2dd94b6642619e7a4bf07d (cited by lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Art. 3. Voor de toepassing van deze ordonnantie wordt verstaan onder :
1° " verordening nr. 1107/2009/EG " : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2° " Regering " : de Brusselse Hoofdstedelijke Regering;
3° " Instituut " : het Brussels Instituut voor Milieubeheer;
4° " pesticiden " :
a) de gewasbeschermingsmiddelen gedefinieerd in 5° van dit artikel;
b) de biociden gedefinieerd in 6° van dit artikel;
5° " gewasbeschermingsmiddelen " : de gewasbeschermingsmiddelen in de zin van verordening nr. 1107/2009/EG, namelijk : de middelen, in de vorm waarin ze aan de gebruiker geleverd worden, die geheel of gedeeltelijk bestaan uit werkzame stoffen, beschermstoffen of synergisten, en die bestemd zijn voor een van de volgende toepassingen :
a) de bescherming van planten of plantaardige producten tegen alle schadelijke organismen of het verhinderen van de werking van dergelijke organismen, tenzij deze middelen worden beschouwd als middelen die vooral om hygiënische redenen worden gebruikt veeleer dan ter bescherming van planten of plantaardige producten;
b) het beïnvloeden van de levensprocessen van planten, zoals het beïnvloeden van hun groei, voor zover het niet gaat om nutritieve stoffen;
c) de bewaring van plantaardige producten, voor zover die stoffen of middelen niet onder bijzondere communautaire bepalingen inzake bewaarmiddelen vallen;
d) de vernietiging van ongewenste planten of delen van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
e) de beperking of voorkoming van de ongewenste groei van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
6° " biociden " : de biociden zoals gedefinieerd in Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden, namelijk : werkzame stoffen en preparaten die, in de vorm waarin ze aan de gebruiker worden geleverd, een of meer werkzame stoffen bevatten en bestemd zijn om een schadelijk organisme te vernietigen, af te schrikken, onschadelijk te maken, de effecten daarvan te voorkomen of het op andere wijze langs chemische of biologische weg te bestrijden;
7° " pesticiden voor professioneel gebruik " : pesticiden goedgekeurd voor professioneel gebruik;
8° " pesticiden voor niet-professioneel gebruik " : pesticiden goedgekeurd voor amateurgebruik;
9° " professioneel gebruiker " : iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;
10° " niet-professioneel gebruiker " : iedereen die pesticiden gebruikt maar niet onder de definitie van 9° valt;
11° " distributeur " : iedere natuurlijke persoon of rechtspersoon die een pesticide op de markt brengt, onder anderen groothandelaars, kleinhandelaars, verkopers en leveranciers;
12° " voorlichter " : iedereen die voldoende kennis heeft verworven en advies verstrekt over de plaagbestrijding en het gebruik van pesticiden in alle veiligheid, ofwel in hoofde van zijn beroep, ofwel in het kader van een commerciële dienstverlening, onder anderen zelfstandige private adviesdiensten en openbare adviesdiensten, commerciële medewerkers, producenten van levensmiddelen en kleinhandelaars, indien van toepassing;
```

### brussels-pesticides-ordinance-2013-06-20 p-0a1f19539edb0305a8de14f4 (cited by lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
13° " beheerders van openbare ruimten " : elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;
14° " openbare ruimten " :
a) de parken en plantsoenen;
b) de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;
c) de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;
d) de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;
e) de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt, met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;
15° " plan voor het gebruik van pesticiden in openbare ruimten " : een programma uitgewerkt door een beheerder van openbare ruimten die pesticiden wenst te gebruiken conform de bepalingen van deze ordonnantie;
16° " gewasbedreigende organismen " : organismen die schadelijk zijn voor de planten en culturen en bestreden worden met pesticiden;
17° " geïntegreerde gewasbescherming " : de zorgvuldige afweging van alle beschikbare gewasbeschermingsmethoden, gevolgd door de integratie van passende maatregelen die de ontwikkeling van populaties van schadelijke organismen tegengaan, het gebruik van gewasbeschermingsmiddelen en andere vormen van interventie tot economisch en ecologisch verantwoorde niveaus beperkt houden en het risico voor de gezondheid van de mens en voor het milieu tot een minimum beperken. Bij de geïntegreerde gewasbescherming ligt de nadruk op de groei van gezonde gewassen, waarbij de landbouwecosystemen zo weinig mogelijk worden verstoord en natuurlijke plaagbestrijding wordt aangemoedigd;
18° " niet-chemische alternatieve methoden " : alle methoden die een alternatief vormen voor chemische pesticiden voor gewasbescherming en plaagbestrijding, zoals onder meer fysische, mechanische of biologische bestrijdingsmethoden en elke preventiemethode die het gebruik van chemische pesticiden overbodig maken;
19° " invasieve soorten " : de soorten gedefinieerd in artikel 3, 45° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
20° " apparatuur voor de toepassing van pesticiden " : apparaat dat specifiek is bestemd voor de toepassing van pesticiden, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
21° " bufferzone " : een zone met passende afmetingen waarin de opslag en toepassing van gewasbeschermingsmiddelen verboden is;
22° " onverbouwbare terreinen met bedekking " : oppervlakken bedekt met tegels, beton, gestabiliseerd zand, dolomiet, grind of ballast, zoals onder meer trottoirs, pleinen, bermen, spoorwegen, wegen;
23° " mulle terreinen die permanent onverbouwd blijven " : mulle oppervlakken die niet voor de landbouw bestemd zijn en die niet ingezaaid of beplant worden op korte termijn, dit is gedurende een periode van 6 tot 12 maanden;
24° de termen " oppervlaktewater " en " grondwater " hebben dezelfde betekenis als in de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid;
25° " kwetsbare groepen " : de personen gedefinieerd in artikel 3, 14) van verordening nr. 1107/2009/EG, namelijk : personen die specifieke aandacht behoeven als het gaat om de beoordeling van acute en chronische gevolgen van gewasbeschermingsmiddelen voor de gezondheid. Maken deel uit van deze groepen : zwangere en zogende vrouwen, ongeboren kinderen, zuigelingen en kinderen, senioren en werknemers en inwoners die sterk aan pesticiden blootgesteld worden op lange termijn;
26° " fytolicentie " : een certificaat uitgereikt door de federale autoriteit voor professioneel gebruik of distributie van of voorlichting over pesticiden, conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
27° " risico-indicatoren " : het resultaat van een berekeningsmethode gebruikt om na te gaan welke risico's pesticiden vertegenwoordigen voor de gezondheid van de mens en/of het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-25e3f72f67a680327647333f (context by lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
HOOFDSTUK 2. - Gewestelijk reductieprogramma voor pesticiden
```

### brussels-pesticides-ordinance-2013-06-20 p-94f415f804cd415240b43158 (cited by lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Art. 2. Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3, 4°, a).
```

### brussels-pesticides-ordinance-2013-06-20 p-9df7df5c1615dade78606365 (context by lk-58723dbc-9bbd-469f-a54c-3a797d0b1307)

```text
Artikel 1. Deze ordonnantie regelt een materie bedoeld in artikel 39 van de Grondwet en is de omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
Deze ordonnantie beoogt de risico's en de effecten van het gebruik van pesticiden voor de menselijke gezondheid en het milieu te verminderen, met name door het gebruik van de gevaarlijkste pesticiden te verbieden, door erop toe te zien dat het gebruik van pesticiden gebeurt zonder aantasting van de menselijke gezondheid en het milieu, en door het gebruik van geïntegreerde gewasbescherming en alternatieve benaderingswijzen of technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen.
De Regering mag de pesticiden bepalen waarvan het gebruik is verboden vanwege de risico's die ze inhouden voor de menselijke gezondheid of voor het leefmilieu.
```

