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
  "seconds": 15.6,
  "detail": "run by the remote factory executor at 2530c61e410a9ffdeaa777ca3da6852102819c9e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 2530c61e410a9ffdeaa777ca3da6852102819c9e"
 }
]
```

## lk-bfd5e17d-99e7-4816-8556-21715c483ad5

- inputSha256: `03ad1cd3e54ee5c56a07ce266b509bff7a7e6d00408c2f58b7445e0631286250`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-919e14292599ce4d64ae846b (context), employment-contracts-act-1978-recopy-2026-12/p-47cdaeaaee240bbd957b2d1d (cited), employment-contracts-act-1978-recopy-2026-12/p-c36be5b4828df968126626c8 (cited), unified-status-act-2013-12-26/p-b07e30b8233be9c6a62b4aab (context), unified-status-act-2013-12-26/p-39453a5761f30f3617bcca5e (cited), unified-status-act-2013-12-26/p-ad9551d7c9561edf69b8a703 (context), unified-status-act-2013-12-26/p-955b6564183c728412e0fa48 (context), unified-status-act-2013-12-26/p-d8c8d363a8c0105844ccae22 (cited), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-65d9b56f6dc2b2be00d7981b (context), unified-status-act-2013-12-26/p-f5e34955c0e9819572ebb8f1 (cited), unified-status-act-2013-12-26/p-4ef8889d83f31b15ca96d75d (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bfd5e17d-99e7-4816-8556-21715c483ad5","kind":"financial","title":"Blue-collar guaranteed wage for non-occupational sickness or accident: normal wage during a period of seven days, then 60% of the capped wage during the next seven days, for the days of ordinary activity (art. 56)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen)"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen"},{"id":"e4","sourceId":"unified-status-act-2013-12-26","passageId":"p-39453a5761f30f3617bcca5e","quote":"worden het tweede, het derde en het vierde lid opgeheven."},{"id":"e5","sourceId":"unified-status-act-2013-12-26","passageId":"p-d8c8d363a8c0105844ccae22","quote":"HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-f5e34955c0e9819572ebb8f1","quote":"Inwerkingtreding : 1 januari 2014"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid","id":"e9"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"voor het nog te lopen gedeelte van de periode van (veertien) dagen","id":"e10"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.","id":"e11"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>","id":"e12"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;","id":"e13"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.","id":"e14"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.","id":"e15"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.","id":"e16"},{"sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>","id":"e17"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan"},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-47cdaeaaee240bbd957b2d1d","quote":"bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon"},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c36be5b4828df968126626c8","quote":"(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e25","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e26","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b64de2e2abb64cbfdcdd3d87","quote":"1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;\n2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;\n3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen."}],"actor":{"text":"Employer of a manual worker (werkman).","evidenceIds":["e1"]},"action":{"text":"Owes the worker the normal wage during a period of seven days of incapacity for work caused by illness other than an occupational disease or by an accident other than a work or commuting accident, and 60% of the part of that wage under the sickness-insurance wage ceiling during the next seven days, in both cases within the limit of art. 56 (see the conditions).","evidenceIds":["e1"]},"conditions":[{"text":"Incapacity caused by non-occupational illness or by an accident that is not a work accident or commuting accident.","evidenceIds":["e1"]},{"text":"The text as archived makes the right start after at least one month of uninterrupted service with the same undertaking; a worker who reaches that seniority during the guaranteed-wage period is paid for the remaining days. The King may, by a decree on the advice of the joint committee, change the seniority, replace that condition or add conditions (art. 53).","evidenceIds":["e2","e3","e27"]},{"text":"Within these periods the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e23","e22","e24","e25","e26"]}],"exceptions":[{"text":"Relapse: not owed again for a new incapacity that starts within the first eight weeks after the end of an incapacity for which this wage was paid, except for the days left of the fourteen-day period, or where the worker proves by medical certificate that the new incapacity is due to another illness or accident (art. 52, § 2; eight weeks since 1 January 2026; see lk-1a1f621d-3936-4d87-bfbd-9c18ed0e2049).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Not owed for an accident during a sports competition or exhibition for which the organiser charges admission and the participants are paid, or for incapacity caused by the worker's own serious fault (art. 52, § 3; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e13","e14"]},{"text":"Not owed for a non-occupational illness or accident that arises while the worker performs adapted or other work under art. 100, § 2, of the health insurance law (art. 52, § 5; see lk-4e5334ab-3fe6-4d9b-9f5a-209252f9260a).","evidenceIds":["e15"]},{"text":"Not owed to workers employed under art. 17, § 1, first subparagraph, 1° and 3° to 7°, of the royal decree of 28 November 1969 in compliance with all its conditions, unless a generally binding collective agreement provides this wage (art. 52, § 7, in force 1 January 2022; see lk-692207fa-08c8-4c5a-810c-3b04242065c2).","evidenceIds":["e16","e17"]},{"text":"Bereavement leave: where the incapacity directly follows absence for the death of the spouse or cohabiting partner, or of a child of the worker or of the spouse or partner, the days of that absence granted under art. 2, 5°, of the royal decree of 28 August 1963 count against the guaranteed-wage period from the fourth day, provided that the fourth day directly follows a third day of that absence; the seven days at normal wage and the seven days at 60% are then used up in part by those days. For workers outside that decree the King sets the counting (art. 52, § 6, in force 25 July 2021; see lk-ac46c8cb-a732-4f71-bf22-404980f5a7ac).","evidenceIds":["e18","e19","e20","e21"]}],"timing":[{"text":"Days 1-7 of the period at normal wage; days 8-14 at 60% of the capped part.","evidenceIds":["e1"]},{"text":"Since 1 January 2014 there is no waiting day: art. 62 of the Act of 26 December 2013, in its chapter 3 on the abolition of the waiting day ('carenzdag'), repealed the second, third and fourth paragraphs of art. 52 § 1; the Act entered into force on 1 January 2014. The seven days at normal wage therefore start on the first day of incapacity.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"100% of the normal wage during a period of 7 days; 60% of the part of that wage up to the sickness and invalidity insurance ceiling during the following 7 days; only for days of ordinary activity (art. 56).","evidenceIds":["e1","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 52, paragraph 1; its paragraphs 2, 3, 5, 6 and 7 are stated only as exceptions; paragraph 4 (the employer's claim against a third party liable for the accident) is not covered. The second to fourth subparagraphs of paragraph 1 are marked repealed (Act of 26 December 2013, in force 1 January 2014). The complementary payment for later days under national collective agreement no. 12bis/13bis is not in this source and was not read; the 60% figure is only the employer's direct share under this article.","The one-month seniority condition is printed as in force in the archived consolidated text, updated to 15 June 2026; later amendments were not checked.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles what the repeal marker in art. 52 § 1 is: art. 62 repeals only the second to fourth paragraphs (the waiting day), from 1 January 2014; a timing entry with quotes was added. The Act does not touch the first paragraph (seven days at normal wage, seven days at 60%) or the one-month seniority condition, so that condition was not removed in 2013 and is printed as in force in the consolidated text updated to 15 June 2026. Related and not described here: art. 61 of the same Act inserted art. 31 § 3/1, under which a worker who fails to notify the employer at once, to hand in the medical certificate in time or to submit to the medical check can be refused the guaranteed wage for the days before the notice, certificate or check. Still open: the complementary payment under national collective agreements nos. 12bis and 13bis was not read.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked.","Whether a royal decree under art. 53 changes the seniority condition or adds conditions for joint committee 124 was not established."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7","e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 62, Art. 60, Art. 110, Art. 52, § 1. The exceptions taken from Art. 52, §§ 2, 5, 6 and 7 have later start dates or wording: § 6 from 25 July 2021 (its second paragraph from 1 March 2023), § 7 from 1 January 2022, the eight weeks of § 2 and the current wording of § 5 from 1 January 2026. Art. 56, stated as a condition, has its quoted rule from 25 July 2004."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798

- inputSha256: `f46ba34a9314fc0b504cefad4b6107ff63b85a248b8f54b40a45f06ee5bc4970`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context), employment-contracts-act-1978-recopy-2026-12/p-5ec1a0b5eefe1f42daa5e418 (cited), employment-contracts-act-1978-recopy-2026-12/p-40b36279f31fd66a70b8f8a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798","kind":"obligation","title":"Training repayment clause: written per worker by start of training, open-ended contracts only, with mandatory contents","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5."}],"actor":{"text":"Employer and employee agreeing that the employee repays part of employer-paid training if leaving early.","evidenceIds":["e1"]},"action":{"text":"Must set the clause in writing per worker, on pain of nullity, stating the training, its duration and place, its cost, the start date and term of the clause, and the degressive repayment amount.","evidenceIds":["e2","e4","e7","e8","e9"]},"conditions":[{"text":"Only within an open-ended employment contract.","evidenceIds":["e3"]},{"text":"Pay due to the worker under the contract, and travel or accommodation costs, may not be part of the training cost. Where the total cost cannot be determined, the clause states the cost elements from which it can be estimated.","evidenceIds":["e7"]}],"exceptions":[{"text":"A generally binding joint-committee agreement may exclude categories of workers or trainings.","evidenceIds":["e5"]}],"timing":[{"text":"At the latest when the training starts.","evidenceIds":["e2"]},{"text":"Where the training leads to a certificate, the clause starts to run on the day the certificate is delivered.","evidenceIds":["e8"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Limits and cases without effect (§§ 4 to 9) are in lk-ba57cc98-1ef1-48df-97cb-13456a40cb43. § 4 itself states the basic amount of EUR 16 100 for the yearly wage; the notes under it give indexed amounts up to 2016.","No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-01-07","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 22bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff

- inputSha256: `146e936b15f207bdd20ae4863d2a252e1c8cfd0c91ecb1b0937c4b09b2bd34a7`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b347b80d5d4aa0bf68482a0f (context), employment-contracts-act-1978-recopy-2026-12/p-3ab0087e69161397c2035a5f (cited), employment-contracts-act-1978-recopy-2026-12/p-3059d93f15fd968f86804121 (cited), employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), nar-cao-109-dismissal-reasons/p-36859db499de89a68ad1d5b2 (context), nar-cao-109-dismissal-reasons/p-208e795a7c32474db21f15f4 (cited), nar-cao-109-dismissal-reasons/p-d39da17e794af514572cdda7 (context), nar-cao-109-dismissal-reasons/p-840ed908412a804d28794948 (context), nar-cao-109-dismissal-reasons/p-ae65c5808c6452481b27a4c6 (cited), nar-cao-109-dismissal-reasons/p-b73a39b9a5b6a5a186d632b4 (context), nar-cao-109-dismissal-reasons/p-a509baabd1c7420ec511d431 (context), nar-cao-109-dismissal-reasons/p-98689c7ea4e988a7caf6f0fe (cited), nar-cao-109-dismissal-reasons/p-8f5afe53e5d2c9cdd3e3ae91 (cited), unified-status-act-2013-12-26/p-6efb3adcc3ce869b178623ed (context), unified-status-act-2013-12-26/p-e82ddfc15d8441bdd1e2682b (cited), unified-status-act-2013-12-26/p-4c027d84e4578f15233aa089 (context), nar-cao-109-binding-royal-decree-2014/p-3a24d59f036d073436036dac (cited), nar-cao-109-binding-royal-decree-2014/p-da3b5e1e460203e411b387e7 (context), nar-cao-109-binding-royal-decree-2014/p-f2cb1514f2744d57181fc38c (cited), nar-cao-109-binding-royal-decree-2014/p-2ca2aaa81c304d77a957baaa (context), nar-cao-109-binding-royal-decree-2014/p-98c9e184f691e891dd0e6460 (context), nar-cao-109-binding-royal-decree-2014/p-a2dab88958050437ee185623 (cited), nar-cao-109-binding-royal-decree-2014/p-0e566c6a583f800a6c8993a7 (context), nar-cao-109-binding-royal-decree-2014/p-441fd2be0a1b3982a1d9788c (cited), nar-cao-109-binding-royal-decree-2014/p-90f332eff092f6f8dafae858 (context), nar-cao-109-binding-royal-decree-2014/p-6696a03341862c57c3549c1a (context), nar-cao-109-binding-royal-decree-2014/p-1b854b9991a4b249d511fe95 (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (context), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (cited), unified-status-act-2013-12-26/p-c9cd0a92de19154975e37885 (cited), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (cited), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), constitutional-court-2015-116/p-88779b5e1217cd4d5e8ce74d (context), constitutional-court-2015-116/p-3041e85f02dd30bae228e576 (cited), constitutional-court-2015-116/p-32179704e45a5f775762fa7c (context), constitutional-court-2015-116/p-4b1ccc6a444fcf524d21d737 (cited), constitutional-court-2015-116/p-244a23eedb0ee4a2d1f06acf (context), constitutional-court-2015-116/p-b755c158de6423e079a6d212 (cited), constitutional-court-2015-116/p-e088739f40863104e812e940 (cited), constitutional-court-2015-116/p-04f2eac140e5506cc09c02e7 (context), constitutional-court-2015-116/p-ccad7cc2c821ba34e3fa8dcd (context), pc124-notice-periods-royal-decree-2012-12-10/p-1e057708ac0fd05e2eec56ea (context), pc124-notice-periods-royal-decree-2012-12-10/p-676732458d29506b6de052a1 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-7c5f1fb00b86ec934fb4eb8d (context), pc124-notice-periods-royal-decree-2012-12-10/p-f06ab04bd63ccfcf82a88f9c (context), pc124-notice-periods-royal-decree-2012-12-10/p-e8d4f85cd8962edc7235f595 (cited), pc124-notice-periods-royal-decree-2012-12-10/p-af5aa594a086e68e700c36ca (context), pc124-notice-periods-royal-decree-2012-12-10/p-992ffe177a4a1bda34ca0446 (context), pc124-notice-periods-royal-decree-2012-12-10/p-29227defb532b364e6fda99e (cited), pc124-notice-periods-royal-decree-2012-12-10/p-2b23f06e9cb8cb77e06104d2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff","kind":"financial","title":"Arbitrary dismissal of a blue-collar worker: six months' wage, burden of proof on employer (art. 63; for employers under the Act of 5 December 1968 and their workers art. 63 itself no longer applies from 1 April 2014 under art. 38, 1°, of the Act of 26 December 2013 and NLC agreement no. 109, made binding by royal decree of 9 March 2014; art. 11 of the agreement kept the same rule for workers with a temporarily shortened notice under art. 70 § 1 of that Act until 31 December 2015 and for workers with a structurally shortened notice under its art. 70 § 4, which was annulled with effects until 31 December 2017)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3059d93f15fd968f86804121","quote":"1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad"},{"id":"e5","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-"},{"id":"e6","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de"},{"id":"e7","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-208e795a7c32474db21f15f4","quote":"inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden."},{"id":"e8","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing."},{"id":"e9","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-ae65c5808c6452481b27a4c6","quote":"70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-"},{"id":"e10","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de"},{"id":"e11","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-98689c7ea4e988a7caf6f0fe","quote":"Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen."},{"id":"e12","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april"},{"id":"e13","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"2014 voor de ontslagen gegeven of betekend vanaf die datum."},{"id":"e14","sourceId":"nar-cao-109-dismissal-reasons","passageId":"p-8f5afe53e5d2c9cdd3e3ae91","quote":"paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-"},{"id":"e15","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :"},{"id":"e16","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;"},{"id":"e17","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-f2cb1514f2744d57181fc38c","quote":"overgenomen collectieve arbeidsovereenkomst nr. 109 van"},{"id":"e20","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-3a24d59f036d073436036dac","quote":"BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE"},{"id":"e21","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-a2dab88958050437ee185623","quote":"onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de"},{"id":"e22","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg-"},{"id":"e23","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-441fd2be0a1b3982a1d9788c","quote":"carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze"},{"id":"e24","sourceId":"nar-cao-109-binding-royal-decree-2014","passageId":"p-1b854b9991a4b249d511fe95","quote":"Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit"},{"id":"e25","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :"},{"id":"e26","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3,"},{"id":"e27","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer heeft geen vaste plaats van tewerkstelling;"},{"id":"e28","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen"},{"id":"e29","sourceId":"unified-status-act-2013-12-26","passageId":"p-c9cd0a92de19154975e37885","quote":"h) bouwwerken;"},{"id":"e30","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"bij arrest nr 116/2015 van 17-09-2015"},{"id":"e31","sourceId":"unified-status-act-2013-12-26","passageId":"p-68cf02870ed91a1991a423aa","quote":"handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017"},{"id":"e32","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017"},{"id":"e33","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e34","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering"},{"id":"e35","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van"},{"id":"e36","sourceId":"constitutional-court-2015-116","passageId":"p-3041e85f02dd30bae228e576","quote":"- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017."},{"id":"e37","sourceId":"constitutional-court-2015-116","passageId":"p-4b1ccc6a444fcf524d21d737","quote":"B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk\n31 december 2017 worden gehandhaafd."},{"id":"e38","sourceId":"constitutional-court-2015-116","passageId":"p-e088739f40863104e812e940","quote":"Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er\ndus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld\nbij artikel 70, § 2, van de Wet Eenheidsstatuut."},{"id":"e39","sourceId":"constitutional-court-2015-116","passageId":"p-b755c158de6423e079a6d212","quote":"Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de"},{"id":"e40","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)"},{"id":"e41","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-676732458d29506b6de052a1","quote":"Inwerkingtreding : 1 januari 2013"},{"id":"e42","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-e8d4f85cd8962edc7235f595","quote":"Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;"},{"id":"e43","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :"},{"id":"e44","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen"},{"id":"e45","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen"},{"id":"e46","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen"},{"id":"e47","sourceId":"pc124-notice-periods-royal-decree-2012-12-10","passageId":"p-29227defb532b364e6fda99e","quote":"d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen"},{"id":"e48","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e49","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;"},{"id":"e50","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;"},{"id":"e51","sourceId":"unified-status-act-2013-12-26","passageId":"p-550aad9ed9b25c6984267dea","quote":"- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.\nDe na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :\n- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;"},{"id":"e52","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst."},{"id":"e53","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3ab0087e69161397c2035a5f","quote":"De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39"},{"id":"e54","sourceId":"unified-status-act-2013-12-26","passageId":"p-e82ddfc15d8441bdd1e2682b","quote":"2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°."}],"actor":{"text":"Employer that dismisses a manual worker hired for an indefinite period.","evidenceIds":["e1"]},"action":{"text":"Owes an indemnity equal to six months' wage when the dismissal is arbitrary, and bears the burden of proving the reasons in a dispute.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Arbitrary: dismissal for reasons unrelated to the worker's aptitude or conduct, or not based on the operational needs of the undertaking, institution or service. The text says \"or\" (of); how the two parts relate was not established from case law.","evidenceIds":["e1","e52"]},{"text":"Due whether or not notice was observed; it cannot be combined with the indemnities of art. 39 §§ 2 and 3 of the Act or the other protection indemnities that art. 63 lists.","evidenceIds":["e53"]}],"exceptions":[{"text":"Another amount may be set by a collective agreement made binding by royal decree.","evidenceIds":["e3"]},{"text":"Article 63 ceases to apply to employers within the 1968 collective agreements law, and their workers, from the entry into force of a binding National Labour Council agreement on the motivation of dismissal (Act of 26 December 2013, art. 38). NLC agreement no. 109 of 12 February 2014 says it implements that provision and that art. 63 will thereby cease to apply; it enters into force on 1 April 2014 for dismissals given or notified from that date. The royal decree of 9 March 2014 (Belgian Official Gazette of 20 March 2014, second edition) declared agreement no. 109 generally binding, before the agreement's start. The condition of art. 38, 1° was therefore met on 1 April 2014: for dismissals given or notified from that date art. 63 of the Employment Contracts Act itself no longer applies to employers under the 1968 Act and their workers, which includes the employers and manual workers of joint committee 124.","evidenceIds":["e4","e5","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Employers outside the Act of 5 December 1968, and their workers: art. 63 stops applying only when a scheme comparable to that collective agreement enters into force (Act of 26 December 2013, art. 38, 2°).","evidenceIds":["e54"]},{"text":"Agreement no. 109 keeps the content of art. 63 for two groups, through its chapter V (art. 11: same definition of arbitrary dismissal, burden of proof on the employer, six months' wage): workers to whom a structurally shortened notice applies under art. 70 § 4 of the Act of 26 December 2013, for whom only chapter V applies; and, until 31 December 2015 only, workers with a temporarily shortened notice under art. 70 § 1 of that Act, who fall under the rest of the agreement from 1 January 2016.","evidenceIds":["e6","e7","e8","e9","e10","e11"]},{"text":"Who has a structurally shortened notice under art. 70 § 4 of the Act of 26 December 2013 (the group for which art. 2 § 5 and art. 11 of agreement no. 109, as published with the royal decree, keep the art. 63 rule): three cumulative conditions. (1) On 31 December 2013 the notice period was fixed by royal decree under art. 61 or art. 65/3 § 2 of the Employment Contracts Act and was shorter than the periods of art. 70 § 2. (2) The worker has no fixed place of work. (3) The worker habitually carries out, on temporary and mobile work sites, one or more listed activities, among them excavation, earthworks, foundation works, road works, construction works ('bouwwerken'), assembly of prefabricated elements, renovation, repair, demolition, maintenance, painting and cleaning works. The Constitutional Court annulled art. 70 § 4 by judgment no. 116/2015 of 17 September 2015 (recorded in Justel's note under art. 70 and read in the archived judgment): the operative part annuls art. 70 § 4 and, in art. 97 of the same Act, the paragraph that excluded workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of the annulled provisions until 31 December 2017. In its reasoning the Court finds that condition (1) was met for the manual workers of joint committee 124: their notice periods, fixed by the royal decrees of 13 January 1982 and 10 December 2012, were on 31 December 2013 lower than those of art. 70 § 2. The judgment decides on notice periods and the dismissal compensation indemnity only; it does not rule on art. 63, art. 38 of the Act or agreement no. 109. Art. 70 § 1 (temporarily shortened notice) only covers notices given between 1 January 2014 and 31 December 2017. The royal decree of 10 December 2012 (in force 1 January 2013), issued under art. 61 § 1 of the Employment Contracts Act, fixed the employer's notice for PC 124 manual workers to whom art. 65/1 of that Act applied at four working days (under six months of seniority), sixteen days (six months to under three years), thirty-two days (three to under twenty years) and sixty-four days (twenty years or more); each is shorter than the corresponding art. 70 § 2 period (two weeks under three months, four weeks from three to under six months, five weeks from six months to under five years, rising to sixteen weeks from twenty years).","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30","e31","e32","e34","e35","e36","e37","e38","e39","e40","e41","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51"]}],"timing":[{"text":"NLC agreement no. 109 applies to dismissals given or notified from 1 April 2014.","evidenceIds":["e12","e13"]},{"text":"Art. 63 ceased to apply on 1 April 2014 to employers under the Act of 5 December 1968 and their workers: the Act of 26 December 2013 (in force 1 January 2014) ties the end of art. 63 to the entry into force of a generally binding National Labour Council agreement on the motivation of dismissal; agreement no. 109 was declared binding by the royal decree of 9 March 2014 and entered into force on 1 April 2014.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e33"]}],"quantities":[{"text":"Six months' wage.","evidenceIds":["e3"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 63 and the note following it. The note is the only transitional rule on art. 63 in the archived text of the Act; it refers to art. 38 of the Act of 26 December 2013, which is archived since 9 December 2026 as unified-status-act-2013-12-26 and has the same wording.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Agreement no. 109's own rules on manifestly unreasonable dismissal (chapters III and IV), which replace art. 63 for most manual workers, are not described here. Whether and when a comparable scheme under art. 38, 2°, entered into force for employers outside the Act of 5 December 1968 was not checked. Do not use this record alone to decide which regime applies to a given dismissal.","Update 2026-12-09: two texts are now archived and were read: the Act of 26 December 2013 (unified-status-act-2013-12-26, Justel consolidated text updated to 23 November 2023), the royal decree of 9 March 2014 declaring NLC agreement no. 109 generally binding with the agreement as annex (nar-cao-109-binding-royal-decree-2014, Gazette of 20 March 2014, second edition, pages 22613 and following). They settle the three points left open on 8 December. (1) The binding royal decree exists and predates 1 April 2014, so art. 38, 1° of the Act took effect on that date: art. 63 of the Employment Contracts Act as such no longer applies to joint committee 124 employers and workers for dismissals from 1 April 2014. (2) Art. 70 § 4 covers workers without a fixed place of work who habitually do listed works on temporary and mobile sites, construction works included, when their notice had been fixed by royal decree on 31 December 2013 below the art. 70 § 2 periods; for them agreement no. 109 kept the same rule as art. 63 in its own art. 11 (same definition, burden of proof on the employer, six months' wage), not art. 63 itself. (3) Art. 70 § 4 is no longer in force: Justel notes its annulment by the Constitutional Court (no. 116/2015) with effects kept until 31 December 2017. Title, exceptions and timing were updated with quotes. Still open, and left as a legal judgement for the reviewer: (a) [settled by the second update of 2026-12-09 below] the royal decree that fixed the notice periods of joint committee 124 on 31 December 2013 is not archived, so that construction workers in fact met condition (1) between 2014 and 2017 is likely from the activity list but not shown; (b) what applies to such workers dismissed from 1 January 2018: art. 2 § 5 of agreement no. 109 still refers to art. 70 § 4, and the archive holds neither an amended version of the agreement, nor case law (the judgment is archived since the second update below and is silent on this), so whether they now fall under the general regime of chapters III and IV (reasons on request, manifestly unreasonable dismissal, 3 to 17 weeks' wage) or still under art. 11 cannot be decided from the texts; (c) [settled by the second update below] Justel's note on the annulment is garbled in the archived copy and the judgment itself was not read. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","Update 2026-12-09 (second): Constitutional Court judgment no. 116/2015 of 17 September 2015 is now archived (constitutional-court-2015-116, Dutch text) and was read in full. It settles two of the three points left open earlier that day. Point (c): the operative part annuls art. 70 § 4 of the Act of 26 December 2013 and, in art. 97, only the paragraph excluding workers under art. 70 from the dismissal compensation indemnity, and keeps the effects of both until 31 December 2017 (B.19 and B.30); art. 70 § 1 was not challenged and is untouched. Point (a): the Court itself states (B.9) that the notice periods of joint committee 124 manual workers were fixed by the royal decrees of 13 January 1982 and 10 December 2012 and were lower on 31 December 2013 than those of art. 70 § 2, so condition (1) of art. 70 § 4 was met for them; conditions (2) and (3) (no fixed place of work, habitual work on temporary and mobile sites) remain facts of each case, and the Court notes that art. 70 § 1 will in any case apply to most construction workers. Quotes were added to the exception on art. 70 § 4. Point (b) is NOT settled and stays a legal judgement for the reviewer: the judgment says nothing on the motivation of dismissal. Art. 63, art. 38 of the Act and agreement no. 109 appear only once, in the summary of an intervening party's argument (A.9, page 13 of the judgment: workers under art. 70 § 4 keep the protection against arbitrary dismissal now in art. 11 of agreement no. 109; workers under art. 70 § 1 keep it until 31 December 2015 and then fall under the rules on manifestly unreasonable dismissal); the Court does not take this up in part B and neither annuls nor interprets art. 38 or the agreement. What follows for dismissals from 1 January 2018 is therefore an inference, not a finding in any archived text: once art. 70 § 4 has no effects, no worker has a shortened notice 'under art. 70 § 4', so on its wording art. 2 § 5 and art. 11 of agreement no. 109 would no longer cover anyone and the general regime of chapters III and IV would apply to construction workers as well; whether the National Labour Council amended the agreement, and how the labour courts read it, is not in the archive. The earlier instruction stands: do not use this proposition to decide which regime applies to a given dismissal.","LR5 improvement 2026-12-25: the title names both groups; the literal \"or\", the rule on notice and the ban on combination added.","Update 2026-12-10: the royal decree of 10 December 2012 fixing the notice periods of PC 124 manual workers (pc124-notice-periods-royal-decree-2012-12-10, Justel, numac 2012206733, Gazette of 2 January 2013, in force 1 January 2013) and the royal decree of 2 June 2013 (pc124-notice-periods-royal-decree-2013-06-02, in force 27 June 2013, which repeals art. 3 of the royal decree of 13 January 1982 fixing notice periods in PC 124) are now archived and were read. The 2012 decree confirms from the decree itself what the Constitutional Court stated in B.9 for condition (1) of art. 70 § 4: it is based on art. 61 § 1 of the Employment Contracts Act (one of the two bases art. 70 names) and each of its employer notice periods is below the art. 70 § 2 period for the same seniority; quotes were added to the exception on art. 70 § 4. Limits: the 2012 decree covers only manual workers to whom art. 65/1 of the Act applied (a provision inserted in 2011 and repealed from 1 January 2014; its wording is not archived, so which workers it covered is not shown here); the royal decree of 13 January 1982 for the other PC 124 manual workers is not archived, and the 2013 decree only repeals its art. 3 without stating its content; nothing in the archive shows a later amendment or repeal of the 2012 decree before 31 December 2013. Point (b) of the update of 9 December (which regime applies to such workers dismissed from 1 January 2018) is not touched by these decrees and remains a legal judgement for the reviewer.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from pc124-notice-periods-royal-decree-2012-12-10, unified-status-act-2013-12-26 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected."]}
```

## lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e

- inputSha256: `4c1cc672b5cdb9db5b9c87202b4f059a4382808492527a9b51f14d1da12bbc2b`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e","kind":"deadline","title":"Employment Contracts Act art. 51, § 2 (default regime, not joint committee 124): on the day of the posting or individual notice the employer sends it electronically to the RVA with the economic reasons","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2)"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd."},{"id":"e7","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."}],"actor":{"text":"Employer that suspends the contracts of manual workers, or introduces partial work, for lack of work for economic reasons where no royal decree under art. 51, § 1, regulates its sector.","evidenceIds":["e6"]},"action":{"text":"Communicates the posting or the individual notice electronically to the RVA and adds the economic reasons that justify the full suspension or the partial work.","evidenceIds":["e1","e2"]},"conditions":[{"text":"As to the days of unemployment, this communication gives only the planned suspension regime, not the dates for each worker.","evidenceIds":["e3"]},{"text":"The King sets the detailed rules and the conditions under which a registered letter may replace the electronic communication; see lk-3a59ab79-4eb5-4a28-91fa-f130da600156.","evidenceIds":["e4"]}],"exceptions":[{"text":"Joint committee 124 (construction) has its own regime under § 1, the royal decree of 30 July 2010. The same-day electronic communication then follows from § 1, third paragraph, with the particulars of § 1.","evidenceIds":["e7","e8"]}],"timing":[{"text":"On the day of the posting or of the individual notice.","evidenceIds":["e1"]}],"limitations":["Read in the archived Justel consolidation of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978-recopy-2026-12, Dutch, text updated to 15 June 2026). The Belgian Official Gazette was not checked.","Flie may prepare the text but must not file with the RVA or present a communication as made.","The monthly communication of the first day of actual suspension is a separate duty (lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90). The wage due when this communication is missing or late is in lk-8895be53-4699-43b6-9686-02015e813900.","Split on 29 December 2026 from lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e; this record states only the same-day communication to the RVA.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e5"],"note":"Electronic same-day communication (Act of 4 July 2011, art. 7). The duty to give the economic reasons applies from 18 November 2002."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-8f6da454-deaf-43f5-96fc-66bf29e77b4e","evidenceIds":["e1"],"note":"Atomic successor: the same-day communication to the RVA."}]}
```

## lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7

- inputSha256: `e326c1747c7013fc1aac5fd55b6a0e641930594db4d7ccd6e53259bc57646394`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-1928f8a7b93df9225331288e (context), employment-contracts-act-1978-recopy-2026-12/p-9194726d9b15779ed79789d0 (cited), employment-contracts-act-1978-recopy-2026-12/p-a329faed031bf46d068b5af4 (context), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), employment-contracts-act-1978-recopy-2026-12/p-8a96bf77bed45de0f8d00801 (cited), employment-contracts-act-1978-recopy-2026-12/p-b304a561f50ae43f9e369c02 (cited), employment-contracts-act-1978-recopy-2026-12/p-c5682cd5dcc7d72ca353bd0a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7","kind":"amendment","title":"1978 Act repealed the earlier employment-contract, employee, representative, domestic-worker and student laws; six-month transitional writing exemption","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"1° met uitzondering van haar artikelen 40 en 41, de wet van 10 maart 1900 op de arbeidsovereenkomst"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"4° de wet van 24 april 1970 betreffende de arbeidsovereenkomst voor dienstboden;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8a96bf77bed45de0f8d00801","quote":"Gedurende de zes maanden die volgen op de inwerkingtreding van deze wet is, in afwijking van artikel 9, de schriftelijke vaststelling van de overeenkomst voor bepaalde tijd of voor een duidelijk omschreven werk niet vereist"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-b304a561f50ae43f9e369c02","quote":"De bepalingen van deze wet zijn toepasselijk op de lopende overeenkomsten."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"2° de bij koninklijk besluit van 20 juli 1955 geordende wetten betreffende het bediendencontract"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"3° de wet van 30 juli 1963 tot instelling van het statuut der handelsvertegenwoordigers"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-9194726d9b15779ed79789d0","quote":"5°, (...), de wet van 9 juni 1970 betreffende de tewerkstelling van studenten."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-8a96bf77bed45de0f8d00801","quote":"in de bedrijfstakken en voor de categorieën van werklieden waar die vorm van overeenkomst met het gebruik overeenstemt."}],"actor":{"text":"Legislator (Act of 3 July 1978).","evidenceIds":["e1"]},"action":{"text":"Repealed the Act of 10 March 1900 (except arts. 40-41), the coordinated employee-contract laws of 1955, the 1963 commercial representatives law, the 1970 domestic workers law and the 1970 student employment law.","evidenceIds":["e1","e2","e5","e6","e7"]},"exceptions":[{"text":"For six months after entry into force, written form for contracts for a fixed term or a clearly defined work was not required in the sectors, and for the categories of manual workers, where that was customary (art. 132, now spent).","evidenceIds":["e3","e8"]}],"timing":[{"text":"The Act applies to running contracts (art. 133).","evidenceIds":["e4"]}],"limitations":["Research package rq-2c7ae41437f72dc1f2aca14bba1af72c. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Articles 132, 133 and 137. Historical and transitional; no current operational effect except confirming which older laws no longer apply.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0

- inputSha256: `d861cf715fbf0f34bde85c69aa638023e8156c0589639c6a1c377ecf9448ca6e`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-6f52595bd97801c2af40b214 (cited), rva-infoblad-e21-construction-economic/p-01cf067b73faa0c2a08d2e3b (cited), rva-infoblad-e21-construction-economic/p-ee2db0e5cc7af81b70ab3567 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (context), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-24ff689884090c6293b2da58 (context), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-4d16087473c60ef80c6e9091 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-96f2fd1f660ca49c6a139648 (cited), rva-infosheet-t66-temporary-unemployment-benefit-amount/p-524144880a6043c368bc9a6a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-c3624729bfc897cf1b9fdc2a (context), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-e1284fecd2c3c20e13fb78f6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-f43e47e11619447b8acc12d6 (cited), rva-t66-temporary-unemployment-amount-archive-2025-06-13/p-6ae2e016edb0232bc65faaac (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-ad04da36f1ab1ed76026bcbd (context), rva-communications-royal-decree-2011/p-4dca780e033145e94c78620e (context), rva-communications-royal-decree-2011/p-8b3d3ff67afd7f8765687dd0 (cited), rva-communications-royal-decree-2011/p-3f6f20f1d4d1cabc6038cdb5 (context), rva-infoblad-e21-construction-economic/p-c36f097ca6fb5f13213b3db0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0","kind":"financial","title":"Act of 3 July 1978 art. 51, § 7, third paragraph, with royal decree of 3 May 1999 art. 1: an employer that does not make the monthly electronic communication of the first day of actual economic suspension must pay the normal wage for the days actually suspended (seven days normal wage, then normal wage capped at the unemployment-benefit wage ceiling); if it communicates late, that is after the time limit of art. 1ter of the royal decree of 14 November 2011 (first day of actual suspension or the next working day), only for the period before the communication; RVA E21's limit to the current month and its late-communication start date are guidance","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*)."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-01cf067b73faa0c2a08d2e3b","quote":"Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e7","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-4d16087473c60ef80c6e9091","quote":"Laatste update : 1.09.2026"},{"id":"e8","sourceId":"rva-infosheet-t66-temporary-unemployment-benefit-amount","passageId":"p-96f2fd1f660ca49c6a139648","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026)"},{"id":"e9","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-e1284fecd2c3c20e13fb78f6","quote":"Laatste update : 01.02.2025"},{"id":"e10","sourceId":"rva-t66-temporary-unemployment-amount-archive-2025-06-13","passageId":"p-f43e47e11619447b8acc12d6","quote":"er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand"},{"id":"e11","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e12","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon."},{"id":"e15","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-efe0fea9da9f85170e17e22f","quote":"Dit besluit treedt in werking op 1 oktober 1999."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>"},{"id":"e17","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren"},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid."},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht"},{"id":"e20","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51,"},{"id":"e21","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag."},{"id":"e22","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>"},{"id":"e23","sourceId":"rva-communications-royal-decree-2011","passageId":"p-8b3d3ff67afd7f8765687dd0","quote":"(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>"},{"id":"e24","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1"},{"id":"e25","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling."},{"id":"e26","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA."},{"id":"e27","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*)."},{"id":"e28","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-6f52595bd97801c2af40b214","quote":"(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen."},{"id":"e29","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."}],"actor":{"text":"Employer (including a PC 124 construction employer) that does not make, or makes late, the monthly electronic communication to the RVA of the first day of actual suspension of a manual worker's contract for economic reasons required by art. 51, § 3quater, first paragraph, of the Act.","evidenceIds":["e5","e6"]},"action":{"text":"Must pay the worker the normal wage for the days on which the contract is actually suspended under art. 51; where the communication is made late, this applies only to the period before the communication.","evidenceIds":["e6","e13","e29"]},"conditions":[{"text":"The § 3quater duty: the employer must communicate the first day of actual suspension under art. 51 in each calendar month immediately and electronically to the RVA; the King sets the details and the conditions under which a registered letter or a fax may replace the electronic communication.","evidenceIds":["e5","e19"]},{"text":"Time limit set by the King (royal decree of 14 November 2011, art. 1ter, first paragraph, wording in force from 23 March 2014): the § 3quater communication must be made on the first day of actual suspension for economic reasons in each calendar month or on the working day that follows it, or, if the employer knows for certain that the contract will actually be suspended, at the earliest on the fifth working day before that first day. A communication made after the working day following the first day of actual suspension does not meet the time limit and is, on this record's reading, the late communication to which § 7, third paragraph, applies.","evidenceIds":["e20","e21","e5","e19"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): a premature communication counts as none and must be cancelled if sent by mistake; the decree only permits cancellation (royal decree of 14 November 2011, art. 1ter, third paragraph).","evidenceIds":["e4","e17"]},{"text":"RVA guidance (leaflet E21, INSTRUCTION, not law): the wage is due from the first day of actual suspension until the end of the current month.","evidenceIds":["e1"]}],"exceptions":[{"text":"The employer is exempt from the monthly communication if, during the calendar month, a communication was already made for the worker concerned under art. 49, § 2, first paragraph, or art. 50, third paragraph (§ 3quater, last paragraph). On this record's reading, an exempt employer does not fail to comply with § 3quater for that month, so the § 7, third-paragraph wage duty does not arise from the absence of a separate communication; no text says so expressly.","evidenceIds":["e18"]}],"timing":[{"text":"The duty arises for each calendar month in which the first-day communication is not made, as the communication is due in each calendar month; leaflet E21 (guidance) says the same.","evidenceIds":["e5","e3"]},{"text":"§ 3quater and the § 7, third-paragraph sanction were introduced by art. 125 of the Act of 26 March 1999, in force 1 January 1999 per the archived annotation; the current first paragraph of § 3quater (immediate electronic communication, details set by the King) results from art. 12 of the Act of 22 June 2012, in force 1 October 2012 (royal decree of 20 September 2012, art. 7, 1°, per the archived annotation). Art. 1ter of the royal decree of 14 November 2011 was inserted by the royal decree of 20 September 2012 (in force 1 October 2012) and its first paragraph replaced by the royal decree of 3 February 2014 (in force 23 March 2014). The royal decree of 3 May 1999 defining the normal wage is in force from 1 October 1999 (art. 3).","evidenceIds":["e16","e24","e22","e23","e15"]},{"text":"RVA practice for a late communication, guidance only (leaflet E21, INSTRUCTION, update of 18 March 2025; not law): the RVA accepts the temporary unemployment from the working day before the sending, and the leaflet tells the employer to pay wage from the first day of actual suspension up to the day before that accepted start, the first 7 days at normal wage and the following days at a capped wage. The Act's wage duty runs for 'the period before the communication', so the two counts differ by the day before the sending. That difference is conflict 37 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, recorded there as documentation only. The default is the Act's wording; no executable wage-start calculation follows from this record.","evidenceIds":["e25","e26","e27","e29","e21"]}],"quantities":[{"text":"Normal wage for this purpose, as the King defines it (royal decree of 3 May 1999, art. 1): the normal wage under art. 56 of the Act for seven days from the first day of actual suspension, then, for the days actually suspended, the normal wage capped at the ceiling up to which wages count for calculating unemployment benefits.","evidenceIds":["e14","e11","e12"]},{"text":"RVA guidance (leaflet E21, not law): normal wage for the first 7 days, then a capped wage for the remaining unemployment days limited to the current month.","evidenceIds":["e2"]},{"text":"Guidance figures only, not law and not for calculation: RVA sheet T66 gives the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026; EUR 3,432.38 in its version of 1 February 2025); leaflet E21 gives the capped wage after a late communication as EUR 3,500.99 a month, a figure matching neither T66 version and of unknown source. The binding ceiling is the one used under the unemployment regulations; its authoritative indexed amount was not verified here.","evidenceIds":["e7","e8","e9","e10","e28"]}],"limitations":["Binding text leads: art. 51, § 3quater, first paragraph, and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, Justel consolidated text updated to 15 June 2026) and art. 1 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03). RVA/ONEM leaflet E21 (update of 18 March 2025) and sheet T66 are guidance and are labelled as such.","Law and guidance differ on the end of the wage duty: the Act and the decree speak of the days actually suspended (and, on late compliance, the period before the communication), without a month-end limit; E21 limits it to the current month. The instrument in force is the default; the month limit stays RVA guidance. Comparable conflicts are recorded in open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (rows 36 and 37 for economic unemployment, row 41 for the bad-weather twin); Flie computes no wage, so this is documentation only.","That a premature communication counts as none was found in no law text read (see lk-b87ee22f-7f5d-447c-acac-074a01f82725); E21's instruction to cancel goes beyond art. 1ter, third paragraph, which only permits cancellation.","Where both the notice formalities and the monthly communication are missing, art. 2 of the royal decree of 3 May 1999 (seven plus seven days of normal wage, then the capped wage) applies instead; not claimed here (open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d row 36).","The capped-wage amount of EUR 3,500.99 gross per month in the archived leaflet is now cited in the guidance quantity of this record (from the merged late-communication record lk-a01e8745-ac82-4101-b703-db2c69ea38d9); the current figure in RVA guidance is EUR 3,571.18 a month from 1 September 2026 (T66).","Follow-up 2026-12-09: legal basis added as evidence: art. 51, § 3quater and § 7, third paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived). The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026). The Act speaks of the days actually suspended under art. 51; the leaflet's limit to the current month, its split into seven days of normal wage and a capped wage, and the treatment of a premature communication as none are not in the Act and remain RVA practice or the King's definition of 'normaal loon', which was not identified or read.","Follow-up 2026-12-10: RVA sheet T66 (rva-infosheet-t66-temporary-unemployment-benefit-amount, guidance, update of 1 September 2026) and its archive copy of 13 June 2025 (rva-t66-temporary-unemployment-amount-archive-2025-06-13, update of 1 February 2025) are now archived and read. They give the wage ceiling for unemployment benefits as EUR 3,571.18 a month (indexed on 1 September 2026) and, in the version of 1 February 2025, EUR 3,432.38 a month; neither gives EUR 3,500.99, whose source stays unknown (register row 36; row 46 compares T66 with the RVA amounts page). All three figures are guidance; the royal decree of 3 May 1999 caps the wage at that ceiling without a euro amount. The King's definition of 'normaal loon' that the earlier follow-up calls unidentified is art. 1 of the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, Justel, in force 1 October 1999), now cited; it does not limit the capped wage to the current month, which stays the leaflet's statement.","Correction 2026-12-10: the follow-up said T66 gave EUR 3,432.38 'before that', which would make it the amount right before 1 September 2026; the archive copy only shows it for the version of 1 February 2025, and leaflet E21 of 18 March 2025 gives EUR 3,500.99, so the wording now names the version date. Claims unchanged.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Art. 1ter of the royal decree of 14 November 2011 (rva-communications-royal-decree-2011) read in the archived Justel consolidation; the paragraph of § 3quater before its exemption (whether the employer has a training plan under art. 51ter) was inserted by the Act of 27 December 2012 with undetermined entry into force and is not part of this rule, so the exemption is cited as the last paragraph. The art. 1ter communication duty itself is recorded in lk-49f9aa4e-775d-43c0-9f1d-1e344fc80f90 and lk-3b38bf97-6164-4dc3-b0e3-48763abd4a35.","LR5 improvement 2026-12-16: lk-a01e8745-ac82-4101-b703-db2c69ea38d9 (late communication) stated the same art. 51, § 7, third paragraph, rule and normal-wage definition as this record. Merged: this record is the survivor and carries over the duplicate's § 3quater details and art. 1ter time limit with the lateness reading (conditions), the § 3quater exemption (exception), the amendment dates (timing), the E21 late-communication practice with conflict 37 and the E21 figure of EUR 3,500.99 (labelled guidance); quotes re-checked against the archived passages; MERGED_FROM edge added. Quotations e18 to e29 were re-checked against their passages, and the text marks the consequence of the exemption for the wage duty as a reading, which the earlier draft of this merge stated as fact.","LR5 improvement 2026-12-16: action rebuilt on the binding text: leaflet E21 had led the action although art. 51, § 7, third paragraph, of the Act and art. 1 of the royal decree of 3 May 1999 are archived. Actor and action now rest on the Act, including the late-compliance limit to the period before the communication; the King's definition of normal wage leads the quantities; the month-end limit, 'premature counts as none' and 'must cancel' stay labelled RVA guidance; the earlier limitations that the law was not re-read, that the King's definition was not identified and that later versions were not verified are removed as stale; the follow-up of 9 December 2026 is kept as history, and its statements that the King's definition was not identified and that the seven-day split is not in law are superseded by the follow-up of 10 December 2026 and this improvement.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"relationships":[{"type":"MERGED_FROM","target":"lk-a01e8745-ac82-4101-b703-db2c69ea38d9","evidenceIds":["e6","e13","e21"],"note":"The merged record stated the same art. 51, § 7, third paragraph, rule for a late communication with the same normal-wage definition; its art. 1ter lateness reading, § 3quater exemption, amendment dates and E21 late-communication guidance are carried over here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-03-23","evidenceIds":["e23","e24","e15"],"note":"Latest start among the binding parts: art. 1ter of the royal decree of 14 November 2011 in its present wording. The current § 3quater applies from 1 October 2012 and the royal decree of 3 May 1999 from 1 October 1999. The amounts from RVA leaflets are guidance with their own dates (EUR 3,571.18 a month from 1 September 2026) and do not set the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. The wage ceiling of EUR 3,571.18 changes with each indexation; the next date is not archived."},"verifiedOn":"2026-12-29"}}
```

## lk-e723b887-29ed-403b-a23e-b5db1349fd5f

- inputSha256: `065f3057776232c1a96021f604c828e5b0c05c37c9d1b57c4dfe5015af7f0b5c`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-25e94b8840417e58ae3334f7 (context), employment-contracts-act-1978-recopy-2026-12/p-3e9e65a1d5f3dc52f3c5ac84 (cited), employment-contracts-act-1978-recopy-2026-12/p-971537648acec870271398cf (cited), employment-contracts-act-1978-recopy-2026-12/p-5dc92cbe5924a21c544a3228 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-6c6b76ed41ce718d7db95f45 (context), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-72bb3360559ae8b088937b7e (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-1987e33ea5989f40f4481755 (cited), normal-wage-economic-unemployment-royal-decree-1999-05-03/p-efe0fea9da9f85170e17e22f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e723b887-29ed-403b-a23e-b5db1349fd5f","kind":"financial","title":"White-collar economic suspension: normal wage owed when notice formalities, duration limits or monthly reporting are not respected","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3e9e65a1d5f3dc52f3c5ac84","quote":"De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht,"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-971537648acec870271398cf","quote":"een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen."},{"id":"e11","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;"},{"id":"e12","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-72bb3360559ae8b088937b7e","quote":"met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen."},{"id":"e13","sourceId":"normal-wage-economic-unemployment-royal-decree-1999-05-03","passageId":"p-1987e33ea5989f40f4481755","quote":"De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :"}],"actor":{"text":"Employer applying article 77/4 to white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Owes the employee the normal wage as a sanction for failures in the suspension formalities.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Notice formalities of § 1 not followed: normal wage during a period of seven days from the first day of actual suspension.","evidenceIds":["e1"]},{"text":"Duration limits exceeded, that is the limits on full suspension or partial work set by § 1 or notified by the employer: normal wage for the period beyond the limits.","evidenceIds":["e2","e9"]},{"text":"Monthly report (§ 1/1) missing: normal wage for the days actually suspended; if late, only for the period before the report. The normal wage is the one the King set for art. 51, § 7, third paragraph (see the amounts).","evidenceIds":["e3","e4","e7"]},{"text":"Combined failures (notice formalities and monthly report): normal wage during a period of seven days from the first day of actual suspension and, for the suspended days after it, a normal wage in the amount the King set for art. 51, § 7, third paragraph. If the monthly report was made late, this duty covers only the period before the report.","evidenceIds":["e5","e10","e8"]}],"quantities":[{"text":"Amount set by the King for art. 51, § 7, third paragraph (royal decree of 3 May 1999, art. 1): the normal wage within the meaning of art. 56 of the Act during a period of seven days from the first day of actual suspension; for the days actually suspended after it, that wage capped at the wage ceiling for calculating unemployment benefits. For manual workers with combined failures, art. 2 of the decree sets its own scale; see the limitations.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 77/4, § 6. The King's amount is in the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03, arts. 1 and 2). Its wording speaks of the manual worker and of a suspension under art. 51; art. 77/4, § 6 makes the amount apply to white-collar employees. Art. 2 of the decree gives manual workers a second period of seven days before the cap where both formalities failed. Art. 77/4, § 6 refers only to the amount for art. 51, § 7, third paragraph; whether that second period also applies to white-collar employees is UNKNOWN.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e6"],"note":"Art. 77/4, § 6, of the Act of 3 July 1978: the sanctions for a missing monthly report and for combined failures come from art. 13 of the Act of 22 June 2012, in force 1 October 2012. That is the latest start among the parts stated. The sanctions on notice and duration apply from 1 January 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ecca8dbe-f091-47f9-ab08-c772da9457b6

- inputSha256: `180409d9582c06ca22a4814bbb74ddd6cb226e31a2f1dd5e1a3cf6b94c627b65`
- dependencyDigests: `{}`
- passages: rva-infoblad-e21-construction-economic/p-42619382434cd9ab831386a3 (context), rva-infoblad-e21-construction-economic/p-e2beb41e3c7d6a06c1d4bfdd (cited), rva-infoblad-e21-construction-economic/p-eac369d1e5ff117670b0e374 (context), rva-infoblad-e21-construction-economic/p-f3e367fa1e8324ea1b56dd6c (cited), rva-infoblad-e21-construction-economic/p-81bf010a85e467d78a3b6018 (context), employment-contracts-act-1978-recopy-2026-12/p-98724888ed0aa3d04568cd3d (cited), employment-contracts-act-1978-recopy-2026-12/p-6ec5aac7c38660c45f086607 (cited), employment-contracts-act-1978-recopy-2026-12/p-12f1f784d99167a8ef655d55 (cited), employment-contracts-act-1978-recopy-2026-12/p-31d9ac01945dff6c62706898 (context), pc124-economic-unemployment-royal-decree-2010/p-6970cae28ef32fd25596e58c (context), pc124-economic-unemployment-royal-decree-2010/p-9caaef7af09dd9cb99d5bb2b (cited), pc124-economic-unemployment-royal-decree-2010/p-5f875f1ea355f55e1ae571d2 (cited), pc124-economic-unemployment-royal-decree-2010/p-f433197792a43328bd0072b8 (context), employment-contracts-act-1978-recopy-2026-12/p-1c7ab48c45bf2c17af9af3d6 (context), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ecca8dbe-f091-47f9-ab08-c772da9457b6","kind":"financial","title":"Employment Contracts Act art. 51, § 7, first paragraph: a PC 124 employer that does not comply with the notice formalities for economic unemployment of manual workers, including the same-day electronic communication of the notice to the RVA (art. 51, § 1, third paragraph), pays the normal wage during a period of seven days from the first day of actual suspension, for the days of ordinary activity in it (art. 56); RVA E21 regularisation practice","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-e2beb41e3c7d6a06c1d4bfdd","quote":"Zowel de voorafgaandelijke mededeling als de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag moeten tijdig aan de RVA worden verstuurd. De wet voorziet in loonsancties indien een van die mededelingen of beide niet of laattijdig verstuurd worden."},{"id":"e2","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f3e367fa1e8324ea1b56dd6c","quote":"U moet dan het normaal loon betalen gedurende 7 dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, behalve indien de mededeling wordt geregulariseerd."},{"id":"e3","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f3e367fa1e8324ea1b56dd6c","quote":"De effectieve datum van inwerkingtreding van de schorsing kan worden uitgesteld zodanig dat de mededelingstermijn gerespecteerd wordt. De RVA past zelf de ingangsdatum van de regeling aan en stelt u daarvan schriftelijk in kennis. In dergelijk geval blijft de einddatum van de oorspronkelijke mededeling behouden."},{"id":"e4","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-f3e367fa1e8324ea1b56dd6c","quote":"U kunt de laattijdige mededeling elektronisch annuleren en onmiddellijk een nieuwe tijdige mededeling versturen. In dat geval kunnen uitkeringen worden toegekend vanaf ingang van de nieuwe mededeling. Ook de einddatum van de oorspronkelijke mededeling kan dan worden verschoven."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6ec5aac7c38660c45f086607","quote":"Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-98724888ed0aa3d04568cd3d","quote":"Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening."},{"id":"e8","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-9caaef7af09dd9cb99d5bb2b","quote":"Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comit"},{"id":"e9","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen."},{"id":"e10","sourceId":"pc124-economic-unemployment-royal-decree-2010","passageId":"p-5f875f1ea355f55e1ae571d2","quote":"In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-12f1f784d99167a8ef655d55","quote":"(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of manual workers in a PC 124 construction undertaking that suspends contracts, or introduces partial work, for lack of work for economic reasons under the regime set under art. 51, § 1, by the royal decree of 30 July 2010, and that does not comply with the notice formalities, for example by communicating the notice to the RVA late.","evidenceIds":["e8","e7","e5"]},"action":{"text":"Pays the worker his normal wage for a period of seven days from the first day of actual suspension of the performance of the contract, within the limit of art. 56 (see the conditions).","evidenceIds":["e5"]},"conditions":[{"text":"Legal basis: art. 51, § 7, first paragraph, applies to an employer that does not comply with the notice formalities of §§ 1, 2 and 5. For PC 124 the regime is the one set under § 1 by the royal decree of 30 July 2010 (posting or individual written notice at least four working days ahead for a full suspension, seven days ahead for partial work), and § 1, third paragraph, requires the employer to communicate the posting or individual notice electronically to the RVA on the same day; § 2, fifth paragraph, has the same wording for the default regime that applies where no § 1 regime exists. That a late same-day communication is a failure to comply with the § 7 'formaliteiten van kennisgeving' is a reading.","evidenceIds":["e5","e7","e8","e9","e10","e6"]},{"text":"RVA guidance E21 (not law) states the same sanction for a late prior communication: the normal wage for seven days from the first day of actual suspension, unless the communication is regularised.","evidenceIds":["e1","e2"]},{"text":"RVA practice (E21, not law): the RVA may postpone the effective start of the suspension so that the notice period is respected, adjusting the start date itself, informing the employer in writing and keeping the original end date. The Act contains no regularisation exception; the practice's effect is that the formalities are met for the postponed start date.","evidenceIds":["e3"]},{"text":"RVA practice (E21, not law): the employer may cancel the late communication electronically and immediately send a new timely one; benefits may then be granted from the start of the new communication and the original end date may also move. The Act contains no regularisation exception.","evidenceIds":["e4"]},{"text":"Within the period of seven days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e13","e12","e14","e15","e16"]}],"quantities":[{"text":"Normal wage during a period of seven days from the first day of actual suspension, for the days of ordinary activity in it.","evidenceIds":["e5","e12"]}],"limitations":["INSTRUCTION source: RVA/ONEM employer information leaflet E21 on temporary unemployment for economic reasons in construction (archived page, update of 18 March 2025). It is administrative guidance describing RVA practice, not legislation; it does not override the underlying law, which leads this record: art. 51 of the Employment Contracts Act of 3 July 1978 (employment-contracts-act-1978, archived Justel consolidated text, updated to 15 June 2026) and the PC 124 royal decree of 30 July 2010 (pc124-economic-unemployment-royal-decree-2010, consolidated, in force 3 September 2010).","The current version of the leaflet, later RVA updates and amendments after the archived copies were not verified. The extraction renders the section sign as U+FFFD, so quotes start or stop next to it.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the legal basis of the 7-day wage sanction, reported as not identified, is art. 51, § 7, first paragraph, of the Act of 3 July 1978 (employment-contracts-act-1978, archived); added as evidence and a condition. The Act is read in the archived Justel consolidated text (employment-contracts-act-1978, updated to 15 June 2026); section signs are damaged in the extraction, so quotes start after them. That the same-day electronic communication to the RVA counts among the 'formaliteiten van kennisgeving' of § 7 is the agent's reading. The regularisation routes (postponed start, cancellation and new communication) are not in the Act; they remain RVA practice (the 2011 decree's art. 1ter gives the cancellation window, see lk-94307ac6). The earlier limitation saying the provision was not identified is superseded.","Normal wage: the royal decree of 3 May 1999 (normal-wage-economic-unemployment-royal-decree-1999-05-03) defines the normal wage only for art. 51, § 7, third and fourth paragraphs (the monthly first-day communication of § 3quater, lk-a01e8745-ac82-4101-b703-db2c69ea38d9 and lk-9e084cd6-adbe-47bd-971f-faa71e0311ae); for the first paragraph the general rule of art. 56 of the Act applies (see the conditions). The cancellation window of the royal decree of 14 November 2011, art. 1ter, third paragraph, concerns the monthly first-day communication, not the prior communication of the notice; the cancel-and-resend route for a late prior communication is RVA practice.","Change of 2026-12-16: the record rests on the binding text. Art. 51, § 7, first paragraph, leads the action; the PC 124 prior communication is cited from § 1, third paragraph, because § 2 applies only where no § 1 regime exists; the notice periods come from the royal decree of 30 July 2010; the regularisation routes are RVA practice, not exceptions in the statute.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-10-01","evidenceIds":["e11"],"note":"Latest start of the parts: the electronic same-day communication in art. 51, § 1, third paragraph, of the Act of 3 July 1978 applies from 1 October 2011 (Act of 4 July 2011, art. 7). The penalty rule of § 7, first paragraph, is older and an earlier version of the combined rule may have applied before. The start of the RVA leaflet E21 regularisation practice, which the record also describes, is not stated in the archive and is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4

- inputSha256: `bc0fbb8cc41260ad7c4c5e2d22e2c57ef650c41ec3b85e572afeb6d2cb0eab39`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-b64de2e2abb64cbfdcdd3d87 (context), employment-contracts-act-1978-recopy-2026-12/p-4a18524815897c8c2593e09a (cited), employment-contracts-act-1978-recopy-2026-12/p-c9d6654cfd0e261e05ff81ee (context), employment-contracts-act-1978-recopy-2026-12/p-cf9fc511be76eb0ee0e5b67f (cited), employment-contracts-act-1978-recopy-2026-12/p-3019e10605dd5c7789217332 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4","kind":"financial","title":"Blue-collar guaranteed wage after a work accident, commuting accident or occupational disease: normal wage during a period of seven days from the first day of incapacity, for the days of ordinary activity in it (art. 56)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode."},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-4a18524815897c8c2593e09a","quote":"<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55)"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"Het normale loon wordt berekend volgens de wetgeving op de feestdagen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.)"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-cf9fc511be76eb0ee0e5b67f","quote":"De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen."}],"actor":{"text":"Employer of a manual worker incapacitated by a work accident, commuting accident or occupational disease.","evidenceIds":["e1"]},"action":{"text":"Pays the normal wage during a period of seven days from the first day of incapacity, within the limit of art. 56 (see the conditions); the work-accident insurer or Fedris pays the daily allowances for that period to the employer.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The interrupted working day, paid under article 27, counts as the first day of the seven-day period.","evidenceIds":["e2"]},{"text":"Within the period of seven days the normal wage is due only for the days of ordinary activity for which the worker could have claimed wages had he been able to work, so days on which he would not have worked carry no wage. The normal wage is calculated under the legislation on public holidays. The King may derogate from the first rule and may set another method of calculation (art. 56).","evidenceIds":["e8","e7","e9","e10","e11"]}],"exceptions":[{"text":"The employer passes on to the worker the daily allowances for days of ordinary inactivity of the undertaking and days on which the contract is suspended under article 50 (bad weather) or 51 (temporary unemployment).","evidenceIds":["e5"]}],"quantities":[{"text":"Total wage plus daily allowances owed by the employer under this article may not exceed the wage normally due for seven days of work.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 54. Social-security treatment (allowances assimilated to wage; insurer contributions not owed) is in paragraph 2 and was not turned into separate claims. Work-accident and occupational-disease laws were not read.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. The quoted wording is the same; the earlier file stays archived.","Art. 56 of the Act: its first paragraph has the quoted rule from 25 July 2004; the only later change, from 1 January 2019, added art. 30sexies to the listed articles. Whether a royal decree sets a derogation or another calculation for this case was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978-recopy-2026-12 p-919e14292599ce4d64ae846b (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 51ter. [1 De Koning bepaalt de vorm en de inhoud van het opleidingsplan bedoeld in de artikelen 49, § 2, tweede lid, 50, vierde lid, en 51, § 3quater, tweede lid, evenals de nadere regelen van de bewaring of de verzending ervan aan de Rijksdienst voor Arbeidsvoorziening.
De Koning bepaalt het type van opleidingen die moeten verleend worden in uitvoering van het opleidingsplan.]1
----------
(1)<Ingevoegd bij W 2012-12-27/06, art. 48, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978-recopy-2026-12 p-47cdaeaaee240bbd957b2d1d (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 52.§ 1. (In geval van arbeidsongeschiktheid wegens ziekte, andere dan een beroepsziekte, of wegens ongeval, ander dan een arbeidsongeval of een ongeval op de weg naar of van het werk, heeft de werkman ten laste van zijn werkgever recht op zijn normaal loon gedurende een periode van zeven dagen (en op 60 pct. van het gedeelte van dat loon dat de loongrens die in aanmerking komt voor de berekening van de uitkeringen van de ziekte- en invaliditeitsverzekering niet overschrijdt, gedurende de zeven daaropvolgende dagen). <KB465 1986-10-01/30, art. 1, a, 013> <nota: de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
[1 lid 2 opgeheven]1
[1 lid 3 opgeheven]1
[1 lid 4 opgeheven, met oude lid 4 al opgeheven]1
Het recht op loon gaat in wanneer de werkman zonder onderbreking gedurende ten minste één maand in dienst van dezelfde onderneming is gebleven.
Wanneer de werkman die anciënniteit bereikt tijdens (de periode van gewaarborgd loon), kan hij op het eerste lid bedoelde loon aanspraak maken voor de overblijvende dagen. <KB465 1986-10-01/30, art. 1, c, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
§ 2. Het in § 1 bedoelde loon is niet opnieuw verschuldigd, wanneer zich een nieuwe arbeidsongeschiktheid voordoet binnen de eerste [7 acht weken]7 die volgen op het einde van de periode van arbeidsongeschiktheid welke aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon.
Het in § 1 bedoelde loon is echter verschuldigd:
1° voor het nog te lopen gedeelte van de periode van (veertien) dagen, indien de eerste periode van arbeidsongeschiktheid geen aanleiding heeft gegeven tot de uitbetaling van het bij § 1 voorgeschreven loon gedurende een periode van (veertien) dagen; <KB465 1986-10-01/30, art. 1, d, 013> <nota : de bepalingen van dit besluit zijn enkel van toepassing op de werknemers die na de inwerkingtreding arbeidsongeschikt zijn geworden : 01-11-1986>
2° wanneer de werkman door middel van een geneeskundig getuigschrift bewijst dat deze nieuwe arbeidsongeschiktheid te wijten is aan een andere ziekte of aan een ander ongeval.
§ 3. Het in § 1 bedoelde loon is niet verschuldigd aan de werkman :
1° die een ongeval heeft opgelopen naar aanleiding van een lichaamsoefening uitgevoerd tijdens een sportcompetitie of -exhibitie waarvoor de inrichter toegangsgeld ontvangt en waarvoor de deelnemers in om het even welke vorm een loon ontvangen;
2° wiens arbeidsongeschiktheid voortspruit uit een door hem gepleegde zware fout.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor het in § 1 bedoelde ongeval, een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
[2 § 5. In afwijking van de voorgaande paragrafen, is [8 tijdens de periode van uitvoering]8 van een aangepast of ander werk met toepassing van artikel 100, § 2, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, geen loon ten laste van de werkgever in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, die is opgetreden tijdens deze periode, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, dat is opgetreden tijdens dezelfde periode.]2
[3 § 6. In geval de arbeidsongeschiktheid aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden de dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten worden toegekend, vanaf de vierde dag aangerekend op de periode van het gewaarborgd loon zoals bepaald in dit artikel, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]3
[6 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in het eerste lid.]6
[4 § 7. In afwijking van de voorgaande paragrafen heeft de werkman die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval, dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]4
----------
(1)<W 2013-12-26/08, art. 62, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-c36be5b4828df968126626c8 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
(2)<W 2016-12-20/03, art. 4, 084; Inwerkingtreding : 09-01-2017>
(3)<W 2021-06-27/18, art. 6, 100; Inwerkingtreding : 25-07-2021>
(4)<W 2022-03-17/11, art. 5, 102; Inwerkingtreding : 01-01-2022>
(5)<W 2022-10-30/03, art. 4, 107; Inwerkingtreding : 28-11-2022>
(6)<W 2022-11-28/01, art. 1, 109; Inwerkingtreding : 01-03-2023>
(7)<W 2025-12-19/20, art. 37, 118; Inwerkingtreding : 01-01-2026>
(8)<W 2025-12-19/20, art. 40, 118; Inwerkingtreding : 01-01-2026>
```

### unified-status-act-2013-12-26 p-b07e30b8233be9c6a62b4aab (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 61. In artikel 31 van dezelfde wet, gewijzigd bij de wet van 13 juni 1999, worden de volgende wijzigingen aangebracht :
1° de tweede zin van het derde lid van paragraaf 2 wordt opgeheven;
2° tussen de paragrafen 3 en 4 wordt een paragraaf 3/1 ingevoegd, luidende :
" § 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.";
3° in paragraaf 3 wordt tussen het eerste en het tweede lid een lid ingevoegd, luidende :
"Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comité of subcomité, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.".
```

### unified-status-act-2013-12-26 p-39453a5761f30f3617bcca5e (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 62. In artikel 52, § 1, van dezelfde wet, gewijzigd bij de wet van 23 juni 1981 en het koninklijk besluit nr. 465 van 1 oktober 1986, worden het tweede, het derde en het vierde lid opgeheven.
```

### unified-status-act-2013-12-26 p-ad9551d7c9561edf69b8a703 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 63. In artikel 119.10 van dezelfde wet, ingevoegd bij de wet van 6 december 1996, worden de volgende wijzigingen aangebracht :
1° paragraaf 1 wordt opgeheven;
2° in paragraaf 2 worden de woorden " § 2." opgeheven.
```

### unified-status-act-2013-12-26 p-955b6564183c728412e0fa48 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 59. In artikel 124 van dezelfde wet, gewijzigd bij de wet van 21 maart 1995, wordt de bepaling onder 9° opgeheven.
```

### unified-status-act-2013-12-26 p-d8c8d363a8c0105844ccae22 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Art. 60. In artikel 130 van dezelfde wet wordt het vierde lid opgeheven.
HOOFDSTUK 3. - Wijzigingen met het oog op de afschaffing van de carenzdag
Afdeling 1. - Wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-65d9b56f6dc2b2be00d7981b (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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
Dossiernummer : 2013122608
Naar boven
Naar boven
```

### unified-status-act-2013-12-26 p-f5e34955c0e9819572ebb8f1 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Titel
2013012289
26 DECEMBER 2013. - Wet betreffende de invoering van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen(NOTA : Raadpleging van vroegere versies vanaf 31-12-2013 en tekstbijwerking tot 23-11-2023)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 december 2013
Nummer: 2013012289
bladzijde: 104147
Dossiernummer: 2013-12-26/08
Inwerkingtreding : 1 januari 2014
Erratum :Publicatie van 4 april 2014, nummer 2014201788, bladzijde 29283 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2011012030 2009021138 2001012802 2005021175 1971062850 1985021108 1981001048 1987012264 1987012597 1996012650 1944122850 1978070303 1969062710
3 gearchiveerde versies
2 uitvoeringbesluiten
```

### unified-status-act-2013-12-26 p-4ef8889d83f31b15ca96d75d (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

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

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978-recopy-2026-12 p-b64de2e2abb64cbfdcdd3d87 (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 53. De Koning kan, na advies van het bevoegde paritair comité en bij een in Ministerraad overlegd besluit :
1° de anciënniteit, bepaald bij artikel 52, § 1, laatste lid, wijzigen;
2° de voorwaarde van anciënniteit in de onderneming door andere voorwaarden vervangen;
3° bijkomende voorwaarden buiten die gesteld in de artikelen 31 en 52 opleggen.
Het paritair comité deelt zijn advies mede binnen twee maanden na verzoek daartoe; na het verstrijken van deze termijn mag een beslissing worden genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-c9d6654cfd0e261e05ff81ee (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 55. <W 1989-12-22/31, art. 241, 019; Inwerkingtreding : 09-01-1990> Zo de werkster buiten de periodes van verlof of van arbeidsonderbreking vastgesteld bij artikel 39 van de arbeidswet van 16 maart 1971 arbeidsongeschikt is ten gevolge van zwangerschap of bevalling, zijn de bepalingen van artikel 52 van toepassing.
```

### employment-contracts-act-1978-recopy-2026-12 p-cf9fc511be76eb0ee0e5b67f (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 56.Tijdens de periodes en verloven, vastgesteld bij (de bepalingen van de artikelen 28, 2°bis, 30, 30ter, [1 30sexies,]1 49, 51, 52, 54 en 55) heeft de werkman enkel recht op het normale loon voor de dagen van gewone activiteit waarvoor hij aanspraak had kunnen maken op loon, indien hij niet in de onmogelijkheid had verkeerd om te werken. <W 2004-07-09/30, art. 294, 058; Inwerkingtreding : 25-07-2004>
(De Koning kan op advies van de Nationale Arbeidsraad afwijken van de regel voorzien in het eerste lid.) <W 1993-06-10/32, art. 14, 029; Inwerkingtreding : 10-07-1993>
Het normale loon wordt berekend volgens de wetgeving op de feestdagen.
De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, een andere wijze van berekening van het normale loon vaststellen.
----------
(1)<W 2018-09-06/12, art. 3/1, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-3019e10605dd5c7789217332 (context by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 57.In de bedrijfstakken waar een fonds voor bestaanszekerheid bestaat, is de werkgever geheel of gedeeltelijk ontslagen van de verplichtingen betreffende het behoud van het loon, (zoals bepaald bij [2 of krachtens]2 de artikelen 27, [1 ...]1 30, [2 30ter, 30sexies]2, 49 tot 52, 54 en 55), voor zover bij een collectieve arbeidsovereenkomst, door de Koning algemeen verbindend verklaard, het Fonds voor bestaanszekerheid met die verplichting wordt belast. <W 2004-07-09/30, art. 295, 058; Inwerkingtreding : 25-07-2004>
----------
(1)<W 2013-12-26/08, art. 31, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2022-10-07/08, art. 11, 104; Inwerkingtreding : 10-11-2022>
HOOFDSTUK III. - Einde van de overeenkomst.
Afdeling 1. - [1 ...]1
----------
(1)<W 2013-12-26/08, art. 32, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4a18524815897c8c2593e09a (cited by lk-bfd5e17d-99e7-4816-8556-21715c483ad5, lk-f40eea4f-1ef9-44be-abd9-62dbf8e76da4)

```text
Art. 54.§ 1. In geval van arbeidsongeschiktheid wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte, heeft de werkman recht op het normaal loon gedurende een periode van zeven dagen vanaf de eerste dag van de arbeidsongeschiktheid.
De arbeidsdag die onderbroken wordt wegens een arbeidsongeval, een ongeval op de weg naar of van het werk, of een beroepsziekte en die aan de door het ongeval getroffen of zieke werkman uitbetaald wordt krachtens de bepalingen van artikel 27, moet worden beschouwd als de eerste dag van deze periode.
§ 2. In afwijking van de artikelen 22 en 25 van de arbeidsongevallenwet van 10 april 1971 en van de artikelen 34 en 35 van de gecoördineerde wetten van 3 juni 1970 betreffende de schadeloosstelling voor beroepsziekten, zijn de in de artikelen 49 en 58 van de arbeidsongevallenwet bedoelde maatschappij, verzekeringskas of [1 Fedris]1, alsmede het in artikel 4 van genoemde gecoördineerde wetten van 3 juni 1970 bedoelde [1 Fedris]1 ertoe gehouden de dagelijkse vergoedingen, die aan de werkman verschuldigd zijn, voor dezelfde periode aan de werkgever te storten.
In dat geval zijn de in artikel 43 van de voormelde wet van 10 april 1971 en in artikel 42 van de voormelde gecoördineerde wetten van 3 juni 1970 bedoelde bijdragen, niet verschuldigd.
De werkgever is verplicht aan de werkman de dagelijkse vergoedingen te storten die betrekking hebben hetzij op de dagen van gewone inactiviteit van de onderneming, hetzij op de dagen waarop de uitvoering van de overeenkomst bij toepassing van artikel 50 of 51 wordt geschorst.
De in het vorige lid bedoelde vergoedingen worden, voor de toepassing van de bepalingen betreffende de sociale zekerheid, met loon gelijkgesteld.
§ 3. Het totaal bedrag van het loon en van de dagelijkse vergoedingen, dat aan de door ongeval of ziekte getroffen werkman door de werkgever is verschuldigd bij toepassing van dit artikel, mag het bedrag van het loon niet overschrijden waarop deze werkman normaal aanspraak kan maken voor arbeidsprestaties met betrekking tot een periode van zeven dagen.
§ 4. De werkgever kan tegen derden die aansprakelijk zijn voor de in § 1 bedoelde ongeval of ziekte een rechtsvordering instellen tot terugbetaling van het loon dat aan het slachtoffer werd betaald en van de sociale bijdragen waartoe de werkgever door de wet of door een individuele of collectieve arbeidsovereenkomst is gehouden.
----------
(1)<KB 2018-09-06/13, art. 13, 090; Inwerkingtreding : 01-01-2017>
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978-recopy-2026-12 p-5ec1a0b5eefe1f42daa5e418 (cited by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> § 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comité en algemeen verbindend verklaard door de Koning kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
§ 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
§ 3. Het geschrift moet het volgende bevatten :
1° een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4° het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
§ 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978-recopy-2026-12 p-40b36279f31fd66a70b8f8a0 (context by lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
§ 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
§ 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
§ 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 § 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-b347b80d5d4aa0bf68482a0f (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 62.
<Opgeheven bij W 2013-12-26/08, art. 37, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3ab0087e69161397c2035a5f (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 63.Onder willekeurige afdanking wordt, voor de toepassing van dit artikel, verstaan, het ontslag van een werkman die is aangeworven voor een onbepaalde tijd, om redenen die geen verband houden met de geschiktheid of het gedrag van de werkman of die niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1, zal de werkgever die een voor een onbepaalde tijd aangeworven werkman op willekeurige wijze afdankt, aan deze werkman een vergoeding moeten betalen die overeenstemt met het loon van zes maanden, behalve indien een andere vergoeding is vastgesteld door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werkman al dan niet met inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoedingen bedoeld in artikel 39, §§ 2 en 3, van deze wet, (in de artikelen 16 tot 18 van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-personeelsafgevaardigden,) (of in artikel 118,§3, van de herstelwet van 22 januari 1985 houdende sociale bepalingen). <KB 1991-05-21/31, art. 7, 022; Inwerkingtreding : 01-05-1991> <W 1985-01-22/30, art. 139, § 2, 009>
(NOTA :
```

### employment-contracts-act-1978-recopy-2026-12 p-3059d93f15fd968f86804121 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 63 , gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°;
zie <W 2013-12-26/08, art. 38, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### nar-cao-109-dismissal-reasons p-36859db499de89a68ad1d5b2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
De sociale partners menen dat het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn
ontslag te kennen een preventief effect kan hebben ten aanzien van procedures ter betwisting van een ontslag.
Wanneer de werknemer immers geïnformeerd wordt over de concrete redenen die aan de grondslag liggen van
zijn ontslag, zal hij kunnen beoordelen of hij dit ontslag kan aanvechten op basis van de ervoor gegeven redenen
of dat hij vrede kan nemen met de ontslagbeslissing van de werkgever. De werkgever wordt er toe aangezet om
zijn beweegredenen te verduidelijken en de werknemer zal zich een geïnformeerd oordeel kunnen vormen,
waardoor gerechtelijke procedures kunnen vermeden worden.
Het recht voor een werknemer om de concrete redenen die geleid hebben tot zijn ontslag te kennen, zal er tevens
voor zorgen dat hij meer concrete elementen in handen kan hebben wanneer hij zijn ontslag aanvecht. Het zal
zodoende voor de werknemer die zijn recht geactiveerd heeft door een verzoek aan de werkgever te richten de
rechtstoegang voor een betwisting van zijn ontslag vergemakkelijken.
Het kennelijk onredelijk ontslag
De tweede krachtlijn van onderhavige collectieve arbeidsovereenkomst bestaat er in dat een schadevergoeding
wordt voorzien voor een werknemer die het slachtoffer is van een kennelijk onredelijk ontslag.
Een kennelijk onredelijk ontslag is een ontslag van een werknemer die is aangeworven voor onbepaalde tijd, dat
gebaseerd is op redenen die geen verband houden met de geschiktheid, of het gedrag van de werknemer, of die
niet berusten op de noodwendigheden inzake de werking van de onderneming, de instelling of de dienst en waar-
toe nooit beslist zou zijn door een normale en redelijke werkgever.
Bovendien wordt de uitoefening van het ontslagrecht van de werkgever afgetoetst aan hetgeen de uitoefening
ervan zou zijn door een normale en redelijke werkgever. De werkgever heeft een beleidsvrijheid wat betreft de
```

### nar-cao-109-dismissal-reasons p-208e795a7c32474db21f15f4 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
leiding van zijn onderneming en kan een keuze maken tussen redelijke beleidsalternatieven. De toevoeging van
het woord “kennelijk” aan de notie “onredelijk” wil precies wijzen op de beleidsvrijheid van de werkgever en de
toetsing in de marge.
Door de notie kennelijk onredelijk ontslag tonen de sociale partners hun wil om te innoveren, daarbij evenwel
aansluitend bij begrippen die reeds in rechtspraak en rechtsleer ingang hadden gevonden. Het artikel 63 van de
wet van 3 juli 1978 met betrekking tot de willekeurige afdanking, dat alleen voor de werklieden gold, zal hier-
mee ophouden van toepassing te zijn. Evenwel blijft de inhoud van artikel 63 van de wet van 3 juli 1978 behou-
den tot 31 december 2015 voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in
het kader van artikel 70, § 1 van de wet van 26 december 2013. Vanaf 1 januari 2016 zijn de bepalingen van
deze collectieve arbeidsovereenkomst op hen van toepassing. Voor de werknemers waarvoor structureel een
verkorte opzegging van toepassing is in het kader van artikel 70, § 4 van de wet van 26 december 2013, blijft de
inhoud van artikel 63 van de wet van 3 juli 1978 verder gelden.
cao 109/2. 12.02.2014
De werknemer kan evenwel nog steeds misbruik van het ontslagrecht door de werkgever inroepen als toepassing
van de burgerrechtelijke theorie van het rechtsmisbruik indien hij de bestanddelen ervan kan bewijzen. Eveneens
moet de werknemer dan het verband tussen de wijze van het ontslag en de schade en de omvang van de geleden
schade bewijzen.
De collectieve arbeidsovereenkomst is niet van toepassing op de werknemers die het voorwerp uitmaken van een
ontslag waarvoor de werkgever een bijzondere ontslagprocedure vastgelegd bij de wet of een collectieve ar-
beidsovereenkomst moet naleven. Voor de andere ontslagbeschermingen (bv. moederschapsbescherming) geldt
```

### nar-cao-109-dismissal-reasons p-d39da17e794af514572cdda7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
dat de vergoedingen niet kunnen gecumuleerd worden met de schadevergoeding toegekend voor een kennelijk
onredelijk ontslag. Deze collectieve arbeidsovereenkomst raakt dus uiteraard niet aan de bestaande ontslagbe-
schermingen voorzien in specifieke wetgevingen.
Aangezien de toetsing van de kennelijke onredelijkheid van het ontslag enkel betrekking heeft op de redenen die
geleid hebben tot het ontslag, maakt het recht van de werknemer om de redenen die tot het ontslag hebben geleid
te kennen hier onlosmakelijk deel van uit.
Een aantal specifieke regels ondersteunen, naast de burgerlijke boete die de collectieve arbeidsovereenkomst
hiervoor voorziet, dat de werknemer ook werkelijk kennis krijgt van de redenen die geleid hebben tot zijn ont-
slag, zij het op eigen initiatief van de werkgever of in antwoord op een verzoek van de werknemer.
Bij een betwisting of het ontslag al dan niet kennelijk onredelijk is, wordt een regeling voorzien inzake de be-
wijslast.
Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van de betreffende bepalin-
gen van de collectieve arbeidsovereenkomst, dan draagt de partij die iets aanvoert daarvan de bewijslast.
Evenwel behoort het aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die
hij niet aan de werknemer heeft meegedeeld met inachtneming van de betreffende bepalingen van de collectieve
arbeidsovereenkomst en die aantonen dat het ontslag niet kennelijk onredelijk is.
Daarnaast behoort het aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke
onredelijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te ken-
nen met inachtneming van de betreffende bepalingen van de collectieve arbeidsovereenkomst.
x x x
```

### nar-cao-109-dismissal-reasons p-840ed908412a804d28794948 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzegging van toepassing is in het kader van
```

### nar-cao-109-dismissal-reasons p-ae65c5808c6452481b27a4c6 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4 van de wet van 26 december 2013 betreffende de invoering van een eenheidsstatuut tussen
arbeiders en bedienden inzake de opzeggingstermijnen en de carenzdag en begeleidende maatregelen is
alleen hoofdstuk V van deze collectieve arbeidsovereenkomst van toepassing.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van toepassing is in het kader van artikel
70, § 1 van de wet van 26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze collectie-
ve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 vallen deze werknemers onder de toepas-
sing van deze collectieve arbeidsovereenkomst, met uitzondering van hoofdstuk V.
Commentaar
De uitsluiting van ontslagen met het oog op werkloosheid met bedrijfstoeslag en in het kader van een collectief
ontslag voorzien in § 2 doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien zijn in de toepas-
selijke collectieve arbeidsovereenkomsten en regelgeving.
Met “bijzondere ontslagprocedures vastgelegd bij wet” in § 3 worden bijvoorbeeld bedoeld: de procedure die
dient gevolgd te worden voor een ontslag van de werknemersvertegenwoordigers in de ondernemingsraad of in
het Comité voor Preventie en Bescherming op het Werk of de niet-verkozen kandidaten voor deze organen op
basis van de wet van 19 maart 1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden van
de ondernemingsraden en in de comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede
voor de kandidaat-personeelsafgevaardigden of de procedure die dient gevolgd te worden voor een ontslag van
de preventieadviseurs op basis van de wet van 20 december 2002 betreffende de bescherming van de preventie-
adviseurs.
HOOFDSTUK III – HET RECHT OM DE CONCRETE REDENEN DIE TOT HET ONTSLAG HEBBEN
```

### nar-cao-109-dismissal-reasons p-b73a39b9a5b6a5a186d632b4 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
GELEID TE KENNEN
```

### nar-cao-109-dismissal-reasons p-a509baabd1c7420ec511d431 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 10
Bij betwisting wordt de bewijslast tussen de werkgever en de werknemer als volgt geregeld:
- Indien de werkgever de redenen van het ontslag heeft meegedeeld met inachtneming van artikel 5 of 6, draagt
de partij die iets aanvoert daarvan de bewijslast.
- Het behoort aan de werkgever om het bewijs te leveren van de voor het ontslag ingeroepen redenen die hij
niet aan de werknemer heeft meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het ontslag
niet kennelijk onredelijk is.
- Het behoort aan de werknemer om het bewijs te leveren van elementen die wijzen op de kennelijke onrede-
lijkheid van het ontslag wanneer hij geen verzoek heeft ingediend om de redenen van zijn ontslag te kennen
met inachtneming van artikel 4.
cao 109/7. 12.02.2014
HOOFDSTUK V – OVERIGE BEPALINGEN
```

### nar-cao-109-dismissal-reasons p-98689c7ea4e988a7caf6f0fe (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 11
Voor de bij artikel 2, § 5 bedoelde werknemers waarop dit hoofdstuk van toepassing is wordt onder willekeurige
afdanking verstaan een ontslag van een werknemer die is aangeworven voor een onbepaalde tijd, om redenen die
geen verband houden met de geschiktheid of het gedrag van de werknemer of die niet berusten op de noodwen-
digheden inzake de werking van de onderneming, de instelling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van de voor het ontslag ingeroepen redenen.
Onverminderd artikel 39, § 1 van de wet van 3 juli 1978, zal de werkgever die een voor een onbepaalde tijd
aangeworven werknemer op willekeurige wijze afdankt, aan deze werknemer een vergoeding moeten betalen die
overeenstemt met het loon van 6 maanden, behalve indien een andere vergoeding is vastgesteld door een door de
Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien van het feit of de werknemer al dan niet met
inachtneming van een opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden met de vergoeding
voorzien in artikel 40 van de Arbeidswet van 16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart
1991 houdende bijzondere ontslagregeling voor de personeelsafgevaardigden in de ondernemingsraden en in de
comités voor veiligheid, gezondheid en verfraaiing van de werkplaatsen alsmede voor de kandidaat-
personeelsafgevaardigden of in artikel 118, § 3, van de herstelwet van 22 januari 1985 houdende sociale bepa-
lingen.
HOOFDSTUK VI – INWERKINGTREDING
```

### nar-cao-109-dismissal-reasons p-8f5afe53e5d2c9cdd3e3ae91 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 12
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april
2014 voor de ontslagen gegeven of betekend vanaf die datum.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd met inachtneming
van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de Voorzitter
van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen. De andere orga-
nisaties verbinden zich ertoe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad te bespre-
ken.
Gedaan te Brussel, op twaalf februari tweeduizend veertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités, vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen ver-
bindend wordt verklaard.
-----------------------------
cao 109/8. 12.02.2014
```

### unified-status-act-2013-12-26 p-6efb3adcc3ce869b178623ed (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 37. Artikel 62 van dezelfde wet, gewijzigd bij de wet van 17 juli 1985, wordt opgeheven.
```

### unified-status-act-2013-12-26 p-e82ddfc15d8441bdd1e2682b (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 38. Artikel 63 van dezelfde wet, gewijzigd bij de wet van 22 januari 1985 en het koninklijk besluit van 21 mei 1991, houdt op van toepassing te zijn :
1° voor wat betreft de werkgevers die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad, algemeen verbindend verklaard door de Koning, betreffende de motivering van het ontslag door de werkgever;
2° voor wat betreft de werkgevers die niet onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen en hun werknemers, vanaf de inwerkingtreding van een regeling vergelijkbaar met deze bepaald bij de collectieve arbeidsovereenkomst bedoeld in 1°.
```

### unified-status-act-2013-12-26 p-4c027d84e4578f15233aa089 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 39. Artikel 64 van dezelfde wet, gewijzigd bij de wet van 18 juli 1985, wordt opgeheven.
```

### nar-cao-109-binding-royal-decree-2014 p-3a24d59f036d073436036dac (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
BELGISCH STAATSBLAD — 20.03.2014 − Ed. 2 — MONITEUR BELGE 22613
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2014/201545] [2014/201545]
9 MAART 2014. — Koninklijk besluit waarbij algemeen verbindend 9 MARS 2014. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst nr. 109 van collective de travail n° 109 du 12 février 2014, conclue au sein du
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende Conseil national du Travail, concernant la motivation du licencie-
de motivering van het ontslag (1) ment (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### nar-cao-109-binding-royal-decree-2014 p-da3b5e1e460203e411b387e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad; Vu la demande du Conseil national du Travail;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### nar-cao-109-binding-royal-decree-2014 p-f2cb1514f2744d57181fc38c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst nr. 109 van no 109 du 12 février 2014, reprise en annexe, conclue au sein du Conseil
12 februari 2014, gesloten in de Nationale Arbeidsraad, betreffende de national du Travail, concernant la motivation du licenciement.
motivering van het ontslag.
```

### nar-cao-109-binding-royal-decree-2014 p-2ca2aaa81c304d77a957baaa (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 9 maart 2014. Donné à Bruxelles, le 9 mars 2014.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Nationale Arbeidsraad Conseil national du Travail
Collectieve arbeidsovereenkomst nr. 109 van 12 februari 2014 Convention collective de travail no 109 du 12 février 2014
Motivering van het ontslag Motivation du licenciement
(Overeenkomst geregistreerd op 18 februari 2014 (Convention enregistrée le 18 février 2014
onder het nummer 119415/CO/300) sous le numéro 119415/CO/300)
VERSLAG RAPPORT
Tengevolge van het arrest van het Grondwettelijk Hof van 7 juli 2011 A la suite de l’arrêt de la Cour constitutionnelle du 7 juillet 2011
inzake de opzeggingstermijnen en de carenzdag startten onderhande- relatif aux délais de préavis et au jour de carence, les partenaires
lingen tussen de sociale partners en de regering over het wegwerken sociaux et le gouvernement ont entamé des négociations concernant la
```

### nar-cao-109-binding-royal-decree-2014 p-98c9e184f691e891dd0e6460 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
houdende bijzondere ontslagregeling voor de personeelsafgevaardig- délégués du personnel aux conseils d’entreprise et aux comités de
den in de ondernemingsraden en in de comités voor veiligheid, sécurité, d’hygiène et d’embellissement des lieux de travail, ainsi que
gezondheid en verfraaiing van de werkplaatsen alsmede voor de pour les candidats-délégués du personnel, ou à l’article 118, § 3, de
kandidaat-personeelsafgevaardigden of in artikel 118, § 3, van de la loi de redressement du 22 janvier 1985 portant des dispositions
herstelwet van 22 januari 1985 houdende sociale bepalingen. sociales.
HOOFDSTUK VI. — Inwerkingstreding CHAPITRE VI. — Entrée en vigueur
```

### nar-cao-109-binding-royal-decree-2014 p-a2dab88958050437ee185623 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 12. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 12. La présente convention collective de travail est conclue
onbepaalde duur. Zij treedt in werking op 1 april 2014 voor de pour une durée indéterminée. Elle entre en vigueur le 1er avril 2014
ontslagen gegeven of betekend vanaf die datum pour les congés donnés ou notifiés à partir de cette date.
Zij kan op verzoek van de meest gerede ondertekenende partij Elle pourra être révisée ou dénoncée à la demande de la partie
worden herzien of opgezegd met inachtneming van een opzeggingster- signataire la plus diligente, moyennant un préavis de six mois.
mijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, L’organisation qui prend l’initiative de la révision ou de la dénon-
moet in een gewone brief aan de Voorzitter van de Nationale ciation doit indiquer, par lettre ordinaire adressée au Président du
Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen Conseil national du Travail, les motifs et déposer des propositions
indienen. De andere organisaties verbinden zich ertoe deze binnen een d’amendements que les autres organisations s’engagent à discuter
maand na ontvangst ervan in de Nationale Arbeidsraad te bespreken. au sein du Conseil national du Travail dans le délai d’un mois de
leur réception.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 9 mars 2014.
9 maart 2014.
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
```

### nar-cao-109-binding-royal-decree-2014 p-0e566c6a583f800a6c8993a7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 4. Hoofdstuk III van deze collectieve arbeidsovereenkomst is niet § 4. Le chapitre III de la présente convention collective de travail
van toepassing wanneer toepassing wordt gemaakt van artikel 35 van ne s’applique pas lorsque l’article 35 de la loi du 3 juillet 1978 relative
de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. aux contrats de travail est appliqué.
```

### nar-cao-109-binding-royal-decree-2014 p-441fd2be0a1b3982a1d9788c (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
§ 5. Voor de werknemers waarvoor structureel een verkorte opzeg- § 5. Pour les travailleurs auxquels s’applique structurellement un
ging van toepassing is in het kader van artikel 70, § 4, van de wet van préavis réduit dans le cadre de l’article 70, § 4, de la loi du
26 december 2013 betreffende de invoering van een eenheidsstatuut 26 décembre 2013 concernant l’introduction d’un statut unique entre
tussen arbeiders en bedienden inzake de opzeggingstermijnen en de ouvriers et employés en ce qui concerne les délais de préavis et le jour
carenzdag en begeleidende maatregelen is alleen hoofdstuk V van deze de carence ainsi que de mesures d’accompagnement, seul le chapitre V
collectieve arbeidsovereenkomst van toepassing. de la présente convention collective de travail s’applique.
Voor de werknemers waarvoor tijdelijk een verkorte opzegging van Pour les travailleurs auxquels s’applique temporairement un préavis
toepassing is in het kader van artikel 70, § 1, van de wet van réduit dans le cadre de l’article 70, § 1er, de la loi du 26 décembre 2013,
26 december 2013 is tot 31 december 2015 alleen hoofdstuk V van deze seul le chapitre V de la présente convention collective de travail
collectieve arbeidsovereenkomst van toepassing. Vanaf 1 januari 2016 s’applique jusqu’au 31 décembre 2015. A partir du 1er janvier 2016,
vallen deze werknemers onder de toepassing van deze collectieve ces travailleurs tombent sous l’application de la présente convention
arbeidsovereenkomst, met uitzondering van hoofdstuk V. collective de travail, à l’exception du chapitre V.
Commentaar Commentaire
De uitsluiting van ontslagen met het oog op werkloosheid met L’exclusion des licenciements en vue du chômage avec complément
bedrijfstoeslag en in het kader van een collectief ontslag voorzien in § 2 d’entreprise et dans le cadre d’un licenciement collectif qui est prévue
doet geen afbreuk aan de gebruikelijke procedures die terzake voorzien au § 2 ne porte pas préjudice aux procédures habituelles prévues en la
zijn in de toepasselijke collectieve arbeidsovereenkomsten en regelge- matière dans les conventions collectives de travail et la réglementation
ving. applicables.
Met ″bijzondere ontslagprocedures vastgelegd bij wet″ in § 3 worden Par « procédure spéciale de licenciement fixée par la loi » au § 3,
bijvoorbeeld bedoeld: de procedure die dient gevolgd te worden voor on entend par exemple : la procédure qui doit être suivie pour le
```

### nar-cao-109-binding-royal-decree-2014 p-90f332eff092f6f8dafae858 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
een ontslag van de werknemersvertegenwoordigers in de onderne- licenciement des représentants des travailleurs au conseil d’entreprise
mingsraad of in het Comité voor Preventie en Bescherming op het Werk et au comité pour la prévention et la protection au travail ainsi que des
of de niet-verkozen kandidaten voor deze organen op basis van de wet candidats non élus à ces organes sur la base de la loi du 19 mars 1991
van 19 maart 1991 houdende bijzondere ontslagregeling voor de portant un régime de licenciement particulier pour les délégués du
personeelsafgevaardigden van de ondernemingsraden en in de comités personnel aux conseils d’entreprise et aux comités de sécurité, d’hygiène
voor veiligheid, gezondheid en verfraaiing van de werkplaatsen et d’embellissement des lieux de travail, ainsi que pour les candidats
alsmede voor de kandidaat-personeelsafgevaardigden of de procedure délégués du personnel, ou la procédure qui doit être suivie pour le
die dient gevolgd te worden voor een ontslag van de preventieadvi- licenciement des conseillers en prévention sur la base de la loi du
seurs op basis van de wet van 20 december 2002 betreffende de 20 décembre 2002 portant protection des conseillers en prévention.
bescherming van de preventieadviseurs.
HOOFDSTUK III. — Het recht om de concrete redenen CHAPITRE III. — Le droit de connaître les motifs concrets
die tot het ontslag hebben geleid te kennen qui ont conduit au licenciement
```

### nar-cao-109-binding-royal-decree-2014 p-6696a03341862c57c3549c1a (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 10. Bij betwisting wordt de bewijslast tussen de werkgever en Art. 10. En cas de contestation, la charge de la preuve entre
de werknemer als volgt geregeld : l’employeur et le travailleur est réglée de la manière suivante :
- Indien de werkgever de redenen van het ontslag heeft meegedeeld - Si l’employeur a communiqué les motifs du licenciement dans le
met inachtneming van artikel 5 of 6, draagt de partij die iets aanvoert respect de l’article 5 ou de l’article 6, la partie qui allègue des faits
daarvan de bewijslast. en assume la charge de la preuve.
- Het behoort aan de werkgever om het bewijs te leveren van de voor - Il appartient à l’employeur de fournir la preuve des motifs du
het ontslag ingeroepen redenen die hij niet aan de werknemer heeft licenciement invoqués qu’il n’a pas communiqués au travailleur dans
meegedeeld met inachtneming van artikel 5 of 6 en die aantonen dat het le respect de l’article 5 ou de l’article 6 et qui démontrent que le
ontslag niet kennelijk onredelijk is. licenciement n’est pas manifestement déraisonnable.
- Het behoort aan de werknemer om het bewijs te leveren van - Il appartient au travailleur de fournir la preuve d’éléments qui
elementen die wijzen op de kennelijke onredelijkheid van het ontslag indiquent le caractère manifestement déraisonnable du licenciement
wanneer hij geen verzoek heeft ingediend om de redenen van zijn lorsqu’il n’a pas introduit de demande visant à connaître les motifs
ontslag te kennen met inachtneming van artikel 4. de son licenciement dans le respect de l’article 4.
HOOFDSTUK V. — Overige bepalingen CHAPITRE V. — Autres dispositions
```

### nar-cao-109-binding-royal-decree-2014 p-1b854b9991a4b249d511fe95 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 11. Voor de bij artikel 2, § 5, bedoelde werknemers waarop dit Art. 11. Pour les travailleurs visés à l’article 2, § 5, auxquels le
hoofdstuk van toepassing is wordt onder willekeurige afdanking présent chapitre s’applique, on entend par licenciement abusif le
verstaan een ontslag van een werknemer die is aangeworven voor een licenciement d’un travailleur engagé pour une durée indéterminée
onbepaalde tijd, om redenen die geen verband houden met de pour des motifs qui n’ont aucun lien avec l’aptitude ou la conduite
geschiktheid of het gedrag van de werknemer of die niet berusten op de du travailleur ou qui ne sont pas fondés sur les nécessités du
noodwendigheden inzake de werking van de onderneming, de instel- fonctionnement de l’entreprise, de l’établissement ou du service.
ling of de dienst.
Bij betwisting behoort het aan de werkgever het bewijs te leveren van En cas de contestation, il appartient à l’employeur de fournir la
de voor het ontslag ingeroepen redenen. preuve des motifs invoqués pour le licenciement.
Onverminderd artikel 39, § 1, van de wet van 3 juli 1978, zal de Sans préjudice de l’article 39, § 1er, de la loi du 3 juillet 1978,
werkgever die een voor een onbepaalde tijd aangeworven werknemer l’employeur qui licencie abusivement un travailleur engagé pour une
op willekeurige wijze afdankt, aan deze werknemer een vergoeding durée indéterminée est tenu de payer à ce travailleur une indemnité
moeten betalen die overeenstemt met het loon van 6 maanden, behalve correspondant à six mois de rémunération, sauf si une autre indemni-
indien een andere vergoeding is vastgesteld door een door de Koning sation est prévue par une convention collective de travail rendue
algemeen verbindend verklaarde collectieve arbeidsovereenkomst. obligatoire par le Roi.
De in het derde lid bedoelde vergoeding is verschuldigd onafgezien L’indemnité visée au troisième alinéa est due indépendamment
van het feit of de werknemer al dan niet met inachtneming van een du fait que le travailleur a été licencié avec ou sans préavis; elle ne
opzeggingstermijn werd afgedankt; zij kan niet samen genoten worden peut être cumulée avec l’indemnité prévue à l’article 40 de la loi
met de vergoeding voorzien in artikel 40 van de Arbeidswet van du 16 mars 1971 sur le travail, aux articles 16 à 18 de la loi du
16 maart 1971, in de artikelen 16 tot 18 van de wet van 19 maart 1991 19 mars 1991 portant un régime de licenciement particulier pour les
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### unified-status-act-2013-12-26 p-c9cd0a92de19154975e37885 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
1° de opzeggingstermijn werd op 31 december 2013 vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en was op die datum lager dan de termijn bepaald in de tweede paragraaf;
2° de werknemer heeft geen vaste plaats van tewerkstelling;
3° de werknemer voert gewoonlijk op tijdelijke en mobiele werkplaatsen één of meer van volgende activiteiten uit :
a) graafwerken;
b) grondwerken;
c) funderings- en verstevigingswerken;
d) waterbouwkundige werken;
e) wegenwerken;
f) landbouwwerken;
g) plaatsing van nutsleidingen;
h) bouwwerken;
i) montage en demontage van, inzonderheid geprefabriceerde elementen, liggers en kolommen;
j) inrichtings- of uitrustingswerken;
k) verbouwingswerken;
l) vernieuwbouw;
m) herstellingswerken;
n) ontmantelingswerken;
o) sloopwerken;
p) instandhoudingswerken;
q) onderhouds-, schilder- en reinigingswerken;
```

### unified-status-act-2013-12-26 p-68cf02870ed91a1991a423aa (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
r) saneringswerken;
s) afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten a) tot r).
(NOTA : bij arrest nr 116/2015 van 17-09-2015 (B.St. 13-11-2015,p. 68497), heeft het Grondwettelijk Hof dit artikel 70,§4 vernietigd en bediende inzake de opzegginstermijnen en de carenzdag en handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017)
Afdeling 2. - Begeleidende maatregelen
```

### unified-status-act-2013-12-26 p-2185028e0bced4241a3cb164 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen vóór 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen.
```

### constitutional-court-2015-116 p-88779b5e1217cd4d5e8ce74d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
ertoe strekt de niet-toepassing van de nieuwe termijnen voor de periode die aan die datum
voorafgaat, te compenseren.
B.26.4. De Ministerraad voert nog aan dat de arbeiders die vallen onder de afwijkende
regeling van artikel 70 van de Wet Eenheidsstatuut bepaalde voordelen blijven genieten, zoals
de bij de wet van 12 april 2011 ingevoerde ontslaguitkering (artikel 98 van de Wet
Eenheidsstatuut) en eventuele aanvullende vergoedingen (artikel 94 van de Wet
Eenheidsstatuut). Het volstaat evenwel niet om te wijzen op een aantal maatregelen die in
45
bepaalde omstandigheden in het voordeel kunnen zijn van die werknemers om te dezen het
verschil in behandeling wat de ontslagcompensatievergoeding betreft te kunnen
verantwoorden.
B.27. De bestreden maatregel berust derhalve niet op een redelijke verantwoording.
Het tweede middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. In artikel 97 van de Wet Eenheidsstatuut dient het volgende lid te
worden vernietigd : « De werknemer op wie artikel 70 van voormelde wet van toepassing is,
is uitgesloten van het toepassingsgebied van de ontslagcompensatievergoeding ».
B.28. Nu een onderzoek van de overige in het tweede middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
B.29. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
```

### constitutional-court-2015-116 p-3041e85f02dd30bae228e576 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.30. Rekening houdend met het feit dat de gevolgen van artikel 70, § 4, van de Wet
Eenheidsstatuut worden gehandhaafd tot 31 december 2017, dienen de gevolgen van het
vernietigde lid van artikel 97 tot die datum te worden gehandhaafd.
46
Om die redenen,
het Hof
- vernietigt artikel 70, § 4, van de wet van 26 december 2013 betreffende de invoering
van een eenheidsstatuut tussen arbeiders en bedienden inzake de opzeggingstermijnen en de
carenzdag en begeleidende maatregelen;
- vernietigt in artikel 97 van dezelfde wet, het lid « De werknemer op wie artikel 70 van
voormelde wet van toepassing is, is uitgesloten van het toepassingsgebied van de
ontslagcompensatievergoeding. »;
- handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017.
Aldus gewezen in het Nederlands, het Frans en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 17 september 2015.
De griffier, De voorzitter,
P.-Y. Dutilleux A. Alen
```

### constitutional-court-2015-116 p-32179704e45a5f775762fa7c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
gesloten in een paritair comité of in een paritair subcomité « sneller [kunnen] evolueren in de
richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet
van 3 juli 1978 », maar met die loutere mogelijkheid wordt de discriminatie van de overige
arbeiders nochtans niet verholpen.
B.16. De bestreden maatregel van artikel 70, § 4, van de Wet Eenheidsstatuut – die een
permanent verschil in behandeling laat voortbestaan tussen arbeiders en bedienden wat de
opzeggingstermijnen betreft – berust niet op een redelijke verantwoording.
Het eerste middel is gegrond in zoverre het de schending aanvoert van de artikelen 10 en
11 van de Grondwet. Artikel 70, § 4, van de Wet Eenheidsstatuut dient te worden vernietigd.
B.17. Nu een onderzoek van de overige in het eerste middel aangehaalde
referentienormen niet kan leiden tot een ruimere vernietiging, is er geen aanleiding om het
middel in dat opzicht te onderzoeken.
38
B.18.1. De Ministerraad en de tussenkomende partij vragen dat het Hof, indien het zou
besluiten tot de vernietiging van de bestreden bepaling, de gevolgen ervan zou handhaven
gedurende een zekere tijd.
B.18.2. Er blijft krachtens de huidige regeling van artikel 70, § 1, van de Wet
Eenheidsstatuut nog altijd een substantieel verschil bestaan tussen arbeiders en bedienden wat
hun opzeggingstermijnen betreft, maar dat verschil houdt ten minste op te bestaan op
1 januari 2018. De regeling van dat artikel zal in ieder geval op de meeste arbeiders uit de
```

### constitutional-court-2015-116 p-4b1ccc6a444fcf524d21d737 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
bouwsector van toepassing zijn.
Wat het voorliggende verschil in behandeling betreft, zou een niet-gemoduleerde
vernietiging van het bestreden artikel 70, § 4, leiden tot een aanzienlijke rechtsonzekerheid en
een groot aantal werkgevers die, door die vernietiging, onmiddellijk zouden worden
geconfronteerd met de verplichting om heel wat langere opzeggingstermijnen dan die welke
bij de bestreden bepaling zijn vastgesteld in acht te nemen, in ernstige financiële
moeilijkheden kunnen brengen.
B.19. De gevolgen van het vernietigde artikel 70, § 4, moeten derhalve tot uiterlijk
31 december 2017 worden gehandhaafd.
Ten aanzien van artikel 97 van de wet van 26 december 2013
Wat de bestreden bepaling betreft
B.20. In het tweede middel, gericht tegen artikel 97 van de Wet Eenheidsstatuut, klagen
de verzoekende partijen aan dat zowel de werknemers die vallen onder de regeling van
```

### constitutional-court-2015-116 p-244a23eedb0ee4a2d1f06acf (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
artikel 70, § 4, van die wet als de werknemers die vallen onder de regeling van artikel 70, § 1
ervan worden uitgesloten van de ontslagcompensatievergoeding die krachtens de bestreden
bepaling aan andere werknemers wordt toegekend. Werknemers die vallen onder de regeling
van artikel 70, § 1, van de Wet Eenheidsstatuut, blijven tot 31 december 2017 verstoken van
die vergoeding, terwijl werknemers die vallen onder de regeling van artikel 70, § 4, van die
wet voor onbepaalde tijd worden uitgesloten.
39
De verzoekende partijen voeren een schending aan van de artikelen 10, 11 en 23 van de
Grondwet, al dan niet in samenhang gelezen met artikel 26 van het Internationaal Verdrag
inzake burgerrechten en politieke rechten, met artikel 4, lid 4, van het herziene Europees
Sociaal Handvest, met artikel 31 van het Handvest van de grondrechten van de Europese Unie
en met artikel 7 van het Internationaal Verdrag inzake economische, sociale en culturele
rechten.
B.21. Artikel 97 van de Wet Eenheidsstatuut bepaalt :
« In artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 1 februari 2011, worden de
volgende wijzigingen aangebracht :
1° § 1, derde lid, wordt aangevuld met de bepalingen onder zf), luidende :
‘ zf) met behulp van de instellingen opgericht krachtens punt i), onder de voorwaarden
en de nadere regels die door de Koning worden vastgesteld, de uitbetaling verzekeren van een
```

### constitutional-court-2015-116 p-b755c158de6423e079a6d212 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Artikel 2 van het koninklijk besluit van 13 januari 1982 « tot vaststelling van de
opzeggingstermijnen in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf
ressorteren » bepaalde :
« Is de overeenkomst voor onbepaalde tijd gesloten, dan heeft ieder der partijen het recht
om die te beëindigen door opzegging aan de andere onder de volgende voorwaarden :
a) wanneer het werklieden betreft die minder dan zes maand ononderbroken in dienst
van dezelfde onderneming zijn, is de door de werkgever in acht te nemen opzeggingstermijn
op drie dagen en deze welke door de werkman dient nageleefd, op één werkdag vastgesteld;
b) wanneer het werklieden betreft die van zes maand tot minder dan drie jaar
ononderbroken in dienst van dezelfde onderneming zijn, is de door de werkgever in acht te
nemen opzeggingstermijn op veertien dagen en deze welke door de werkman dient nageleefd,
op zeven dagen vastgesteld.
[…] ».
Bij koninklijk besluit van 10 december 2012 « tot vaststelling van de
opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978
betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het
Paritair Comité voor het bouwbedrijf ressorteren (PC 124) », dat in werking is getreden op
1 januari 2013, werden de opzeggingstermijnen voor die arbeiders bepaald als volgt :
« Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet
van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de
```

### constitutional-court-2015-116 p-e088739f40863104e812e940 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de
arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in
de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie
jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig
jaren anciënniteit in de onderneming tellen;
33
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in
de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd,
iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop,
krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt ».
Voor de arbeiders die ressorteerden uit de bouwsector (paritair comité nr. 124) waren er
dus op 31 december 2013 opzeggingstermijnen die lager waren dan die welke zijn vastgesteld
bij artikel 70, § 2, van de Wet Eenheidsstatuut.
B.10. De toepassing van het eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut heeft betrekking op werknemers die ressorteren onder een van de paritaire
comités in sectoren waarvoor opzeggingstermijnen zijn vastgesteld die op 31 december 2013
lager waren dan die van de sectoren waarvoor de op 10 februari 2000 bij koninklijk besluit
```

### constitutional-court-2015-116 p-04f2eac140e5506cc09c02e7 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
algemeen bindend verklaarde collectieve arbeidsovereenkomst nr. 75, gesloten in de
Nationale Arbeidsraad, betreffende de opzeggingstermijnen van de werklieden (Belgisch
Staatsblad, 26 februari 2000), van toepassing was, nu de opzeggingstermijnen van die cao
nr. 75 bij ontslag door de werkgever voor een arbeider met een anciënniteit van zes maanden
of meer, dezelfde zijn als die van artikel 70, § 2, van de Wet Eenheidsstatuut alsook van het
vroegere artikel 59 van de Arbeidsovereenkomstenwet, zoals aangevuld bij artikel 4 van de
wet van 22 april 2003, wanneer de opzegging uitging van een werkgever die niet onder het
toepassingsgebied valt van de wet van 5 december 1968 betreffende de collectieve
arbeidsovereenkomsten en de paritaire comités.
Die regelingen hebben alle gemeen dat zij betrekking hebben op de situatie van arbeiders
(werklieden), niet van bedienden, wat de opzeggingstermijnen betreft.
Het door de wetgever gekozen eerste criterium van artikel 70, § 4, van de Wet
Eenheidsstatuut blijft derhalve, zij het onrechtstreeks, gebaseerd op het onderscheid tussen
arbeiders en bedienden.
B.11. Het eerste criterium van artikel 70, § 4, van de Wet Eenheidsstatuut, in de
hypothese van een opzegging door de werkgever, is hetzelfde als dat voor de toepassing van
```

### constitutional-court-2015-116 p-ccad7cc2c821ba34e3fa8dcd (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
van de artikelen 61 of 65/3, § 2, van de Arbeidsovereenkomstenwet een opzeggingstermijn
was bepaald die lager was dan de termijn bepaald in artikel 70, § 2, van de Wet
Eenheidsstatuut.
32
Op basis van artikel 61 van de Arbeidsovereenkomstenwet waren voor de arbeiders uit de
bouwsector specifieke, van artikel 59, tweede en derde lid, van die wet afwijkende
opzeggingstermijnen vastgesteld.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-1e057708ac0fd05e2eec56ea (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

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
Dossiernummer : 2012121009
Naar boven
Naar boven
```

### pc124-notice-periods-royal-decree-2012-12-10 p-676732458d29506b6de052a1 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Titel
2012206733
10 DECEMBER 2012. - Koninklijk besluit tot vaststelling van de opzeggingstermijnen voor de werklieden, waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is, van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 januari 2013
Nummer: 2012206733
bladzijde: 4
Dossiernummer: 2012-12-10/09
Inwerkingtreding : 1 januari 2013
```

### pc124-notice-periods-royal-decree-2012-12-10 p-7c5f1fb00b86ec934fb4eb8d (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Inhoudstafel
```

### pc124-notice-periods-royal-decree-2012-12-10 p-f06ab04bd63ccfcf82a88f9c (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 7. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 december 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-notice-periods-royal-decree-2012-12-10 p-e8d4f85cd8962edc7235f595 (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, de artikelen 61, § 1 en 64, genummerd bij de wet van 20 juli 1991;
Gelet op het voorstel van het Paritair Comité voor het bouwbedrijf;
Gelet op advies 52.017/1 van de Raad van State, gegeven op 4 oktober 2012 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-notice-periods-royal-decree-2012-12-10 p-af5aa594a086e68e700c36ca (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2012/12/10/2012206733/justel Link kopiëren
Beeld van de officiële publicatie
```

### pc124-notice-periods-royal-decree-2012-12-10 p-992ffe177a4a1bda34ca0446 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 2. Voor de toepassing van dit besluit, verstaat men onder werklieden, de werklieden en de werksters waarop artikel 65/1 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten van toepassing is.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-29227defb532b364e6fda99e (cited by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 3. In afwijking van de bepalingen van artikel 59, tweede en derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt, wanneer de opzegging van de werkgever uitgaat, de te geven opzeggingstermijn bij het beëindigen van de arbeidsovereenkomst voor werklieden, gesloten voor onbepaalde tijd, vastgesteld op :
a) vier werkdagen wat de werklieden betreft die minder dan zes maanden anciënniteit in de onderneming tellen;
b) zestien dagen wat de werklieden betreft die tussen zes maanden en minder dan drie jaren anciënniteit in de onderneming tellen;
c) tweeëndertig dagen wat de werklieden betreft die tussen drie en minder dan twintig jaren anciënniteit in de onderneming tellen;
d) vierenzestig dagen wat de werklieden betreft die twintig of meer jaren anciënniteit in de onderneming tellen. Voor de toepassing van dit artikel wordt als werkdag beschouwd, iedere kalenderdag, met uitzondering van de zondagen, feestdagen en dagen waarop, krachtens de voor de bouwnijverheid geldende reglementering, niet mag worden gewerkt.
```

### pc124-notice-periods-royal-decree-2012-12-10 p-2b23f06e9cb8cb77e06104d2 (context by lk-c5a5dab6-9d33-4218-ae06-a957fdbe6aff)

```text
Art. 4. In de gevallen bedoeld onder artikel 3, a., mag de werknemer met behoud van loon van het werk wegblijven gedurende een halve arbeidsdag om een nieuwe dienstbetrekking te zoeken.
```

### employment-contracts-act-1978-recopy-2026-12 p-98724888ed0aa3d04568cd3d (cited by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Art. 51.§ 1. (Op advies van het paritair comité of van de Nationale Arbeidsraad, kan de Koning de voorwaarden bepalen waaronder bij gebrek aan werk wegens economische oorzaken, de uitvoering van de overeenkomst geheel wordt geschorst of een regeling van gedeeltelijke arbeid wordt ingevoerd.
Het koninklijk besluit vermeldt :
1° de wijze waarop en de termijn waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht;
2° de duur van de nieuwe regeling;
3° het maximum aantal werkloosheidsdagen.
[2 Mededeling van de aanplakking of van de individuele kennisgeving moet de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze worden meegedeeld aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2.
De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers en de Nationale Arbeidsraad, de minimale termijn bepalen waarbinnen de nieuwe arbeidsregeling wordt ter kennis gebracht.
[2 De in het tweede lid, 1°, bedoelde kennisgeving en de in het derde lid bedoelde mededeling vermelden :
1° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan en de datum waarop die schorsing of die regeling een einde zal nemen;
2° de data waarop de werklieden werkloos zullen zijn. De in het derde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst.]2
[2 De in het derde lid bedoelde mededeling vermeldt daarenboven :
1° de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen;
2° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
[6 3° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
§ 2. Bij ontstentenis van de bij § 1 getroffen regeling kan bij gebrek aan werk wegens economische oorzaken de uitvoering van de overeenkomst ten hoogste vier weken geheel worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd. Wanneer de volledige schorsing van de uitvoering van de overeenkomst de maximumduur van vier weken heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een nieuwe volledige schorsing of een regeling van gedeeltelijke arbeid kan ingaan.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
[2 De kennisgeving moet vermelden :
1° hetzij de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werkloos gestelde werklieden, hetzij de afdeling(en) van de onderneming waar de arbeid wordt geschorst;
2° het aantal werkloosheidsdagen en de data waarop elke werkman werkloos zal zijn; de in het vijfde lid bedoelde mededeling aan de Rijksdienst voor Arbeidsvoorziening bevat evenwel slechts de voorziene regeling inzake schorsing van de uitvoering van de arbeidsovereenkomst;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;]2
```

### employment-contracts-act-1978-recopy-2026-12 p-6ec5aac7c38660c45f086607 (cited by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6; excerpt; retrieve the complete passage with source.passages)

```text
[6 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [6 , 3° en 4°]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(§ 2bis. Dezelfde dag van de bij § 1, tweede lid, 1°, en van de bij § 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
§ 3. De in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan één arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comité of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan één arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wor
[... 157 characters]
an de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van § 1.) ((De Koning kan, na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in §§ 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of één arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(§ 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(§ 3ter. Na advies van het Beheerscomité van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(§ 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, § 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
§ 4. [5 ...]5
§ 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van §§ 1 of 2 van dit artikel na te leven.
§ 5bis. [2 ...]2.
§ 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken, indien hij hiervan door aanplakking of individuele kennisgeving aan de werklieden mededeling doet, en indien hij ten minste zeven dagen vóór het verstrijken van de bij of krachtens § 1, § 2, eerste lid en § 3, eerste lid, bepaalde periodes de regeling van volledige arbeid opnieuw invoert. Mededeling van de aanplakking of van de individuele kennisgeving moet in de bij (§ 2, vijfde lid), bepaalde vormen aan de Rijksdienst voor Arbeidsvoorziening worden gezonden. <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
§ 7. De werkgever die zich niet gedraagt naar de bepalingen van §§ 1, 2 en 5 betreffende de formaliteiten van kennisgeving, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij of ter uitvoering van § 1, § 2, eerste lid, en § 3, eerste lid, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de werkman te betalen gedurende de periode die deze grenzen te buiten gaat.
```

### employment-contracts-act-1978-recopy-2026-12 p-12f1f784d99167a8ef655d55 (cited by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van § 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 § 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-31d9ac01945dff6c62706898 (context by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomité van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, § 2, eerste lid, of]2 van artikel 51, § 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-1c7ab48c45bf2c17af9af3d6 (context by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, § 3 en 8, § 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-economic-unemployment-royal-decree-2010 p-6970cae28ef32fd25596e58c (context by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Tekst
```

### pc124-economic-unemployment-royal-decree-2010 p-9caaef7af09dd9cb99d5bb2b (cited by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werklieden van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
```

### pc124-economic-unemployment-royal-decree-2010 p-5f875f1ea355f55e1ae571d2 (cited by lk-c6cadcf0-739d-4e01-afed-3fa36b5edf4e, lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Art. 2. Bij gebrek aan werk wegens economische oorzaken, mag de uitvoering van de arbeidsovereenkomst voor werklieden volledig worden geschorst of kan een regeling van gedeeltelijke arbeid worden ingevoerd, mits er kennisgeving wordt gedaan, hetzij door aanplakking van een bericht, wanneer alle werklieden van de onderneming of van een bouwplaats collectief werkloos worden gesteld, hetzij door overhandiging aan de werkman van een geschrift, wanneer slechts een gedeelte van de werklieden van de onderneming of van een bepaalde bouwplaats werkloos worden gesteld.
Het geschrift wordt per post verstuurd aan de werkman, die wegens gerechtvaardigde afwezigheid geen kennis kon nemen van het bericht, of het geschrift niet in ontvangst kon nemen.
In geval van volledige schorsing van de uitvoering van de arbeidsovereenkomst, moet de kennisgeving ten laatste vier werkdagen op voorhand gebeuren, opdat de schorsing de vijfde dag kan beginnen lopen.
In geval van invoering van een regeling van gedeeltelijke arbeid moet de kennisgeving ten minste zeven dagen vooraf gebeuren, de dag van de aanplakking niet inbegrepen.
```

### employment-contracts-act-1978-recopy-2026-12 p-1928f8a7b93df9225331288e (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 136. <Wijzigingsbepaling>
```

### employment-contracts-act-1978-recopy-2026-12 p-9194726d9b15779ed79789d0 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 137. Opgeheven worden :
1° met uitzondering van haar artikelen 40 en 41, de wet van 10 maart 1900 op de arbeidsovereenkomst, gewijzigd bij de wetten van 4 maart 1954, 30 april 1958, 20 juli 1960, 20 juli 1961, 10 december 1962, 24 december 1963, 15 april 1964, 8 en 12 april 1965, 10 oktober 1967, 5 december 1968, 21 november 1969 en de koninklijke besluiten van 1 maart 1971 en 17 juli 1972;
2° de bij koninklijk besluit van 20 juli 1955 geordende wetten betreffende het bediendencontract, gewijzigd bij de wetten van 20 juli 1961, 10 december 1962, 30 juli en 24 december 1963, 15 april 1964, 12 april 1965, 10 oktober 1967, 5 december 1968, 21 november 1969, de koninklijke besluiten van 1 maart 1971 en 17 juli 1972 en bij de wet van 11 juli 1973;
3° de wet van 30 juli 1963 tot instelling van het statuut der handelsvertegenwoordigers, gewijzigd bij de wet van 21 november 1969;
4° de wet van 24 april 1970 betreffende de arbeidsovereenkomst voor dienstboden;
5°, (...), de wet van 9 juni 1970 betreffende de tewerkstelling van studenten. <W 1985-07-17/41, art. 20, 010>
```

### employment-contracts-act-1978-recopy-2026-12 p-a329faed031bf46d068b5af4 (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 138.[1 De inbreuken op de bepalingen van [2 de artikelen 30, § 2, 30bis, § 2, 30ter, 30quater en 30sexies]2 van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de voormelde bepalingen en de uitvoeringsbesluiten ervan.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3/3, 092; Inwerkingtreding : 01-01-2019>
(2)<W 2022-10-07/08, art. 12, 104; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### employment-contracts-act-1978-recopy-2026-12 p-8a96bf77bed45de0f8d00801 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 132. Gedurende de zes maanden die volgen op de inwerkingtreding van deze wet is, in afwijking van artikel 9, de schriftelijke vaststelling van de overeenkomst voor bepaalde tijd of voor een duidelijk omschreven werk niet vereist in de bedrijfstakken en voor de categorieën van werklieden waar die vorm van overeenkomst met het gebruik overeenstemt.
```

### employment-contracts-act-1978-recopy-2026-12 p-b304a561f50ae43f9e369c02 (cited by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 133. De bepalingen van deze wet zijn toepasselijk op de lopende overeenkomsten.
```

### employment-contracts-act-1978-recopy-2026-12 p-c5682cd5dcc7d72ca353bd0a (context by lk-d7991d4e-dce3-4ba3-a820-8cf50775e7c7)

```text
Art. 134. De Koning kan de bestaande wetsbepalingen wijzigen om de tekst ervan in overeenstemming te brengen met de bepalingen van deze wet.
```

### rva-infoblad-e21-construction-economic p-6f52595bd97801c2af40b214 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag laattijdig verstuurt, aanvaardt de RVA de tijdelijke werkloosheid vanaf de werkdag die voorafgaat aan de dag van verzending van de laattijdige mededeling.
In dergelijk geval moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot en met de dag die voorafgaat aan het begin van de tijdelijke werkloosheid aanvaard door de RVA.
Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u verstuurt op vrijdag 28 februari een mededeling voor een eerste effectieve werkloosheidsdag op maandag 24 februari. Deze mededeling is laattijdig. De RVA aanvaardt de tijdelijke werkloosheid vanaf donderdag 27 februari en u moet loon betalen van maandag 24 februari tot en met woensdag 26 februari.
```

### rva-infoblad-e21-construction-economic p-01cf067b73faa0c2a08d2e3b (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Voortijdige mededeling of geen mededelingvan de 1ste effectieve werkloosheidsdag?
Indien u de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag niet verstuurt, moet u loon betalen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst tot aan het einde van de lopende maand. Voor de eerste 7 dagen is dat het normale loon, voor de volgende werkloosheidsdagen (beperkt tot de lopende maand) is dat een begrensd loon (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Deze loonsanctie geldt voor elke maand waarin u deze verplichting niet naleeft.
Een voortijdige mededeling wordt gelijkgesteld met geen mededeling. Indien u per vergissing een voortijdige mededeling hebt verstuurd, moet u die annuleren. Een mededeling wordt beschouwd als voortijdig indien ze meer dan 5 werkdagen vóór de eerste effectieve werkloosheidsdag plaatsvindt (zie hierboven ‘Wanneer moet de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag gebeuren?’).
```

### rva-infoblad-e21-construction-economic p-ee2db0e5cc7af81b70ab3567 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Geen voorafgaandelijke mededeling en geen mededeling van de 1ste effectieve werkloosheidsdag?
Indien u de voorziene werkloosheid niet meedeelt en u de 1ste effectieve werkloosheidsdag niet of voortijdig meedeelt, moet u:
voor de eerste 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;
voor de volgende 7 dagen (niet beperkt tot de lopende maand): het normale loon betalen;
voor de rest van de maand: het begrensd loon betalen (*).
(*) Het begrensd loon bedraagt maximum 3.500,99 euro bruto per maand. Dat bedrag is gelijk aan het plafond dat geldt voor het berekenen van de werkloosheidsuitkeringen.
Voorbeeld: u stelt een arbeider tijdelijk werkloos vanaf maandag 01.10. Er is geen mededeling gedaan aan de RVA van de voorziene werkloosheid én geen mededeling van de eerste effectieve werkloosheidsdag. Van maandag 01.10 tot en met zondag 14.10 moet u het normale loon betalen (7 dagen loon voor het ontbreken van de mededeling van de voorziene werkloosheid én 7 dagen loon voor het ontbreken van de mededeling van de eerste effectieve werkloosheidsdag). Vanaf 15.10 tot het einde van de maand moet u het begrensd loon betalen.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-24ff689884090c6293b2da58 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-4d16087473c60ef80c6e9091 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Inhoud van deze pagina
T66
Laatste update : 1.09.2026
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-96f2fd1f660ca49c6a139648 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3571,18 euro per maand (bedrag geïndexeerd op 01.09.2026). Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32).
Als u zich in een van de laatste 2 situaties bevindt, wordt de aanvraag automatisch ingediend door uw uitbetalingsinstelling (vakbond of Hulpkas voor Werkloosheidsuitkeringen) en moet u zelf geen uitkeringsaanvraag indienen.
Als u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Als u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-infosheet-t66-temporary-unemployment-benefit-amount p-524144880a6043c368bc9a6a (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-c3624729bfc897cf1b9fdc2a (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering bij tijdelijke werkloosheid?
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-e1284fecd2c3c20e13fb78f6 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Inhoud van deze pagina
T66
Laatste update : 01.02.2025
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-f43e47e11619447b8acc12d6 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Op welk loon wordt uw uitkering berekend?
Indien u een voltijdse werknemer bent, een deeltijdse werknemer gelijkgesteld met een voltijdse of een vrijwillig deeltijdse werknemer wordt er rekening gehouden met het laatst verdiende loon tijdens de lopende arbeidscyclus. Het loon dat in aanmerking genomen wordt is evenwel geplafonneerd: er wordt rekening gehouden met een bedrag van hoogstens 3.432,38 euro per maand. Indien u meer verdient, zal uw uitkering berekend worden op dit begrensd loon.
Indien u op het ogenblik van de werkhervatting minstens 45 jaar was, kunt u kiezen tussen de meest voordelige uitkering (berekend op basis van het loon van de lopende arbeidscyclus of op grond van het laatst verdiende voltijdse loon).
Indien u deeltijdse werknemer met behoud van rechten bent (met of zonder bijkomende uitkering) wordt rekening gehouden met het laatst verdiende voltijds loon dat u ontving voordat u deeltijds begon te werken.
Zolang u in dienst blijft bij dezelfde werkgever, blijft het bedrag van uw uitkering in principe behouden.
Het bedrag van uw uitkering wordt evenwel herzien indien u:
van werkgever verandert;
opnieuw tijdelijk werkloos wordt indien u langer dan 36 maanden niet tijdelijk werkloos bent geweest;
opnieuw tijdelijk werkloos wordt na een wijziging van uw contractuele arbeidsduur (bijv. indien u minder uren werkt of in loopbaanonderbreking of tijdskrediet gaat);
een hogere uitkering wenst te bekomen aangezien u bij uw huidige werkgever een loonsverhoging heeft gekregen.
Indien u zich in een van de eerste 2 situaties bevindt, moet u een nieuwe uitkeringsaanvraag indienen (voor meer inlichtingen lees het infoblad "Hebt u recht op uitkeringen tijdelijke werkloosheid?” nr. T32). Dit infoblad kunt u krijgen bij uw uitbetalingsinstelling of bij het werkloosheidsbureau van de RVA of downloaden van de website www.rva.be). Indien u zich in de laatste situatie bevindt, zal uw uitbetalingsinstelling (de vakbond of de Hulpkas voor werkloosheidsuitkeringen) nagaan of u aanspraak kan maken op een hogere uitkering bij de eerste tijdelijke werkloosheid die zich voordoet van 1 oktober van een jaar tot 30 september van het volgend jaar.
Indien u een leerling bent beoogd in artikel 1bis van het KB van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (meer bepaald een leerling met een alternerende overeenkomst in de Franse Gemeenschap en met een overeenkomst van alternerende opleiding in de Vlaamse Gemeenschap), ontvangt u een forfaitair bedrag als uitkering.
```

### rva-t66-temporary-unemployment-amount-archive-2025-06-13 p-6ae2e016edb0232bc65faaac (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Hoeveel bedraagt uw uitkering?
Vanaf 01.01.2024 ontvangt u:
voor alle vormen van tijdelijke werkloosheid (behalve tijdelijke werkloosheid wegens overmacht) 60% van uw (eventueel begrensd) loon.
In geval van tijdelijke werkloosheid wegens overmacht 65% van uw (eventueel begrensd) loon.
Deze bedragen worden toegekend, ongeacht uw gezinstoestand.
In tegenstelling tot de uitkeringen die worden betaald in geval van volledige werkloosheid, kennen de uitkeringen tijdelijke werkloosheid geen dalend verloop.
Indien u deeltijdse werknemer met behoud van rechten met inkomensgarantie-uitkering bent, wordt rekening gehouden met de referte-uitkering op basis waarvan de inkomensgarantie-uitkering wordt berekend.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-6c6b76ed41ce718d7db95f45 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Tekst
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-72bb3360559ae8b088937b7e (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Artikel 1. Voor de toepassing van artikel 51, § 7, derde en vierde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, dient onder normaal loon te worden verstaan :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-1987e33ea5989f40f4481755 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 2. De werkgever die zich niet gedraagt naar de in artikel 51, § 7, eerste en derde lid van de wet van 3 juli 1978 bedoelde bepalingen, is gehouden aan de werkman :
- tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode van zeven dagen, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, het normaal loon in de zin van artikel 56 van dezelfde wet te betalen;
- in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens artikel 51 van de wet van 3 juli 1978 werkelijk geschorst is, zijn normaal loon in de zin van artikel 56 van dezelfde wet te betalen, met een maximum gelijk aan de grens tot beloop waarvan het loon in aanmerking wordt genomen voor de berekening van de werkloosheidsuitkeringen.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-efe0fea9da9f85170e17e22f (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0, lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 3. Dit besluit treedt in werking op 1 oktober 1999.
```

### normal-wage-economic-unemployment-royal-decree-1999-05-03 p-ad04da36f1ab1ed76026bcbd (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 mei 1999.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### rva-communications-royal-decree-2011 p-4dca780e033145e94c78620e (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 1bis.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 50, derde lid van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst wegens het slechte weder in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op de werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt wegens het slechte weder;
4° het volledig adres van de plaats waar de werkloos gestelde werkman die dag normaal zou gewerkt hebben;
5° de aard van het slechte weder op dat ogenblik;
6° de aard van het op dat ogenblik in uitvoering zijnde werk;
7° de reden waarom de uitvoering van het werk onmogelijk is, gezien de aard van het slechte weder en van het werk dat moet uitgevoerd worden.]1
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 2, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 2, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-8b3d3ff67afd7f8765687dd0 (cited by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 1ter.[1 [2 De mededeling aan de Rijksdienst voor Arbeidsvoorziening bedoeld in artikel 51, § 3quater, eerste lid, van de voornoemde wet van 3 juli 1978, moet verricht worden de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst bij gebrek aan werk wegens economische oorzaken in elke kalendermaand of de werkdag die daarop volgt of, indien de werkgever met zekerheid weet dat de uitvoering van de arbeidsovereenkomst werkelijk geschorst zal worden, op zijn vroegst op de vijfde werkdag die voorafgaat aan de voormelde eerste dag.]2
De mededeling vermeldt de volgende gegevens :
1° de naam, het adres en het ondernemingsnummer van de werkgever of de onderneming;
2° de naam, de voornaam, het identificatienummer van de sociale zekerheid van de werkloos gestelde werknemer;
3° de eerste dag waarop de arbeidsovereenkomst in de beschouwde maand geschorst wordt bij gebrek aan werk wegens economische oorzaken;
4° het volledig adres van de plaats waar de werkloos gestelde werknemer die dag normaal zou gewerkt hebben.]1
[2 De werkgever kan de mededeling bedoeld in het eerste lid in voorkomend geval annuleren binnen een termijn die zich situeert tussen de vijfde werkdag die voorafgaat aan de eerste dag van de werkelijke schorsing bedoeld in dit lid en de werkdag die op de voormelde eerste dag volgt.]2
----------
(1)<Ingevoegd bij KB 2012-09-20/23, art. 3, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2014-02-03/20, art. 3, 003; Inwerkingtreding : 23-03-2014>
```

### rva-communications-royal-decree-2011 p-3f6f20f1d4d1cabc6038cdb5 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Art. 2.De mededeling op elektronische wijze, bedoeld in de artikelen 49, [1 § 1, vierde en vijfde lid, en § 2, eerste lid]1, 50, derde lid en 51, § 1, derde lid, en § 2, vijfde lid [2 , § 3quater, eerste lid, en 77/4, § 1, vijfde lid, en § 1/1, eerste lid,]2 van de voornoemde wet van 3 juli 1978, wordt verricht gebruik makend van het daartoe door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgestelde elektronisch adres en van de aldaar geldende identificatieprocedure, aanvaard door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening, die moet toelaten dat de werkgever met zekerheid wordt geïdentificeerd en geauthentificeerd.
De mededeling op elektronische wijze gebeurt door het invullen van een elektronisch formulier. De inhoud van dit formulier wordt door het beheerscomité van de Rijksdienst voor Arbeidsvoorziening vastgesteld, rekening houdend met de gegevens die krachtens de artikelen 49, 50 [2 , 51 en 77/4,]2 van de voornoemde wet van 3 juli 1978 moeten worden meegedeeld. Het formulier wordt beschikbaar gesteld via het in het eerste lid bedoelde elektronisch adres.
[2 De inhoud van de mededeling bedoeld in artikelen 49, § 2, eerste lid, 50, derde lid, 51, § 3quater, eerste lid, en 77/4, § 1/1, eerste lid, van de voornoemde wet van 3 juli 1978 en, in voorkomend geval, de annulering van de mededeling bedoeld in artikel 3bis, wordt door de Rijksdienst voor Arbeidsvoorziening aan de in de mededeling opgenomen werknemers ter kennis gebracht via de beveiligde mailbox bedoeld in artikel 4/2 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid.]2
De werkgever ontvangt per elektronische mededeling een elektronisch ontvangstbewijs dat melding maakt van de datum waarop de mededeling werd verricht, de inhoud van de mededeling en een uniek mededelingsnummer dat gebruikt kan worden om ten aanzien van de instellingen bevoegd voor werkloosheidsverzekering aan te tonen dat de mededeling voor de betreffende werknemer werd verricht.
----------
(1)<KB 2012-09-20/23, art. 4, 002; Inwerkingtreding : 01-10-2012>
(2)<KB 2016-07-12/03, art. 5, 004; Inwerkingtreding : 01-08-2016>
```

### rva-infoblad-e21-construction-economic p-c36f097ca6fb5f13213b3db0 (context by lk-e252f0ce-ed3d-46fb-8d0f-fc7f3249d2d0)

```text
Laattijdige mededeling van de 1ste effectieve werkloosheidsdag (en tijdige voorafgaandelijke mededeling) of geen mededeling van de 1ste effectieve werkloosheidsdag?
```

### employment-contracts-act-1978-recopy-2026-12 p-25e94b8840417e58ae3334f7 (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/3. [1 Ten minste veertien dagen voordat hij artikel 77/4 kan toepassen, moet de werkgever een formulier, overeenkomstig het model vastgelegd door de Minister bevoegd voor Werk, bij aangetekend schrijven ter kennis geven aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is, waarbij hij bewijst dat hij aan de voorwaarden voorzien in artikel 77/1 voldoet.
Indien hij zich beroept op de eerste voorwaarde van artikel 77/1, § 4, voegt hij bij dit formulier de btw-aangiften van de betrokken kwartalen.
De dag van de kennisgeving voorzien in lid 1, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, een kopie van deze kennisgeving meedelen.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 20, 071; Inwerkingtreding : 01-01-2012>
```

### employment-contracts-act-1978-recopy-2026-12 p-3e9e65a1d5f3dc52f3c5ac84 (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/4.[1 § 1. Bij gebrek aan werk, wegens economische oorzaken, mag de uitvoering van de overeenkomst geheel worden geschorst of kan een regeling van gedeeltelijke arbeid met ten minste twee arbeidsdagen per week worden ingevoerd.
Van de in het eerste lid geboden mogelijkheid mag enkel gebruik worden gemaakt, mits kennisgeving wordt gedaan door aanplakking op een goed zichtbare plaats in de lokalen van de onderneming, ten minste zeven dagen vooraf, de dag van aanplakking niet inbegrepen.
De kennisgeving moet vermelden :
1° naam, voornamen en gemeente van de woonplaats van de bedienden van wie de uitvoering van de overeenkomst wordt geschorst;
2° het aantal schorsingsdagen en de data waarop de uitvoering van de overeenkomst voor elke bediende geschorst zal zijn;
3° de datum waarop de volledige schorsing van de uitvoering van de overeenkomst of de regeling van gedeeltelijke arbeid zal ingaan, en de datum waarop die schorsing of die regeling een einde zal nemen;
[5 4° De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]5
De aanplakking kan worden vervangen door een geschreven kennisgeving aan iedere bediende van wie de uitvoering van de overeenkomst wordt geschorst, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2° [5 , 3° en 4°]5, bedoelde vermeldingen aangeven.
Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever aan de Rijksdienst voor Arbeidsvoorziening verzonden op elektronische wijze, volgens de nadere regelen vastgesteld door de Koning krachtens artikel 51 van deze wet of volgens de specifieke regelen die Hij voor de toepassing van deze afdeling vaststelt.
[2 § 1/1. De werkgever is bovendien verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening volgens de nadere regels vastgesteld door de Koning krachtens artikel 51, § 3quater, of volgens de specifieke regels die Hij voor de toepassing van deze afdeling vaststelt.]2
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 77/8 beschikt.]3
§ 2. Dezelfde dag van de bij § 1, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische oorzaken meedelen die de volledige schorsing van de uitvoering van de overeenkomst of de instelling van een regeling van gedeeltelijke arbeid rechtvaardigen.
§ 3. [4 ...]4
§ 4. Telkens als de werkgever het oorspronkelijk voorziene aantal schorsingsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van § 1 van dit artikel na te leven.
§ 5. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving werd aangeduid.
De werkgever mag nochtans aan de uitwerking van zijn kennisgeving een einde maken en opnieuw de regeling van volledige arbeid invoeren, indien hij hiervan door individuele kennisgeving aan de bedienden mededeling doet.
Voor de toepassing van het eerste lid wordt geen rekening gehouden met de kalenderweken volgend op de beëindiging van de kennisgeving overeenkomstig het tweede lid, indien deze kennisgeving in de bij § 1, vijfde lid, voorziene vormen aan de Rijksdienst voor Arbeidsvoorziening voorafgaandelijk werd meegedeeld.
§ 6. De werkgever die zich niet gedraagt naar de bepalingen van § 1, betreffende de formaliteiten van de kennisgeving, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst.
De werkgever die zich niet gedraagt naar de bepalingen waarbij de duur wordt beperkt van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, vastgesteld bij § 1, of door de werkgever ter kennis gebracht, is verplicht het normaal loon aan de bediende te betalen gedurende de periode die deze grenzen te buiten gaat.
[2 De werkgever die zich niet gedraagt naar de bepalingen van § 1/1 is verplicht aan de bediende zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in § 1/1 bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid wordt rekening gehouden met het normaal loon, zoals bepaald door de Koning voor de toepassing van artikel 51, § 7, derde lid.
```

### employment-contracts-act-1978-recopy-2026-12 p-971537648acec870271398cf (cited by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de bediende zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de bediende, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon, waarvan het bedrag bepaald is door de Koning voor de toepassing van artikel 51, § 7, derde lid, te betalen. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.]2
§ 7. De werkgever is ertoe gehouden om voor elke dag waarop niet wordt gewerkt in toepassing van dit artikel een supplement te betalen bovenop de werkloosheidsuitkeringen verschuldigd aan de bediende wegens schorsing van de uitvoering van de overeenkomst.
In afwijking van het eerste lid kan de betaling van dit supplement ten laste worden gelegd van het Fonds voor Bestaanszekerheid door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Het bedrag van dit supplement wordt vastgesteld door de collectieve arbeidsovereenkomst overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door het ondernemingsplan zoals voorzien in afdeling 1 van dit hoofdstuk.
Dit supplement is minstens gelijkwaardig aan het supplement toegekend aan de werklieden van dezelfde werkgever die genieten van werkloosheidsuitkeringen in geval van schorsing van de uitvoering van de overeenkomst in toepassing van artikel 51 of, bij ontstentenis van dergelijke werklieden, aan het supplement voorzien door de collectieve arbeidsovereenkomst gesloten in het paritair orgaan waaronder de werkgever zou ressorteren indien hij werklieden zou tewerkstellen of, bij ontstentenis van dergelijke collectieve overeenkomst, aan het minimumbedrag voorzien door of krachtens dit artikel 51.
Bij ontstentenis van een collectieve arbeidsovereenkomst zoals bedoeld in het derde lid, wordt het minimumbedrag van het supplement vastgelegd op 5 euro per dag waarop niet wordt gewerkt in toepassing van dit hoofdstuk, behalve in geval van afwijking toegestaan overeenkomstig artikel 77/1, § 6, door de Commissie bedoeld in artikel 77/1, § 3.]1
[3 De werkgever moet aan de bediende minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het vijfde lid voor elke werkloosheidsdag in toepassing van artikel 77/4 tijdens de welke de bediende geen recht heeft gehad uit hoofde van de werkgever op de in artikel 77/8, tweede lid, bedoelde opleiding.]3
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 21, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2012-06-22/02, art. 13, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1°)>
(3)<W 2012-12-27/06, art. 49, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 43, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2018-01-15/02, art. 10, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-5dc92cbe5924a21c544a3228 (context by lk-e723b887-29ed-403b-a23e-b5db1349fd5f)

```text
Art. 77/5. [1 § 1. De uitvoering van de overeenkomst kan bij toepassing van artikel 77/4 maar worden geschorst, wanneer de bediende al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de arbeidswet van 16 maart 1971, de artikelen 7, § 3, en 8, § 3, van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector en de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen, reeds heeft toegekend gekregen.
§ 2. De in § 1 bedoelde schorsing moet eveneens worden verdaagd zolang, bij toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de overeenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.]1
----------
(1)<Ingevoegd bij W 2011-04-12/05, art. 22, 071; Inwerkingtreding : 01-01-2012>
```

### rva-infoblad-e21-construction-economic p-42619382434cd9ab831386a3 (context by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Het betreft een regeling waarvoor geen maximumduur geldt:
Indien u een nieuwe tijdige mededeling verstuurt, kunt u een nieuwe regeling (ongeacht welke) invoeren.
Voorbeeld: u hebt een kleine schorsing aangekondigd voor 12 maanden. Na afloop daarvan kunt u aansluitend een nieuwe regeling van kleine schorsing aanvragen voor 12 maanden.
```

### rva-infoblad-e21-construction-economic p-e2beb41e3c7d6a06c1d4bfdd (cited by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Wat indien u de mededelingen niet, voortijdig of laattijdig verstuurd heeft aan de RVA?
Zowel de voorafgaandelijke mededeling als de maandelijkse mededeling van de 1ste effectieve werkloosheidsdag moeten tijdig aan de RVA worden verstuurd. De wet voorziet in loonsancties indien een van die mededelingen of beide niet of laattijdig verstuurd worden.
```

### rva-infoblad-e21-construction-economic p-eac369d1e5ff117670b0e374 (context by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Laattijdige voorafgaandelijke mededeling (en tijdige mededeling van de 1ste effectieve werkloosheidsdag) of geen voorafgaandelijke mededeling?
```

### rva-infoblad-e21-construction-economic p-f3e367fa1e8324ea1b56dd6c (cited by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Laattijdige voorafgaandelijke mededeling?
Indien u de mededeling van de voorziene werkloosheid laattijdig verstuurt (zijnde minder dan 4 werkdagen of 7 kalenderdagen op voorhand naargelang het gaat om een volledige schorsing of een regeling van gedeeltelijke arbeid), dan wordt u daarover geïnformeerd door de RVA. U moet dan het normaal loon betalen gedurende 7 dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, behalve indien de mededeling wordt geregulariseerd.
Een laattijdige mededeling kan op 2 manieren geregulariseerd worden:
De effectieve datum van inwerkingtreding van de schorsing kan worden uitgesteld zodanig dat de mededelingstermijn gerespecteerd wordt. De RVA past zelf de ingangsdatum van de regeling aan en stelt u daarvan schriftelijk in kennis. In dergelijk geval blijft de einddatum van de oorspronkelijke mededeling behouden.
Voorbeeld: u verstuurt op woensdag 1 oktober een mededeling aan de RVA waarin u een volledige schorsing voor 4 weken voorziet vanaf vrijdag 3 oktober. De mededeling is te laat verstuurd. Indien u de aanvang van de schorsing uitstelt tot maandag 6 oktober, dan kunnen uitkeringen worden toegekend vanaf maandag 6 oktober (de mededelingstermijn van 4 werkdagen is gerespecteerd).
U kunt de laattijdige mededeling elektronisch annuleren en onmiddellijk een nieuwe tijdige mededeling versturen. In dat geval kunnen uitkeringen worden toegekend vanaf ingang van de nieuwe mededeling. Ook de einddatum van de oorspronkelijke mededeling kan dan worden verschoven.
Voorbeeld: zie vorig voorbeeld. De RVA brengt u op de hoogte dat de mededeling laattijdig is. Indien u de mededeling via de elektronische toepassing annuleert en op donderdag 2 oktober een nieuwe mededing verstuurt voor een volledige schorsing van 4 weken ingaand op dinsdag 7 oktober, kunnen uitkeringen worden toegekend vanaf 7 oktober.
```

### rva-infoblad-e21-construction-economic p-81bf010a85e467d78a3b6018 (context by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Geen voorafgaandelijke mededeling?
Indien u geen voorafgaandelijke mededeling aan de RVA verstuurt heeft, kunnen geen uitkeringen worden toegekend, ook niet voor de periode die volgt op de periode van 7 dagen gedekt door loon. De periode vanaf de 8ste dag van de werkelijke schorsing kan slechts worden vergoed indien u (alsnog) een laattijdige mededeling verstuurt, wanneer u te goeder trouw vergeten bent een mededeling te versturen.
```

### pc124-economic-unemployment-royal-decree-2010 p-f433197792a43328bd0072b8 (context by lk-ecca8dbe-f091-47f9-ab08-c772da9457b6)

```text
Art. 3. De duur van de volledige schorsing van de uitvoering van de arbeidsovereenkomst voor werklieden bij gebrek aan werk wegens economische oorzaken mag vier weken niet overschrijden.
Wanneer de volledige schorsing van de uitvoering van de arbeidsovereenkomst de voorziene duur van vier weken heeft bereikt, moet de werkgever de regeling van volledige arbeid gedurende een volledige arbeidsweek opnieuw invoeren alvorens een nieuwe termijn van volledige schorsing kan ingaan.
```

